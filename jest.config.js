// Configuración de Jest (pruebas unitarias del frontend).
export default {
  // jsdom simula un navegador (document, window, localStorage) dentro de Node.
  testEnvironment: "jsdom",
  // Las pruebas son los archivos *.spec.js / *.spec.jsx dentro de src/
  testMatch: ["<rootDir>/src/**/*.spec.{js,jsx}"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  // Si algún componente importa CSS, en las pruebas se reemplaza por un objeto vacío.
  moduleNameMapper: { "\\.(css)$": "<rootDir>/src/test/estiloFalso.js" },
  setupFiles: ["<rootDir>/jest.setup.js"],
  // Después de cada prueba se deshacen los espías y mocks (cada test parte limpio).
  restoreMocks: true,
  clearMocks: true,
  collectCoverageFrom: ["src/**/*.{js,jsx}", "!src/main.jsx", "!src/test/**", "!src/**/*.spec.{js,jsx}"],
};
