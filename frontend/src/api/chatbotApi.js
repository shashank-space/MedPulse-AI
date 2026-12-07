import api, { executeWithFallback } from "./axios";

const chatbotApi = {
  sendMessage: (message, history = []) =>
    executeWithFallback(() => api.post("/chatbot/message", { message, history }), () => ({
      reply: "I can share general health and medicine guidance. Consult a licensed clinician for diagnosis.",
    })),
  getHistory: () =>
    executeWithFallback(() => api.get("/chatbot/history"), () => []),
  clearHistory: () =>
    executeWithFallback(() => api.delete("/chatbot/history"), () => ({ cleared: true })),
};

export default chatbotApi;
