import { Badge, Table } from "react-bootstrap";
import EstadoCarga from "../../components/EstadoCarga.jsx";
import { useDatosApi } from "../../hooks/useDatosApi.js";
import { listarUsuarios } from "../../services/usuariosService.js";

export default function AdminUsuarios() {
  // GET /api/usuarios (solo admin). La API ya responde SIN las contraseñas.
  const { datos: usuarios, cargando, error } = useDatosApi(listarUsuarios);

  return (
    <div>
      <h1 className="h3 mb-4">Usuarios</h1>
      <EstadoCarga cargando={cargando} error={error} texto="Cargando usuarios..." />

      {!cargando && !error && (
        <Table variant="dark" hover responsive className="align-middle">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Fecha de registro</th>
            </tr>
          </thead>
          <tbody>
            {(usuarios ?? []).map((usuario) => (
              <tr key={usuario.id}>
                <td>
                  {usuario.nombre} {usuario.apellidos}
                </td>
                <td>{usuario.correo}</td>
                <td>
                  <Badge bg={usuario.rol === "admin" ? "warning" : "secondary"} text={usuario.rol === "admin" ? "dark" : undefined}>
                    {usuario.rol}
                  </Badge>
                </td>
                <td>{new Date(usuario.fechaRegistro).toLocaleDateString("es-CL")}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
