import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Form, Table } from "react-bootstrap";
import EstadoCarga from "../../components/EstadoCarga.jsx";
import FilaProducto from "../../components/admin/FilaProducto.jsx";
import { useDatosApi } from "../../hooks/useDatosApi.js";
import { obtenerMensajeError } from "../../services/errores.js";
import { eliminarJuego, listarCriticos, listarJuegos } from "../../services/juegosService.js";

// Un producto es "crítico" cuando le quedan 5 unidades o menos.
const LIMITE_CRITICO = 5;

export default function AdminProductos() {
  const [soloCriticos, setSoloCriticos] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // READ: GET /api/juegos  o  GET /api/juegos/criticos?limite=5 (según el switch)
  const { datos, cargando, error, recargar } = useDatosApi(
    () => (soloCriticos ? listarCriticos(LIMITE_CRITICO) : listarJuegos()),
    [soloCriticos]
  );
  const juegos = datos ?? [];

  // DELETE: DELETE /api/juegos/:id  y luego se vuelve a pedir la lista
  async function manejarEliminar(juego) {
    const confirmado = window.confirm(`¿Eliminar "${juego.nombre}"? Esta acción no se puede deshacer.`);
    if (!confirmado) return;

    try {
      await eliminarJuego(juego.id);
      setMensaje({ tipo: "success", texto: `"${juego.nombre}" fue eliminado.` });
      recargar();
    } catch (errorApi) {
      setMensaje({ tipo: "danger", texto: obtenerMensajeError(errorApi, "No se pudo eliminar el producto.") });
    }
  }

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
        <h1 className="h3 mb-0">Productos</h1>
        <Button as={Link} to="/admin/productos/nuevo" variant="primary">
          Nuevo producto
        </Button>
      </div>

      <Form.Check
        type="switch"
        id="soloCriticos"
        className="mb-3"
        label={`Ver solo productos críticos (stock de ${LIMITE_CRITICO} o menos)`}
        checked={soloCriticos}
        onChange={(evento) => setSoloCriticos(evento.target.checked)}
      />

      {mensaje.texto && (
        <Alert variant={mensaje.tipo} onClose={() => setMensaje({ tipo: "", texto: "" })} dismissible>
          {mensaje.texto}
        </Alert>
      )}

      <EstadoCarga cargando={cargando} error={error} texto="Cargando productos..." />

      {!cargando && !error && juegos.length === 0 && <p className="text-secondary">No hay productos para mostrar.</p>}

      {!cargando && !error && juegos.length > 0 && (
        <Table variant="dark" hover responsive className="align-middle">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {juegos.map((juego) => (
              <FilaProducto
                key={juego.id}
                juego={juego}
                critico={juego.stock <= LIMITE_CRITICO}
                onEliminar={manejarEliminar}
              />
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
