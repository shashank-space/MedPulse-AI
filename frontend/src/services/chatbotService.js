import chatbotApi from "../api/chatbotApi";

const chatbotService = {
  sendMessage: (message, history) => chatbotApi.sendMessage(message, history),
  getHistory: () => chatbotApi.getHistory(),
  clearHistory: () => chatbotApi.clearHistory(),
};

export default chatbotService;
