// API base URL helper
// In development: Vite proxies /api -> http://localhost:5000 (see vite.config.js)
// In production: set VITE_API_URL to your deployed backend URL (e.g. https://your-backend.vercel.app)
const API_BASE = import.meta.env.VITE_API_URL || '';

export const apiUrl = (path) => `${API_BASE}${path}`;
