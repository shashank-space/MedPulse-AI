import api, { executeWithFallback } from "./axios";

const phcApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/phcs", { params }), () => []),
  getRequests: (params = {}) =>
    executeWithFallback(() => api.get("/phcs/requests", { params }), () => []),
  createRequest: (payload) =>
    executeWithFallback(() => api.post("/phcs/requests", payload), () => ({ id: `REQ-${Date.now()}`, ...payload })),
};

export default phcApi;
