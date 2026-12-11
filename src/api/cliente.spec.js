import { EVENTO_SESION_EXPIRADA, agregarToken, manejarErrorRespuesta } from "./cliente.js";
import { guardarSesion, obtenerToken } from "./almacenSesion.js";

describe("cliente Axios (interceptores)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("agrega el header Authorization con el token cuando hay sesión", () => {
    guardarSesion("token-de-prueba", { id: 1, nombre: "Admin", rol: "admin" });

    const config = agregarToken({ headers: {} });

    expect(config.headers.Authorization).toBe("Bearer token-de-prueba");
  });

  it("no agrega Authorization cuando no hay sesión", () => {
    const config = agregarToken({ headers: {} });

    expect(config.headers.Authorization).toBeUndefined();
  });

  it("si el backend responde 401 a una petición con token, borra la sesión y avisa a la app", async () => {
    guardarSesion("token-vencido", { id: 1 });
    const escuchar = jest.fn();
    window.addEventListener(EVENTO_SESION_EXPIRADA, escuchar);

    const error = { config: { headers: { Authorization: "Bearer token-vencido" } }, response: { status: 401 } };
    await expect(manejarErrorRespuesta(error)).rejects.toBe(error);

    expect(obtenerToken()).toBeNull();
    expect(escuchar).toHaveBeenCalledTimes(1);
    window.removeEventListener(EVENTO_SESION_EXPIRADA, escuchar);
  });

  it("un 403 (sin permisos) no cierra la sesión", async () => {
    guardarSesion("token-cliente", { id: 2 });

    const error = { config: { headers: { Authorization: "Bearer token-cliente" } }, response: { status: 403 } };
    await expect(manejarErrorRespuesta(error)).rejects.toBe(error);

    expect(obtenerToken()).toBe("token-cliente");
  });
});
