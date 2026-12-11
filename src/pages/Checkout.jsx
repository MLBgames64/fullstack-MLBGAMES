import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Badge, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import CampoFormulario from "../components/CampoFormulario.jsx";
import CampoSelect from "../components/CampoSelect.jsx";
import CampoTextarea from "../components/CampoTextarea.jsx";
import ResumenCarrito from "../components/ResumenCarrito.jsx";
import { useCarrito } from "../context/useCarrito.js";
import { useSesion } from "../context/useSesion.js";
import { obtenerComunas, obtenerNombresRegiones } from "../data/regiones.js";
import { obtenerMensajeError } from "../services/errores.js";
import { crearOrden } from "../services/ordenesService.js";
import { formatearPrecio } from "../utils/formatearPrecio.js";
import { validarCorreo, validarNombre } from "../utils/validaciones.js";

function requerido(valor, mensaje) {
  return valor.trim() === "" ? mensaje : "";
}

// Devuelve { campo: mensajeDeError } para los campos obligatorios.
function validarFormulario(v) {
  return {
    nombre: validarNombre(v.nombre),
    apellidos: requerido(v.apellidos, "Los apellidos son obligatorios."),
    correo: validarCorreo(v.correo),
    calle: requerido(v.calle, "La calle es obligatoria."),
    region: requerido(v.region, "Selecciona una región."),
    comuna: requerido(v.comuna, "Selecciona una comuna."),
  };
}

export default function Checkout() {
  const { items, total, vaciar } = useCarrito();
  const { usuario } = useSesion();
  const navigate = useNavigate();

  // Si hay sesión iniciada, los datos del cliente se rellenan solos.
  const [valores, setValores] = useState(() => ({
    nombre: usuario?.nombre ?? "",
    apellidos: usuario?.apellidos ?? "",
    correo: usuario?.correo ?? "",
    calle: "",
    departamento: "",
    region: "",
    comuna: "",
    indicaciones: "",
  }));
  const [errores, setErrores] = useState({});
  const [simularError, setSimularError] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Las comunas disponibles se CALCULAN a partir de la región elegida (no son estado).
  const comunas = obtenerComunas(valores.region);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    // Si cambia la región, la comuna elegida ya no sirve: se limpia.
    const nuevos =
      name === "region" ? { ...valores, region: value, comuna: "" } : { ...valores, [name]: value };
    setValores(nuevos);
    if (errores[name]) setErrores({ ...errores, [name]: "" });
  }

  async function manejarPago(evento) {
    evento.preventDefault();
    setErrorGeneral("");

    const nuevosErrores = validarFormulario(valores);
    setErrores(nuevosErrores);
    if (Object.values(nuevosErrores).some(Boolean)) return;

    // El pago es SIMULADO: el checkbox decide si sale bien o mal.
    // Al backend solo mandamos id y cantidad de cada juego: el precio lo pone el servidor.
    setEnviando(true);
    try {
      const orden = await crearOrden({
        cliente: {
          nombre: valores.nombre.trim(),
          apellidos: valores.apellidos.trim(),
          correo: valores.correo.trim(),
        },
        direccion: {
          calle: valores.calle.trim(),
          departamento: valores.departamento.trim(),
          region: valores.region,
          comuna: valores.comuna,
          indicaciones: valores.indicaciones.trim(),
        },
        items: items.map((item) => ({ juegoId: item.id, cantidad: item.cantidad })),
        simularError,
      });

      if (orden.estado === "pagada") {
        vaciar(); // compra exitosa: el carrito se vacía
        navigate("/pago-correcto", { state: { orden } });
      } else {
        navigate("/pago-error", { state: { orden } }); // compra fallida: el carrito se conserva
      }
    } catch (error) {
      // Ej: el backend responde 400 porque ya no queda stock suficiente.
      setErrorGeneral(obtenerMensajeError(error, "No se pudo procesar la compra."));
    } finally {
      setEnviando(false);
    }
  }

  if (items.length === 0) {
    return (
      <Container className="py-4 text-center">
        <h1 className="mb-3">Checkout</h1>
        <p className="text-secondary">No tienes productos en el carrito.</p>
        <Button as={Link} to="/productos" variant="primary">
          Ir a productos
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} lg={10} xl={8}>
          <Card bg="dark" text="light" border="secondary">
            <Card.Body className="p-4">
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-start gap-2 mb-3">
                <div>
                  <h1 className="h3 mb-1">Carrito de compra</h1>
                  <p className="text-secondary mb-0">Completa la siguiente información</p>
                </div>
                <Badge bg="primary" className="fs-6 align-self-start">
                  Total a pagar: {formatearPrecio(total)}
                </Badge>
              </div>

              <ResumenCarrito items={items} total={total} />

              {errorGeneral && (
                <Alert variant="danger" className="mt-3">
                  {errorGeneral}
                </Alert>
              )}

              <Form onSubmit={manejarPago} noValidate className="mt-4">
                <h2 className="h5">Información del cliente</h2>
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
                />

                <h2 className="h5 mt-3">Dirección de entrega de los productos</h2>
                <Row>
                  <Col xs={12} md={8}>
                    <CampoFormulario
                      id="calle"
                      etiqueta="Calle"
                      valor={valores.calle}
                      onChange={manejarCambio}
                      error={errores.calle}
                      obligatorio
                      autoComplete="address-line1"
                      placeholder="Ej: Av. Providencia 1234"
                    />
                  </Col>
                  <Col xs={12} md={4}>
                    <CampoFormulario
                      id="departamento"
                      etiqueta="Departamento (opcional)"
                      valor={valores.departamento}
                      onChange={manejarCambio}
                      autoComplete="address-line2"
                      placeholder="Ej: 603"
                    />
                  </Col>
                </Row>
                <Row>
                  <Col xs={12} md={6}>
                    <CampoSelect
                      id="region"
                      etiqueta="Región"
                      valor={valores.region}
                      onChange={manejarCambio}
                      opciones={obtenerNombresRegiones()}
                      placeholder="Selecciona una región"
                      error={errores.region}
                      obligatorio
                      autoComplete="address-level1"
                    />
                  </Col>
                  <Col xs={12} md={6}>
                    <CampoSelect
                      id="comuna"
                      etiqueta="Comuna"
                      valor={valores.comuna}
                      onChange={manejarCambio}
                      opciones={comunas}
                      placeholder="Selecciona una comuna"
                      error={errores.comuna}
                      obligatorio
                      deshabilitado={comunas.length === 0}
                      autoComplete="address-level2"
                    />
                  </Col>
                </Row>
                <CampoTextarea
                  id="indicaciones"
                  etiqueta="Indicaciones para la entrega (opcional)"
                  valor={valores.indicaciones}
                  onChange={manejarCambio}
                  filas={3}
                  maxLength={300}
                  placeholder="Ej: Entre calles, color del edificio, no tiene timbre."
                />

                <Form.Check
                  className="mb-3"
                  type="checkbox"
                  id="simularError"
                  label="Simular error de pago (modo demo)"
                  checked={simularError}
                  onChange={(e) => setSimularError(e.target.checked)}
                />

                <div className="d-grid d-md-flex justify-content-md-end">
                  <Button type="submit" variant="success" disabled={enviando}>
                    {enviando ? "Procesando pago..." : `Pagar ahora ${formatearPrecio(total)}`}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
