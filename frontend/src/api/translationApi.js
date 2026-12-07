import api, { executeWithFallback } from "./axios";

const translationApi = {
  translate: (text, targetLang) =>
    executeWithFallback(
      () => api.post("/translation", { text, targetLang }),
      () => ({ translatedText: text, targetLang })
    ),
};

export default translationApi;
