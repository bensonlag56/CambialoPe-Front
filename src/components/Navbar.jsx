
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{
      padding: "18px 32px",
      background: "rgba(255, 255, 255, 0.85)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid #e5e8ef",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <Link
        to="/"
        style={{
          textDecoration: "none",
          fontSize: "1.6rem",
          fontWeight: "800",
          color: "#2a2a2a",
          letterSpacing: "-0.5px"
        }}
      >
        CambialoPe
      </Link>

      <div>
        {user ? (
          <>
            <span
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#555"
              }}
            >
              Hola, <strong>{user.nombre}</strong> | 💰 {user.coins}
            </span>
            <Link
              to="/auctions"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              🏷️ Subastas
            </Link>
            <Link
              to="/profile"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              Perfil
            </Link>
            <Link
              to="/notifications"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              🔔 Notificaciones
            </Link>
            <button
              onClick={logout}
              style={{
                padding: "8px 16px",
                background: "linear-gradient(135deg, #ff5a5a, #e04646)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.25s ease",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
              }}
              onMouseOver={e => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
              }}
              onMouseOut={e => {
                e.target.style.transform = "translateY(0px)";
                e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
              }}
            >
              Salir
            </button>
          </>
        ) : (
          <>
            <Link
              to="/auctions"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              🏷️ Subastas
            </Link>
            <Link
              to="/login"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              Iniciar sesión
            </Link>
            <Link
              to="/register"
              style={{
                marginRight: "16px",
                fontSize: "1rem",
                color: "#4A90E2",
                textDecoration: "none",
                fontWeight: "600",
                transition: "0.25s"
              }}
              onMouseOver={e => (e.target.style.color = "#3576c9")}
              onMouseOut={e => (e.target.style.color = "#4A90E2")}
            >
              Registrarse
            </Link>
          </>
        )}
      </div>
    </div>
  );
}