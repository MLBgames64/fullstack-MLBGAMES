import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Button, Collapse, Nav } from "react-bootstrap";
import { useSesion } from "../context/useSesion.js";

const OPCIONES_MENU = [
  { a: "/admin", texto: "Dashboard", soloExacta: true },
  { a: "/admin/ordenes", texto: "Órdenes" },
  { a: "/admin/productos", texto: "Productos" },
  { a: "/admin/usuarios", texto: "Usuarios" },
];

// Marco del panel de administración: menú lateral + la página que toque (<Outlet />).
export default function AdminLayout() {
  const { usuario, cerrarSesion } = useSesion();
  // Estado del menú en celular (abierto/cerrado). En pantallas grandes siempre se ve (d-lg-block).
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="d-flex flex-column flex-lg-row min-vh-100 bg-dark text-light">
      <aside className="bg-black border-end border-secondary p-3" style={{ minWidth: "240px" }}>
        <div className="d-flex justify-content-between align-items-center">
          <span className="h5 mb-0">Panel MLB Games</span>
          <Button
            variant="outline-light"
            size="sm"
            className="d-lg-none"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-controls="menuAdmin"
            aria-expanded={menuAbierto}
            aria-label="Abrir menú del panel"
          >
            ☰
          </Button>
        </div>

        <Collapse in={menuAbierto}>
          <div className="d-lg-block mt-3" id="menuAdmin">
            {usuario && <p className="text-secondary small mb-3">Hola, {usuario.nombre}</p>}

            <Nav variant="pills" className="flex-column gap-1">
              {OPCIONES_MENU.map((opcion) => (
                <Nav.Link
                  key={opcion.a}
                  as={NavLink}
                  to={opcion.a}
                  end={opcion.soloExacta}
                  className="text-light"
                  onClick={() => setMenuAbierto(false)}
                >
                  {opcion.texto}
                </Nav.Link>
              ))}
            </Nav>

            <hr className="border-secondary" />

            <div className="d-grid gap-2">
              <Button as={Link} to="/" variant="outline-light" size="sm">
                Tienda
              </Button>
              {/* Al cerrar sesión, RutaAdmin se da cuenta y manda solo a /login */}
              <Button variant="danger" size="sm" onClick={cerrarSesion}>
                Cerrar sesión
              </Button>
            </div>
          </div>
        </Collapse>
      </aside>

      <main className="flex-grow-1 p-3 p-md-4">
        <Outlet />
      </main>
    </div>
  );
}
