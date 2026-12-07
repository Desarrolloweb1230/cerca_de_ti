# Cerca de Ti — Arquitectura del Proyecto

Estado: IMPLEMENTADO PARCIAL (Fase 1 en curso)
Última actualización: 2026-12-06

---

## 1. Stack tecnológico actual

| Capa | Tecnología | Versión | Estado |
|---|---|---|---|
| UI Framework | React | ^19.3.1 | IMPLEMENTADO |
| Bundler | Vite | ^8.4.0 | IMPLEMENTADO |
| Lenguaje | JavaScript (JSX) | ES Modules | IMPLEMENTADO |
| Linting | Oxlint | ^1.94.0 | IMPLEMENTADO |
| Estilos | CSS puro con variables | — | IMPLEMENTADO |
| Enrutamiento | Hash routing manual | — | IMPLEMENTADO |
| Backend | Supabase (Auth + PostgreSQL + Storage) | — | PROPUESTO |
| Hosting | Por definir | — | PROPUESTO |

> **Sin TypeScript aún.** El manual propone evaluarlo; no se agrega sin aprobación.
> **Sin React Router aún.** El enrutamiento hash manual funciona; no se migra sin análisis.

---

## 2. Estructura de archivos actual

```
cerca_de_ti/
├── index.html                    ← punto de entrada HTML
├── package.json                  ← dependencias y scripts
├── vite.config.js                ← configuración del bundler
├── .oxlintrc.json                ← reglas de linting
├── .gitignore
├── docs/
│   ├── 00-INDICE.md
│   ├── 01-MANUAL-MAESTRO.txt
│   ├── 05-ARQUITECTURA.md        ← este archivo
│   ├── 06-MODELO-DATOS.md
│   ├── 10-PLAN-FASES.md
│   ├── 14-CHANGELOG.md
│   └── 15-ESTADO-ACTUAL.txt
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx                  ← punto de entrada React
    ├── App.jsx                   ← composición principal + enrutamiento
    ├── App.css                   ← estilos globales, tokens y componentes
    ├── index.css                 ← reset y base tipográfica
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    ├── components/               ← componentes compartidos reutilizables
    │   ├── ActionCard.jsx
    │   ├── CategoryCard.jsx
    │   ├── Header.jsx
    │   ├── Icon.jsx
    │   ├── PageHeader.jsx
    │   ├── SearchBar.jsx
    │   └── ServiceCard.jsx
    ├── data/
    │   └── mockServices.js       ← datos ficticios de ejemplo (solo dev)
    └── pages/
        ├── CategoryResultsPage.jsx
        ├── ProfessionalRegistrationPage.jsx
        └── SearchServicesPage.jsx
```

### Estructura objetivo (del Manual Maestro, adoptar gradualmente)

```
src/
├── app/             ← configuración y composición principal
├── assets/
├── components/      ← componentes compartidos
├── features/
│   ├── auth/
│   ├── search/
│   ├── categories/
│   ├── providers/
│   ├── services/
│   ├── requests/
│   ├── favorites/
│   ├── reviews/
│   └── admin/
├── hooks/
├── lib/             ← clientes y configuración de librerías (Supabase)
├── services/        ← acceso a APIs y backend
├── utils/
├── styles/
├── routes/
└── main.jsx
```

> No reorganizar sin analizar impacto y aprobación. Migrar gradualmente.

---

## 3. Enrutamiento

El proyecto usa **hash routing manual** (sin React Router):

```js
// App.jsx — leer la ruta del hash
const getRoute = () => window.location.hash.replace(/^#/, '') || '/'
const navigate = (route) => { window.location.hash = route }
```

| Ruta hash | Componente | Estado |
|---|---|---|
| `/#/` | Home (App.jsx) | IMPLEMENTADO |
| `/#/buscar` | SearchServicesPage | IMPLEMENTADO |
| `/#/registro` | ProfessionalRegistrationPage | IMPLEMENTADO |
| `/#/categoria/:slug` | CategoryResultsPage | IMPLEMENTADO |
| Cualquier otra | *(nada — pantalla vacía)* | PENDIENTE (404) |

> **Nota**: el Manual Maestro indica que no se debe cambiar el hash routing sin análisis y aprobación.

---

