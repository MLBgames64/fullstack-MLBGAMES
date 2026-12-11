import axios from "axios";
import { borrarSesion, obtenerToken } from "./almacenSesion.js";

// Dirección base de la API REST de Spring Boot.
export const URL_API = "http://localhost:8080/api";

// Evento que se dispara cuando el backend rechaza el token (venció o fue alterado).
export const EVENTO_SESION_EXPIRADA = "mlbgames:sesion-expirada";

// Instancia de Axios con la configuración común. TODAS las peticiones del frontend salen por aquí.
const cliente = axios.create({
  baseURL: URL_API,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Interceptor de PETICIÓN: si hay sesión, agrega el header "Authorization: Bearer <token>".
// Así ningún servicio tiene que acordarse de mandar el token a mano.
export function agregarToken(config) {
  const token = obtenerToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}

// Interceptor de RESPUESTA: si una petición que llevaba token recibe 401,
// el token ya no sirve: se borra la sesión y se avisa a la app para que muestre el login.
export function manejarErrorRespuesta(error) {
  const llevabaToken = Boolean(error.config?.headers?.Authorization);
  if (error.response?.status === 401 && llevabaToken) {
    borrarSesion();
    window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA));
  }
  return Promise.reject(error);
}

cliente.interceptors.request.use(agregarToken);
cliente.interceptors.response.use((respuesta) => respuesta, manejarErrorRespuesta);

export default cliente;
