import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import CampoFormulario from "../components/CampoFormulario.jsx";
import { useSesion } from "../context/useSesion.js";
import {
  validarCorreo,
  validarNombre,
  validarObligatorio,
  validarPassword,
} from "../utils/validaciones.js";

const VALORES_INICIALES = {
  nombre: "",
  apellidos: "",
  correo: "",
  password: "",
  confirmar: "",
};

// Devuelve el mensaje de error de UN campo ("" si está bien).
function validarCampo(campo, valor, valores) {
  switch (campo) {
    case "nombre":
      return validarNombre(valor);
    case "apellidos":
      return validarObligatorio(valor, "Los apellidos");
    case "correo":
      return validarCorreo(valor);
    case "password":
      return validarPassword(valor);
    case "confirmar":
      return (
        validarObligatorio(valor, "La confirmación") ||
        (valor !== valores.password ? "Las contraseñas no coinciden." : "")
      );
    default:
      return "";
  }
}

export default function Registro() {
  const { registrar } = useSesion();
  const navigate = useNavigate();

  // Estado del formulario: lo que el usuario escribe, los errores y el error general.
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    const nuevos = { ...valores, [name]: value };
    setValores(nuevos);

    // Si ese campo ya tenía error, lo revalidamos mientras el usuario corrige.
    if (errores[name]) {
      setErrores({ ...errores, [name]: validarCampo(name, value, nuevos) });
    }
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral("");

    const nuevosErrores = {};
    for (const campo of Object.keys(VALORES_INICIALES)) {
      const mensaje = validarCampo(campo, valores[campo], valores);
      if (mensaje) nuevosErrores[campo] = mensaje;
    }
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    // POST /api/auth/registro (el backend vuelve a validar y guarda la contraseña con BCrypt)
    setEnviando(true);
    const resultado = await registrar({
      nombre: valores.nombre.trim(),
      apellidos: valores.apellidos.trim(),
      correo: valores.correo.trim(),
      password: valores.password,
    });
    setEnviando(false);

    if (!resultado.ok) {
      setErrorGeneral(resultado.error);
      return;
    }

    // Registro OK: vamos al login con un mensaje de éxito.
    navigate("/login", {
      state: { mensaje: "Cuenta creada con éxito. Ahora puedes iniciar sesión." },
    });
  }

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={6}>
          <Card bg="dark" text="light" border="secondary">
            <Card.Body className="p-4">
              <h1 className="h3 mb-4">Crear cuenta</h1>

              {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

              <Form onSubmit={manejarEnvio} noValidate>
                <Row>
                  <Col xs={12} md={6}>
                    <CampoFormulario
                      id="nombre"
                      etiqueta="Nombre"
                      valor={valores.nombre}
                      onChange={manejarCambio}
                      error={errores.nombre}
                      obligatorio
                      autoComplete="given-name"
                      placeholder="Ej: Bastián"
                    />
                  </Col>
                  <Col xs={12} md={6}>
                    <CampoFormulario
                      id="apellidos"
                      etiqueta="Apellidos"
                      valor={valores.apellidos}
                      onChange={manejarCambio}
                      error={errores.apellidos}
                      obligatorio
                      autoComplete="family-name"
                      placeholder="Ej: Henríquez"
                    />
                  </Col>
                </Row>

                <CampoFormulario
                  id="correo"
                  etiqueta="Correo"
                  tipo="email"
                  valor={valores.correo}
                  onChange={manejarCambio}
                  error={errores.correo}
                  obligatorio
                  autoComplete="email"
                  placeholder="tucorreo@duocuc.cl"
                />

                <CampoFormulario
                  id="password"
                  etiqueta="Contraseña"
                  tipo="password"
                  valor={valores.password}
                  onChange={manejarCambio}
                  error={errores.password}
                  obligatorio
                  autoComplete="new-password"
                  placeholder="Mínimo 8 caracteres, con letras y números"
                />

                <CampoFormulario
                  id="confirmar"
                  etiqueta="Confirmar contraseña"
                  tipo="password"
                  valor={valores.confirmar}
                  onChange={manejarCambio}
                  error={errores.confirmar}
                  obligatorio
                  autoComplete="new-password"
                />

                <div className="d-grid mt-2">
                  <Button type="submit" variant="primary" disabled={enviando}>
                    {enviando ? "Creando cuenta..." : "Crear cuenta"}
                  </Button>
                </div>
              </Form>

              <p className="mt-3 mb-0 text-secondary">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
