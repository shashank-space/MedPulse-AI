import api, { executeWithFallback } from "./axios";

const reportApi = {
  getReports: (role, params = {}) =>
    executeWithFallback(() => api.get(`/reports/${role}`, { params }), () => []),
  exportReport: (type, params = {}) =>
    executeWithFallback(() => api.get(`/reports/export/${type}`, { params }), () => ({ exported: true })),
};

export default reportApi;
