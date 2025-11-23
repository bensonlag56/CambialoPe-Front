import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const nav = useNavigate();

  const handleRegister = async () => {
    try {
      const r = await api.post("/register", {
        nombre,
        email,
        password,
      });

      alert("Usuario registrado correctamente. Ahora inicia sesión.");
      nav("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Error al registrar usuario");
    }
  };

  return (
    <div
      style={{
        padding: "50px",
        maxWidth: "420px",
        margin: "80px auto",
        background: "linear-gradient(135deg, #ffffff, #f4f6f9)",
        borderRadius: "16px",
        boxShadow: "0 8px 22px rgba(0,0,0,0.12)",
        border: "1px solid #e6e9ef",
        textAlign: "center"
      }}
    >
      <h1
        style={{
          fontSize: "2.2rem",
          fontWeight: "800",
          color: "#222",
          marginBottom: "25px",
          letterSpacing: "-0.5px"
        }}
      >
        Crear cuenta
      </h1>

      <input
        placeholder="Nombre"
        onChange={(e) => setNombre(e.target.value)}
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
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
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
        placeholder="Contraseña"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "14px 16px",
          marginBottom: "25px",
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

      <button
        onClick={handleRegister}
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
          letterSpacing: "0.3px"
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
        Registrarse
      </button>
    </div>
  );
}