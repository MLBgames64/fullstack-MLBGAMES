import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import CampoFormulario from "../components/CampoFormulario.jsx";
import { useSesion } from "../context/useSesion.js";
import { validarCorreo, validarObligatorio } from "../utils/validaciones.js";

export default function Login() {
  const { iniciarSesion } = useSesion();
  const navigate = useNavigate();
  const location = useLocation();

  // Mensaje que llega al redirigir (desde Registro o desde una ruta protegida).
  const mensajeInfo = location.state?.mensaje ?? "";
  // Ruta a la que quería entrar antes de que le pidiéramos iniciar sesión.
  const destino = location.state?.desde;

  const [valores, setValores] = useState({ correo: "", password: "" });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setValores({ ...valores, [name]: value });
    if (errores[name]) setErrores({ ...errores, [name]: "" });
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral("");

    // 1) Validación en el navegador (antes de llamar a la API)
    const nuevosErrores = {
      correo: validarCorreo(valores.correo),
      // En login solo exigimos que no esté vacía (la regla de fuerza es del registro).
      password: validarObligatorio(valores.password, "La contraseña"),
    };
    setErrores(nuevosErrores);
    if (nuevosErrores.correo || nuevosErrores.password) return;

    // 2) POST /api/auth/login
    setEnviando(true);
    const resultado = await iniciarSesion(valores.correo, valores.password);
    setEnviando(false);

    if (!resultado.ok) {
      setErrorGeneral(resultado.error);
      return;
    }

    // 3) Si venía de una ruta protegida vuelve ahí; si no: admin al panel, cliente a la tienda.
    navigate(destino ?? (resultado.usuario.rol === "admin" ? "/admin" : "/"), { replace: true });
  }

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={5}>
          <Card bg="dark" text="light" border="secondary">
            <Card.Body className="p-4">
              <h1 className="h3 mb-4">Iniciar sesión</h1>

              {mensajeInfo && <Alert variant="info">{mensajeInfo}</Alert>}
              {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

              {/* noValidate: desactiva la validación del navegador para usar la nuestra en JS */}
              <Form onSubmit={manejarEnvio} noValidate>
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
                  autoComplete="current-password"
                />
                <div className="d-grid mt-2">
                  <Button type="submit" variant="primary" disabled={enviando}>
                    {enviando ? "Entrando..." : "Entrar"}
                  </Button>
                </div>
              </Form>

              <p className="mt-3 mb-0 text-secondary">
                ¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
