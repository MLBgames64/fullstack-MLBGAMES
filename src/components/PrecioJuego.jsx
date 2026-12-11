import { Badge } from "react-bootstrap";
import { calcularDescuento } from "../utils/calcularDescuento.js";
import { formatearPrecio } from "../utils/formatearPrecio.js";

// Precio de un juego: si está en oferta muestra el precio tachado, el de oferta y el % de descuento.
export default function PrecioJuego({ juego, conDescuento = true }) {
  const enOferta = juego.precioOferta !== null && juego.precioOferta !== undefined;

  if (!enOferta) {
    return <span className="fw-bold">{formatearPrecio(juego.precio)}</span>;
  }

  return (
    <>
      <span className="text-decoration-line-through text-secondary me-2">{formatearPrecio(juego.precio)}</span>
      <span className="fw-bold text-success">{formatearPrecio(juego.precioOferta)}</span>
      {conDescuento && (
        <Badge bg="danger" className="ms-2">
          -{calcularDescuento(juego.precio, juego.precioOferta)}%
        </Badge>
      )}
    </>
  );
}
