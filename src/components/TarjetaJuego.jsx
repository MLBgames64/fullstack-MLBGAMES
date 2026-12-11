import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card } from "react-bootstrap";
import PrecioJuego from "./PrecioJuego.jsx";
import { useCarrito } from "../context/useCarrito.js";

// Tarjeta de un juego en el catálogo (Card de React-Bootstrap).
export default function TarjetaJuego({ juego }) {
  const { agregar } = useCarrito();
  // Estado: muestra "¡Agregado!" en el botón por un momento después de agregar.
  const [agregado, setAgregado] = useState(false);

  const sinStock = juego.stock === 0;

  useEffect(() => {
    if (!agregado) return undefined;
    const temporizador = setTimeout(() => setAgregado(false), 1500);
    return () => clearTimeout(temporizador);
  }, [agregado]);

  function agregarAlCarrito() {
    agregar(juego, 1);
    setAgregado(true);
  }

  return (
    <Card as="article" className="h-100 bg-dark text-light border-secondary">
      <Card.Img variant="top" src={juego.imagen} alt={juego.nombre} style={{ height: "220px", objectFit: "cover" }} />

      <Card.Body className="d-flex flex-column">
        <Badge bg="secondary" className="align-self-start mb-2">
          {juego.categoria}
        </Badge>

        <Card.Title as="h3" className="h5">
          {juego.nombre}
        </Card.Title>

        <p className="mb-3">
          <PrecioJuego juego={juego} />
        </p>

        <div className="mt-auto d-grid gap-2">
          <Button as={Link} to={`/productos/${juego.id}`} variant="outline-light" size="sm">
            Ver detalle
          </Button>
          <Button
            variant={agregado ? "success" : "primary"}
            size="sm"
            onClick={agregarAlCarrito}
            disabled={sinStock}
          >
            {sinStock ? "Sin stock" : agregado ? "¡Agregado!" : "Añadir al carrito"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
