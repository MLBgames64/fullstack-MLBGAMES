import { Form } from "react-bootstrap";

// Un campo de formulario (React-Bootstrap): etiqueta asociada + input + mensaje de error.
// controlId enlaza el <label for="..."> con el <input id="...">.
export default function CampoFormulario({
  id,
  etiqueta,
  tipo = "text",
  valor,
  onChange,
  error = "",
  obligatorio = false,
  ...resto
}) {
  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>
        {etiqueta}
        {obligatorio && <span className="text-danger"> *</span>}
      </Form.Label>
      <Form.Control
        name={id}
        type={tipo}
        value={valor}
        onChange={onChange}
        isInvalid={Boolean(error)}
        aria-invalid={error ? "true" : "false"}
        aria-required={obligatorio ? "true" : undefined}
        {...resto}
      />
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
}
