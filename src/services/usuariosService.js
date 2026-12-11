import cliente from "../api/cliente.js";

// GET /api/usuarios  (solo admin). La API nunca devuelve las contraseñas.
export async function listarUsuarios() {
  const respuesta = await cliente.get("/usuarios");
  return respuesta.data;
}
