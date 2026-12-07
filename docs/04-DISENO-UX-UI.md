# Cerca de Ti — Diseño UX/UI

Estado: IMPLEMENTADO PARCIAL / PROPUESTO
Última actualización: 2026-12-06
Fase: 2 — Diseño UX Detallado

> Este documento define los estándares visuales, patrones de interfaz,
> principios de accesibilidad y pantallas pendientes de diseñar.
> No es código: es la guía para implementar las fases 3 en adelante.

---

## 1. Identidad visual aprobada

### Paleta de colores

| Nombre | Variable CSS | Valor | Uso |
|---|---|---|---|
| Navy | `--navy` | `#10233f` | Color principal, fondos oscuros, texto de marca |
| Navy claro | `--navy-light` | `#183452` | Variante para degradados |
| Champaña | `--champagne` | `#d7c19a` | Acento, CTAs secundarios, detalles |
| Champaña claro | `--champagne-light` | `#eee3cf` | Fondos suaves, avatares |
| Tinta | `--ink` | `#17243a` | Texto principal sobre fondo claro |
| Silenciado | `--muted` | `#667085` | Texto secundario, metadatos |
| Blanco | `--white` | `#ffffff` | Fondos de tarjetas, superficies |
| Línea | `--line` | `#e8ecf2` | Bordes y divisores |

**Paleta de estados** (propuesta — a agregar en CSS en Fase 3):

| Estado | Color de fondo | Color de texto | Uso |
|---|---|---|---|
| Éxito | `#ecfdf5` | `#065f46` | Formulario enviado, acción completada |
| Error | `#fef2f2` | `#991b1b` | Validación fallida, error de red |
| Advertencia | `#fffbeb` | `#92400e` | Contenido pendiente, acción requerida |
| Información | `#eff6ff` | `#1e40af` | Mensajes neutrales, tooltips |

### Tipografía

| Rol | Fuente | Tamaño base | Uso |
|---|---|---|---|
| Cuerpo | `Inter, 'Segoe UI', Arial, sans-serif` | 16px | Todo el texto de cuerpo |
| Títulos destacados | `Georgia, 'Times New Roman', serif` | Variable (`clamp`) | h1, h2 de secciones principales |
| Interfaz | Hereda de cuerpo | 13–15px | Botones, labels, metadatos |

**Escala tipográfica recomendada**:
- `h1`: `clamp(34px, 5vw, 52px)` — títulos de página
- `h2`: `30px` — títulos de sección (desktop) / `26px` (móvil)
- `h3`: `18–20px` — títulos de tarjeta
- Cuerpo: `14–17px`
- Metadatos/etiquetas: `11–13px`

### Estilo general

- **Elegante, moderno, limpio y confiable.**
- Bordes redondeados: `8px` (inputs, botones) / `12–14px` (tarjetas).
- Sombras sutiles: `box-shadow: 0 8px 24px rgba(16, 35, 63, .05)`.
- Gradiente hero: `linear-gradient(135deg, #10233f 0%, #142c49 70%, #1a3657 100%)`.
- **No cambiar la identidad visual sin aprobación explícita de la fundadora.**

---

## 2. Componentes implementados

### Header (`src/components/Header.jsx`)
- Marca Cerca de Ti con logo CSS (círculo champaña + pin de ubicación).
- Botones "Iniciar sesión" y "Crear cuenta" (sin función hasta Fase 3).
- Menú hamburguesa funcional en móvil (abre/cierra con `aria-expanded`).
- `href="#/"` en el logo.

**Pendiente**: integrar estado de sesión (usuario logueado vs no logueado), menú de usuario, avatar.

---

### SearchBar (`src/components/SearchBar.jsx`)
- Campo de texto + selector de ciudad (Cali / Jamundí).
- Llama `onSearch({ query, location })` al enviar.
- Responsive: horizontal en desktop, vertical en móvil.

