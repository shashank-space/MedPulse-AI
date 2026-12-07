export const initialChatbotState = {
  messages: [],
  loading: false,
  error: null,
};

export function chatbotReducer(state = initialChatbotState, action) {
  switch (action.type) {
    case "chatbot/addMessage":
      return { ...state, messages: [...state.messages, action.payload] };
    case "chatbot/clear":
      return { ...state, messages: [] };
    default:
      return state;
  }
}
