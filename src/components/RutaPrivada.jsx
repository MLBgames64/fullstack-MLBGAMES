import { Navigate, useLocation } from "react-router-dom";
import PantallaVerificando from "./PantallaVerificando.jsx";
import { useSesion } from "../context/useSesion.js";

// Guardia de rutas: solo deja pasar a un usuario con sesión iniciada (cualquier rol).
// Si no hay sesión, lo manda a /login y guarda a dónde quería ir para volver después.
export default function RutaPrivada({ children }) {
  const { usuario, verificando } = useSesion();
  const location = useLocation();

  if (verificando) return <PantallaVerificando />;

  if (!usuario) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ desde: location.pathname, mensaje: "Debes iniciar sesión para continuar." }}
      />
    );
  }

  return children;
}
