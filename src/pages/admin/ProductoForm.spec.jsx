import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render } from "@testing-library/react";
import ProductoForm from "./ProductoForm.jsx";
import { actualizarJuego, crearJuego, listarCategorias, obtenerJuego } from "../../services/juegosService.js";

jest.mock("../../services/juegosService.js", () => ({
  obtenerJuego: jest.fn(),
  listarCategorias: jest.fn(),
  crearJuego: jest.fn(),
  actualizarJuego: jest.fn(),
}));

// Renderiza el formulario dentro de las rutas reales del admin, para que useParams funcione.
function renderizarFormulario(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/admin/productos/nuevo" element={<ProductoForm />} />
        <Route path="/admin/productos/:id/editar" element={<ProductoForm />} />
        <Route path="/admin/productos" element={<p>Lista de productos</p>} />
      </Routes>
    </MemoryRouter>
  );
}

function escribir(container, id, valor) {
  fireEvent.change(container.querySelector(`#${id}`), { target: { value: valor } });
}

describe("ProductoForm", () => {
  beforeEach(() => {
    listarCategorias.mockResolvedValue(["Acción", "RPG"]);
  });

  it("cambia su estado al escribir y con datos inválidos muestra errores SIN llamar a la API", async () => {
    const { container } = renderizarFormulario("/admin/productos/nuevo");
    await waitFor(() => expect(container.querySelector("form")).not.toBeNull());
    const campoNombre = container.querySelector("#nombre");

    // 1) Al inicio no hay ningún mensaje de error
    expect(container.querySelectorAll(".invalid-feedback").length).toBe(0);

    // 2) Estado: al escribir, el valor queda guardado en el estado del formulario
    escribir(container, "nombre", "Zelda");
    expect(campoNombre.value).toBe("Zelda");

    // 3) Al enviar con campos vacíos aparecen los errores (todos menos el nombre)
    fireEvent.submit(container.querySelector("form"));
    expect(container.querySelectorAll(".invalid-feedback").length).toBe(5);
    expect(container.querySelector("#precio").classList.contains("is-invalid")).toBe(true);
    expect(campoNombre.classList.contains("is-invalid")).toBe(false);

    // 4) Con datos inválidos NO se hace el POST
    expect(crearJuego).not.toHaveBeenCalled();
  });

  it("con datos válidos hace POST con los números convertidos y vuelve a la lista", async () => {
    crearJuego.mockResolvedValue({ id: 7 });
    const { container } = renderizarFormulario("/admin/productos/nuevo");
    await waitFor(() => expect(container.querySelector("form")).not.toBeNull());

    escribir(container, "nombre", "Zelda");
    escribir(container, "precio", "50000");
    escribir(container, "stock", "4");
    escribir(container, "categoria", "Aventura");
    escribir(container, "imagen", "/img/zelda.jpg");
    escribir(container, "descripcion", "Aventura en Hyrule");
    fireEvent.submit(container.querySelector("form"));

    await waitFor(() => expect(screen.getByText("Lista de productos")).not.toBeNull());
    expect(crearJuego).toHaveBeenCalledWith({
      nombre: "Zelda",
      precio: 50000,
      precioOferta: null,
      stock: 4,
      categoria: "Aventura",
      imagen: "/img/zelda.jpg",
      descripcion: "Aventura en Hyrule",
    });
  });

  it("en modo edición carga el juego desde la API y hace PUT al guardar", async () => {
    obtenerJuego.mockResolvedValue({ id: 3, nombre: "Elden Ring", precio: 45000, precioOferta: null, stock: 3, categoria: "RPG", imagen: "/img/EldenRing.jpg", descripcion: "RPG" });
    actualizarJuego.mockResolvedValue({});
    const { container } = renderizarFormulario("/admin/productos/3/editar");

    await waitFor(() => expect(container.querySelector("#nombre").value).toBe("Elden Ring"));
    expect(obtenerJuego).toHaveBeenCalledWith("3");

    escribir(container, "stock", "10");
    fireEvent.submit(container.querySelector("form"));

    await waitFor(() => expect(actualizarJuego).toHaveBeenCalledTimes(1));
    expect(actualizarJuego.mock.calls[0][0]).toBe("3");
    expect(actualizarJuego.mock.calls[0][1].stock).toBe(10);
  });
});
