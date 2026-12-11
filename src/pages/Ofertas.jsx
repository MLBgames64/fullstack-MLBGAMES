import { Col, Container, Row } from "react-bootstrap";
import EstadoCarga from "../components/EstadoCarga.jsx";
import TarjetaJuego from "../components/TarjetaJuego.jsx";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { listarOfertas } from "../services/juegosService.js";

export default function Ofertas() {
  // GET /api/juegos/ofertas (el backend filtra los que tienen precio de oferta)
  const { datos: ofertas, cargando, error } = useDatosApi(listarOfertas);

  return (
    <Container className="py-4">
      <h1 className="mb-2">Ofertas</h1>
      <p className="text-secondary mb-4">Juegos con precio rebajado por tiempo limitado.</p>

      <EstadoCarga cargando={cargando} error={error} texto="Cargando ofertas..." />

      {!cargando && !error && (ofertas ?? []).length === 0 && (
        <p className="text-secondary">Por ahora no hay ofertas disponibles.</p>
      )}

      {!cargando && !error && (ofertas ?? []).length > 0 && (
        <Row xs={1} sm={2} lg={3} className="g-4">
          {ofertas.map((juego) => (
            <Col key={juego.id}>
              <TarjetaJuego juego={juego} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
