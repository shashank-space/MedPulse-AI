import api, { executeWithFallback } from "./axios";

const userApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/users", { params }), () => []),
  getById: (id) =>
    executeWithFallback(() => api.get(`/users/${id}`), () => null),
  update: (id, payload) =>
    executeWithFallback(() => api.put(`/users/${id}`, payload), () => ({ id, ...payload })),
  updateStatus: (id, status) =>
    executeWithFallback(() => api.patch(`/users/${id}/status`, { status }), () => ({ id, status })),
  remove: (id) =>
    executeWithFallback(() => api.delete(`/users/${id}`), () => ({ deleted: true, id })),
};

export default userApi;
