import { screen } from "@testing-library/react";
import { Route } from "react-router-dom";
import RutaAdmin from "./RutaAdmin.jsx";
import { renderizarConSesion } from "../test/renderizarConSesion.jsx";

// Rutas de destino para comprobar a dónde nos manda la guardia.
const rutasDestino = [
  <Route key="login" path="/login" element={<p>Pantalla de login</p>} />,
  <Route key="home" path="/" element={<p>Pantalla de inicio</p>} />,
];

function renderizarPanel(usuario, verificando = false) {
  return renderizarConSesion(
    <RutaAdmin>
      <p>Panel secreto</p>
    </RutaAdmin>,
    { sesion: { usuario, verificando }, ruta: "/admin", rutas: rutasDestino }
  );
}

describe("RutaAdmin (protección de rutas del panel)", () => {
  it("sin sesión redirige a /login", () => {
    renderizarPanel(null);

    expect(screen.getByText("Pantalla de login")).not.toBeNull();
    expect(screen.queryByText("Panel secreto")).toBeNull();
  });

  it("con sesión de cliente NO deja entrar y lo manda al inicio", () => {
    renderizarPanel({ id: 2, nombre: "Cliente", rol: "cliente" });

    expect(screen.getByText("Pantalla de inicio")).not.toBeNull();
    expect(screen.queryByText("Panel secreto")).toBeNull();
  });

  it("con sesión de admin muestra el panel", () => {
    renderizarPanel({ id: 1, nombre: "Admin", rol: "admin" });

    expect(screen.getByText("Panel secreto")).not.toBeNull();
  });

  it("mientras se verifica la sesión con el backend no muestra el panel", () => {
    renderizarPanel({ id: 1, nombre: "Admin", rol: "admin" }, true);

    expect(screen.getByText("Verificando sesión...")).not.toBeNull();
    expect(screen.queryByText("Panel secreto")).toBeNull();
  });
});
