import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Alert, Container } from "react-bootstrap";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

// Marco de la tienda: Header arriba, la página que toque en medio y Footer abajo.
// <Outlet /> es el "hueco" donde React Router dibuja la página de la ruta actual.
export default function LayoutPublico() {
  const location = useLocation();
  // Aviso que manda RutaAdmin cuando un cliente intenta entrar al panel.
  const aviso = location.state?.aviso ?? "";
  const [avisoCerrado, setAvisoCerrado] = useState("");

  return (
    <>
      <Header />
      <main>
        {aviso && aviso !== avisoCerrado && (
          <Container className="pt-3">
            <Alert variant="warning" dismissible onClose={() => setAvisoCerrado(aviso)}>
              {aviso}
            </Alert>
          </Container>
        )}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
