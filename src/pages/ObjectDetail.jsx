import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ObjectDetail() {
  const { id } = useParams();
  const [objeto, setObjeto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadObject = async () => {
      try {
        const res = await api.get(`/objects/${id}`);
        setObjeto(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadObject();
  }, [id]);

  if (loading) return <p style={{ padding: 20 }}>Cargando...</p>;
  if (!objeto) return <p style={{ padding: 20 }}>Objeto no encontrado.</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>{objeto.titulo}</h1>

      {objeto.fotos && objeto.fotos.length > 0 && (
        <img
          src={`http://127.0.0.1:5001${objeto.fotos[0]}`}
          alt="foto"
          style={{
            width: 300,
            height: 300,
            objectFit: "cover",
            borderRadius: 8,
            marginBottom: 20
          }}
        />
      )}

      <p><b>Descripción:</b> {objeto.descripcion}</p>
      <p><b>Categoría:</b> {objeto.categoria}</p>
      <p><b>Estado:</b> {objeto.estado}</p>

      <h3>Propietario</h3>
      <p><b>Nombre:</b> {objeto.usuario.nombre}</p>
      <p><b>Ciudad:</b> {objeto.usuario.ciudad}</p>
      <p><b>Email:</b> {objeto.usuario.email}</p>

    </div>
  );
}