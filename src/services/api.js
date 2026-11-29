
const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  'https://college-baptiste-gacuba-ii.onrender.com';

export function apiUrl(path) {
  return `${apiBaseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
