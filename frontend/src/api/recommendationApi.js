import api, { executeWithFallback } from "./axios";

const recommendationApi = {
  getPersonalized: (params = {}) =>
    executeWithFallback(() => api.get("/recommendations", { params }), () => []),
  getAlternatives: (medicineId) =>
    executeWithFallback(() => api.get(`/recommendations/alternatives/${medicineId}`), () => []),
};

export default recommendationApi;
