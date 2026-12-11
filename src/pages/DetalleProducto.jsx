import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Button, ButtonGroup, Col, Container, Image, Row } from "react-bootstrap";
import EstadoCarga from "../components/EstadoCarga.jsx";
import PrecioJuego from "../components/PrecioJuego.jsx";
import { useCarrito } from "../context/useCarrito.js";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { obtenerJuego } from "../services/juegosService.js";

export default function DetalleProducto() {
  // Ruta dinámica /productos/:id -> useParams entrega el id de la URL
  const { id } = useParams();
  const { datos: juego, cargando, error, noEncontrado } = useDatosApi(() => obtenerJuego(id), [id]);
  const { agregar } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState("");

  if (cargando) {
    return (
      <Container className="py-4">
        <EstadoCarga cargando texto="Cargando juego..." />
      </Container>
    );
  }

  if (noEncontrado || (!juego && !error)) {
    return (
      <Container className="py-4">
        <h1>Juego no encontrado</h1>
        <p>El producto que buscas no existe o fue eliminado.</p>
        <Button as={Link} to="/productos" variant="primary">
          Volver a productos
        </Button>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <EstadoCarga error={error} />
      </Container>
    );
  }

  const sinStock = juego.stock === 0;

  function disminuir() {
    setCantidad((actual) => Math.max(1, actual - 1));
  }

  function aumentar() {
    setCantidad((actual) => Math.min(juego.stock, actual + 1));
  }

  function agregarAlCarrito() {
    agregar(juego, cantidad);
    setMensaje(`Agregaste ${cantidad} × ${juego.nombre} al carrito.`);
  }

  return (
    <Container as="article" className="py-4">
      <Button as={Link} to="/productos" variant="outline-light" size="sm" className="mb-4">
        &larr; Volver a productos
      </Button>

      <Row className="g-4">
        <Col xs={12} md={5}>
          <Image src={juego.imagen} alt={juego.nombre} fluid rounded style={{ width: "100%", maxHeight: "420px", objectFit: "cover" }} />
        </Col>

        <Col xs={12} md={7}>
          <Badge bg="secondary" className="mb-2">
            {juego.categoria}
          </Badge>
          <h1>{juego.nombre}</h1>
          <p className="lead">{juego.descripcion}</p>

          <p className="fs-4 mb-1">
            <PrecioJuego juego={juego} />
          </p>

          <p className={sinStock ? "text-danger" : "text-secondary"}>
            {sinStock ? "Sin stock disponible" : `Stock disponible: ${juego.stock}`}
          </p>

          {mensaje && (
            <Alert variant="success" onClose={() => setMensaje("")} dismissible>
              {mensaje} <Link to="/carrito">Ver carrito</Link>
            </Alert>
          )}

          {!sinStock && (
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <ButtonGroup aria-label="Cantidad">
                <Button variant="outline-light" onClick={disminuir} aria-label="Disminuir cantidad">
                  -
                </Button>
                <Button variant="dark" disabled>
                  {cantidad}
                </Button>
                <Button variant="outline-light" onClick={aumentar} aria-label="Aumentar cantidad">
                  +
                </Button>
              </ButtonGroup>

              <Button variant="primary" onClick={agregarAlCarrito}>
                Añadir al carrito
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
