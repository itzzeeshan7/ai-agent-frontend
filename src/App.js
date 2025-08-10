import React, { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setError("");
    setReply("");

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      setReply(data.reply);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="title">Chat with AI Model</h2>

      <textarea
        rows={4}
        className="textarea"
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={sendMessage}
        className="button"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send"}
      </button>

      {error && <p className="error">{error}</p>}

      {reply && (
        <div className="replyBox">
          <strong>Reply:</strong>
          <p>{reply}</p>
        </div>
      )}
    </div>
  );
}

export default App;
