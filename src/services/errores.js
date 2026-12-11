// Convierte un error de Axios en un mensaje para mostrarle al usuario.
// - Si el backend respondió, usa el "mensaje" del JSON de error de Spring.
// - Si no hubo respuesta, la API está apagada o no se pudo conectar.
export function obtenerMensajeError(error, porDefecto = "Ocurrió un error inesperado. Intenta nuevamente.") {
  if (error?.response) {
    return error.response.data?.mensaje ?? porDefecto;
  }
  if (error?.request) {
    return "No se pudo conectar con el servidor. Revisa que la API de Spring Boot esté corriendo.";
  }
  return porDefecto;
}

// Errores por campo que manda el backend cuando falla una validación (@Valid):
// { precio: "El precio debe ser mayor que 0.", ... }
export function obtenerErroresDeCampos(error) {
  return error?.response?.data?.errores ?? {};
}
