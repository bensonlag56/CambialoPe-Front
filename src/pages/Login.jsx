import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      await login(email, password);
      nav("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Error al iniciar sesión");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Iniciar sesión</h1>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      /><br/><br/>
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}