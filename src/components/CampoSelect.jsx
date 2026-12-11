import { Form } from "react-bootstrap";

// Un <select> con etiqueta asociada y mensaje de error (React-Bootstrap).
export default function CampoSelect({
  id,
  etiqueta,
  valor,
  onChange,
  opciones,
  placeholder = "Selecciona una opción",
  error = "",
  obligatorio = false,
  deshabilitado = false,
  ...resto
}) {
  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>
        {etiqueta}
        {obligatorio && <span className="text-danger"> *</span>}
      </Form.Label>
      <Form.Select
        name={id}
        value={valor}
        onChange={onChange}
        disabled={deshabilitado}
        isInvalid={Boolean(error)}
        aria-invalid={error ? "true" : "false"}
        {...resto}
      >
        <option value="">{placeholder}</option>
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {opcion}
          </option>
        ))}
      </Form.Select>
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
}
