import { fireEvent, waitFor } from "@testing-library/react";
import FormularioContacto from "./FormularioContacto.jsx";
import { renderizar } from "../test/renderizar.jsx";

describe("FormularioContacto", () => {
  it("con datos inválidos muestra errores y con datos válidos envía y muestra éxito", async () => {
    // MOCK: una función falsa que anota si la llamaron y con qué datos
    const enviar = jest.fn().mockResolvedValue({ id: 1 });
    const { container } = renderizar(<FormularioContacto onEnviar={enviar} />);
    const formulario = container.querySelector("form");

    // 1) Enviar vacío: aparecen los 3 errores, no hay éxito y NO se llamó a la API
    fireEvent.submit(formulario);
    expect(container.querySelectorAll(".invalid-feedback").length).toBe(3);
    expect(container.querySelector(".alert-success")).toBeNull();
    expect(enviar).not.toHaveBeenCalled();

    // 2) Escribir datos válidos y enviar: se llama con los datos limpios y aparece el éxito
    fireEvent.change(container.querySelector("#nombre"), { target: { value: "Luis Romero" } });
    fireEvent.change(container.querySelector("#correo"), { target: { value: "luis@duocuc.cl" } });
    fireEvent.change(container.querySelector("#mensaje"), { target: { value: "Hola, tengo una consulta." } });
    fireEvent.submit(formulario);

    await waitFor(() => expect(container.querySelector(".alert-success")).not.toBeNull());
    expect(container.querySelectorAll(".invalid-feedback").length).toBe(0);
    expect(enviar).toHaveBeenCalledTimes(1);
    expect(enviar).toHaveBeenCalledWith({
      nombre: "Luis Romero",
      correo: "luis@duocuc.cl",
      mensaje: "Hola, tengo una consulta.",
    });
  });

  it("si la API falla muestra un error y conserva lo escrito", async () => {
    const enviar = jest.fn().mockRejectedValue(new Error("sin conexión"));
    const { container } = renderizar(<FormularioContacto onEnviar={enviar} />);

    fireEvent.change(container.querySelector("#nombre"), { target: { value: "Luis Romero" } });
    fireEvent.change(container.querySelector("#correo"), { target: { value: "luis@duocuc.cl" } });
    fireEvent.change(container.querySelector("#mensaje"), { target: { value: "Hola" } });
    fireEvent.submit(container.querySelector("form"));

    await waitFor(() => expect(container.querySelector(".alert-danger")).not.toBeNull());
    expect(container.querySelector("#nombre").value).toBe("Luis Romero");
  });
});
