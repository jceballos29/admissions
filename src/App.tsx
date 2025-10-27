import React from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { login, logout, setCredentials } from './auth';
import * as authService from './services';
import { setAuthToken } from './axios';
import Loading from './components/Loading';
import ErrorPage from './components/ErrorPage';
import AuthenticatedArea from './components/AuthenticatedArea';
import { useNavigate } from 'react-router';

function App() {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const auth = useAppSelector((s) => s.auth);

	const attemptLogin = React.useCallback(async () => {
		try {
			// First try to restore token from localStorage
			console.log(
				'Attempting to restore auth token from localStorage',
			);
			const saved = localStorage.getItem('auth_token');
			console.log('Saved token:', saved);
			if (saved) {
				setAuthToken(saved);
				try {
					const user = await authService.profile();
					console.log('Restored user from token:', user);
					// dispatch the action to update the redux state
					dispatch(setCredentials({ token: saved, user }));
					return;
				} catch (err) {
					console.warn(
						'Token restoration failed (invalid/expired). Clearing token and continuing.',
						err,
					);
					// invalid token: clear it and continue to attempt env-login
					setAuthToken(null);
					try {
						localStorage.removeItem('auth_token');
					} catch {
						// ignore
					}
				}
			}

			// No token: perform automated login using environment credentials
			const email = import.meta.env.VITE_AUTH_EMAIL as
				| string
				| undefined;
			const password = import.meta.env.VITE_AUTH_PASSWORD as
				| string
				| undefined;

			if (!email || !password) {
				console.warn(
					'VITE_AUTH_EMAIL or VITE_AUTH_PASSWORD not set; skipping auto-login',
				);
				return;
			}

			// Use thunk so auth.status transitions to loading/succeeded/failed
			const result = await dispatch(
				login({ email, password }),
			).unwrap();
			// thunk/extraReducers handle updating token + user; log for visibility
			console.log('Auto-login success', result);
			// authService (called by thunk) already sets the token in axios/localStorage
		} catch (err) {
			console.error('Auto-login failed', err);
		}
	}, [dispatch]);

	const handleLogout = () => {
		dispatch(logout());
		navigate('/login');
	};

	React.useEffect(() => {
		// try login on mount
		attemptLogin();
	}, [attemptLogin]);

	// Render according to auth.status
	if (auth?.status === 'loading') {
		return <Loading />;
	}

	if (auth?.status === 'failed') {
		return <ErrorPage message={auth.error} onRetry={attemptLogin} />;
	}

	if (auth?.status === 'succeeded' && auth.user) {
		return <AuthenticatedArea onLogout={handleLogout} />;
	}

	// idle: no token and no automatic login in progress
	// Opciones para 'idle': mostrar landing informativa, mostrar formulario de login o intentar login manual.
	// He elegido mostrar una pantalla simple con CTA para intentar el login automático (útil cuando las vars de entorno no estaban disponibles al montar)
	return (
		<div style={{ padding: 24 }}>
			<h2>Aplicación</h2>
			<p>
				No autenticado. Puedes intentar el inicio de sesión automático
				(usa variables VITE_AUTH_EMAIL y VITE_AUTH_PASSWORD en tu
				.env).
			</p>
			<button onClick={attemptLogin} style={{ padding: '8px 12px' }}>
				Intentar login automático
			</button>
		</div>
	);
}

export default App;
