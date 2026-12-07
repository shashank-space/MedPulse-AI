import { getStorageItem, setStorageItem, removeStorageItem } from "../../utils/storage";

const CHAT_KEY = "medpulse_chat_history";

const chatStorage = {
  load: () => getStorageItem(CHAT_KEY, []),
  save: (messages) => setStorageItem(CHAT_KEY, messages),
  clear: () => removeStorageItem(CHAT_KEY),
};

export default chatStorage;
