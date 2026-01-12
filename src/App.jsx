import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import ChatMessages from "./component/ChatMessages";
import "./App.css";

// Single chat message component

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "hello",
      sender: "user",
      id: "id1",
    },
    {
      message: "hello! How can I help you?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "Can you get me today date?",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is December 15",
      sender: "robot",
      id: "id4",
    },
  ]);
  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
