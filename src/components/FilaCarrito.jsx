import { Button, Image } from "react-bootstrap";
import { formatearPrecio } from "../utils/formatearPrecio.js";

// Una fila de la tabla del carrito. No tiene estado propio: todo llega por props.
export default function FilaCarrito({ item, onCambiarCantidad, onQuitar }) {
  // El stock se guardó en el item al agregarlo (si no viene, no hay límite en la interfaz).
  const stock = item.stock ?? Infinity;

  return (
    <tr>
      <td style={{ width: "80px" }}>
        <Image src={item.imagen} alt={item.nombre} rounded style={{ width: "64px", height: "48px", objectFit: "cover" }} />
      </td>
      <td>{item.nombre}</td>
      <td>{formatearPrecio(item.precio)}</td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <Button
            variant="outline-light"
            size="sm"
            onClick={() => onCambiarCantidad(item.id, item.cantidad - 1)}
            aria-label={`Disminuir cantidad de ${item.nombre}`}
          >
            -
          </Button>
          <span>{item.cantidad}</span>
          <Button
            variant="outline-light"
            size="sm"
            onClick={() => onCambiarCantidad(item.id, item.cantidad + 1)}
            disabled={item.cantidad >= stock}
            aria-label={`Aumentar cantidad de ${item.nombre}`}
          >
            +
          </Button>
        </div>
      </td>
      <td>{formatearPrecio(item.precio * item.cantidad)}</td>
      <td>
        <Button variant="danger" size="sm" onClick={() => onQuitar(item.id)}>
          Quitar
        </Button>
      </td>
    </tr>
  );
}
