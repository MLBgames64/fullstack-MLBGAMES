import {
  agregarItem,
  calcularCantidadTotal,
  calcularTotal,
  cambiarCantidadItem,
  guardarCarrito,
  leerCarrito,
  quitarItem,
} from "./carritoLogica.js";
import { simularLocalStorage } from "../test/localStorageFalso.js";

const godOfWar = { id: 4, nombre: "God of War", imagen: "/img/GodOfWar.jpg", precio: 29990, precioOferta: null, stock: 15 };
const rdr2 = { id: 2, nombre: "Red Dead Redemption 2", imagen: "/img/RDR2.jpg", precio: 39990, precioOferta: 29990, stock: 2 };

describe("carritoLogica (funciones puras del carrito)", () => {
  it("agrega un juego nuevo usando el precio de oferta si existe y guarda su stock", () => {
    const items = agregarItem([], rdr2, 1);

    expect(items).toEqual([
      { id: 2, nombre: "Red Dead Redemption 2", imagen: "/img/RDR2.jpg", precio: 29990, cantidad: 1, stock: 2 },
    ]);
  });

  it("si el juego ya estaba, suma la cantidad sin superar el stock", () => {
    let items = agregarItem([], rdr2, 1);
    items = agregarItem(items, rdr2, 5);

    expect(items.length).toBe(1);
    expect(items[0].cantidad).toBe(2); // stock de RDR2 = 2
  });

  it("no modifica la lista original (inmutabilidad)", () => {
    const original = agregarItem([], godOfWar, 1);
    const nueva = agregarItem(original, godOfWar, 1);

    expect(original[0].cantidad).toBe(1);
    expect(nueva[0].cantidad).toBe(2);
  });

  it("cambiar la cantidad a 0 quita el juego del carrito", () => {
    const items = agregarItem([], godOfWar, 3);

    expect(cambiarCantidadItem(items, 4, 0)).toEqual([]);
    expect(quitarItem(items, 4)).toEqual([]);
  });

  it("calcula el total a pagar y la cantidad de unidades", () => {
    let items = agregarItem([], godOfWar, 2); // 2 x 29.990
    items = agregarItem(items, rdr2, 1); // 1 x 29.990 (oferta)

    expect(calcularTotal(items)).toBe(89970);
    expect(calcularCantidadTotal(items)).toBe(3);
  });

  it("guarda un carrito distinto para cada usuario en localStorage", () => {
    const almacen = simularLocalStorage();

    guardarCarrito([{ id: 4, cantidad: 1 }], 7);

    expect(almacen.mlbgames_carrito_7).toBe(JSON.stringify([{ id: 4, cantidad: 1 }]));
    expect(leerCarrito(7)).toEqual([{ id: 4, cantidad: 1 }]);
    expect(leerCarrito("invitado")).toEqual([]);
  });
});
