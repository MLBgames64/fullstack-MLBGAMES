// MOCK de localStorage para las pruebas.
// Reemplaza getItem/setItem/removeItem por "espías" de Jest que leen y escriben en un objeto en memoria.
// Así las pruebas no tocan el localStorage real y siempre parten con los datos que queremos.
// Jest deshace los espías al terminar cada prueba (restoreMocks: true en jest.config.js).
//
// datosIniciales: { clave: valor }, donde valor se guarda como JSON.
// Devuelve el objeto "almacen" (clave -> texto) por si quieres revisar qué se guardó.
export function simularLocalStorage(datosIniciales = {}) {
  const almacen = {};
  Object.entries(datosIniciales).forEach(([clave, valor]) => {
    almacen[clave] = JSON.stringify(valor);
  });

  jest.spyOn(Storage.prototype, "getItem").mockImplementation((clave) =>
    clave in almacen ? almacen[clave] : null
  );
  jest.spyOn(Storage.prototype, "setItem").mockImplementation((clave, valor) => {
    almacen[clave] = String(valor);
  });
  jest.spyOn(Storage.prototype, "removeItem").mockImplementation((clave) => {
    delete almacen[clave];
  });

  return almacen;
}
