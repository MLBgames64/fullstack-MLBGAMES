import { useState } from "react";
import { Badge, Button, Table } from "react-bootstrap";
import EstadoCarga from "../../components/EstadoCarga.jsx";
import BoletaOrden from "../../components/admin/BoletaOrden.jsx";
import { useDatosApi } from "../../hooks/useDatosApi.js";
import { listarOrdenes } from "../../services/ordenesService.js";
import { formatearPrecio } from "../../utils/formatearPrecio.js";

export default function AdminOrdenes() {
  // GET /api/ordenes (solo admin). El backend ya las entrega de la más nueva a la más antigua.
  const { datos: ordenes, cargando, error } = useDatosApi(listarOrdenes);
  // Estado: la orden cuya boleta se está mirando (null = ninguna).
  const [seleccionada, setSeleccionada] = useState(null);
  const lista = ordenes ?? [];

  return (
    <div>
      <h1 className="h3 mb-4">Órdenes</h1>
      <EstadoCarga cargando={cargando} error={error} texto="Cargando órdenes..." />

      {!cargando && !error && lista.length === 0 && <p className="text-secondary">Todavía no hay órdenes.</p>}

      {!cargando && !error && lista.length > 0 && (
        <Table variant="dark" hover responsive className="align-middle">
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Boleta</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((orden) => (
              <tr key={orden.id}>
                <td>{orden.numero}</td>
                <td>{new Date(orden.fecha).toLocaleDateString("es-CL")}</td>
                <td>
                  {orden.cliente.nombre} {orden.cliente.apellidos}
                </td>
                <td>{formatearPrecio(orden.total)}</td>
                <td>
                  <Badge bg={orden.estado === "pagada" ? "success" : "danger"}>{orden.estado}</Badge>
                </td>
                <td>
                  <Button variant="outline-light" size="sm" onClick={() => setSeleccionada(orden)}>
                    Ver boleta
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {seleccionada && <BoletaOrden orden={seleccionada} onCerrar={() => setSeleccionada(null)} />}
    </div>
  );
}
