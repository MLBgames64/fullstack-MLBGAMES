import { Link, NavLink, useNavigate } from "react-router-dom";
import { Badge, Button, Container, Nav, Navbar } from "react-bootstrap";
import { useCarrito } from "../context/useCarrito.js";
import { useSesion } from "../context/useSesion.js";

const ENLACES = [
  { a: "/", texto: "Inicio", exacta: true },
  { a: "/productos", texto: "Productos" },
  { a: "/categorias", texto: "Categorías" },
  { a: "/ofertas", texto: "Ofertas" },
  { a: "/nosotros", texto: "Nosotros" },
  { a: "/blog", texto: "Blog" },
  { a: "/contacto", texto: "Contacto" },
];

// Barra de navegación (Navbar de React-Bootstrap).
// expand="lg": en pantallas grandes se ve completa; en celular se esconde tras el botón ☰.
export default function Header() {
  const { usuario, cerrarSesion } = useSesion();
  const { cantidadTotal } = useCarrito();
  const navigate = useNavigate();

  function manejarCierreSesion() {
    cerrarSesion();
    navigate("/");
  }

  return (
    <header>
      <Navbar expand="lg" bg="dark" data-bs-theme="dark" className="border-bottom" collapseOnSelect>
        <Container>
          <Navbar.Brand as={Link} to="/">
            MLB Games
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="menuPrincipal" label="Abrir menú" />

          <Navbar.Collapse id="menuPrincipal">
            <Nav className="me-auto mb-2 mb-lg-0" as="ul">
              {ENLACES.map((enlace) => (
                <Nav.Item as="li" key={enlace.a}>
                  <Nav.Link as={NavLink} to={enlace.a} end={enlace.exacta} eventKey={enlace.a}>
                    {enlace.texto}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>

            <div className="d-flex flex-wrap gap-2 align-items-center">
              <Button as={Link} to="/carrito" variant="outline-light" size="sm">
                Carrito{" "}
                <Badge bg="primary" pill>
                  {cantidadTotal}
                </Badge>
              </Button>

              {usuario ? (
                <>
                  <span className="text-light small">Hola, {usuario.nombre}</span>

                  <Button as={Link} to="/mis-compras" variant="outline-light" size="sm">
                    Mis compras
                  </Button>

                  {/* El botón solo aparece para el admin, pero la ruta igual está protegida */}
                  {usuario.rol === "admin" && (
                    <Button as={Link} to="/admin" variant="warning" size="sm">
                      Administración
                    </Button>
                  )}

                  <Button variant="outline-light" size="sm" onClick={manejarCierreSesion}>
                    Cerrar sesión
                  </Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/login" variant="outline-light" size="sm">
                    Iniciar sesión
                  </Button>
                  <Button as={Link} to="/registro" variant="primary" size="sm">
                    Crear cuenta
                  </Button>
                </>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}
