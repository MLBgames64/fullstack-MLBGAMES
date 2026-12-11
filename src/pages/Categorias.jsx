import { useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import EstadoCarga from "../components/EstadoCarga.jsx";
import TarjetaJuego from "../components/TarjetaJuego.jsx";
import { useDatosApi } from "../hooks/useDatosApi.js";
import { listarJuegos } from "../services/juegosService.js";

export default function Categorias() {
  const { datos: juegos, cargando, error } = useDatosApi(listarJuegos);
  const [elegida, setElegida] = useState("");

  const lista = juegos ?? [];
  // Las categorías se calculan a partir de los juegos (sin repetir y en orden alfabético).
  const categorias = [...new Set(lista.map((juego) => juego.categoria))].sort();
  const activa = elegida || categorias[0] || "";
  const delaCategoria = lista.filter((juego) => juego.categoria === activa);

  function contar(categoria) {
    return lista.filter((juego) => juego.categoria === categoria).length;
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Categorías</h1>
      <EstadoCarga cargando={cargando} error={error} texto="Cargando categorías..." />

      {!cargando && !error && (
        <>
          <nav className="d-flex flex-wrap gap-2 mb-4" aria-label="Categorías">
            {categorias.map((categoria) => (
              <Button
                key={categoria}
                variant={categoria === activa ? "primary" : "outline-light"}
                onClick={() => setElegida(categoria)}
              >
                {categoria} ({contar(categoria)})
              </Button>
            ))}
          </nav>

          {activa && <h2 className="mb-3">{activa}</h2>}

          {delaCategoria.length === 0 ? (
            <p className="text-secondary">No hay juegos en esta categoría.</p>
          ) : (
            <Row xs={1} sm={2} lg={3} className="g-4">
              {delaCategoria.map((juego) => (
                <Col key={juego.id}>
                  <TarjetaJuego juego={juego} />
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  );
}
