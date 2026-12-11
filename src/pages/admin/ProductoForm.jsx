import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Col, Form, Row } from "react-bootstrap";
import CampoFormulario from "../../components/CampoFormulario.jsx";
import CampoTextarea from "../../components/CampoTextarea.jsx";
import EstadoCarga from "../../components/EstadoCarga.jsx";
import { useDatosApi } from "../../hooks/useDatosApi.js";
import { obtenerErroresDeCampos, obtenerMensajeError } from "../../services/errores.js";
import { actualizarJuego, crearJuego, listarCategorias, obtenerJuego } from "../../services/juegosService.js";
import { hayErrores, juegoAValores, validarProducto, valoresAJuego } from "../../utils/productoFormulario.js";

// Sirve para CREAR (/admin/productos/nuevo) y para EDITAR (/admin/productos/:id/editar).
// Si la ruta trae un :id, estamos editando: primero se pide el juego a la API.
export default function ProductoForm() {
  const { id } = useParams();
  const esEdicion = id !== undefined;

  const { datos, cargando, error, noEncontrado } = useDatosApi(
    async () => {
      const [juego, categorias] = await Promise.all([
        esEdicion ? obtenerJuego(id) : Promise.resolve(null),
        listarCategorias(),
      ]);
      return { juego, categorias };
    },
    [id]
  );

  if (cargando) return <EstadoCarga cargando texto="Cargando producto..." />;

  if (noEncontrado) {
    return (
      <div>
        <h1 className="h3">Producto no encontrado</h1>
        <p className="text-secondary">No existe un producto con el id {id}.</p>
        <Button as={Link} to="/admin/productos" variant="primary">
          Volver a productos
        </Button>
      </div>
    );
  }

  if (error) return <EstadoCarga error={error} />;

  // key: si cambia el juego, el formulario se vuelve a crear con sus valores iniciales.
  return <FormularioProducto key={id ?? "nuevo"} id={id} juego={datos.juego} categorias={datos.categorias} />;
}

function FormularioProducto({ id, juego, categorias }) {
  const navigate = useNavigate();
  const esEdicion = id !== undefined;

  // Estado del formulario controlado: cada input lee y escribe en "valores".
  const [valores, setValores] = useState(() => juegoAValores(juego));
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [guardando, setGuardando] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    const nuevosValores = { ...valores, [name]: value };
    setValores(nuevosValores);
    // Si el campo tenía error, lo revisamos de nuevo para que el mensaje desaparezca al corregirlo.
    if (errores[name]) {
      setErrores({ ...errores, [name]: validarProducto(nuevosValores)[name] });
    }
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral("");

    // 1) Validación en JavaScript antes de llamar a la API
    const nuevosErrores = validarProducto(valores);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) return;

    // 2) CREATE (POST) o UPDATE (PUT) según corresponda
    setGuardando(true);
    try {
      // Convierte los textos del formulario al JSON que espera la API (números como números).
      const datos = valoresAJuego(valores);
      if (esEdicion) {
        await actualizarJuego(id, datos);
      } else {
        await crearJuego(datos);
      }
      navigate("/admin/productos");
    } catch (errorApi) {
      // Si el backend rechaza algún campo (400), mostramos su mensaje debajo del input.
      setErrores({ ...nuevosErrores, ...obtenerErroresDeCampos(errorApi) });
      setErrorGeneral(obtenerMensajeError(errorApi, "No se pudo guardar el producto."));
      setGuardando(false);
    }
  }

  return (
    <div>
      <h1 className="h3 mb-4">{esEdicion ? "Editar producto" : "Nuevo producto"}</h1>

      {errorGeneral && <Alert variant="danger">{errorGeneral}</Alert>}

      <Form onSubmit={manejarEnvio} noValidate className="col-12 col-lg-8 col-xl-6 p-0">
        <CampoFormulario id="nombre" etiqueta="Nombre" valor={valores.nombre} onChange={manejarCambio} error={errores.nombre} obligatorio maxLength={100} autoComplete="off" placeholder="Ej: The Legend of Zelda" />

        <Row>
          <Col xs={12} sm={6}>
            <CampoFormulario id="precio" etiqueta="Precio (CLP)" tipo="number" min="0" valor={valores.precio} onChange={manejarCambio} error={errores.precio} obligatorio placeholder="Ej: 39990" />
          </Col>
          <Col xs={12} sm={6}>
            <CampoFormulario id="precioOferta" etiqueta="Precio de oferta (opcional)" tipo="number" min="0" valor={valores.precioOferta} onChange={manejarCambio} error={errores.precioOferta} placeholder="Vacío = sin oferta" />
          </Col>
        </Row>

        <Row>
          <Col xs={12} sm={6}>
            <CampoFormulario id="stock" etiqueta="Stock" tipo="number" min="0" valor={valores.stock} onChange={manejarCambio} error={errores.stock} obligatorio placeholder="Ej: 10" />
          </Col>
          <Col xs={12} sm={6}>
            {/* list + datalist: sugiere las categorías que ya existen en la base de datos */}
            <CampoFormulario id="categoria" etiqueta="Categoría" list="lista-categorias" valor={valores.categoria} onChange={manejarCambio} error={errores.categoria} obligatorio autoComplete="off" placeholder="Ej: RPG" />
            <datalist id="lista-categorias">
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria} />
              ))}
            </datalist>
          </Col>
        </Row>

        <CampoFormulario id="imagen" etiqueta="Imagen (ruta, ej: /img/GTA_4.jpg)" valor={valores.imagen} onChange={manejarCambio} error={errores.imagen} obligatorio autoComplete="off" placeholder="/img/nombre.jpg" />
        <CampoTextarea id="descripcion" etiqueta="Descripción" valor={valores.descripcion} onChange={manejarCambio} error={errores.descripcion} obligatorio maxLength={1000} placeholder="De qué se trata el juego" />

        <div className="d-flex gap-2">
          <Button type="submit" variant="primary" disabled={guardando}>
            {guardando ? "Guardando..." : esEdicion ? "Guardar cambios" : "Crear producto"}
          </Button>
          <Button as={Link} to="/admin/productos" variant="outline-light">
            Cancelar
          </Button>
        </div>
      </Form>
    </div>
  );
}