**Pendiente**: filtros adicionales (categoría, modalidad), búsqueda en tiempo real (Fase 6).

---

### CategoryCard (`src/components/CategoryCard.jsx`)
- Tarjeta botón con ícono SVG y título.
- Hover: eleva con sombra y sutil fondo champaña.

**Pendiente**: badge de cantidad de servicios disponibles.

---

### ActionCard (`src/components/ActionCard.jsx`)
- Tarjeta grande con dos tonos: `navy` y `champagne`.
- Ícono, eyebrow, título, descripción y CTA.

---

### Icon (`src/components/Icon.jsx`)
- SVG inline. Íconos disponibles:
  `pin, search, menu, close, wrench, bolt, paint, clean, garden, heart, education, calendar, special, arrow`
- Props: `name` (string), `size` (número, default 24).
- Todos tienen `aria-hidden="true"`.

**Pendiente**: ampliar set de íconos para estados (check, alert, info, star, user, settings, etc.).

---

### PageHeader (`src/components/PageHeader.jsx`)
- Encabezado de páginas secundarias con gradiente navy.
- Botón "Volver al inicio" con flecha girada 180°.
- Props: `eyebrow`, `title`, `onNavigate`.

---

### ServiceCard (`src/components/ServiceCard.jsx`)
- Tarjeta de proveedor: avatar (inicial), `h3` nombre, profesión, calificación, descripción, ubicación, reseñas.
- Botón "Ver perfil" (sin función hasta Fase 4).

**Pendiente**: foto real, enlace al perfil, badge de verificación, precio desde.

---

### NotFoundPage (`src/pages/NotFoundPage.jsx`)
- Página 404 con diseño consistente.
- Dos formas de regresar al inicio.

---

## 3. Pantallas pendientes de diseñar e implementar

### Fase 3 — Auth

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Elegir tipo de cuenta | `/#/registro/tipo` | Tres opciones visuales claras |
| Registro de cliente | `/#/registro/cliente` | 5–6 campos |
| Registro de proveedor | `/#/registro/profesional` | Campos extra de categoría/zona |
| Registro de empresa | `/#/registro/empresa` | Nombre comercial, NIT opcional |
| Inicio de sesión | `/#/sesion` | Email + contraseña + link a recuperar |
| Recuperar contraseña | `/#/recuperar` | Solo email |
| Nueva contraseña | `/#/nueva-contrasena` | Desde enlace del correo |
| Perfil de usuario (cliente) | `/#/mi-perfil` | Editar datos personales |

### Fase 4 — Perfil de proveedor

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Dashboard del proveedor | `/#/panel` | Resumen de solicitudes y servicios |
| Crear/editar perfil de proveedor | `/#/panel/perfil` | Indicador de completitud |
| Perfil público del proveedor | `/#/proveedor/:id` | Vista pública, sin datos privados |

### Fase 5 — Servicios

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Mis servicios | `/#/panel/servicios` | Lista con estados |
| Crear/editar servicio | `/#/panel/servicios/nuevo` | Formulario en pasos |
| Detalle del servicio | `/#/servicio/:id` | Vista pública |

### Fase 7 — Solicitudes

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Solicitar cotización | `/#/solicitar/:proveedorId` | Formulario de solicitud |
| Mis solicitudes (cliente) | `/#/mis-solicitudes` | Lista con estados |
| Detalle de solicitud | `/#/solicitud/:id` | Historia y cotización |
| Solicitudes recibidas (proveedor) | `/#/panel/solicitudes` | Cola de respuesta |

### Fase 8 — Favoritos y reseñas

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Mis favoritos | `/#/favoritos` | Lista de proveedores/servicios guardados |
| Escribir reseña | (modal o `/#/resena/:solicitudId`) | Solo tras solicitud completada |

### Fase 10 — Administración

