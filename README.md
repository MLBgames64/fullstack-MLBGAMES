# MLB Games — Frontend (React)

Tienda online de videojuegos desarrollada para la asignatura **Desarrollo Fullstack II (DSY1104)** de Duoc UC — **Examen Final Transversal**.

Este repositorio contiene el **frontend en React**. Los datos (juegos, usuarios, órdenes y mensajes) ya no se guardan en `localStorage`: se piden a la **API REST en Spring Boot** del repositorio `mlbgames-backend`, que los guarda en **SQLite**.

> Versión anterior: la primera entrega en HTML, CSS y JavaScript Vanilla está en `html-original/`.

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 + Vite | Interfaz con componentes reutilizables y servidor de desarrollo. |
| React Router | Navegación, rutas dinámicas (`/productos/:id`), rutas anidadas (`/admin/...`) y rutas protegidas. |
| React-Bootstrap 5 | Diseño responsivo: `Container/Row/Col`, `Navbar`, `Card`, `Form`, `Table`, `Alert`, `Spinner`. |
| Axios | Consumo de la API REST (instancia con interceptores que agregan el token JWT). |
| Context API + hooks | Estado global de la sesión y del carrito (`useState`, `useEffect`, `useContext`, hooks propios). |
| Jest + Testing Library | Pruebas unitarias de componentes, lógica y servicios (con mocks de Axios). |

---

## Requisitos

- Node.js LTS y npm.
- La **API de Spring Boot corriendo en `http://localhost:8080`** (ver repositorio del backend).

## Instalación y ejecución

```bash
git clone https://github.com/MLBgames64/fullstack-MLBGAMES.git
cd fullstack-MLBGAMES
npm install
npm run dev          # http://localhost:5173
```

Primero hay que levantar el backend; si no, las páginas muestran: *"No se pudo conectar con el servidor"*.

### Cuentas de prueba (las crea el backend al iniciar)

| Rol | Correo | Contraseña |
|---|---|---|
| Admin | `admin@duocuc.cl` | `Admin123!` |
| Cliente | `cliente@duocuc.cl` | `Cliente123!` |

## Comandos

| Comando | Función |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite. |
| `npm test` | Ejecuta las pruebas unitarias con **Jest**. |
| `npm run test:coverage` | Pruebas + reporte de cobertura (`coverage/lcov-report/index.html`). |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Versión optimizada para producción (`dist/`). |

---

## Estructura

```text
src/
├── api/
│   ├── cliente.js          Instancia de Axios + interceptores (token y 401)
│   └── almacenSesion.js    Dónde se guarda el token y el usuario en el navegador
├── services/               Una función por endpoint (juegos, auth, órdenes, usuarios, contacto)
├── hooks/useDatosApi.js    Hook propio: llama a un servicio y entrega { datos, cargando, error }
├── context/                SesionContext (login con JWT) y CarritoContext
├── components/             Componentes reutilizables (Header, TarjetaJuego, CampoFormulario, RutaAdmin, RutaPrivada...)
│   └── admin/              Componentes del panel
├── pages/                  Vistas de la tienda
│   └── admin/              Vistas del panel (Dashboard, Productos, Órdenes, Usuarios)
├── utils/                  Lógica pura: validaciones, carrito, formato de precios, descuentos
├── data/                   Datos estáticos (regiones/comunas y blog)
└── test/                   Helpers para las pruebas
```

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `/`, `/productos`, `/productos/:id`, `/categorias`, `/ofertas` | Catálogo | Público |
| `/nosotros`, `/blog`, `/blog/:id`, `/contacto` | Informativas | Público |
| `/login`, `/registro`, `/carrito` | Cuenta y carrito | Público |
| `/checkout`, `/mis-compras` | Compra e historial | **Sesión iniciada** (`RutaPrivada`) |
| `/admin`, `/admin/productos`, `/admin/productos/nuevo`, `/admin/productos/:id/editar`, `/admin/ordenes`, `/admin/usuarios` | Panel | **Rol admin** (`RutaAdmin`) |
| `*` | Página 404 | Público |

