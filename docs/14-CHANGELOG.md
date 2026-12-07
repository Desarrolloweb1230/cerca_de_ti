# Cerca de Ti — Changelog

Formato: [Versión] AAAA-MM-DD — Descripción
Categorías: AÑADIDO · CAMBIADO · CORREGIDO · ELIMINADO · SEGURIDAD · PENDIENTE

---

## [0.1.0] 2026-12-06 — Fundación del frontend y documentación inicial

### AÑADIDO
- Proyecto React + Vite inicializado con JavaScript.
- Linting con Oxlint (`npm run lint`).
- Página de inicio con:
  - Hero section: título, subtítulo, buscador (ciudad y texto), fondo degradado navy.
  - Sección de categorías: 6 tarjetas navegables (Belleza, Hogar, Reparaciones, Educación, Eventos, Especiales).
  - Sección de acciones: "Necesito contratar un servicio" y "Quiero ofrecer mis servicios".
- Componente `Header` con marca Cerca de Ti, botones de sesión (UI) y menú móvil (icono).
- Componente `SearchBar` con campo de texto y selector de ciudad (Cali / Jamundí).
- Componente `CategoryCard` navegable por clic.
- Componente `ActionCard` con tono navy y champagne.
- Componente `Icon` con SVG inline para: pin, search, menu, wrench, bolt, paint, clean, garden, heart, education, calendar, special, arrow.
- Componente `PageHeader` con botón de retroceso.
- Componente `ServiceCard` con avatar, nombre, profesión, calificación, descripción y ubicación.
- Página `/buscar` (`SearchServicesPage`) con buscador y listado de servicios mock.
- Página `/registro` (`ProfessionalRegistrationPage`) con formulario de registro (nombre, servicio, categoría, ciudad, descripción) y estado de éxito.
- Página `/categoria/:slug` (`CategoryResultsPage`) con filtro de servicios mock por categoría.
- Enrutamiento hash manual (`window.location.hash`) sin dependencias de React Router.
- Datos mock en `src/data/mockServices.js` (6 servicios de ejemplo, uno por categoría).
- Diseño responsive: escritorio (1180px), tableta (980px), móvil (760px, 390px).
- Tokens de diseño en CSS: `--navy`, `--champagne`, `--ink`, `--muted`, `--white`, `--line`.
- Metadatos SEO básicos en `index.html` (lang, charset, viewport, description, title).
- Accesibilidad básica: `aria-label`, `aria-labelledby`, `role`, `sr-only`, `focus-visible`.
- `.gitignore` estándar para Node/Vite.
- `docs/01-MANUAL-MAESTRO.txt`: manual maestro del producto (Versión 1.0).
- `docs/00-INDICE.md`: índice de documentación.
- `docs/05-ARQUITECTURA.md`: arquitectura del frontend implementado.
- `docs/06-MODELO-DATOS.md`: modelo de datos propuesto (sin migraciones).
- `docs/10-PLAN-FASES.md`: plan de trabajo por fases.
- `docs/14-CHANGELOG.md`: este archivo.
- `docs/15-ESTADO-ACTUAL.txt`: registro de avances.
- `README.md`: instrucciones de instalación y ejecución.

### PENDIENTE
- Git no inicializado (riesgo: sin control de versiones).
- Autenticación (Supabase Auth).
- Backend y base de datos (Supabase).
- Rutas protegidas y página 404.
- Perfil de cliente y proveedor real.
- CRUD de servicios.
- Solicitudes y cotizaciones.
- Favoritos, reseñas, reportes.
- Variables de entorno (`.env`).
- `package.json` tiene `name: "proyectos_futuros"` en lugar de `cerca-de-ti` (cosmético).
- Botones "Iniciar sesión", "Crear cuenta", "Ver todas", "Ver perfil" sin funcionalidad.
- `SearchBar` en `/buscar` no conecta búsqueda con resultados (filtro pendiente).
- No existe manejo de ruta desconocida (404).