| Pantalla | Ruta propuesta | Notas |
|---|---|---|
| Panel admin | `/#/admin` | Solo roles admin/moderador |
| Gestión de usuarios | `/#/admin/usuarios` | — |
| Moderación de servicios | `/#/admin/moderacion` | Cola de revisión |
| Gestión de reportes | `/#/admin/reportes` | — |
| Categorías y ciudades | `/#/admin/configuracion` | — |

---

## 4. Principios UX

### 4.1 Mobile-first

Toda pantalla debe diseñarse primero para un ancho de 360–390px y luego adaptarse a pantallas más grandes.

**Reglas móvil**:
- Botones mínimo 44px de alto (accesibilidad táctil).
- Texto mínimo 14px.
- Separación entre elementos interactivos: mínimo 8px.
- Formularios de una columna en móvil.
- Menú hamburguesa para navegación secundaria.

### 4.2 Accesibilidad (WCAG 2.1 nivel AA)

| Requisito | Estado actual | Pendiente |
|---|---|---|
| `lang="es"` en HTML | ✅ Implementado | — |
| `aria-label` en botones icónicos | ✅ Implementado | Revisar en nuevas pantallas |
| `aria-labelledby` en secciones | ✅ Implementado | — |
| `role` en zonas semánticas | ✅ Implementado | — |
| Texto alternativo en íconos | ✅ `aria-hidden="true"` | — |
| `sr-only` para labels ocultos | ✅ Implementado | — |
| Foco visible con outline | ✅ Implementado | — |
| Jerarquía de headings (h1→h2→h3) | ✅ Corregido en Fase 1 | Mantener en nuevos componentes |
| Contraste de color ≥ 4.5:1 | ⚠️ Pendiente de verificar | Fase 11 |
| Navegación por teclado completa | ⚠️ Parcial | Mejorar en modales y menús |
| `aria-live` en estados dinámicos | ✅ En estado vacío de búsqueda | Extender a más componentes |
| `aria-expanded` en menús | ✅ En hamburguesa | Mantener en dropdowns |
| `role="dialog"` en modales | ✅ En menú móvil | Extender a modales futuros |

**Regla de accesibilidad**: no usar solo el color para comunicar estados. Siempre acompañar con texto, ícono o patrón.

### 4.3 Formularios

**Principios**:
1. Etiquetas visibles siempre (nunca solo placeholder).
2. Mensajes de error específicos bajo el campo con error.
3. El botón de envío indica qué hace: "Crear cuenta", "Enviar solicitud", no solo "Enviar".
4. Deshabilitar el botón tras el primer clic para evitar duplicados.
5. Mostrar estado de carga mientras se procesa.
6. Confirmar antes de acciones destructivas (eliminar servicio, cancelar solicitud).

**Estados de un campo de formulario**:
- Normal: borde `--line`.
- Foco: borde `--navy` + outline accesible.
- Error: borde rojo + mensaje descriptivo abajo.
- Éxito/válido: borde verde sutil (opcional, no depender solo del color).
- Deshabilitado: fondo gris, cursor `not-allowed`.

### 4.4 Textos y tono de comunicación

**Principios**:
- Español de Colombia, claro y sin tecnicismos.
- Tutear al usuario ("Busca un profesional", no "Busque un profesional").
- Positivo y orientado a la acción.
- Mensajes de error: específicos, sin culpar al usuario.
- Mensajes de éxito: confirmación clara de lo que ocurrió.

**Ejemplos de tono**:

| ❌ Evitar | ✅ Preferir |
|---|---|
| "Error 500: internal server error" | "Algo salió mal. Intenta de nuevo o escríbenos." |
| "Operación completada satisfactoriamente" | "¡Listo! Tu solicitud fue enviada." |
| "El campo es requerido" | "Escribe tu nombre para continuar." |
| "Sin resultados" | "No encontramos servicios para esta búsqueda. Prueba con otras palabras." |
| "Usuario no autenticado" | "Inicia sesión para realizar esta acción." |

---

## 5. Estados de pantalla

