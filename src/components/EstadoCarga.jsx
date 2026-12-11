import { Alert, Spinner } from "react-bootstrap";

// Muestra un spinner mientras se espera a la API, o el mensaje de error si falló.
// Si no está cargando y no hay error, no muestra nada.
export default function EstadoCarga({ cargando, error, texto = "Cargando..." }) {
  if (cargando) {
    return (
      <div className="d-flex align-items-center gap-2 text-secondary py-3" role="status">
        <Spinner animation="border" size="sm" />
        <span>{texto}</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="my-3">
        {error}
      </Alert>
    );
  }

  return null;
}
