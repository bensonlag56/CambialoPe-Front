import { useState, useContext } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function CreateObject() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState("");
  const [fotos, setFotos] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nav = useNavigate();
  const { refreshUser } = useContext(AuthContext);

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

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("descripcion", descripcion);
      formData.append("categoria", categoria);
      formData.append("estado", estado);

      fotos.forEach((file) => {
        formData.append("fotos", file);
      });

      await api.post("/objects", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      await refreshUser(); // Actualizar saldo
      alert("Objeto creado correctamente.");
      nav("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error creando objeto");
    } finally {
      setIsSubmitting(false);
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
        disabled={isSubmitting}
        style={{
          width: "100%",
          padding: "14px 20px",
          background: isSubmitting ? "#ccc" : "linear-gradient(135deg, #4A90E2, #3576c9)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontWeight: "700",
          cursor: isSubmitting ? "not-allowed" : "pointer",
          fontSize: "1.05rem",
          transition: "all 0.25s ease",
          boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
          letterSpacing: "0.3px",
          marginTop: "15px"
        }}
        onMouseOver={(e) => {
          if (!isSubmitting) {
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
          }
        }}
        onMouseOut={(e) => {
          if (!isSubmitting) {
            e.target.style.transform = "translateY(0px)";
            e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
          }
        }}
      >
        {isSubmitting ? "Creando..." : "Crear Objeto (20 coins)"}
      </button>
    </div>
  );
}