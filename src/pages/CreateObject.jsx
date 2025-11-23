import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateObject() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState("");
  const [fotos, setFotos] = useState([]);

  const nav = useNavigate();

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFotos(selected);
  };

  const createObject = async () => {
    if (!titulo || !categoria || !estado) {
      alert("Título, categoría y estado son obligatorios.");
      return;
    }

    if (fotos.length < 1) {
      alert("Debes subir al menos 1 foto.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("descripcion", descripcion);
      formData.append("categoria", categoria);
      formData.append("estado", estado);

      fotos.forEach((file) => {
        formData.append("fotos", file);
      });

      const res = await api.post("/objects", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Objeto creado correctamente.");
      nav("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error creando objeto");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Crear Objeto</h1>

      <input
        placeholder="Título"
        onChange={(e) => setTitulo(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <textarea
        placeholder="Descripción"
        onChange={(e) => setDescripcion(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "300px", height: "80px" }}
      />

      <input
        placeholder="Categoría (Ropa, Electrodomésticos, Decoración)"
        onChange={(e) => setCategoria(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <input
        placeholder="Estado (Nuevo, Semi-nuevo, Usado)"
        onChange={(e) => setEstado(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        style={{ display: "block", marginBottom: 10 }}
      />

      {fotos.length > 0 &&
        fotos.map((f, i) => (
          <p key={i}>📸 {f.name}</p>
        ))
      }

      <button onClick={createObject}>Crear Objeto</button>
    </div>
  );
}