Toda pantalla que carga datos o realiza acciones debe manejar estos 4 estados:

### 5.1 Cargando

```
[Animación de carga sutil — spinner o skeleton]
Texto: "Buscando profesionales..."
```

**Implementación**: `role="status"` + `aria-live="polite"` para lectores de pantalla.
No mostrar contenido parcial ni esqueletos demasiado complejos.

### 5.2 Vacío

Cuando no hay datos que mostrar:
- Ícono o ilustración amigable.
- Título descriptivo: "No tienes solicitudes activas".
- Acción sugerida: "Busca un profesional y envía tu primera solicitud".
- Botón o enlace de acción.

**Estado vacío actual**: IMPLEMENTADO en `/buscar` con texto y botón "Limpiar".

### 5.3 Error

Cuando algo falla:
- Mensaje amigable sin tecnicismos.
- Sugerencia de solución.
- Botón "Intentar de nuevo".
- Si es error de red: indicar que revise su conexión.
- Si persiste: ofrecer contacto de soporte.

### 5.4 Éxito

Cuando una acción se completa:
- Confirmación clara (texto + ícono si aplica).
- Qué ocurrirá a continuación.
- Siguiente paso sugerido.
- `role="status"` para lectores de pantalla.

**Estado de éxito actual**: IMPLEMENTADO en el formulario de registro de profesionales.

---

## 6. Breakpoints responsive

| Breakpoint | Ancho | Comportamiento |
|---|---|---|
| Móvil pequeño | < 390px | Texto reducido, grilla 2 col categorías |
| Móvil | 390px – 760px | 1 columna, buscador vertical, hamburguesa |
| Tableta | 761px – 980px | 3 columnas categorías, botones de sesión |
| Desktop | 981px – 1180px | 6 columnas, buscador horizontal, 2 col resultados |
| Desktop amplio | > 1180px | Contenido centrado en 1180px max |

**Estado actual**: IMPLEMENTADO en 4 breakpoints.

---

## 7. Patrones de navegación

### 7.1 Enrutamiento actual

Hash routing manual (`window.location.hash`). No usar React Router hasta analizar impacto.

| Ruta | Pantalla | Estado |
|---|---|---|
| `/#/` | Inicio | ✅ |
| `/#/buscar` | Búsqueda | ✅ |
| `/#/registro` | Registro provisional | ✅ |
| `/#/categoria/:slug` | Resultados por categoría | ✅ |
| `/#/*` (cualquier otra) | Página 404 | ✅ |

### 7.2 Navegación del header

**Desktop**: logo + "Iniciar sesión" + "Crear cuenta" (sin sesión) / logo + nombre + avatar (con sesión).
**Móvil**: logo + hamburguesa (con/sin sesión).

**Con sesión activa** (pendiente — Fase 3):
- Avatar del usuario en el header.
- Menú desplegable: Mi perfil / Mis solicitudes / Favoritos / Panel (si proveedor) / Cerrar sesión.

### 7.3 Navegación entre páginas

- El botón "Volver al inicio" en `PageHeader` solo lleva al inicio (`/#/`).
- En Fase 3+: implementar historial de navegación (`window.history`).
- No usar `href` absoluto sin `#` para mantener coherencia con hash routing.

---

## 8. Componentes pendientes de implementar (con especificaciones)

### 8.1 Toast / Notificación temporal

**Propósito**: confirmar acciones sin interrumpir el flujo.
**Especificaciones**:
- Aparece en la parte superior derecha (desktop) o superior centro (móvil).
- Duración: 4 segundos con barra de progreso opcional.
- Tipos: éxito (verde), error (rojo), información (azul).
- Botón "X" para cerrar manualmente.
- `role="alert"` para lectores de pantalla.

### 8.2 Modal de confirmación

