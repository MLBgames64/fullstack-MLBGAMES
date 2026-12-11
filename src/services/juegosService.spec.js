import cliente from "../api/cliente.js";
import {
  actualizarJuego,
  crearJuego,
  eliminarJuego,
  listarCriticos,
  listarJuegos,
  obtenerJuego,
} from "./juegosService.js";

// MOCK de Axios: reemplazamos el cliente por funciones falsas.
// Así probamos que cada función llama al endpoint correcto SIN necesitar el backend encendido.
jest.mock("../api/cliente.js", () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() },
}));

const juegoPrueba = { id: 3, nombre: "Elden Ring", precio: 45000, precioOferta: null, stock: 3 };

describe("juegosService (peticiones Axios a /api/juegos)", () => {
  it("listarJuegos hace GET /juegos y devuelve la lista que responde la API", async () => {
    cliente.get.mockResolvedValue({ data: [juegoPrueba] });

    const juegos = await listarJuegos();

    expect(cliente.get).toHaveBeenCalledWith("/juegos");
    expect(juegos).toEqual([juegoPrueba]);
  });

  it("obtenerJuego pide el juego por su id en la URL", async () => {
    cliente.get.mockResolvedValue({ data: juegoPrueba });

    const juego = await obtenerJuego(3);

    expect(cliente.get).toHaveBeenCalledWith("/juegos/3");
    expect(juego.nombre).toBe("Elden Ring");
  });

  it("listarCriticos manda el límite de stock como parámetro de la URL", async () => {
    cliente.get.mockResolvedValue({ data: [] });

    await listarCriticos(5);

    expect(cliente.get).toHaveBeenCalledWith("/juegos/criticos", { params: { limite: 5 } });
  });

  it("crearJuego hace POST /juegos con los datos del formulario", async () => {
    const nuevo = { nombre: "Zelda", precio: 50000 };
    cliente.post.mockResolvedValue({ data: { id: 7, ...nuevo } });

    const creado = await crearJuego(nuevo);

    expect(cliente.post).toHaveBeenCalledWith("/juegos", nuevo);
    expect(creado.id).toBe(7);
  });

  it("actualizarJuego hace PUT /juegos/:id con los cambios", async () => {
    cliente.put.mockResolvedValue({ data: { ...juegoPrueba, precio: 39990 } });

    const actualizado = await actualizarJuego(3, { ...juegoPrueba, precio: 39990 });

    expect(cliente.put).toHaveBeenCalledWith("/juegos/3", { ...juegoPrueba, precio: 39990 });
    expect(actualizado.precio).toBe(39990);
  });

  it("eliminarJuego hace DELETE /juegos/:id", async () => {
    cliente.delete.mockResolvedValue({ status: 204 });

    await eliminarJuego(3);

    expect(cliente.delete).toHaveBeenCalledWith("/juegos/3");
  });

  it("si la API responde con error, la promesa se rechaza para que la página lo muestre", async () => {
    const error = { response: { status: 403, data: { mensaje: "No tienes permisos" } } };
    cliente.delete.mockRejectedValue(error);

    await expect(eliminarJuego(3)).rejects.toBe(error);
  });
});
