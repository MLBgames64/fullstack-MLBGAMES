import { Col, Row } from "react-bootstrap";
import AccesoRapido from "../../components/admin/AccesoRapido.jsx";
import TarjetaResumen from "../../components/admin/TarjetaResumen.jsx";
import EstadoCarga from "../../components/EstadoCarga.jsx";
import { useDatosApi } from "../../hooks/useDatosApi.js";
import { listarJuegos } from "../../services/juegosService.js";
import { listarOrdenes } from "../../services/ordenesService.js";
import { listarUsuarios } from "../../services/usuariosService.js";

const LIMITE_CRITICO = 5;

// Pide las 3 listas a la API AL MISMO TIEMPO (Promise.all) y calcula los totales.
async function cargarResumen() {
  const [juegos, ordenes, usuarios] = await Promise.all([listarJuegos(), listarOrdenes(), listarUsuarios()]);
  return {
    ordenes: ordenes.length,
    pagadas: ordenes.filter((orden) => orden.estado === "pagada").length,
    productos: juegos.length,
    criticos: juegos.filter((juego) => juego.stock <= LIMITE_CRITICO).length,
    usuarios: usuarios.length,
  };
}

export default function Dashboard() {
  const { datos: resumen, cargando, error } = useDatosApi(cargarResumen);

  return (
    <div>
      <h1 className="h3">Dashboard</h1>
      <p className="text-secondary">Resumen de la actividad de la tienda.</p>

      <EstadoCarga cargando={cargando} error={error} texto="Cargando resumen..." />

      {resumen && !cargando && !error && (
        <Row className="g-3 mb-4">
          <Col xs={12} md={4}>
            <TarjetaResumen titulo="Órdenes" valor={resumen.ordenes} detalle={`${resumen.pagadas} pagadas`} color="primary" />
          </Col>
          <Col xs={12} md={4}>
            <TarjetaResumen titulo="Productos" valor={resumen.productos} detalle={`${resumen.criticos} con stock crítico`} color="success" />
          </Col>
          <Col xs={12} md={4}>
            <TarjetaResumen titulo="Usuarios" valor={resumen.usuarios} detalle="Cuentas registradas" color="warning" />
          </Col>
        </Row>
      )}

      <Row xs={1} sm={2} xl={4} className="g-3">
        <Col>
          <AccesoRapido a="/admin/ordenes" icono="🧾" titulo="Órdenes" descripcion="Revisa las compras y sus boletas." />
        </Col>
        <Col>
          <AccesoRapido a="/admin/productos" icono="🎮" titulo="Productos" descripcion="Crea, edita y elimina juegos." />
        </Col>
        <Col>
          <AccesoRapido a="/admin/usuarios" icono="👤" titulo="Usuarios" descripcion="Mira las cuentas y sus roles." />
        </Col>
        <Col>
          <AccesoRapido a="/" icono="🏬" titulo="Tienda" descripcion="Vuelve a la tienda pública." />
        </Col>
      </Row>
    </div>
  );
}
