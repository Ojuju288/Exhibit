import apiClient from './client';

export async function registerUser({ email, password, role, displayName }) {
  const { data } = await apiClient.post('/auth/register', { email, password, role, displayName });
  return data;
}

export async function loginUser({ email, password }) {
  const { data } = await apiClient.post('/auth/login', { email, password });
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await apiClient.get('/auth/me');
  return data;
}

export async function updateCurrentUser(profileData) {
  const { data } = await apiClient.put('/auth/me', profileData);
  return data;
}