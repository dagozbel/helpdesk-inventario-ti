import apiClient from './axiosConfig';

export const inventarioService = {
  getAll: () =>
    apiClient.get('/inventario').then((r) => r.data),

  getByUsuario: (usuarioId) =>
    apiClient.get(`/inventario/usuario/${usuarioId}`).then((r) => r.data),

  crear: (datos) =>
    apiClient.post('/inventario', datos).then((r) => r.data),

  actualizar: (id, datos) =>
    apiClient.put(`/inventario/${id}`, datos).then((r) => r.data),

  eliminar: (id) =>
    apiClient.delete(`/inventario/${id}`).then((r) => r.data),
};
