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
    <div style={{ padding: 30 }}>
      <h1>Crear cuenta</h1>

      <input
        placeholder="Nombre"
        onChange={(e) => setNombre(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <input
        placeholder="Contraseña"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: 10 }}
      />

      <button onClick={handleRegister}>Registrarse</button>
    </div>
  );
}