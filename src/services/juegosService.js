import cliente from "../api/cliente.js";

// Servicio de juegos: una función por cada endpoint de /api/juegos.
// Las páginas no usan Axios directamente; llaman a estas funciones.

// GET /api/juegos
export async function listarJuegos() {
  const respuesta = await cliente.get("/juegos");
  return respuesta.data;
}

// GET /api/juegos/:id
export async function obtenerJuego(id) {
  const respuesta = await cliente.get(`/juegos/${id}`);
  return respuesta.data;
}

// GET /api/juegos/ofertas
export async function listarOfertas() {
  const respuesta = await cliente.get("/juegos/ofertas");
  return respuesta.data;
}

// GET /api/juegos/categorias
export async function listarCategorias() {
  const respuesta = await cliente.get("/juegos/categorias");
  return respuesta.data;
}

// GET /api/juegos/criticos?limite=5  (solo admin)
export async function listarCriticos(limite = 5) {
  const respuesta = await cliente.get("/juegos/criticos", { params: { limite } });
  return respuesta.data;
}

// POST /api/juegos  (solo admin)
export async function crearJuego(juego) {
  const respuesta = await cliente.post("/juegos", juego);
  return respuesta.data;
}

// PUT /api/juegos/:id  (solo admin)
export async function actualizarJuego(id, juego) {
  const respuesta = await cliente.put(`/juegos/${id}`, juego);
  return respuesta.data;
}

// DELETE /api/juegos/:id  (solo admin)
export async function eliminarJuego(id) {
  await cliente.delete(`/juegos/${id}`);
}
