import api, { executeWithFallback } from "./axios";

const transferApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/transfers", { params }), () => []),
  create: (payload) =>
    executeWithFallback(
      () => api.post("/transfers", payload),
      () => ({ id: `TRF-${Date.now()}`, status: "PENDING", ...payload })
    ),
  updateStatus: (id, status) =>
    executeWithFallback(
      () => api.patch(`/transfers/${id}/status`, { status }),
      () => ({ id, status })
    ),
};

export default transferApi;
