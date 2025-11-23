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
      // Intentar gastar 10 coins antes de crear el objeto
      await api.post("/coins/spend", { amount: 10 }, {
        headers: {
          "Content-Type": "application/json"
        }
      });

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

      alert("Objeto creado correctamente y 10 coins gastadas.");
      nav("/");
    } catch (err) {
      console.error(err);
      if (err.response?.data?.msg === "No tienes suficientes coins") {
        alert("No tienes suficientes coins para crear el objeto.");
      } else {
        alert(err.response?.data?.msg || "Error creando objeto");
      }
    }
  };

  return (
    <div
      style={{
        padding: "50px",
        maxWidth: "500px",
        margin: "60px auto",
        background: "linear-gradient(135deg, #ffffff, #f4f6f9)",
        borderRadius: "18px",
        boxShadow: "0 8px 22px rgba(0,0,0,0.12)",
        border: "1px solid #e6e9ef",
        textAlign: "center"
      }}
    >
      <h1
        style={{
          fontSize: "2rem",
          fontWeight: "800",
          color: "#222",
          marginBottom: "25px",
          letterSpacing: "-0.4px"
        }}
      >
        Crear Objeto
      </h1>

      <input
        placeholder="Título"
        onChange={(e) => setTitulo(e.target.value)}
        style={{
          width: "100%",
          padding: "14px 16px",
          marginBottom: "18px",
          borderRadius: "10px",
          border: "1px solid #d4d7dd",
          fontSize: "1rem",
          outline: "none",
          transition: "0.25s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "block"
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #4A90E2")}
        onBlur={(e) => (e.target.style.border = "1px solid #d4d7dd")}
      />

      <textarea
        placeholder="Descripción"
        onChange={(e) => setDescripcion(e.target.value)}
        style={{
          width: "100%",
          height: "110px",
          padding: "14px 16px",
          marginBottom: "18px",
          borderRadius: "10px",
          border: "1px solid #d4d7dd",
          fontSize: "1rem",
          outline: "none",
          transition: "0.25s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "block",
          resize: "none"
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #4A90E2")}
        onBlur={(e) => (e.target.style.border = "1px solid #d4d7dd")}
      />

      <input
        placeholder="Categoría (Ropa, Electrodomésticos, Decoración)"
        onChange={(e) => setCategoria(e.target.value)}
        style={{
          width: "100%",
          padding: "14px 16px",
          marginBottom: "18px",
          borderRadius: "10px",
          border: "1px solid #d4d7dd",
          fontSize: "1rem",
          outline: "none",
          transition: "0.25s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "block"
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #4A90E2")}
        onBlur={(e) => (e.target.style.border = "1px solid #d4d7dd")}
      />

      <input
        placeholder="Estado (Nuevo, Semi-nuevo, Usado)"
        onChange={(e) => setEstado(e.target.value)}
        style={{
          width: "100%",
          padding: "14px 16px",
          marginBottom: "18px",
          borderRadius: "10px",
          border: "1px solid #d4d7dd",
          fontSize: "1rem",
          outline: "none",
          transition: "0.25s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "block"
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #4A90E2")}
        onBlur={(e) => (e.target.style.border = "1px solid #d4d7dd")}
      />

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        style={{
          display: "block",
          marginBottom: "18px",
          padding: "10px 0",
          cursor: "pointer"
        }}
      />

      {fotos.length > 0 &&
        fotos.map((f, i) => (
          <p key={i}>📸 {f.name}</p>
        ))
      }

      <button
        onClick={createObject}
        style={{
          width: "100%",
          padding: "14px 20px",
          background: "linear-gradient(135deg, #4A90E2, #3576c9)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontWeight: "700",
          cursor: "pointer",
          fontSize: "1.05rem",
          transition: "all 0.25s ease",
          boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
          letterSpacing: "0.3px",
          marginTop: "15px"
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "translateY(-3px)";
          e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "translateY(0px)";
          e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
        }}
      >
        Crear Objeto (10 coins)
      </button>
    </div>
  );
}