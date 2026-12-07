import ChatHeader from "./ChatHeader";
import ChatHistory from "./ChatHistory";
import ChatInput from "./ChatInput";

export default function ChatWindow({ messages = [], onSend }) {
  return (
    <div className="surface-card flex flex-col overflow-hidden">
      <ChatHeader />
      <div className="max-h-96 flex-1 overflow-y-auto">
        <ChatHistory messages={messages} />
      </div>
      <ChatInput onSend={onSend} />
    </div>
  );
}
