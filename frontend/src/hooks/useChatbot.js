import { useState } from "react";
import chatbotService from "../services/chatbotService";

export default function useChatbot() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    setLoading(true);
    try {
      const response = await chatbotService.sendMessage(text, messages);
      return response;
    } finally {
      setLoading(false);
    }
  };

  return { messages, setMessages, loading, sendMessage };
}
