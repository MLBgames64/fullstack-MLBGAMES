import { validarCorreo, validarNombre, validarObligatorio, validarPassword } from "./validaciones.js";

describe("validaciones de formularios", () => {
  it("validarObligatorio concuerda el mensaje con el artículo de la etiqueta", () => {
    expect(validarObligatorio("", "El nombre")).toBe("El nombre es obligatorio.");
    expect(validarObligatorio("   ", "La contraseña")).toBe("La contraseña es obligatoria.");
    expect(validarObligatorio("", "Los apellidos")).toBe("Los apellidos son obligatorios.");
    expect(validarObligatorio("Bastián", "El nombre")).toBe("");
  });

  it("validarNombre exige al menos 2 caracteres", () => {
    expect(validarNombre("B")).toBe("El nombre debe tener al menos 2 caracteres.");
    expect(validarNombre("Luis")).toBe("");
  });

  it("validarCorreo rechaza un correo con formato inválido", () => {
    expect(validarCorreo("martin.duocuc.cl")).toBe("El correo no tiene un formato válido.");
  });

  it("validarCorreo solo acepta los dominios permitidos", () => {
    expect(validarCorreo("martin@hotmail.com")).toContain("Solo se permiten correos");
    expect(validarCorreo("martin@duocuc.cl")).toBe("");
    expect(validarCorreo("  MARTIN@GMAIL.COM ")).toBe("");
  });

  it("validarPassword exige 8 caracteres como mínimo", () => {
    expect(validarPassword("abc123")).toBe("La contraseña debe tener al menos 8 caracteres.");
  });

  it("validarPassword exige al menos una letra y un número", () => {
    expect(validarPassword("solamenteletras")).toBe("La contraseña debe incluir al menos una letra y un número.");
    expect(validarPassword("12345678")).toBe("La contraseña debe incluir al menos una letra y un número.");
    expect(validarPassword("Clave2026")).toBe("");
  });
});
