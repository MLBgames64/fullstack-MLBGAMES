import { Col, Container, Row } from "react-bootstrap";
import FormularioContacto from "../components/FormularioContacto.jsx";
import { enviarMensajeContacto } from "../services/contactoService.js";

export default function Contacto() {
  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={7}>
          <h1 className="mb-2">Contáctanos</h1>
          <p className="text-secondary">Escríbenos y te responderemos lo antes posible.</p>
          {/* La página le pasa al formulario qué hacer con el mensaje: enviarlo a la API (POST /api/contactos) */}
          <FormularioContacto onEnviar={enviarMensajeContacto} />
        </Col>
      </Row>
    </Container>
  );
}
