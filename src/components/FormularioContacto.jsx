import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { validarCorreo, validarObligatorio } from "../utils/validaciones.js";
import CampoFormulario from "./CampoFormulario.jsx";
import CampoTextarea from "./CampoTextarea.jsx";

const VALORES_VACIOS = { nombre: "", correo: "", mensaje: "" };

// Valida un campo: devuelve "" si está bien o el mensaje de error.
function validarCampo(nombre, valor) {
  if (nombre === "nombre") return validarObligatorio(valor, "El nombre");
  if (nombre === "correo") return validarCorreo(valor);
  return validarObligatorio(valor, "El mensaje");
}

// Formulario de contacto. Recibe por props la función onEnviar (async), que se llama
// solo cuando los datos son válidos (así se puede probar con un mock de Jest).
export default function FormularioContacto({ onEnviar }) {
  const [valores, setValores] = useState(VALORES_VACIOS);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");
  const [enviando, setEnviando] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setValores({ ...valores, [name]: value });
    setEnviado(false);
    // Validación en tiempo real, solo si el campo ya tenía un error.
    if (errores[name]) setErrores({ ...errores, [name]: validarCampo(name, value) });
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorEnvio("");

    const nuevosErrores = {
      nombre: validarCampo("nombre", valores.nombre),
      correo: validarCampo("correo", valores.correo),
      mensaje: validarCampo("mensaje", valores.mensaje),
    };
    setErrores(nuevosErrores);
    if (nuevosErrores.nombre || nuevosErrores.correo || nuevosErrores.mensaje) {
      setEnviado(false);
      return;
    }

    setEnviando(true);
    try {
      await onEnviar({
        nombre: valores.nombre.trim(),
        correo: valores.correo.trim(),
        mensaje: valores.mensaje.trim(),
      });
      setValores(VALORES_VACIOS);
      setEnviado(true);
    } catch {
      setErrorEnvio("No se pudo enviar el mensaje. Intenta nuevamente en unos minutos.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Form onSubmit={manejarEnvio} noValidate>
      {enviado && <Alert variant="success">Mensaje enviado correctamente. ¡Gracias por contactarnos!</Alert>}
      {errorEnvio && <Alert variant="danger">{errorEnvio}</Alert>}

      <CampoFormulario id="nombre" etiqueta="Nombre completo" valor={valores.nombre} onChange={manejarCambio} error={errores.nombre} obligatorio maxLength={100} autoComplete="name" placeholder="Tu nombre completo" />
      <CampoFormulario id="correo" etiqueta="Correo electrónico" tipo="email" valor={valores.correo} onChange={manejarCambio} error={errores.correo} obligatorio maxLength={100} autoComplete="email" placeholder="ejemplo@gmail.com" />
      <CampoTextarea id="mensaje" etiqueta="Comentario / Mensaje" valor={valores.mensaje} onChange={manejarCambio} error={errores.mensaje} obligatorio filas={5} maxLength={500} placeholder="Escribe tu mensaje aquí..." />

      <Button type="submit" variant="primary" disabled={enviando}>
        {enviando ? "Enviando..." : "Enviar mensaje"}
      </Button>
    </Form>
  );
}
