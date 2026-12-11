import { Form } from "react-bootstrap";

// Igual que CampoFormulario pero para textos largos (<textarea>).
export default function CampoTextarea({
  id,
  etiqueta,
  valor,
  onChange,
  error = "",
  obligatorio = false,
  filas = 4,
  ...resto
}) {
  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>
        {etiqueta}
        {obligatorio && <span className="text-danger"> *</span>}
      </Form.Label>
      <Form.Control
        as="textarea"
        name={id}
        rows={filas}
        value={valor}
        onChange={onChange}
        isInvalid={Boolean(error)}
        aria-invalid={error ? "true" : "false"}
        {...resto}
      />
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
}
