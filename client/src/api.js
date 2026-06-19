// Central API base URL utility
// In development: Vite proxies /api/* → localhost:5000 (so empty string works)
// In production: VITE_API_URL is set to the Render.com backend URL
const API_BASE = import.meta.env.VITE_API_URL || '';

export default API_BASE;
