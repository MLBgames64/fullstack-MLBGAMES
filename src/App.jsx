import { Routes, Route } from "react-router-dom";
import LayoutPublico from "./components/LayoutPublico.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import RutaAdmin from "./components/RutaAdmin.jsx";
import RutaPrivada from "./components/RutaPrivada.jsx";

import Home from "./pages/Home.jsx";
import Productos from "./pages/Productos.jsx";
import DetalleProducto from "./pages/DetalleProducto.jsx";
import Categorias from "./pages/Categorias.jsx";
import Ofertas from "./pages/Ofertas.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import Blog from "./pages/Blog.jsx";
import DetalleBlog from "./pages/DetalleBlog.jsx";
import Contacto from "./pages/Contacto.jsx";
import Login from "./pages/Login.jsx";
import Registro from "./pages/Registro.jsx";
import Carrito from "./pages/Carrito.jsx";
import Checkout from "./pages/Checkout.jsx";
import PagoCorrecto from "./pages/PagoCorrecto.jsx";
import PagoError from "./pages/PagoError.jsx";
import MisCompras from "./pages/MisCompras.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

import Dashboard from "./pages/admin/Dashboard.jsx";
import AdminProductos from "./pages/admin/AdminProductos.jsx";
import ProductoForm from "./pages/admin/ProductoForm.jsx";
import AdminUsuarios from "./pages/admin/AdminUsuarios.jsx";
import AdminOrdenes from "./pages/admin/AdminOrdenes.jsx";

export default function App() {
  return (
    <Routes>
      {/* Tienda pública: con Header y Footer */}
      <Route element={<LayoutPublico />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<DetalleBlog />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/pago-correcto" element={<PagoCorrecto />} />
        <Route path="/pago-error" element={<PagoError />} />

        {/* Rutas privadas: piden sesión iniciada (cualquier rol) */}
        <Route
          path="/checkout"
          element={
            <RutaPrivada>
              <Checkout />
            </RutaPrivada>
          }
        />
        <Route
          path="/mis-compras"
          element={
            <RutaPrivada>
              <MisCompras />
            </RutaPrivada>
          }
        />

        {/* Cualquier otra URL: página no encontrada */}
        <Route path="*" element={<NoEncontrada />} />
      </Route>

      {/* Panel admin: protegido por RutaAdmin (sesión + rol admin), con menú lateral y sin Header/Footer públicos */}
      <Route
        path="/admin"
        element={
          <RutaAdmin>
            <AdminLayout />
          </RutaAdmin>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="productos" element={<AdminProductos />} />
        <Route path="productos/nuevo" element={<ProductoForm />} />
        <Route path="productos/:id/editar" element={<ProductoForm />} />
        <Route path="usuarios" element={<AdminUsuarios />} />
        <Route path="ordenes" element={<AdminOrdenes />} />
      </Route>
    </Routes>
  );
}