## 4. Componentes implementados

### `Header`
- Marca Cerca de Ti con logo CSS (círculo champaña + pin).
- Botones "Iniciar sesión" y "Crear cuenta" (UI, sin función hasta Fase 3).
- Menú hamburguesa en móvil (ícono, sin función hasta Fase 1/3).
- Responsive: oculta botones en < 760px; muestra ícono de menú.

### `SearchBar`
- Formulario con campo de texto y selector de ciudad (Cali / Jamundí).
- Llama `onSearch({ query, location })` al hacer submit.
- **Problema**: en `SearchServicesPage` no se le pasa `onSearch`, por lo que buscar no filtra resultados.

### `CategoryCard`
- Tarjeta de botón con ícono y título.
- Llama `onSelect({ icon, title })` al hacer clic.
- El ícono se pasa como clave al componente `Icon`.

### `ActionCard`
- Tarjeta grande con tono (`navy` o `champagne`), ícono, título, descripción y CTA.
- Llama `onAction` al hacer clic en el botón.

### `Icon`
- SVG inline con íconos predefinidos: `pin, search, menu, wrench, bolt, paint, clean, garden, heart, education, calendar, special, arrow`.
- Props: `name` (string), `size` (número, default 24).

### `PageHeader`
- Encabezado de páginas secundarias con gradiente navy.
- Botón "Volver al inicio" que navega a `/#/`.
- Props: `eyebrow`, `title`, `onNavigate`.

### `ServiceCard`
- Tarjeta de proveedor con avatar (inicial del nombre), nombre, profesión, calificación, descripción, ubicación y reseñas.
- Botón "Ver perfil" sin función (pendiente).

---

## 5. Tokens de diseño (CSS)

Definidos en `src/App.css`:

```css
--navy:           #10233f   /* color principal, fondos oscuros */
--navy-light:     #183452   /* variante clara de navy */
--champagne:      #d7c19a   /* acento, CTAs, detalles */
--champagne-light:#eee3cf   /* fondo champagne suave */
--ink:            #17243a   /* texto principal */
--muted:          #667085   /* texto secundario */
--white:          #ffffff
--line:           #e8ecf2   /* bordes y divisores */
```

Tipografía:
- Cuerpo: `Inter, 'Segoe UI', Arial, sans-serif`
- Títulos destacados: `Georgia, 'Times New Roman', serif`

---

## 6. Datos mock

`src/data/mockServices.js` contiene 6 registros de ejemplo, uno por categoría.
**Solo para desarrollo.** Deben reemplazarse con datos reales de Supabase en Fase 5-6.

---

## 7. Calidad y linting

- **Oxlint** configurado con reglas `react/rules-of-hooks` (error) y `react/only-export-components` (warn).
- Ejecutar: `npm run lint`
- No hay pruebas automatizadas todavía (pendiente de Fase 3+).

---

## 8. Backend propuesto (PROPUESTO — no implementado)

Según el Manual Maestro:
- **Supabase Auth** para autenticación.
- **PostgreSQL de Supabase** para datos.
- **Supabase Storage** para imágenes.
- **Row Level Security (RLS)** en todas las tablas expuestas al cliente.
- Variables de entorno en `.env.local` (nunca en el repositorio).

Variables de entorno previstas (no crear hasta Fase 3):
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxx
```

---

## 9. Responsive

| Breakpoint | Columnas de categorías | Layout |
|---|---|---|
| > 980px | 6 columnas | 2 columnas en resultados/acciones |
| 981px–760px | 3 columnas | 1 columna en resultados |
| 761px–390px | 2 columnas | 1 columna todo |
| < 390px | 2 columnas compactas | Tipografía reducida |

---

## 10. Decisiones técnicas registradas

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-06 | Hash routing manual en lugar de React Router | Sin dependencias extra; funciona para el MVP; aprobado en manual |
| 2026-12-06 | JavaScript en lugar de TypeScript | Inicio más simple; TypeScript evaluado para fases futuras |
| 2026-12-06 | Oxlint en lugar de ESLint | Creado por el template de Vite; más rápido; compatible |
| 2026-12-06 | CSS puro en lugar de Tailwind/CSS Modules | Sin dependencias extra; tokens de diseño propios funcionan |
