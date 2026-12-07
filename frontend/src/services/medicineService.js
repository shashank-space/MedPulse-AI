import medicineApi from "../api/medicineApi";

const medicineService = {
  getMedicines: (params) => medicineApi.getAll(params),
  getMedicineById: (id) => medicineApi.getById(id),
  searchMedicines: (query, filters) => medicineApi.search(query, filters),
  createMedicine: (payload) => medicineApi.create(payload),
  updateMedicine: (id, payload) => medicineApi.update(id, payload),
  deleteMedicine: (id) => medicineApi.remove(id),
};

export default medicineService;
