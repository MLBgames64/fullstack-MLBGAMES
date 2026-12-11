import { Container, Spinner } from "react-bootstrap";

// Se muestra mientras la app confirma la sesión con el backend (GET /api/auth/yo).
export default function PantallaVerificando() {
  return (
    <Container className="py-5 text-center text-secondary" role="status">
      <Spinner animation="border" className="mb-2" />
      <p className="mb-0">Verificando sesión...</p>
    </Container>
  );
}
