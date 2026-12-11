import { Link } from "react-router-dom";
import { Button, Col, Container, Row } from "react-bootstrap";
import EstadoCarga from "../components/EstadoCarga.jsx";
import TarjetaJuego from "../components/TarjetaJuego.jsx";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { listarJuegos } from "../services/juegosService.js";

export default function Home() {
  // GET /api/juegos al abrir la página
  const { datos: juegos, cargando, error } = useDatosApi(listarJuegos);
  const destacados = (juegos ?? []).slice(0, 6);

  return (
    <Container className="py-4">
      <section className="text-center mb-4">
        <h1>Bienvenido a MLB Games</h1>
        <p className="lead">Tu tienda de videojuegos online.</p>
        <Button as={Link} to="/productos" variant="primary">
          Ver todos los productos
        </Button>
      </section>

      <section>
        <h2 className="mb-3">Juegos destacados</h2>
        <EstadoCarga cargando={cargando} error={error} texto="Cargando juegos..." />

        {!cargando && !error && (
          // Grilla responsiva: 1 columna en celular, 2 en tablet y 3 en escritorio
          <Row xs={1} sm={2} lg={3} className="g-4">
            {destacados.map((juego) => (
              <Col key={juego.id}>
                <TarjetaJuego juego={juego} />
              </Col>
            ))}
          </Row>
        )}
      </section>
    </Container>
  );
}
