import { Link } from "react-router-dom";
import { Badge, Button, Image } from "react-bootstrap";
import PrecioJuego from "../PrecioJuego.jsx";

// Una fila de la tabla de productos del admin.
// Props: juego (los datos), critico (si tiene poco stock) y onEliminar (función del padre).
export default function FilaProducto({ juego, critico, onEliminar }) {
  return (
    <tr>
      <td style={{ width: "80px" }}>
        <Image src={juego.imagen} alt={juego.nombre} rounded style={{ width: "64px", height: "48px", objectFit: "cover" }} />
      </td>
      <td>{juego.nombre}</td>
      <td>{juego.categoria}</td>
      <td>
        <PrecioJuego juego={juego} conDescuento={false} />
      </td>
      <td>
        {juego.stock}
        {critico && (
          <Badge bg="danger" className="ms-2">
            Crítico
          </Badge>
        )}
      </td>
      <td className="text-nowrap">
        <Button as={Link} to={`/admin/productos/${juego.id}/editar`} variant="outline-light" size="sm" className="me-2">
          Editar
        </Button>
        <Button variant="outline-danger" size="sm" onClick={() => onEliminar(juego)}>
          Eliminar
        </Button>
      </td>
    </tr>
  );
}
