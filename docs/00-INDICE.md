# Cerca de Ti — Índice de Documentación

Última actualización: 2026-12-06

Todos los documentos se encuentran en la carpeta `/docs`. Este índice es el punto de entrada para cualquier consulta técnica o de producto.

---

## 📋 Documentos de control

| Archivo | Descripción | Estado |
|---|---|---|
| [00-INDICE.md](./00-INDICE.md) | Este índice | ACTIVO |
| [01-MANUAL-MAESTRO.txt](./01-MANUAL-MAESTRO.txt) | Fuente de verdad del producto y desarrollo | APROBADO |
| [15-ESTADO-ACTUAL.txt](./15-ESTADO-ACTUAL.txt) | Registro vivo de avances, errores y reanudación | ACTIVO |
| [14-CHANGELOG.md](./14-CHANGELOG.md) | Historial de cambios por versión | ACTIVO |

---

## 📐 Documentos técnicos

| Archivo | Descripción | Estado |
|---|---|---|
| [05-ARQUITECTURA.md](./05-ARQUITECTURA.md) | Estructura del proyecto, decisiones técnicas y diagramas | IMPLEMENTADO PARCIAL |
| [06-MODELO-DATOS.md](./06-MODELO-DATOS.md) | Tablas, relaciones, índices y políticas RLS | PROPUESTO |
| [10-PLAN-FASES.md](./10-PLAN-FASES.md) | Etapas de desarrollo, dependencias y puertas de aprobación | ACTIVO |
| [03-FLUJOS-USUARIO.md](./03-FLUJOS-USUARIO.md) | Flujos completos por rol con diagramas Mermaid | PROPUESTO |
| [04-DISENO-UX-UI.md](./04-DISENO-UX-UI.md) | Tokens de diseño, componentes, responsive y accesibilidad | IMPLEMENTADO PARCIAL |

---

## 📄 Documentos pendientes de crear

Los siguientes archivos están definidos en el Manual Maestro (sección 12) y deben crearse a medida que se avance en las fases:

| Archivo | Descripción | Fase recomendada |
|---|---|---|
| 02-REQUISITOS.md | Requisitos funcionales y no funcionales | Fase 0 |
| 07-SEGURIDAD-PRIVACIDAD.md | Amenazas, RLS, datos y controles | Fase 3 |
| 08-API-CONTRATOS.md | Endpoints, servicios y contratos | Fase 3 |
| 09-PRUEBAS.md | Estrategia, casos y resultados | Fase 3 |
| 11-DECISIONES-TECNICAS.md | ADR con fecha, contexto y decisión | Continua |
| 12-DESPLIEGUE-RESPALDO.md | Entornos, publicación y recuperación | Fase 11 |
| 13-MODELO-NEGOCIO.md | Monetización y validación | Fase 12 |

---

## 🔗 Archivos clave del proyecto

| Archivo | Propósito |
|---|---|
| `README.md` | Instalación y ejecución local |
| `package.json` | Dependencias y scripts |
| `vite.config.js` | Configuración del bundler |
| `.oxlintrc.json` | Reglas de linting |
| `.gitignore` | Archivos excluidos de Git |
| `index.html` | Punto de entrada HTML |
| `src/main.jsx` | Punto de entrada React |
| `src/App.jsx` | Composición principal y enrutamiento hash |
| `src/App.css` | Estilos globales, tokens de diseño y componentes |

---

## 📌 Convenciones de estado

- **PROPUESTO**: definido en el manual, no implementado.
- **EN DESARROLLO**: trabajo en curso.
- **IMPLEMENTADO**: código escrito, no necesariamente probado.
- **PROBADO**: revisado manualmente o por pruebas automatizadas.
- **APROBADO**: revisado y aprobado por la fundadora.
- **BLOQUEADO**: no puede avanzar; motivo registrado en 15-ESTADO-ACTUAL.txt.
