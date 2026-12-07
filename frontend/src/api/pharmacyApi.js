import api, { executeWithFallback } from "./axios";

const pharmacyApi = {
  getAll: (params = {}) =>
    executeWithFallback(() => api.get("/pharmacies", { params }), () => []),
  getNearby: (lat, lng, radius = 10000) =>
    executeWithFallback(() => api.get("/pharmacies/nearby", { params: { lat, lng, radius } }), () => []),
  verify: (id, verified) =>
    executeWithFallback(() => api.patch(`/pharmacies/${id}/verify`, { verified }), () => ({ id, verified })),
};

export default pharmacyApi;
