import { useState } from "react";

export default function Chatpage() {
  const [role, setRole] = useState("Engineer");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const roles = ["Engineer", "Doctor", "Teacher", "Lawyer", "Chef", "Student"];

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = { sender: "user", text: input };
    setMessages([...messages, userMessage]);

    // Fake chatbot response (role-based)
    const botMessage = {
      sender: "bot",
      text: `(${role}) 🤖: I received your message - "${input}"`,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-gray-900/80 via-black/80 to-gray-800/80 bg-[url('https://i.pinimg.com/1200x/5a/71/7b/5a717bdfa9e1788fa06dde27a633d682.jpg')] bg-cover bg-center bg-no-repeat">
      {/* Glassy Chat Container */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-white/20 flex flex-col h-[80vh]">
        {/* Role Selector */}
        <div className="mb-4">
          <label className="text-white font-semibold mr-2">Choose Role:</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="px-3 py-2 rounded-lg bg-gray-800/70 text-white border border-gray-600 focus:ring-2 focus:ring-blue-400"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Chat Box */}
        <div className="flex-1 overflow-y-auto mb-4 p-3 bg-black/30 rounded-lg space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl max-w-xs ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white self-end ml-auto"
                  : "bg-gray-700 text-white self-start mr-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input Box */}
        <form onSubmit={handleSend} className="flex space-x-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border rounded-lg bg-gray-800/70 text-white border-gray-600 focus:ring-2 focus:ring-blue-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
