import apiClient from './axiosConfig';

export const ticketService = {
  getAll: () =>
    apiClient.get('/tickets').then((r) => r.data),

  getById: (id) =>
    apiClient.get(`/tickets/${id}`).then((r) => r.data),

  crear: (datos) =>
    apiClient.post('/tickets', datos).then((r) => r.data),

  actualizarEstado: (id, datos) =>
    apiClient.patch(`/tickets/${id}/estado`, datos).then((r) => r.data),

  eliminar: (id) =>
    apiClient.delete(`/tickets/${id}`).then((r) => r.data),
};
