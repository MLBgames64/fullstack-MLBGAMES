import cliente from "../api/cliente.js";

// POST /api/contactos  (público)
export async function enviarMensajeContacto({ nombre, correo, mensaje }) {
  const respuesta = await cliente.post("/contactos", { nombre, correo, mensaje });
  return respuesta.data;
}
