import { STORAGE_KEYS } from "../../utils/constants";
import { seedStorageIfEmpty, setStorageItem } from "../../utils/storage";

const INITIAL_APPOINTMENTS = [
  {
    id: "APT-301",
    patientId: "PAT-01",
    patientName: "Aarav Sharma",
    age: 34,
    mode: "Video",
    time: "10:30 AM",
    date: "2026-12-03",
    reason: "Recurring fever and mild throat pain",
    status: "CONFIRMED",
    notes: "Review CBC report during call.",
  },
  {
    id: "APT-302",
    patientId: "PAT-02",
    patientName: "Priya Nair",
    age: 29,
    mode: "Clinic",
    time: "11:45 AM",
    date: "2026-12-03",
    reason: "Seasonal allergy & rhinitis follow-up",
    status: "PENDING",
    notes: "",
  },
  {
    id: "APT-303",
    patientId: "PAT-03",
    patientName: "Ramesh Kulkarni",
    age: 58,
    mode: "Clinic",
    time: "02:15 PM",
    date: "2026-12-03",
    reason: "Blood pressure & medication refill review",
    status: "CONFIRMED",
    notes: "Check morning BP log.",
  },
  {
    id: "APT-304",
    patientId: "PAT-04",
    patientName: "Kavita Deshmukh",
    age: 42,
    mode: "Video",
    time: "04:00 PM",
    date: "2026-12-02",
    reason: "Vitamin D deficiency guidance",
    status: "COMPLETED",
    notes: "Prescribed Vitamin D3 1000 IU daily for 8 weeks.",
  },
];

const INITIAL_PATIENTS = [
  {
    id: "PAT-01",
    name: "Aarav Sharma",
    age: 34,
    gender: "Male",
    bloodGroup: "O+",
    phone: "+91 98765 43210",
    city: "Bhopal",
    condition: "Viral Pharyngitis",
    allergies: "None reported",
    vitals: { bp: "118/78 mmHg", pulse: "76 bpm", temp: "99.4 °F" },
    lastVisit: "2026-12-01",
    activeMeds: ["Paracetamol 500mg SOS"],
  },
  {
    id: "PAT-02",
    name: "Priya Nair",
    age: 29,
    gender: "Female",
    bloodGroup: "A+",
    phone: "+91 97520 33112",
    city: "Bhopal",
    condition: "Allergic Rhinitis",
    allergies: "Sulfa drugs",
    vitals: { bp: "112/74 mmHg", pulse: "72 bpm", temp: "98.4 °F" },
    lastVisit: "2026-11-24",
    activeMeds: ["Cetirizine 10mg HS"],
  },
  {
    id: "PAT-03",
    name: "Ramesh Kulkarni",
    age: 58,
    gender: "Male",
    bloodGroup: "B+",
    phone: "+91 98261 77889",
    city: "Sehore",
    condition: "Essential Hypertension",
    allergies: "Penicillin",
    vitals: { bp: "136/86 mmHg", pulse: "78 bpm", temp: "98.6 °F" },
    lastVisit: "2026-11-18",
    activeMeds: ["Amlodipine 5mg OD", "Atorvastatin 10mg HS"],
  },
  {
    id: "PAT-04",
    name: "Kavita Deshmukh",
    age: 42,
    gender: "Female",
    bloodGroup: "AB+",
    phone: "+91 99812 45120",
    city: "Bhopal",
    condition: "Vitamin D Deficiency",
    allergies: "None reported",
    vitals: { bp: "120/80 mmHg", pulse: "74 bpm", temp: "98.5 °F" },
    lastVisit: "2026-12-02",
    activeMeds: ["Vitamin D3 1000 IU OD"],
  },
];

const INITIAL_REQUESTS = [
  {
    id: "REQ-501",
    patientName: "Suresh Tiwari",
    city: "Bhopal",
    age: 47,
    note: "Looking for ongoing diabetes and blood pressure follow-up.",
    requestedAt: "2026-12-03T08:30:00Z",
    status: "PENDING",
  },
  {
    id: "REQ-502",
    patientName: "Anjali Mishra",
    city: "Sehore",
    age: 31,
    note: "Would like tele-consultation for recurring migraine episodes.",
    requestedAt: "2026-12-02T17:15:00Z",
    status: "PENDING",
  },
];

const INITIAL_PRESCRIPTIONS = [
  {
    id: "RX-901",
    patientName: "Kavita Deshmukh",
    diagnosis: "Vitamin D3 Insufficiency",
    medicines: [
      { name: "Vitamin D3 1000 IU", dosage: "1 tab", frequency: "Once daily", duration: "60 days" },
      { name: "Calcium Citrate 500mg", dosage: "1 tab", frequency: "After lunch", duration: "30 days" },
    ],
    issuedAt: "2026-12-02",
    notes: "Repeat serum 25-OH Vitamin D after 8 weeks.",
  },
  {
    id: "RX-902",
    patientName: "Ramesh Kulkarni",
    diagnosis: "Stage 1 Hypertension Maintenance",
    medicines: [
      { name: "Amlodipine 5mg", dosage: "1 tab", frequency: "Morning", duration: "30 days" },
    ],
    issuedAt: "2026-11-18",
    notes: "Low sodium diet and 30 min daily walk.",
  },
];

const INITIAL_SCHEDULE = {
  slotDuration: "20 mins",
  days: [
    { day: "Monday", enabled: true, start: "09:30", end: "17:30", mode: "Clinic & Video" },
    { day: "Tuesday", enabled: true, start: "09:30", end: "17:30", mode: "Clinic & Video" },
    { day: "Wednesday", enabled: true, start: "09:30", end: "17:30", mode: "Video Only" },
    { day: "Thursday", enabled: true, start: "09:30", end: "17:30", mode: "Clinic & Video" },
    { day: "Friday", enabled: true, start: "09:30", end: "17:00", mode: "Clinic & Video" },
    { day: "Saturday", enabled: true, start: "10:00", end: "14:00", mode: "Clinic Only" },
    { day: "Sunday", enabled: false, start: "10:00", end: "13:00", mode: "Closed" },
  ],
};

export const getDoctorAppointments = () =>
  seedStorageIfEmpty(STORAGE_KEYS.DOCTOR_APPOINTMENTS, INITIAL_APPOINTMENTS);
export const saveDoctorAppointments = (list) =>
  setStorageItem(STORAGE_KEYS.DOCTOR_APPOINTMENTS, list);

export const getDoctorPatients = () =>
  seedStorageIfEmpty("medpulse_doctor_patients", INITIAL_PATIENTS);
export const saveDoctorPatients = (list) =>
  setStorageItem("medpulse_doctor_patients", list);

export const getConnectionRequests = () =>
  seedStorageIfEmpty("medpulse_doctor_conn_requests", INITIAL_REQUESTS);
export const saveConnectionRequests = (list) =>
  setStorageItem("medpulse_doctor_conn_requests", list);

export const getDoctorPrescriptions = () =>
  seedStorageIfEmpty(STORAGE_KEYS.DOCTOR_PRESCRIPTIONS, INITIAL_PRESCRIPTIONS);
export const saveDoctorPrescriptions = (list) =>
  setStorageItem(STORAGE_KEYS.DOCTOR_PRESCRIPTIONS, list);

export const getDoctorSchedule = () =>
  seedStorageIfEmpty(STORAGE_KEYS.DOCTOR_SCHEDULE, INITIAL_SCHEDULE);
export const saveDoctorSchedule = (schedule) =>
  setStorageItem(STORAGE_KEYS.DOCTOR_SCHEDULE, schedule);