**Propósito**: confirmar acciones destructivas (eliminar, cancelar).
**Especificaciones**:
- Overlay oscuro semitransparente.
- Título claro de la acción.
- Descripción de consecuencias.
- Dos botones: acción principal (en rojo para destructivas) y cancelar.
- Cierra con clic fuera o tecla Escape.
- Foco atrapado dentro del modal mientras esté abierto.
- `role="dialog"` + `aria-modal="true"`.

### 8.3 Badge de estado

**Propósito**: indicar estado de solicitudes, servicios y reseñas.
**Especificaciones**:
- Colores según estado (con texto, no solo color).
- Ejemplos: "Publicado" (verde), "Pendiente" (amarillo), "Rechazado" (rojo).

### 8.4 Selector de estrellas (rating)

**Propósito**: calificar servicios de 1 a 5 estrellas.
**Especificaciones**:
- Interactivo: hover ilumina estrellas.
- Accesible: `role="radiogroup"` con opciones de radio.
- Texto alternativo: "1 estrella: Muy malo" … "5 estrellas: Excelente".

### 8.5 Cargador (skeleton)

**Propósito**: indicar carga de contenido sin bloquear la interfaz.
**Especificaciones**:
- Mismo shape que el contenido que reemplaza.
- Animación sutil de pulso.
- `aria-busy="true"` en el contenedor.

---

## 9. Decisiones UX pendientes de la fundadora

| ID | Decisión | Opciones | Recomendación |
|---|---|---|---|
| `[DEC-UX1]` | ¿Formulario de registro en 1 paso o múltiples pasos? | 1 paso (rápido) vs pasos (menos abrumador) | 1 paso para cliente; 2 pasos para proveedor |
| `[DEC-UX2]` | ¿Mostrar precios siempre en las tarjetas de servicio? | Siempre / Solo si están disponibles | Solo si el proveedor los ingresó |
| `[DEC-UX3]` | ¿Favoritos con ícono de corazón visible en las tarjetas? | Sí (como en apps de e-commerce) / No (solo desde el perfil) | Sí, en tarjetas de búsqueda |
| `[DEC-UX4]` | ¿Galería de fotos en el perfil del proveedor: carrusel o grilla? | Carrusel (más visual) / Grilla (más compacta) | Grilla de 2–3 columnas en desktop; carrusel en móvil |
| `[DEC-UX5]` | ¿Dashboard del proveedor: como página separada o como pestaña? | Página `/panel` separada / Pestaña en la misma app | Página separada con su propia navegación |
| `[DEC-UX6]` | ¿Número de teléfono visible antes de solicitar? | Siempre / Solo al aceptar / Nunca (chat primero) | Solo al aceptar solicitud |
| `[DEC-UX7]` | ¿La app permite idioma inglés? | Solo español / Bilingüe | Solo español en MVP |
| `[DEC-UX8]` | ¿Mostrar calificación si tiene menos de 3 reseñas? | Sí / No | No; mostrar "Nuevo en la plataforma" |

---

## 10. Riesgos de UX detectados

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Formularios demasiado largos en registro de proveedor | Alto abandono | Dividir en pasos; datos mínimos primero |
| Usuario confundido entre rol cliente y proveedor | Pérdida de usuarios | Pantalla de selección clara con ejemplos |
| Búsqueda sin resultados frustra al usuario | Abandono | Estado vacío con sugerencias y alternativas |
| Proveedor no sabe por qué su servicio fue rechazado | Abandono de proveedores | Motivo de rechazo obligatorio por el moderador |
| Usuario no sabe en qué estado está su solicitud | Pérdida de confianza | Notificaciones claras en cada cambio de estado |
| Calificaciones falsas dañan la reputación de la plataforma | Pérdida de confianza | Solo reseñas vinculadas a solicitudes completadas |
| Número de teléfono expuesto sin consentimiento | Riesgo de spam/acoso | Control de visibilidad obligatorio para el proveedor |
| Menú hamburguesa sin funcionalidad de sesión en móvil | UX incompleta | Integrar opciones de sesión en Fase 3 |
