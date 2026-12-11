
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

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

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
  if (Array.isArray(payload)) {
    return payload;
  }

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

    if (typeof data?.detail === 'string') {
      return data.detail;
    }

    if (typeof data?.message === 'string') {
      return data.message;
    }

    const fieldErrors = Object.values(data || {})
      .flat()
      .filter((message) => typeof message === 'string');

    if (fieldErrors.length) {
      return fieldErrors.join(' ');
    }
  }

  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}
