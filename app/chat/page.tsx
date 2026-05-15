"use client";

import { io } from "socket.io-client";
import { useEffect, useState } from "react";

const socket = io("[localhost](http://localhost:3001)");

export default function ChatPage() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    socket.on("message", (data: string) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const send = () => {
    socket.emit("message", msg);
    setMsg("");
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Chat RaceFinder</h1>

      <div style={{ border: "1px solid #ccc", padding: 10, height: 200, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <p key={i}>{m}</p>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        style={{ padding: 5, marginTop: 10 }}
      />
      <button onClick={send} style={{ marginLeft: 10 }}>
        Invia
      </button>
    </main>
  );
}
