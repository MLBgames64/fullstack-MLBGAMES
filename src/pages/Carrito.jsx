import { Link, useNavigate } from "react-router-dom";
import { Button, Container, Table } from "react-bootstrap";
import FilaCarrito from "../components/FilaCarrito.jsx";
import { useCarrito } from "../context/useCarrito.js";
import { formatearPrecio } from "../utils/formatearPrecio.js";

export default function Carrito() {
  const { items, quitar, cambiarCantidad, vaciar, total } = useCarrito();
  const navigate = useNavigate();

  // Renderizado condicional: carrito vacío.
  if (items.length === 0) {
    return (
      <Container className="py-4 text-center">
        <h1 className="mb-3">Carrito de compras</h1>
        <p className="text-secondary">Tu carrito está vacío.</p>
        <Button as={Link} to="/productos" variant="primary">
          Ir a productos
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Carrito de compras</h1>

      {/* responsive: en celular la tabla se desliza de lado en vez de romperse */}
      <Table variant="dark" hover responsive className="align-middle">
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <FilaCarrito key={item.id} item={item} onCambiarCantidad={cambiarCantidad} onQuitar={quitar} />
          ))}
        </tbody>
      </Table>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mt-3">
        <h2 className="h4 mb-0">Total: {formatearPrecio(total)}</h2>
        <div className="d-flex gap-2">
          <Button variant="outline-light" onClick={vaciar}>
            Limpiar
          </Button>
          {/* /checkout está protegida: si no hay sesión, RutaPrivada manda al login */}
          <Button variant="success" onClick={() => navigate("/checkout")}>
            Comprar ahora
          </Button>
        </div>
      </div>
    </Container>
  );
}
