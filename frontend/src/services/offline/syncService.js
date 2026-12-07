import api from "../api";
import offlineQueue from "./offlineQueue";

const syncService = {
  flushQueue: async () => {
    const items = offlineQueue.getAll();
    if (items.length === 0) return { synced: 0 };

    let synced = 0;
    for (const item of items) {
      if (item.method && item.url) {
        await api({ method: item.method, url: item.url, data: item.payload });
        synced += 1;
      }
    }
    offlineQueue.clear();
    return { synced };
  },
};

export default syncService;
