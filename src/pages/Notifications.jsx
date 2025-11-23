import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Notifications() {
  const [tradeRequests, setTradeRequests] = useState([]);
  const [normalNotes, setNormalNotes] = useState([]);

  const loadNotifications = async () => {
    try {
      // Trueques recibidos
      const resTradesReceived = await api.get("/trade/received");
      const tradesReceived = resTradesReceived.data
        .map(t => ({
          id: t.id,
          mensaje: `Nueva propuesta de trueque para '${t.objeto_solicitado.titulo}' de ${t.usuario_origen.nombre}`,
          tradeId: t.id,
          estado: t.estado,
          objeto_solicitado: t.objeto_solicitado,
          objeto_ofrecido: t.objeto_ofrecido,
          usuario_origen: t.usuario_origen,
          tipo: "recibido"
        }));

      // Trueques enviados
      const resTradesSent = await api.get("/trade/sent");
      const tradesSent = resTradesSent.data
        .map(t => ({
          id: t.id,
          mensaje: `Propuesta enviada para '${t.objeto_solicitado.titulo}' a ${t.usuario_destino.nombre}`,
          tradeId: t.id,
          estado: t.estado,
          objeto_solicitado: t.objeto_solicitado,
          objeto_ofrecido: t.objeto_ofrecido,
          usuario_destino: t.usuario_destino,
          tipo: "enviado"
        }));

      // Unir ambas listas
      const allTrades = [...tradesReceived, ...tradesSent];
      setTradeRequests(allTrades);

      // Notificaciones normales
      const resNotes = await api.get("/notifications");
      setNormalNotes(resNotes.data);
    } catch (err) {
      console.error("Error cargando notificaciones:", err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`);
      setNormalNotes(prev =>
        prev.map(n => (n.id === id ? { ...n, leida: true } : n))
      );
    } catch (err) {
      console.error("Error marcando como leído:", err);
    }
  };

  const acceptTrade = async (tradeId) => {
    try {
      await api.post(`/trade/${tradeId}/accept`);
      setTradeRequests(prev =>
        prev.map(t => t.tradeId === tradeId ? { ...t, estado: "aceptado" } : t)
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error al aceptar trueque");
    }
  };

  const rejectTrade = async (tradeId) => {
    try {
      await api.post(`/trade/${tradeId}/reject`);
      setTradeRequests(prev =>
        prev.map(t => t.tradeId === tradeId ? { ...t, estado: "rechazado" } : t)
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error al rechazar trueque");
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>🔔 Notificaciones</h1>

      <h2>Solicitudes de Trueque</h2>
      {tradeRequests.length === 0 && <p>No tienes solicitudes de trueque.</p>}
      {tradeRequests.map(t => (
        <div
          key={t.id}
          style={{
            border: "1px solid #ccc",
            padding: 15,
            borderRadius: 8,
            marginTop: 15,
            background: "#e8f0ff"
          }}
        >
          <p style={{ margin: 0 }}>{t.mensaje}</p>
          {t.tipo === "recibido" && t.estado === "pendiente" && (
            <div style={{ marginTop: 10 }}>
              <button onClick={() => acceptTrade(t.tradeId)}>✅ Aceptar</button>
              <button style={{ marginLeft: 10 }} onClick={() => rejectTrade(t.tradeId)}>❌ Rechazar</button>
            </div>
          )}
          {(t.tipo === "recibido" || t.tipo === "enviado") && t.estado === "aceptado" && (
            <Link to={`/trades/${t.tradeId}`}>
              <button style={{ marginTop: 10 }}>💬 Abrir Chat</button>
            </Link>
          )}
          {t.tipo === "enviado" && t.estado === "rechazado" && (
            <p style={{ marginTop: 10, fontWeight: "bold" }}>❌ Propuesta rechazada</p>
          )}
        </div>
      ))}

      <h2>Otras Notificaciones</h2>
      {normalNotes.length === 0 && <p>No tienes notificaciones adicionales.</p>}
      {normalNotes.map(n => (
        <div
          key={n.id}
          style={{
            border: "1px solid #ccc",
            padding: 15,
            borderRadius: 8,
            marginTop: 15,
            background: n.leida ? "#f7f7f7" : "#e8f0ff"
          }}
        >
          <p style={{ margin: 0 }}>{n.mensaje}</p>
          <small>{new Date(n.fecha).toLocaleString()}</small>
          {!n.leida && (
            <button
              style={{ marginTop: 10 }}
              onClick={() => markAsRead(n.id)}
            >
              Marcar como leída
            </button>
          )}
        </div>
      ))}
    </div>
  );
}