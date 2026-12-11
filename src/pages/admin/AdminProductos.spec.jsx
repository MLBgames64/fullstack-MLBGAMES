import { fireEvent, screen, waitFor } from "@testing-library/react";
import AdminProductos from "./AdminProductos.jsx";
import { renderizar } from "../../test/renderizar.jsx";
import { eliminarJuego, listarCriticos, listarJuegos } from "../../services/juegosService.js";

// MOCK del servicio: la tabla se prueba con datos falsos, sin backend.
jest.mock("../../services/juegosService.js", () => ({
  listarJuegos: jest.fn(),
  listarCriticos: jest.fn(),
  eliminarJuego: jest.fn(),
}));

const juegosFalsos = [
  { id: 1, nombre: "Juego Uno", precio: 10000, precioOferta: null, imagen: "/img/a.jpg", categoria: "Acción", stock: 10, descripcion: "A" },
  { id: 2, nombre: "Juego Dos", precio: 20000, precioOferta: 15000, imagen: "/img/b.jpg", categoria: "RPG", stock: 2, descripcion: "B" },
  { id: 3, nombre: "Juego Tres", precio: 30000, precioOferta: null, imagen: "/img/c.jpg", categoria: "Aventura", stock: 7, descripcion: "C" },
];

describe("AdminProductos", () => {
  it("pide los juegos a la API y dibuja una fila por cada uno (marcando los críticos)", async () => {
    listarJuegos.mockResolvedValue(juegosFalsos);

    const { container } = renderizar(<AdminProductos />, { ruta: "/admin/productos" });

    // Al principio se ve el spinner; cuando responde la API aparece la tabla
    expect(screen.getByText("Cargando productos...")).not.toBeNull();
    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(3));

    expect(listarJuegos).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("Juego Uno");
    expect(container.textContent).toContain("Juego Tres");
    expect(screen.getAllByText("Crítico").length).toBe(1); // solo "Juego Dos" tiene stock <= 5
  });

  it("el switch de críticos llama al endpoint /juegos/criticos", async () => {
    listarJuegos.mockResolvedValue(juegosFalsos);
    listarCriticos.mockResolvedValue([juegosFalsos[1]]);
    const { container } = renderizar(<AdminProductos />, { ruta: "/admin/productos" });
    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(3));

    fireEvent.click(screen.getByLabelText(/Ver solo productos críticos/));

    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(1));
    expect(listarCriticos).toHaveBeenCalledWith(5);
  });

  it("al confirmar eliminar llama a DELETE y vuelve a cargar la lista", async () => {
    listarJuegos.mockResolvedValueOnce(juegosFalsos).mockResolvedValueOnce(juegosFalsos.slice(1));
    eliminarJuego.mockResolvedValue();
    jest.spyOn(window, "confirm").mockReturnValue(true);
    const { container } = renderizar(<AdminProductos />, { ruta: "/admin/productos" });
    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(3));

    fireEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);

    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(2));
    expect(eliminarJuego).toHaveBeenCalledWith(1);
    expect(screen.getByText('"Juego Uno" fue eliminado.')).not.toBeNull();
  });

  it("si la API rechaza el borrado (403) muestra el mensaje y no borra la fila", async () => {
    listarJuegos.mockResolvedValue(juegosFalsos);
    eliminarJuego.mockRejectedValue({ response: { status: 403, data: { mensaje: "No tienes permisos para realizar esta acción." } } });
    jest.spyOn(window, "confirm").mockReturnValue(true);
    const { container } = renderizar(<AdminProductos />, { ruta: "/admin/productos" });
    await waitFor(() => expect(container.querySelectorAll("tbody tr").length).toBe(3));

    fireEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);

    await waitFor(() => expect(screen.getByText("No tienes permisos para realizar esta acción.")).not.toBeNull());
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });
});
