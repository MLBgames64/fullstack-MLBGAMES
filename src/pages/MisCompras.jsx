import { Link } from "react-router-dom";
import { Accordion, Badge, Button, Container } from "react-bootstrap";
import DatosOrden from "../components/DatosOrden.jsx";
import EstadoCarga from "../components/EstadoCarga.jsx";
import ResumenCarrito from "../components/ResumenCarrito.jsx";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { listarMisOrdenes } from "../services/ordenesService.js";
import { formatearPrecio } from "../utils/formatearPrecio.js";

// Historial de compras del usuario con sesión: GET /api/ordenes/mias (ruta protegida).
export default function MisCompras() {
  const { datos: ordenes, cargando, error } = useDatosApi(listarMisOrdenes);

  return (
    <Container className="py-4">
      <h1 className="mb-4">Mis compras</h1>
      <EstadoCarga cargando={cargando} error={error} texto="Cargando tus compras..." />

      {!cargando && !error && (ordenes ?? []).length === 0 && (
        <div className="text-center">
          <p className="text-secondary">Todavía no tienes compras.</p>
          <Button as={Link} to="/productos" variant="primary">
            Ir a productos
          </Button>
        </div>
      )}

      {!cargando && !error && (ordenes ?? []).length > 0 && (
        <Accordion>
          {ordenes.map((orden) => (
            <Accordion.Item eventKey={String(orden.id)} key={orden.id}>
              <Accordion.Header>
                <span className="me-2">{orden.numero}</span>
                <span className="text-secondary me-2">{new Date(orden.fecha).toLocaleDateString("es-CL")}</span>
                <Badge bg={orden.estado === "pagada" ? "success" : "danger"} className="me-2">
                  {orden.estado}
                </Badge>
                <span>{formatearPrecio(orden.total)}</span>
              </Accordion.Header>
              <Accordion.Body>
                <DatosOrden orden={orden} />
                <ResumenCarrito items={orden.items} total={orden.total} etiquetaTotal="Total" />
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      )}
    </Container>
  );
}
