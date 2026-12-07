import api, { executeWithFallback } from "./axios";

const reminderApi = {
  getAll: () =>
    executeWithFallback(() => api.get("/reminders"), () => []),
  create: (payload) =>
    executeWithFallback(
      () => api.post("/reminders", payload),
      () => ({ id: `REM-${Date.now()}`, ...payload })
    ),
  toggle: (id, completed) =>
    executeWithFallback(
      () => api.patch(`/reminders/${id}`, { completed }),
      () => ({ id, completed })
    ),
  remove: (id) =>
    executeWithFallback(
      () => api.delete(`/reminders/${id}`),
      () => ({ deleted: true, id })
    ),
};

export default reminderApi;
