# Cerca de Ti — Changelog

Formato: [Versión] AAAA-MM-DD — Descripción
Categorías: AÑADIDO · CAMBIADO · CORREGIDO · ELIMINADO · SEGURIDAD · PENDIENTE

---

## [0.3.0] 2026-12-06 — Fase 2: Diseño UX detallado completado

### AÑADIDO
- `docs/03-FLUJOS-USUARIO.md`: flujos completos por rol (8 secciones, A–H) con:
  - 26 decisiones pendientes identificadas para la fundadora.
  - 7 diagramas Mermaid (registro, login, búsqueda, publicación, estados de solicitud, contacto WhatsApp, reseña).
  - Flujos para Visitante, Cliente, Profesional, Empresa y Administrador.
  - Reglas de seguridad y privacidad en cada flujo.
- `docs/04-DISENO-UX-UI.md`: guía de diseño UX/UI con:
  - Paleta de colores completa (actual + propuesta para estados).
  - Escala tipográfica.
  - Inventario de componentes implementados y pendientes.
  - 4 estados de pantalla: cargando, vacío, error, éxito.
  - Principios de accesibilidad (tabla de verificación).
  - Patrones de formularios y navegación.
  - Breakpoints responsive documentados.
  - 5 componentes pendientes especificados (Toast, Modal, Badge, Rating, Skeleton).
  - 8 decisiones UX pendientes de la fundadora.
  - 8 riesgos de UX identificados con mitigación.

### CAMBIADO
- `docs/00-INDICE.md`: añadidos docs 03 y 04 en la tabla de documentos técnicos; eliminados de la tabla de pendientes.
- `docs/10-PLAN-FASES.md`: Fases 0, 1 y 2 marcadas como COMPLETADAS.
- `docs/15-ESTADO-ACTUAL.txt`: actualizado con el avance de Fase 2.



### AÑADIDO
- `src/pages/NotFoundPage.jsx`: página 404 con diseño consistente, botones "Volver al inicio" e "Ir al inicio".
- `src/utils/text.js`: utilidades `removeAccents` y `toSlug` centralizadas (DRY).
- Búsqueda funcional en `/buscar`: filtra por nombre, profesión, descripción y categoría.
- Normalización de tildes en búsqueda: buscar "educacion" encuentra "Educación y clases".
- Estado vacío en búsqueda con mensaje amigable y enlace para ver todos.
- Botón "Limpiar" que resetea el input y los resultados.
- Menú hamburguesa funcional en móvil: abre/cierra, `aria-expanded`, `role="dialog"`, ícono X.
- Ícono `close` en `Icon.jsx`.
- Estado vacío en `CategoryResultsPage` ("Aún no hay servicios en esta categoría").

### CAMBIADO
- `App.jsx`: importa `NotFoundPage` y `toSlug`; elimina duplicación de slug inline.
- `App.jsx`: ruta 404 para cualquier ruta desconocida (incluida categoría inválida).
- `App.jsx`: botón "Ver todas" navega a `/#/buscar`.
- `Header.jsx`: `href="/"` → `href="#/"` (consistente con hash routing).
- `Header.jsx`: componente stateful para manejar el menú móvil.
- `ServiceCard.jsx`: `<h2>` → `<h3>` (jerarquía semántica correcta).
- `CategoryResultsPage.jsx`: usa `toSlug` centralizado; elimina `categorySlugMap` y `getCategorySlug` duplicados.
- `App.css`: `white-space: nowrap` en `.view-all`; estilos para mobile-menu, empty-results, not-found, clear-search, `h3` en service-card.
- `package.json`: `name` → `"cerca-de-ti"`.

### CORREGIDO
- ERR-001: nombre del paquete corregido.
- ERR-002: búsqueda en `/buscar` ahora filtra resultados.
- ERR-003: rutas desconocidas muestran página 404.
- ERR-006: jerarquía de headings en ServiceCard (h2→h3).
- ERR-007: "Ver todas" ya no se parte en móvil.
- ERR-008: `href="#/"` en logo del Header.

### PRUEBAS
- `npm run lint` → sin errores.
- `npm run build` → exitoso (30 módulos).
- Consola navegador → 0 errores en 7 rutas.
- Búsqueda probada con tildes, sin tildes, vacío y limpiar.
- Responsive verificado: 390px, 768px, 1280px.
- Accesibilidad: h3 confirmado en accessibility tree.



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
