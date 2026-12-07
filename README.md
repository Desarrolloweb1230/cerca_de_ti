# Cerca de Ti

Plataforma digital de servicios locales que conecta clientes con profesionales y empresas en Colombia.
Mercado piloto: **Jamundí y Cali**, Valle del Cauca.

---

## Requisitos previos

- [Node.js](https://nodejs.org/) versión 18 o superior.
- [Visual Studio Code](https://code.visualstudio.com/) (recomendado).
- Sistema operativo: Windows 11 (entorno de la fundadora).

---

## Instalación

```bash
# 1. Abrir la carpeta del proyecto en la terminal de VS Code
cd C:\xampp\htdocs\cerca_de_ti

# 2. Instalar las dependencias
npm install
```

---

## Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre el navegador en: **http://localhost:5173**

La aplicación usa navegación por hash. Rutas disponibles:
- `http://localhost:5173/#/` → Página de inicio
- `http://localhost:5173/#/buscar` → Búsqueda de servicios
- `http://localhost:5173/#/registro` → Registro de profesionales
- `http://localhost:5173/#/categoria/educacion-y-clases` → Resultados por categoría

---

## Revisar calidad del código (lint)

```bash
npm run lint
```

---

## Generar build de producción

```bash
npm run build
```

Los archivos quedan en la carpeta `dist/`.

## Vista previa del build

```bash
npm run preview
```

---

## Estructura del proyecto

```
cerca_de_ti/
├── docs/               ← Documentación técnica y del producto
│   ├── 00-INDICE.md        ← Índice de todos los documentos
│   ├── 01-MANUAL-MAESTRO.txt ← Fuente de verdad del proyecto
│   ├── 05-ARQUITECTURA.md
│   ├── 06-MODELO-DATOS.md
│   ├── 10-PLAN-FASES.md
│   ├── 14-CHANGELOG.md
│   └── 15-ESTADO-ACTUAL.txt ← Estado actual y reanudación
├── src/
│   ├── App.jsx         ← Composición principal y enrutamiento
│   ├── App.css         ← Estilos globales y tokens de diseño
│   ├── components/     ← Componentes reutilizables
│   ├── pages/          ← Páginas de la aplicación
│   └── data/           ← Datos mock (solo desarrollo)
├── index.html
├── package.json
└── vite.config.js
```

---

## Documentación

Toda la documentación técnica y de producto está en la carpeta [`docs/`](./docs/).
Comenzar por [`docs/00-INDICE.md`](./docs/00-INDICE.md).

La fuente de verdad del producto es [`docs/01-MANUAL-MAESTRO.txt`](./docs/01-MANUAL-MAESTRO.txt).

---

## Estado actual

Ver [`docs/15-ESTADO-ACTUAL.txt`](./docs/15-ESTADO-ACTUAL.txt) para saber en qué fase está el proyecto y cómo reanudar el trabajo.
