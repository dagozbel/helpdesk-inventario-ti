import apiClient from './axiosConfig';

export const authService = {
  login: (credenciales) =>
    apiClient.post('/auth/login', credenciales).then((r) => r.data),

  register: (datos) =>
    apiClient.post('/auth/register', datos).then((r) => r.data),

  getMe: () =>
    apiClient.get('/auth/me').then((r) => r.data),
};
