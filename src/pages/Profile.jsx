import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: 30 }}>
      <h1>Mi Perfil</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}