import { calcularDescuento } from "./calcularDescuento.js";

describe("calcularDescuento", () => {
  it("calcula el porcentaje de descuento redondeado", () => {
    expect(calcularDescuento(39990, 29990)).toBe(25);
  });

  it("devuelve 0 si el juego no tiene oferta", () => {
    expect(calcularDescuento(19990, null)).toBe(0);
  });

  it("devuelve 0 si la oferta no es menor que el precio", () => {
    expect(calcularDescuento(10000, 12000)).toBe(0);
  });
});
