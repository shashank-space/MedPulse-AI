import chatbotApi from "../../api/chatbotApi";

const chatService = {
  sendMessage: (message, history = []) => chatbotApi.sendMessage(message, history),
  getHistory: () => chatbotApi.getHistory(),
  clearHistory: () => chatbotApi.clearHistory(),
};

export default chatService;
