import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Marketplace() {
  const { user } = useContext(AuthContext);

  return (
    <div
      style={{
        padding: "50px",
        maxWidth: "900px",
        margin: "40px auto",
        background: "linear-gradient(135deg, #ffffff 0%, #f2f4f7 100%)",
        borderRadius: "18px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
        border: "1px solid #e6e9ef"
      }}
    >
      <h1
        style={{
          fontSize: "2.8rem",
          fontWeight: "800",
          color: "#222",
          marginBottom: "6px",
          textAlign: "center",
          letterSpacing: "-0.5px"
        }}
      >
        Bienvenido a CambialoPe
      </h1>
      <p
        style={{
          fontSize: "1.2rem",
          color: "#666",
          textAlign: "center",
          marginBottom: "40px",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          lineHeight: "1.55"
        }}
      >
        Intercambia objetos, gana monedas y participa en trueques.
      </p>

      {user && (
        <>
          <div
            style={{
              marginTop: "18px",
              display: "flex",
              justifyContent: "center"
            }}
          >
            <Link to="/create-object">
              <button
                style={{
                  width: "280px",
                  padding: "14px 20px",
                  fontSize: "1.05rem",
                  fontWeight: "700",
                  background: "linear-gradient(135deg, #4A90E2, #3576c9)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
                  letterSpacing: "0.3px"
                }}
                onMouseOver={e => {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
                }}
                onMouseOut={e => {
                  e.target.style.transform = "translateY(0px)";
                  e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
                }}
              >
                👉 Agregar Objeto
              </button>
            </Link>
          </div>
          <div
            style={{
              marginTop: "18px",
              display: "flex",
              justifyContent: "center"
            }}
          >
            <Link to="/my-objects">
              <button
                style={{
                  width: "280px",
                  padding: "14px 20px",
                  fontSize: "1.05rem",
                  fontWeight: "700",
                  background: "linear-gradient(135deg, #4A90E2, #3576c9)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
                  letterSpacing: "0.3px"
                }}
                onMouseOver={e => {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
                }}
                onMouseOut={e => {
                  e.target.style.transform = "translateY(0px)";
                  e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
                }}
              >
                📦 Mis Objetos
              </button>
            </Link>
          </div>
          <div
            style={{
              marginTop: "18px",
              display: "flex",
              justifyContent: "center"
            }}
          >
            <Link to="/discover">
              <button
                style={{
                  width: "280px",
                  padding: "14px 20px",
                  fontSize: "1.05rem",
                  fontWeight: "700",
                  background: "linear-gradient(135deg, #4A90E2, #3576c9)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
                  letterSpacing: "0.3px"
                }}
                onMouseOver={e => {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
                }}
                onMouseOut={e => {
                  e.target.style.transform = "translateY(0px)";
                  e.target.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
                }}
              >
                🔍 Descubrir
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}