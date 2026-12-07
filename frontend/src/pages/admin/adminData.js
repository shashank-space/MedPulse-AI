import { STORAGE_KEYS } from "../../utils/constants";
import { seedStorageIfEmpty, setStorageItem } from "../../utils/storage";

const INITIAL_USERS = [
  { id: "USR-01", name: "Aarav Sharma", email: "citizen@medpulse.ai", role: "CITIZEN", city: "Bhopal", status: "ACTIVE", joined: "2026-09-12" },
  { id: "USR-02", name: "MedCare Apollo Pharmacy", email: "pharmacy@medpulse.ai", role: "PHARMACY", city: "Bhopal", status: "ACTIVE", joined: "2026-08-03" },
  { id: "USR-03", name: "Sehore District PHC", email: "phc@medpulse.ai", role: "PHC", city: "Sehore", status: "ACTIVE", joined: "2026-07-19" },
  { id: "USR-04", name: "Dr. Ananya Verma", email: "doctor@medpulse.ai", role: "DOCTOR", city: "Bhopal", status: "ACTIVE", joined: "2026-08-25" },
  { id: "USR-05", name: "Rohan Patel", email: "delivery@medpulse.ai", role: "DELIVERY", city: "Bhopal", status: "ACTIVE", joined: "2026-10-02" },
  { id: "USR-06", name: "GreenLife Chemists", email: "greenlife@medpulse.ai", role: "PHARMACY", city: "Indore", status: "PENDING", joined: "2026-11-29" },
  { id: "USR-07", name: "Dr. Vikram Joshi", email: "vikram.j@medpulse.ai", role: "DOCTOR", city: "Sehore", status: "SUSPENDED", joined: "2026-09-30" },
];

const INITIAL_PHARMACIES = [
  { id: "PHM-01", name: "MedCare Apollo Pharmacy", city: "Bhopal", license: "MP-BPL-4410", skus: 412, lowStock: 6, verified: true },
  { id: "PHM-02", name: "City Health Pharmacy", city: "Bhopal", license: "MP-BPL-3829", skus: 295, lowStock: 11, verified: true },
  { id: "PHM-03", name: "Sehore Jan Aushadhi Kendra", city: "Sehore", license: "MP-SHR-1120", skus: 184, lowStock: 4, verified: true },
  { id: "PHM-04", name: "GreenLife Chemists", city: "Indore", license: "MP-IND-7742", skus: 96, lowStock: 9, verified: false },
];

const INITIAL_PHCS = [
  { id: "PHC-01", name: "Sehore District PHC", district: "Sehore", staff: 18, activePatients: 420, stockHealth: "92%", status: "OPERATIONAL" },
  { id: "PHC-02", name: "Ashta Rural PHC", district: "Sehore", staff: 12, activePatients: 285, stockHealth: "78%", status: "RESTOCK_NEEDED" },
  { id: "PHC-03", name: "Kolar Community Health Centre", district: "Bhopal", staff: 24, activePatients: 610, stockHealth: "96%", status: "OPERATIONAL" },
];

const INITIAL_INVENTORY = [
  { id: "INV-01", medicine: "Paracetamol 500mg", category: "Pain Relief", node: "MedCare Apollo Pharmacy", stock: 1250, status: "IN_STOCK" },
  { id: "INV-02", medicine: "Amoxicillin 500mg", category: "Antibiotic", node: "Sehore District PHC", stock: 340, status: "IN_STOCK" },
  { id: "INV-03", medicine: "Insulin Glargine", category: "Diabetes", node: "City Health Pharmacy", stock: 14, status: "LOW_STOCK" },
  { id: "INV-04", medicine: "Azithromycin 500mg", category: "Antibiotic", node: "Ashta Rural PHC", stock: 0, status: "OUT_OF_STOCK" },
  { id: "INV-05", medicine: "ORS Sachet WHO", category: "Hydration", node: "Kolar Community Health Centre", stock: 890, status: "IN_STOCK" },
];

const INITIAL_SHORTAGES = [
  { id: "SH-01", medicine: "Azithromycin 500mg", location: "Ashta Rural PHC", severity: "CRITICAL", currentUnits: 0, recommendedUnits: 250, status: "OPEN" },
  { id: "SH-02", medicine: "Insulin Glargine", location: "City Health Pharmacy", severity: "HIGH", currentUnits: 14, recommendedUnits: 80, status: "OPEN" },
  { id: "SH-03", medicine: "Salbutamol Inhaler", location: "Sehore Jan Aushadhi", severity: "MODERATE", currentUnits: 19, recommendedUnits: 60, status: "DISPATCHED" },
];

const INITIAL_TRANSFERS = [
  { id: "TRF-901", medicine: "Azithromycin 500mg", from: "Central District Depot", to: "Ashta Rural PHC", qty: 200, status: "PENDING", date: "2026-12-03" },
  { id: "TRF-902", medicine: "ORS Sachet WHO", from: "Kolar Community Health Centre", to: "Sehore District PHC", qty: 300, status: "IN_TRANSIT", date: "2026-12-02" },
  { id: "TRF-903", medicine: "Paracetamol 500mg", from: "MedCare Apollo Pharmacy", to: "City Health Pharmacy", qty: 150, status: "COMPLETED", date: "2026-12-01" },
];

export const getAdminUsers = () => seedStorageIfEmpty(STORAGE_KEYS.ADMIN_USERS, INITIAL_USERS);
export const saveAdminUsers = (list) => setStorageItem(STORAGE_KEYS.ADMIN_USERS, list);

export const getAdminPharmacies = () => seedStorageIfEmpty(STORAGE_KEYS.ADMIN_PHARMACIES, INITIAL_PHARMACIES);
export const saveAdminPharmacies = (list) => setStorageItem(STORAGE_KEYS.ADMIN_PHARMACIES, list);

export const getAdminPhcs = () => seedStorageIfEmpty("medpulse_admin_phcs", INITIAL_PHCS);
export const getAdminInventory = () => seedStorageIfEmpty("medpulse_admin_inventory", INITIAL_INVENTORY);
export const getAdminShortages = () => seedStorageIfEmpty("medpulse_admin_shortages", INITIAL_SHORTAGES);
export const saveAdminShortages = (list) => setStorageItem("medpulse_admin_shortages", list);

export const getAdminTransfers = () => seedStorageIfEmpty("medpulse_admin_transfers", INITIAL_TRANSFERS);
export const saveAdminTransfers = (list) => setStorageItem("medpulse_admin_transfers", list);
