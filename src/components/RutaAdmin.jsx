import { Navigate, useLocation } from "react-router-dom";
import PantallaVerificando from "./PantallaVerificando.jsx";
import { useSesion } from "../context/useSesion.js";

// Guardia de rutas del panel: solo deja pasar a un usuario con sesión y rol "admin".
// - Sin sesión            -> /login
// - Con sesión de cliente -> / (no tiene permiso)
// Esto protege la INTERFAZ. La protección real de los datos la hace Spring Security en el backend.
export default function RutaAdmin({ children }) {
  const { usuario, verificando } = useSesion();
  const location = useLocation();

  // Mientras el backend confirma el rol, no mostramos nada del panel.
  if (verificando) return <PantallaVerificando />;

  if (!usuario) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ desde: location.pathname, mensaje: "Inicia sesión como administrador para entrar al panel." }}
      />
    );
  }

  if (usuario.rol !== "admin") {
    return <Navigate to="/" replace state={{ aviso: "No tienes permisos para entrar al panel de administración." }} />;
  }

  return children;
}
