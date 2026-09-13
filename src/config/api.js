// Base API URL: In production (Vercel), it uses REACT_APP_API_URL. In development, it defaults to empty string (using proxy).
const rawUrl = process.env.REACT_APP_API_URL || '';
const API_URL = rawUrl.replace(/\/+$/, '');

export default API_URL;

