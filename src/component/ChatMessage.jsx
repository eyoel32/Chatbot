import "./ChatMessage.css";
export function ChatMessage({ message, sender }) {
  return (
    <div class={sender === "user" ? "chat-message-user" : "chat-message-robot"}>
      {sender === "robot" && (
        <img src="robot.png" className="chat-message-profile" />
      )}
      <div class="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src="user.png" className="chat-message-profile" />
      )}
    </div>
  );
}
