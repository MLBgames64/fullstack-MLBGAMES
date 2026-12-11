import cliente from "../api/cliente.js";

// POST /api/ordenes  (requiere sesión)
// datos = { cliente, direccion, items: [{ juegoId, cantidad }], simularError }
export async function crearOrden(datos) {
  const respuesta = await cliente.post("/ordenes", datos);
  return respuesta.data;
}

// GET /api/ordenes/mias  (las compras del usuario con sesión)
export async function listarMisOrdenes() {
  const respuesta = await cliente.get("/ordenes/mias");
  return respuesta.data;
}

// GET /api/ordenes  (solo admin)
export async function listarOrdenes() {
  const respuesta = await cliente.get("/ordenes");
  return respuesta.data;
}
