import api, { executeWithFallback } from "./axios";

const deliveryApi = {
  getAssigned: () =>
    executeWithFallback(
      () => api.get("/deliveries/assigned"),
      () => []
    ),
  getById: (id) =>
    executeWithFallback(
      () => api.get(`/deliveries/${id}`),
      () => null
    ),
  updateStatus: (id, status, notes = "") =>
    executeWithFallback(
      () => api.patch(`/deliveries/${id}/status`, { status, notes }),
      () => ({ id, status, notes, updatedAt: new Date().toISOString() })
    ),
  getHistory: (params = {}) =>
    executeWithFallback(
      () => api.get("/deliveries/history", { params }),
      () => []
    ),
};

export default deliveryApi;
