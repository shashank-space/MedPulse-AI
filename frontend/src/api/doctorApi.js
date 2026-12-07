import api, { executeWithFallback } from "./axios";

const doctorApi = {
  listDoctors: (params = {}) =>
    executeWithFallback(
      () => api.get("/doctors", { params }),
      () => []
    ),
  getAppointments: (params = {}) =>
    executeWithFallback(
      () => api.get("/doctors/appointments", { params }),
      () => []
    ),
  updateAppointmentStatus: (id, status) =>
    executeWithFallback(
      () => api.patch(`/doctors/appointments/${id}`, { status }),
      () => ({ id, status })
    ),
  getPatients: () =>
    executeWithFallback(
      () => api.get("/doctors/patients"),
      () => []
    ),
  getConnectionRequests: () =>
    executeWithFallback(
      () => api.get("/doctors/connection-requests"),
      () => []
    ),
  respondConnectionRequest: (id, action) =>
    executeWithFallback(
      () => api.patch(`/doctors/connection-requests/${id}`, { action }),
      () => ({ id, action })
    ),
  getSchedule: () =>
    executeWithFallback(
      () => api.get("/doctors/schedule"),
      () => ({})
    ),
  updateSchedule: (payload) =>
    executeWithFallback(
      () => api.put("/doctors/schedule", payload),
      () => payload
    ),
};

export default doctorApi;