## Integración con la API (Axios)

| Acción | Petición |
|---|---|
| Ver catálogo / detalle | `GET /api/juegos`, `GET /api/juegos/:id`, `GET /api/juegos/ofertas` |
| Crear / editar / eliminar juego (admin) | `POST /api/juegos`, `PUT /api/juegos/:id`, `DELETE /api/juegos/:id` |
| Stock crítico (admin) | `GET /api/juegos/criticos?limite=5` |
| Registro / login / revalidar sesión | `POST /api/auth/registro`, `POST /api/auth/login`, `GET /api/auth/yo` |
| Comprar / mis compras | `POST /api/ordenes`, `GET /api/ordenes/mias` |
| Panel: órdenes y usuarios | `GET /api/ordenes`, `GET /api/usuarios` |
| Contacto | `POST /api/contactos` |

## Seguridad

1. **Login:** `POST /api/auth/login` devuelve un **token JWT** firmado por el backend. Se guarda en `localStorage`.
2. **Interceptor de Axios:** agrega `Authorization: Bearer <token>` a cada petición. Si el backend responde **401** (token vencido o alterado), se cierra la sesión.
3. **Revalidación:** al abrir la app se llama a `GET /api/auth/yo`; si alguien edita su rol a mano en `localStorage`, el backend responde con el rol real y la app lo corrige.
4. **Rutas protegidas:** `RutaPrivada` (pide sesión) y `RutaAdmin` (pide rol admin) redirigen si no corresponde.
5. **Backend:** aunque alguien se salte el frontend, Spring Security responde **401** sin token y **403** con un rol sin permiso.

## Pruebas unitarias (Jest)

```bash
npm test
```

**16 suites y 76 pruebas**, entre ellas:

| Archivo | Qué valida |
|---|---|
| `utils/productoFormulario.spec.js` | Conversión y validación del formulario de productos. |
| `utils/validaciones.spec.js` | Reglas de correo, nombre y contraseña. |
| `utils/carritoLogica.spec.js` | Agregar, sumar sin superar stock, quitar, totales y carrito por usuario. |
| `services/juegosService.spec.js` | Que cada función haga la petición correcta (**mock de Axios**). |
| `api/cliente.spec.js` | Interceptores: header `Authorization` y cierre de sesión ante 401. |
| `components/RutaAdmin.spec.jsx` / `RutaPrivada.spec.jsx` | Redirecciones según sesión y rol. |
| `pages/Login.spec.jsx` | Validaciones del login y redirección por rol. |
| `pages/admin/AdminProductos.spec.jsx` | Tabla desde la API, filtro de críticos y eliminar (incluye error 403). |
| `pages/admin/ProductoForm.spec.jsx` | Estado del formulario, POST con tipos correctos y PUT en edición. |
| `components/Header.spec.jsx` | El menú cambia según la sesión y el rol. |

## Flujo de trabajo con Git

- Cada integrante trabaja en su propia rama (`feat/<nombre>-<tema>`) y los cambios entran a `main` por **Pull Request**.
- Commits pequeños con prefijo: `feat:`, `fix:`, `test:`, `chore:`, `docs:`.
- No se hacen commits directos a `main`.

## Equipo

| Integrante | GitHub | Responsabilidad |
|---|---|---|
| Bastián Henríquez | `Bastincito-H` | Base del proyecto, catálogo, cliente Axios y API de juegos (backend). |
| Martín Valdés | `MaValdesN` | Sesión, Spring Security + JWT, carrito, checkout y órdenes (backend). |
| Luis Romero | `Luis-romero5212` | Panel de administración, React-Bootstrap, migración a Jest, contacto y usuarios (backend). |

---

**Desarrollo Fullstack II (DSY1104) — Duoc UC — Examen Final Transversal**
