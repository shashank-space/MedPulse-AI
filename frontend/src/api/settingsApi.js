import api, { executeWithFallback } from "./axios";

const settingsApi = {
  getSettings: () => executeWithFallback(() => api.get("/settings"), () => ({})),
  updateSettings: (payload) =>
    executeWithFallback(() => api.put("/settings", payload), () => payload),
};

export default settingsApi;
