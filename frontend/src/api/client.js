import axios from "axios";

const API_BASE = "http://localhost:5000";

/**
 * Token getter is set by AuthTokenBridge when user is signed in (Clerk).
 * Backend expects: Authorization: Bearer <jwt>
 */
let tokenGetter = null;

export function setTokenGetter(getToken) {
  tokenGetter = getToken;
}

export function clearTokenGetter() {
  tokenGetter = null;
}

const client = axios.create({
  baseURL: API_BASE,
});

client.interceptors.request.use(
  async (config) => {
    if (tokenGetter) {
      try {
        const token = await tokenGetter();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (e) {
        // ignore - request will go without token (backend may return 401)
      }
    }
    return config;
  },
  (err) => Promise.reject(err)
);

export default client;
