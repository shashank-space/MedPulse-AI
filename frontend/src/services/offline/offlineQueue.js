import { STORAGE_KEYS } from "../../utils/constants";
import { getStorageItem, setStorageItem } from "../../utils/storage";

const offlineQueue = {
  getAll: () => getStorageItem(STORAGE_KEYS.OFFLINE_QUEUE, []),
  enqueue: (action) => {
    const queue = getStorageItem(STORAGE_KEYS.OFFLINE_QUEUE, []);
    const item = { id: `q-${Date.now()}`, createdAt: new Date().toISOString(), ...action };
    setStorageItem(STORAGE_KEYS.OFFLINE_QUEUE, [...queue, item]);
    return item;
  },
  clear: () => setStorageItem(STORAGE_KEYS.OFFLINE_QUEUE, []),
};

export default offlineQueue;
