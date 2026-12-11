import { useEffect, useState } from "react";
import { SesionCtx } from "./sesionContexto.js";
import { EVENTO_SESION_EXPIRADA } from "../api/cliente.js";
import {
  actualizarUsuarioGuardado,
  borrarSesion,
  guardarSesion,
  obtenerToken,
  obtenerUsuarioGuardado,
} from "../api/almacenSesion.js";
import { login, obtenerPerfil, registrar as registrarEnApi } from "../services/authService.js";
import { obtenerMensajeError } from "../services/errores.js";

export function SesionProvider({ children }) {
  // Estado: quién está logueado. Parte con lo guardado en el navegador...
  const [usuario, setUsuario] = useState(() => obtenerUsuarioGuardado());
  // ...pero si hay token, lo confirmamos con el backend antes de confiar en el rol.
  const [verificando, setVerificando] = useState(() => obtenerToken() !== null);

  // Al abrir la app: GET /api/auth/yo. Si alguien editó el rol en localStorage,
  // aquí se corrige con el dato real del backend. Si el token no sirve, se cierra la sesión.
  useEffect(() => {
    if (!obtenerToken()) return undefined;
    let vigente = true;

    obtenerPerfil()
      .then((perfil) => {
        if (!vigente) return;
        actualizarUsuarioGuardado(perfil);
        setUsuario(perfil);
      })
      .catch(() => {
        if (!vigente) return;
        borrarSesion();
        setUsuario(null);
      })
      .finally(() => {
        if (vigente) setVerificando(false);
      });

    return () => {
      vigente = false;
    };
  }, []);

  // Si el interceptor de Axios detecta que el token venció (401), cerramos la sesión en la interfaz.
  useEffect(() => {
    function alExpirar() {
      setUsuario(null);
    }
    window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar);
  }, []);

  async function iniciarSesion(correo, password) {
    try {
      const respuesta = await login(correo, password);
      guardarSesion(respuesta.token, respuesta.usuario);
      setUsuario(respuesta.usuario);
      return { ok: true, usuario: respuesta.usuario };
    } catch (error) {
      return { ok: false, error: obtenerMensajeError(error, "No se pudo iniciar sesión.") };
    }
  }

  // Registrar NO inicia sesión: después se redirige a /login.
  async function registrar(datos) {
    try {
      const nuevo = await registrarEnApi(datos);
      return { ok: true, usuario: nuevo };
    } catch (error) {
      return { ok: false, error: obtenerMensajeError(error, "No se pudo crear la cuenta.") };
    }
  }

  function cerrarSesion() {
    borrarSesion();
    setUsuario(null);
  }

  const valor = { usuario, verificando, iniciarSesion, registrar, cerrarSesion };

  return <SesionCtx.Provider value={valor}>{children}</SesionCtx.Provider>;
}
