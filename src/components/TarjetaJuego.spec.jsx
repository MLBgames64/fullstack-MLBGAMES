import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TarjetaJuego from "./TarjetaJuego.jsx";
import { CarritoCtx } from "../context/carritoContexto.js";

// Renderiza la tarjeta con un carrito FALSO: solo nos interesa saber si se llamó a "agregar".
function renderizarTarjeta(juego, agregar = jest.fn()) {
  render(
    <MemoryRouter>
      <CarritoCtx.Provider value={{ agregar }}>
        <TarjetaJuego juego={juego} />
      </CarritoCtx.Provider>
    </MemoryRouter>
  );
  return agregar;
}

const juegoEnOferta = {
  id: 2,
  nombre: "Red Dead Redemption 2",
  precio: 39990,
  precioOferta: 29990,
  imagen: "/img/RDR2.jpg",
  categoria: "Aventura",
  stock: 8,
};

describe("TarjetaJuego", () => {
  it("muestra nombre, precio de oferta, descuento y agrega 1 unidad al carrito", () => {
    const agregar = renderizarTarjeta(juegoEnOferta);

    expect(screen.getByText("Red Dead Redemption 2")).not.toBeNull();
    expect(screen.getByText("$29.990")).not.toBeNull();
    expect(screen.getByText("-25%")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Añadir al carrito" }));
    expect(agregar).toHaveBeenCalledWith(juegoEnOferta, 1);
    expect(screen.getByRole("button", { name: "¡Agregado!" })).not.toBeNull();
  });

  it("deshabilita el botón cuando no hay stock", () => {
    renderizarTarjeta({ ...juegoEnOferta, stock: 0 });

    expect(screen.getByRole("button", { name: "Sin stock" }).disabled).toBe(true);
  });
});
