import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function MyObjects() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchObjects = async () => {
      try {
        const res = await api.get("/objects");
        const myItems = res.data.items.filter((o) => o.usuario_id === user.id);
        setItems(myItems);
      } catch (err) {
        console.error(err);
      }
    };

    fetchObjects();
  }, [user]);

  return (
    <div style={{ padding: 30 }}>
      <h1>Mis Objetos</h1>

      {items.length === 0 && <p>No tienes objetos aún.</p>}

      {items.map((o) => (
        <div
          key={o.id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginBottom: 15,
            width: 300
          }}
        >
          {o.fotos && o.fotos.length > 0 && (
            <img
              src={`http://127.0.0.1:5001${o.fotos[0]}`}
              alt="foto"
              style={{ width: "100%", height: 150, objectFit: "cover" }}
            />
          )}
          <h3>{o.titulo}</h3>
          <p>{o.descripcion}</p>
          <p><b>Categoría:</b> {o.categoria}</p>
          <p><b>Estado:</b> {o.estado}</p>

          <Link to={`/objects/${o.id}`}>
            <button style={{ marginTop: 10 }}>Ver detalle</button>
          </Link>
          <button
            style={{ marginTop: 10, marginLeft: 10 }}
            onClick={async () => {
              if (!confirm("¿Seguro que deseas eliminar este objeto?")) return;
              try {
                await api.delete(`/objects/${o.id}`);
                setItems((prev) => prev.filter((x) => x.id !== o.id));
              } catch (err) {
                console.error(err);
                alert(err.response?.data?.msg || "Error al eliminar objeto");
              }
            }}
          >
            🗑️ Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}