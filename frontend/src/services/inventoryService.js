import inventoryApi from "../api/inventoryApi";

const inventoryService = {
  getInventory: (params) => inventoryApi.getInventory(params),
  updateStock: (itemId, payload) => inventoryApi.updateStock(itemId, payload),
  addBatch: (payload) => inventoryApi.addBatch(payload),
  getExpiringSoon: (days) => inventoryApi.getExpiringSoon(days),
};

export default inventoryService;
