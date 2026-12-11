import { useState } from "react";
import { Col, Container, Form, Row } from "react-bootstrap";
import EstadoCarga from "../components/EstadoCarga.jsx";
import TarjetaJuego from "../components/TarjetaJuego.jsx";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { listarJuegos } from "../services/juegosService.js";

export default function Productos() {
  const { datos: juegos, cargando, error } = useDatosApi(listarJuegos);
  // Estado del buscador: se filtra en el navegador, sin volver a llamar a la API.
  const [busqueda, setBusqueda] = useState("");

  const filtrados = (juegos ?? []).filter((juego) =>
    juego.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <Container className="py-4">
      <h1 className="mb-4">Productos</h1>

      <Form.Group className="mb-4" controlId="buscador">
        <Form.Label className="visually-hidden">Buscar juego</Form.Label>
        <Form.Control
          type="search"
          placeholder="Buscar juego..."
          autoComplete="off"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
        />
      </Form.Group>

      <EstadoCarga cargando={cargando} error={error} texto="Cargando juegos..." />

      {!cargando && !error && filtrados.length === 0 && (
        <p className="text-secondary">No encontramos juegos con ese nombre.</p>
      )}

      {!cargando && !error && filtrados.length > 0 && (
        <Row xs={1} sm={2} lg={3} className="g-4">
          {filtrados.map((juego) => (
            <Col key={juego.id}>
              <TarjetaJuego juego={juego} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
