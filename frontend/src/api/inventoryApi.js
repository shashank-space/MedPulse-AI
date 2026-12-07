import api, { executeWithFallback } from "./axios";

const inventoryApi = {
  getInventory: (params = {}) =>
    executeWithFallback(
      () => api.get("/inventory", { params }),
      () => []
    ),
  updateStock: (itemId, payload) =>
    executeWithFallback(
      () => api.patch(`/inventory/${itemId}`, payload),
      () => ({ itemId, ...payload })
    ),
  addBatch: (payload) =>
    executeWithFallback(
      () => api.post("/inventory/batches", payload),
      () => ({ id: `BATCH-${Date.now()}`, ...payload })
    ),
  getExpiringSoon: (days = 60) =>
    executeWithFallback(
      () => api.get("/inventory/expiring", { params: { days } }),
      () => []
    ),
};

export default inventoryApi;
