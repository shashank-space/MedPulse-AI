import api, { executeWithFallback } from "./axios";

const DEFAULT_MEDICINES = [
  { id: "MED-01", name: "Paracetamol", strength: "500 mg", category: "Pain Relief", price: 15, stock: 240, availability: "Available", manufacturer: "Generic Pharma" },
  { id: "MED-02", name: "Amoxicillin", strength: "500 mg", category: "Antibiotic", price: 45, stock: 120, availability: "Available", manufacturer: "HealthCare Labs" },
  { id: "MED-03", name: "Cetirizine", strength: "10 mg", category: "Allergy", price: 20, stock: 185, availability: "Available", manufacturer: "MediLife" },
  { id: "MED-04", name: "Vitamin C", strength: "500 mg", category: "Vitamins", price: 60, stock: 310, availability: "Available", manufacturer: "NutriCare" },
  { id: "MED-05", name: "Ibuprofen", strength: "400 mg", category: "Pain Relief", price: 35, stock: 18, availability: "Low Stock", manufacturer: "Generic Pharma" },
  { id: "MED-06", name: "Azithromycin", strength: "500 mg", category: "Antibiotic", price: 85, stock: 0, availability: "Out of Stock", manufacturer: "MediLife" },
];

const medicineApi = {
  getAll: (params = {}) =>
    executeWithFallback(
      () => api.get("/medicines", { params }),
      () => DEFAULT_MEDICINES
    ),
  getById: (id) =>
    executeWithFallback(
      () => api.get(`/medicines/${id}`),
      () => DEFAULT_MEDICINES.find((m) => m.id === id) || null
    ),
  search: (query, filters = {}) =>
    executeWithFallback(
      () => api.get("/medicines/search", { params: { q: query, ...filters } }),
      () => {
        const q = String(query || "").toLowerCase();
        return DEFAULT_MEDICINES.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.category.toLowerCase().includes(q)
        );
      }
    ),
  create: (payload) =>
    executeWithFallback(
      () => api.post("/medicines", payload),
      () => ({ ...payload, id: `MED-${Date.now()}` })
    ),
  update: (id, payload) =>
    executeWithFallback(
      () => api.put(`/medicines/${id}`, payload),
      () => ({ id, ...payload })
    ),
  remove: (id) =>
    executeWithFallback(
      () => api.delete(`/medicines/${id}`),
      () => ({ deleted: true, id })
    ),
};

export default medicineApi;
