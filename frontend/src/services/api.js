import axios from 'axios';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'https://jobconnect-12.onrender.com/api'
).replace(/\/+$/, '');

const ACCESS_TOKEN_KEY = 'jobconnect_access_token';
const REFRESH_TOKEN_KEY = 'jobconnect_refresh_token';
const USER_KEY = 'jobconnect_user';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);

  if (token && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/token/refresh/')
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

        if (!refreshToken) {
          throw new Error('Refresh token not found');
        }

        if (!refreshPromise) {
          refreshPromise = axios.post(
            `${API_BASE_URL}/accounts/token/refresh/`,
            { refresh: refreshToken },
            { timeout: 30000 }
          );
        }

        const response = await refreshPromise;
        const newAccessToken = response.data.access;

        localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);

        if (response.data.refresh) {
          localStorage.setItem(
            REFRESH_TOKEN_KEY,
            response.data.refresh
          );
        }

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
        localStorage.removeItem(USER_KEY);

        window.location.href = '/login';

        return Promise.reject(refreshError);
      } finally {
        refreshPromise = null;
      }
    }

    return Promise.reject(error);
  }
);

export function getStoredUser() {
  const user = localStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
}

export function hasSession() {
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
}

export function clearSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function registerUser(details) {
  const { data } = await api.post('/accounts/register/', details);
  return data;
}

export async function loginUser(credentials) {
  const { data } = await api.post('/accounts/login/', credentials);

  if (!data.access) {
    throw new Error('The login API did not return an access token.');
  }

  const user = data.user || { email: credentials.email };

  localStorage.setItem(ACCESS_TOKEN_KEY, data.access);

  if (data.refresh) {
    localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return user;
}

export async function getJobs(params = {}) {
  const { data } = await api.get('/jobs/', { params });
  return data;
}

export async function getJobById(jobId) {
  const { data } = await api.get(`/jobs/${jobId}/`);
  return data;
}

export async function applyForJob(jobId) {
  const { data } = await api.post('/applications/', {
    job_id: jobId,
  });
  return data;
}

export async function getMyApplications() {
  const { data } = await api.get('/applications/');
  return data;
}

export async function getProfile() {
  const { data } = await api.get('/accounts/profile/');
  return data;
}

export async function updateProfile(profile) {
  const { data } = await api.patch('/accounts/profile/', profile);
  return data;
}

export function getListItems(payload) {
  if (Array.isArray(payload)) return payload;

  if (Array.isArray(payload?.results)) {
    return payload.results;
  }

  throw new Error('The API response did not contain a list of results.');
}

export function getApiError(error) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return `Could not reach the JobConnect API at ${API_BASE_URL}. Check the backend connection, CORS settings, and network.`;
    }

    const data = error.response.data;

    if (typeof data?.detail === 'string') return data.detail;
    if (typeof data?.message === 'string') return data.message;

    const fieldErrors = Object.values(data || {})
      .flat()
      .filter((message) => typeof message === 'string');

    if (fieldErrors.length) return fieldErrors.join(' ');
  }

  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}

export async function getNotifications() {
  const { data } = await api.get('/notifications/');
  return data;
}

export async function markNotificationRead(id) {
  const { data } = await api.post(`/notifications/${id}/mark_read/`);
  return data;
}


export async function updateApplication(id, payload) {
  const { data } = await api.patch(`/applications/${id}/`, payload);
  return data;
}

