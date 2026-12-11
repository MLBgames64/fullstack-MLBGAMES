import { useCallback, useEffect, useState } from "react";
import { obtenerMensajeError } from "../services/errores.js";

// Hook personalizado para cargar datos de la API.
// Llama a "cargar" (una función async de un servicio) al montar el componente y cada vez que
// cambian las dependencias. Devuelve { datos, cargando, error, noEncontrado, recargar }.
//
// Ejemplo: const { datos: juegos, cargando, error } = useDatosApi(listarJuegos);
export function useDatosApi(cargar, dependencias = []) {
  const [version, setVersion] = useState(0);
  const [resultado, setResultado] = useState({ clave: null, datos: null, error: "", estado: null });

  // La "clave" identifica qué pedimos. Si cambia (otra dependencia o un recargar), se vuelve a pedir.
  const clave = JSON.stringify([...dependencias, version]);

  useEffect(() => {
    let vigente = true; // si el componente se desmonta antes de que responda la API, no tocamos el estado

    cargar()
      .then((datos) => {
        if (vigente) setResultado({ clave, datos, error: "", estado: 200 });
      })
      .catch((error) => {
        if (vigente) {
          setResultado({
            clave,
            datos: null,
            error: obtenerMensajeError(error),
            estado: error?.response?.status ?? null,
          });
        }
      });

    return () => {
      vigente = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  const recargar = useCallback(() => setVersion((actual) => actual + 1), []);

  // Mientras la clave cargada no sea la pedida, seguimos cargando.
  const cargando = resultado.clave !== clave;

  return {
    datos: resultado.datos,
    cargando,
    error: cargando ? "" : resultado.error,
    noEncontrado: !cargando && resultado.estado === 404,
    recargar,
  };
}
