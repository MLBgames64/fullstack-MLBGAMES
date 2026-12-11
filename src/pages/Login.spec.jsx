import { fireEvent, screen, waitFor } from "@testing-library/react";
import { Route } from "react-router-dom";
import Login from "./Login.jsx";
import { renderizarConSesion } from "../test/renderizarConSesion.jsx";

const rutasDestino = [
  <Route key="admin" path="/admin" element={<p>Panel admin</p>} />,
  <Route key="home" path="/" element={<p>Inicio tienda</p>} />,
];

function escribir(id, valor) {
  fireEvent.change(document.querySelector(`#${id}`), { target: { value: valor } });
}

describe("Login", () => {
  it("con campos vacíos muestra los errores y NO llama a la API", () => {
    const iniciarSesion = jest.fn();
    const { container } = renderizarConSesion(<Login />, { sesion: { iniciarSesion }, ruta: "/login" });

    fireEvent.submit(container.querySelector("form"));

    expect(screen.getByText("El correo es obligatorio.")).not.toBeNull();
    expect(screen.getByText("La contraseña es obligatoria.")).not.toBeNull();
    expect(iniciarSesion).not.toHaveBeenCalled();
  });

  it("con credenciales de admin correctas entra al panel", async () => {
    const iniciarSesion = jest.fn().mockResolvedValue({ ok: true, usuario: { id: 1, rol: "admin" } });
    const { container } = renderizarConSesion(<Login />, { sesion: { iniciarSesion }, ruta: "/login", rutas: rutasDestino });

    escribir("correo", "admin@duocuc.cl");
    escribir("password", "Admin123!");
    fireEvent.submit(container.querySelector("form"));

    expect(iniciarSesion).toHaveBeenCalledWith("admin@duocuc.cl", "Admin123!");
    await waitFor(() => expect(screen.getByText("Panel admin")).not.toBeNull());
  });

  it("si la API rechaza las credenciales muestra el mensaje del backend", async () => {
    const iniciarSesion = jest.fn().mockResolvedValue({ ok: false, error: "Correo o contraseña incorrectos." });
    const { container } = renderizarConSesion(<Login />, { sesion: { iniciarSesion }, ruta: "/login" });

    escribir("correo", "cliente@duocuc.cl");
    escribir("password", "malaClave1");
    fireEvent.submit(container.querySelector("form"));

    await waitFor(() => expect(screen.getByText("Correo o contraseña incorrectos.")).not.toBeNull());
  });
});
