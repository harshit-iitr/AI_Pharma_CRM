export const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');
export const FRONTEND_URL = (import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173').replace(/\/+$/, '');
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || `${BACKEND_URL}/api`).replace(/\/+$/, '');
export const PHARMA_URL = import.meta.env.VITE_PHARMA_URL || 'http://localhost:5175';
export const EXCHANGE_URL = import.meta.env.VITE_EXCHANGE_URL || 'http://localhost:5176';
