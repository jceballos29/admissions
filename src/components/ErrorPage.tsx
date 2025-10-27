import React from 'react';

interface Props {
	message?: string | null;
	onRetry?: () => void;
}

const ErrorPage: React.FC<Props> = ({
	message = 'Ocurrió un error',
	onRetry,
}) => {
	return (
		<div
			style={{
				display: 'flex',
				height: '100vh',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div
				style={{ maxWidth: 640, textAlign: 'center', padding: 20 }}
			>
				<h2 style={{ color: '#cf1322' }}>Error</h2>
				<p>{message}</p>
				{onRetry && (
					<button
						onClick={onRetry}
						style={{ padding: '8px 12px', marginTop: 12 }}
					>
						Reintentar
					</button>
				)}
			</div>
		</div>
	);
};

export default ErrorPage;
