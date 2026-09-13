// Base API URL: In production (Vercel), it uses REACT_APP_API_URL. In development, it defaults to empty string (using proxy).
const API_URL = process.env.REACT_APP_API_URL || '';

export default API_URL;
