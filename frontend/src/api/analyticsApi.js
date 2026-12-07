import api, { executeWithFallback } from "./axios";

const analyticsApi = {
  getOverview: (range = "30d") =>
    executeWithFallback(
      () => api.get("/analytics/overview", { params: { range } }),
      () => ({ range })
    ),
  getDemandForecast: () =>
    executeWithFallback(() => api.get("/analytics/demand-forecast"), () => []),
  getDiseaseTrends: () =>
    executeWithFallback(() => api.get("/analytics/disease-trends"), () => []),
  getShortageAlerts: () =>
    executeWithFallback(() => api.get("/analytics/shortages"), () => []),
};

export default analyticsApi;
