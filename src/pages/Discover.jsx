import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Discover() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadObjects = async () => {
      try {
        const res = await api.get("/objects");
        const filtered = res.data.items.filter(it => !user || it.usuario_id !== user.id);
        setItems(filtered);
      } catch (err) {
        console.error(err);
      }
    };
    loadObjects();
  }, []);

  const requestTrade = async (objId) => {
    try {
      const res = await api.post("/trade/propose", {
        objeto_solicitado_id: objId
      });
      alert("Propuesta de trueque enviada correctamente.");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error al enviar propuesta de trueque");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🔍 Descubrir Objetos</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 20,
          marginTop: 20
        }}
      >
        {items.map((o) => (
          <div
            key={o.id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              borderRadius: 8
            }}
          >
            {o.fotos && o.fotos.length > 0 && (
              <img
                src={`http://127.0.0.1:5001${o.fotos[0]}`}
                alt="foto"
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 6,
                  marginBottom: 10
                }}
              />
            )}

            <h3>{o.titulo}</h3>
            <p>{o.descripcion}</p>
            <p><b>Categoría:</b> {o.categoria}</p>
            <p><b>Estado:</b> {o.estado}</p>

            <Link to={`/objects/${o.id}`}>
              <button style={{ marginTop: 10 }}>Ver detalle</button>
            </Link>

            {user && user.id !== o.usuario_id && (
              <button
                style={{ marginTop: 10, marginLeft: 10 }}
                onClick={() => requestTrade(o.id)}
              >
                🔄 Solicitar Trueque
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}