import { screen } from "@testing-library/react";
import Header from "./Header.jsx";
import { CarritoCtx } from "../context/carritoContexto.js";
import { renderizarConSesion } from "../test/renderizarConSesion.jsx";

function renderizarHeader(usuario) {
  return renderizarConSesion(
    <CarritoCtx.Provider value={{ cantidadTotal: 3 }}>
      <Header />
    </CarritoCtx.Provider>,
    { sesion: { usuario } }
  );
}

describe("Header (menú según la sesión y el rol)", () => {
  it("sin sesión muestra Iniciar sesión / Crear cuenta y la cantidad del carrito", () => {
    renderizarHeader(null);

    expect(screen.getByText("Iniciar sesión")).not.toBeNull();
    expect(screen.getByText("Crear cuenta")).not.toBeNull();
    expect(screen.getByText("3")).not.toBeNull();
    expect(screen.queryByText("Administración")).toBeNull();
  });

  it("un cliente NO ve el botón de Administración", () => {
    renderizarHeader({ id: 2, nombre: "Martín", rol: "cliente" });

    expect(screen.getByText("Hola, Martín")).not.toBeNull();
    expect(screen.queryByText("Administración")).toBeNull();
  });

  it("un admin ve el botón de Administración", () => {
    renderizarHeader({ id: 1, nombre: "Admin", rol: "admin" });

    expect(screen.getByText("Administración")).not.toBeNull();
  });
});
