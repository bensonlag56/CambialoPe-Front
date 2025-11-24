import React, { useEffect, useState, useRef, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Trades() {
  const { tradeId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [trade, setTrade] = useState(null);
  const messagesEndRef = useRef(null);

  const currentUserId = Number(localStorage.getItem("userId"));
  const { refreshUser } = useContext(AuthContext);

  const fetchTrade = async () => {
    try {
      const res = await api.get(`/trade/${tradeId}`);
      // Ensure usuario_origen_id and usuario_destino_id are numbers
      setTrade({
        ...res.data,
        usuario_origen_id: Number(res.data.usuario_origen_id),
        usuario_destino_id: Number(res.data.usuario_destino_id),
      });
    } catch (err) {
      console.error("Failed to fetch trade:", err);
    }
  };

  const fetchMessages = async () => {
    if (!trade) return;
    try {
      const res = await api.get(`/trade/${tradeId}/messages`);
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  useEffect(() => {
    fetchTrade();
  }, [tradeId]);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // poll every 3s
    return () => clearInterval(interval);
  }, [trade]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    try {
      await api.post(`/trade/${tradeId}/messages`, { mensaje: newMessage });
      setMessages((prev) => [...prev, { mensaje: newMessage, usuario_envia_id: currentUserId, timestamp: new Date().toISOString() }]);
      setNewMessage("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  const cancelTrade = async () => {
    if (!window.confirm("¿Seguro que quieres cancelar el trueque?")) return;
    try {
      await api.post(`/trade/${tradeId}/reject`);
      alert("Trueque cancelado");
    } catch (err) {
      console.error("Failed to cancel trade:", err);
    }
  };

  const acceptTrade = async () => {
    if (!window.confirm("¿Quieres aceptar el trueque?")) return;
    try {
      await api.post(`/trade/${tradeId}/accept`);
      alert("Trueque aceptado");
      await refreshUser(); // Actualizar saldo
      fetchTrade();
    } catch (err) {
      console.error("Failed to accept trade:", err);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", display: "flex", flexDirection: "column", height: "100vh" }}>
      <h1>Chat del Trueque</h1>
      <div
        style={{
          flexGrow: 1,
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: 10,
          marginBottom: 10,
          borderRadius: 4,
          backgroundColor: "#f9f9f9",
        }}
      >
        {messages.length === 0 && <p>No hay mensajes aún.</p>}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              marginBottom: 8,
              textAlign: msg.usuario_envia_id === currentUserId ? "right" : "left",
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: msg.usuario_envia_id === currentUserId ? "#dcf8c6" : "#fff",
                padding: "8px 12px",
                borderRadius: 16,
                maxWidth: "70%",
                wordWrap: "break-word",
              }}
            >
              {msg.mensaje}
            </div>
            <div style={{ fontSize: 10, color: "#666", marginTop: 2 }}>
              {new Date(msg.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: "flex", marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{ flexGrow: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button onClick={sendMessage} style={{ marginLeft: 8, padding: "8px 16px" }}>
          Enviar
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
        <button
          onClick={cancelTrade}
          style={{ backgroundColor: "#e74c3c", color: "white", padding: "10px 20px", border: "none", borderRadius: 4, cursor: "pointer" }}
        >
          Cancelar Trueque
        </button>
        <button
          onClick={acceptTrade}
          style={{ backgroundColor: "#2ecc71", color: "white", padding: "10px 20px", border: "none", borderRadius: 4, cursor: "pointer" }}
        >
          Aceptar Trueque
        </button>
      </div>
    </div>
  );
}