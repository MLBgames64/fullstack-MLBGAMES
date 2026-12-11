import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { SesionCtx } from "../context/sesionContexto.js";

// Helper para probar componentes que dependen de la sesión y de las rutas.
// - sesion: lo que entrega el contexto (usuario, verificando, iniciarSesion...)
// - ruta: la URL en la que "parte" la prueba
// - rutas: elementos <Route> extra (por ejemplo, /login) para ver a dónde redirige
export function renderizarConSesion(ui, { sesion = {}, ruta = "/", rutaDelComponente = ruta, rutas = null } = {}) {
  const valorSesion = { usuario: null, verificando: false, iniciarSesion: jest.fn(), registrar: jest.fn(), cerrarSesion: jest.fn(), ...sesion };

  return render(
    <SesionCtx.Provider value={valorSesion}>
      <MemoryRouter initialEntries={[ruta]}>
        <Routes>
          <Route path={rutaDelComponente} element={ui} />
          {rutas}
        </Routes>
      </MemoryRouter>
    </SesionCtx.Provider>
  );
}
