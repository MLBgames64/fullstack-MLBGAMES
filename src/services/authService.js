import cliente from "../api/cliente.js";

// POST /api/auth/login -> { token, usuario }
export async function login(correo, password) {
  const respuesta = await cliente.post("/auth/login", { correo, password });
  return respuesta.data;
}

// POST /api/auth/registro -> usuario creado (sin contraseña)
export async function registrar(datos) {
  const respuesta = await cliente.post("/auth/registro", datos);
  return respuesta.data;
}

// GET /api/auth/yo -> el usuario dueño del token (sirve para revalidar la sesión al recargar)
export async function obtenerPerfil() {
  const respuesta = await cliente.get("/auth/yo");
  return respuesta.data;
}
