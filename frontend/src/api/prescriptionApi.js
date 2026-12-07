import api, { executeWithFallback } from "./axios";

const prescriptionApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/prescriptions", { params }), () => []),
  create: (payload) =>
    executeWithFallback(
      () => api.post("/prescriptions", payload),
      () => ({ id: `RX-${Date.now()}`, ...payload })
    ),
  verify: (id) =>
    executeWithFallback(
      () => api.patch(`/prescriptions/${id}/verify`),
      () => ({ id, verified: true })
    ),
};

export default prescriptionApi;
