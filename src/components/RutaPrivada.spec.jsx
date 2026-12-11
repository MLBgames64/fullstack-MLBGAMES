import { screen } from "@testing-library/react";
import { Route, useLocation } from "react-router-dom";
import RutaPrivada from "./RutaPrivada.jsx";
import { renderizarConSesion } from "../test/renderizarConSesion.jsx";

// Página de login falsa que muestra a dónde quería ir el usuario (location.state.desde).
function LoginFalso() {
  const location = useLocation();
  return <p>Login (volver a {location.state?.desde})</p>;
}

describe("RutaPrivada (rutas que piden sesión)", () => {
  it("sin sesión manda a /login recordando la ruta que se quería visitar", () => {
    renderizarConSesion(
      <RutaPrivada>
        <p>Checkout</p>
      </RutaPrivada>,
      { ruta: "/checkout", rutas: <Route path="/login" element={<LoginFalso />} /> }
    );

    expect(screen.getByText("Login (volver a /checkout)")).not.toBeNull();
    expect(screen.queryByText("Checkout")).toBeNull();
  });

  it("con sesión (de cualquier rol) muestra el contenido", () => {
    renderizarConSesion(
      <RutaPrivada>
        <p>Checkout</p>
      </RutaPrivada>,
      { sesion: { usuario: { id: 2, rol: "cliente" } }, ruta: "/checkout" }
    );

    expect(screen.getByText("Checkout")).not.toBeNull();
  });
});
