import api, { executeWithFallback } from "./axios";

const aiApi = {
  getInsights: () =>
    executeWithFallback(() => api.get("/ai/insights"), () => []),
  getRecommendations: (payload) =>
    executeWithFallback(() => api.post("/ai/recommendations", payload), () => []),
  askChatbot: (message, context = {}) =>
    executeWithFallback(
      () => api.post("/ai/chatbot", { message, context }),
      () => ({ reply: "General health information mode active." })
    ),
};

export default aiApi;
