import { Link } from "react-router-dom";
import { Button, Container } from "react-bootstrap";

// Ruta comodín (*): cualquier URL que no exista.
export default function NoEncontrada() {
  return (
    <Container className="py-5 text-center">
      <h1 className="display-5">404</h1>
      <p className="lead">La página que buscas no existe.</p>
      <Button as={Link} to="/" variant="primary">
        Volver al inicio
      </Button>
    </Container>
  );
}
