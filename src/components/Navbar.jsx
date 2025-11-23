import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{
      padding: 20,
      borderBottom: "1px solid #ccc",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <Link to="/" style={{ textDecoration: "none", fontSize: 20 }}>
        CambialoPe
      </Link>

      <div>
        {user ? (
          <>
            <span style={{ marginRight: 10 }}>
              Hola, <strong>{user.nombre}</strong>
            </span>

            <Link to="/profile" style={{ marginRight: 10 }}>
              Perfil
            </Link>

            <button onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: 10 }}>Iniciar sesión</Link>
            <Link to="/register">Registrarse</Link>
          </>
        )}
      </div>
    </div>
  );
}