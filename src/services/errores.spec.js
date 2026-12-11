import { obtenerErroresDeCampos, obtenerMensajeError } from "./errores.js";

describe("errores.js (mensajes de error de la API)", () => {
  it("usa el mensaje que manda el backend cuando hay respuesta", () => {
    const error = { response: { status: 409, data: { mensaje: "Ya existe una cuenta con ese correo." } } };
    expect(obtenerMensajeError(error)).toBe("Ya existe una cuenta con ese correo.");
  });

  it("avisa que no hay conexión cuando la API no respondió", () => {
    const error = { request: {} };
    expect(obtenerMensajeError(error)).toContain("No se pudo conectar con el servidor");
  });

  it("usa el mensaje por defecto si la respuesta no trae mensaje", () => {
    const error = { response: { status: 500, data: {} } };
    expect(obtenerMensajeError(error, "Falló la carga")).toBe("Falló la carga");
  });

  it("obtiene los errores por campo de una validación del backend", () => {
    const error = { response: { data: { errores: { precio: "El precio debe ser mayor que 0." } } } };
    expect(obtenerErroresDeCampos(error)).toEqual({ precio: "El precio debe ser mayor que 0." });
    expect(obtenerErroresDeCampos({})).toEqual({});
  });
});
