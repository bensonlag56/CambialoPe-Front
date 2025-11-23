import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Marketplace() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: 30 }}>
      <h1>Bienvenido a CambialoPe </h1>
      <p>Intercambia objetos, gana monedas y participa en trueques y subastas.</p>

      {user && (
        <>
          <div style={{ marginTop: 20 }}>
            <Link to="/create-object">
              <button>➕ Agregar Objeto</button>
            </Link>
          </div>
          <div style={{ marginTop: 10 }}>
            <Link to="/my-objects">
              <button>📦 Mis Objetos</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}