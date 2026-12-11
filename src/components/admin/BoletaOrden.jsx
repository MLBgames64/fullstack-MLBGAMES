import { Button, Card } from "react-bootstrap";
import DatosOrden from "../DatosOrden.jsx";
import ResumenCarrito from "../ResumenCarrito.jsx";

// Detalle (boleta) de una orden. Reutiliza los componentes de Martín:
// DatosOrden (cliente y dirección) y ResumenCarrito (productos y total).
export default function BoletaOrden({ orden, onCerrar }) {
  return (
    <Card bg="black" text="light" border="secondary" className="mt-4">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h2 className="h5 mb-1">Boleta {orden.numero}</h2>
            <p className="text-secondary mb-0">{new Date(orden.fecha).toLocaleString("es-CL")}</p>
          </div>
          <Button variant="outline-light" size="sm" onClick={onCerrar}>
            Cerrar
          </Button>
        </div>

        <DatosOrden orden={orden} />
        <ResumenCarrito items={orden.items} total={orden.total} etiquetaTotal="Total" />
      </Card.Body>
    </Card>
  );
}
