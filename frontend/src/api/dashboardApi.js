import api, { executeWithFallback } from "./axios";

const dashboardApi = {
  getSummary: (role) =>
    executeWithFallback(() => api.get(`/dashboard/${String(role || "citizen").toLowerCase()}`), () => ({})),
};

export default dashboardApi;
