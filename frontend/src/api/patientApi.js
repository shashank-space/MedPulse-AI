import api, { executeWithFallback } from "./axios";

const patientApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/patients", { params }), () => []),
  getById: (id) =>
    executeWithFallback(() => api.get(`/patients/${id}`), () => null),
  create: (payload) =>
    executeWithFallback(() => api.post("/patients", payload), () => ({ id: `PAT-${Date.now()}`, ...payload })),
  update: (id, payload) =>
    executeWithFallback(() => api.put(`/patients/${id}`, payload), () => ({ id, ...payload })),
};

export default patientApi;
