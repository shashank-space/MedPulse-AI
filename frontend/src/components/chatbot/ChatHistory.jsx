import ChatMessage from "./ChatMessage";

export default function ChatHistory({ messages = [] }) {
  return (
    <div className="space-y-3 p-4">
      {messages.map((msg, idx) => (
        <ChatMessage key={msg.id || idx} sender={msg.sender} text={msg.text} />
      ))}
    </div>
  );
}
