import axios from 'axios';

const baseURL = 'https://api.rapyfact.com';
	// https://api.rapyfact.com

// Public axios instance (no Authorization header) - use for login/register
export const axiosPublic = axios.create({
  baseURL,
});

// Authenticated axios instance - token is injected via setAuthToken
const axiosInstance = axios.create({
  baseURL,
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    // persist in localStorage for page reloads
    try {
      localStorage.setItem('auth_token', token);
    } catch {
      // ignore
    }
  } else {
    delete axiosInstance.defaults.headers.common['Authorization'];
    try {
      localStorage.removeItem('auth_token');
    } catch {
      // ignore
    }
  }
};

// Initialize token from localStorage if present
try {
  const saved = localStorage.getItem('auth_token');
  if (saved) setAuthToken(saved);
} catch {
  // ignore (SSR or restricted storage)
}

export default axiosInstance;
