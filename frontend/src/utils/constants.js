export const ROLES = {
  CITIZEN: "CITIZEN",
  PHARMACY: "PHARMACY",
  PHC: "PHC",
  DOCTOR: "DOCTOR",
  DELIVERY: "DELIVERY",
  ADMIN: "ADMIN",
};

export const ROLE_ROUTES = {
  CITIZEN: "/citizen/dashboard",
  PHARMACY: "/pharmacy/dashboard",
  PHC: "/phc/dashboard",
  DOCTOR: "/doctor/dashboard",
  DELIVERY: "/delivery/dashboard",
  ADMIN: "/admin/dashboard",
};

export const ROLE_META = {
  CITIZEN: {
    label: "Citizen",
    badgeClass: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800",
  },
  PHARMACY: {
    label: "Pharmacy",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
  },
  PHC: {
    label: "Primary Health Centre",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  },
  DOCTOR: {
    label: "Doctor",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  },
  DELIVERY: {
    label: "Delivery Partner",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  },
  ADMIN: {
    label: "Administrator",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
  },
};

export const STORAGE_KEYS = {
  USERS: "medpulse_demo_users",
  SESSION: "medpulse_demo_session",
  TOKEN: "token",
  USER: "user",
  THEME: "theme",
  LANGUAGE: "language",
  CONNECTED_DOCTORS: "medpulse_connected_doctors",
  NOTIFICATIONS: "medpulse_notifications",
  DELIVERIES: "medpulse_deliveries",
  DOCTOR_APPOINTMENTS: "medpulse_doctor_appointments",
  DOCTOR_PRESCRIPTIONS: "medpulse_doctor_prescriptions",
  DOCTOR_SCHEDULE: "medpulse_doctor_schedule",
  ADMIN_USERS: "medpulse_admin_users",
  ADMIN_PHARMACIES: "medpulse_admin_pharmacies",
  OFFLINE_QUEUE: "medpulse_offline_queue",
};

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  USE_MOCK: import.meta.env.VITE_USE_MOCK_API !== "false",
};
