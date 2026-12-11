// Dónde guarda el navegador la sesión: el token JWT y los datos básicos del usuario.
// OJO: lo guardado acá NO da permisos por sí solo. Cada petición protegida la valida
// el backend con la firma del token; si alguien edita estos valores a mano, la API lo rechaza.
const CLAVE_TOKEN = "mlbgames_token";
const CLAVE_USUARIO = "mlbgames_sesion";

export function guardarSesion(token, usuario) {
  try {
    localStorage.setItem(CLAVE_TOKEN, token);
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
  } catch (error) {
    console.error("No se pudo guardar la sesión", error);
  }
}

export function actualizarUsuarioGuardado(usuario) {
  try {
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
  } catch (error) {
    console.error("No se pudo actualizar la sesión", error);
  }
}

export function obtenerToken() {
  try {
    return localStorage.getItem(CLAVE_TOKEN);
  } catch {
    return null;
  }
}

export function obtenerUsuarioGuardado() {
  try {
    const guardado = localStorage.getItem(CLAVE_USUARIO);
    return guardado && obtenerToken() ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

export function borrarSesion() {
  try {
    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_USUARIO);
  } catch (error) {
    console.error("No se pudo cerrar la sesión", error);
  }
}
