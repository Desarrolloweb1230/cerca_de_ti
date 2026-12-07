# Cerca de Ti — Plan de Fases de Desarrollo

Estado: ACTIVO
Última actualización: 2026-12-06

> Las fases se ejecutan en orden. No avanzar sin aprobar la puerta de cada fase.
> Cada tarea es pequeña, verificable y aprobada por la fundadora.

---

## Resumen de fases

| Fase | Nombre | Estado | Puerta |
|---|---|---|---|
| 0 | Documentación y auditoría | ✅ COMPLETADA | Diagnóstico aprobado |
| 1 | Fundación del frontend | ✅ COMPLETADA | Rutas y navegación probadas |
| 2 | Diseño UX detallado | ✅ COMPLETADA | Prototipo y requisitos aprobados |
| 3 | Backend y autenticación | PENDIENTE | Auth segura y RLS probados |
| 4 | Proveedores y empresas | PENDIENTE | Perfiles guardan con permisos |
| 5 | Categorías y servicios | PENDIENTE | Publicar/editar con permisos |
| 6 | Búsqueda | PENDIENTE | Resultados correctos y estados |
| 7 | Solicitudes y cotizaciones | PENDIENTE | Flujo completo con cuentas test |
| 8 | Favoritos, reseñas y reportes | PENDIENTE | Integridad y permisos OK |
| 9 | Comunicación | PENDIENTE | Consentimiento y controles OK |
| 10 | Administración | PENDIENTE | Acceso privilegiado validado |
| 11 | Seguridad y prelanzamiento | PENDIENTE | Checklist aprobado |
| 12 | Monetización | PENDIENTE | Revisión legal/contable/técnica |
| 13 | Piloto Jamundí/Cali | PENDIENTE | Métricas revisadas |
| 14 | Expansión | PENDIENTE | Capacidad operativa demostrada |

---

## FASE 0 — Documentación y Auditoría

**Objetivo**: establecer la base documental y entender el estado real del proyecto.

**Estado**: EN DESARROLLO

### Tareas

- [x] Leer el Manual Maestro completo.
- [x] Auditar código, rutas, dependencias y estructura existente.
- [x] Crear `docs/00-INDICE.md`.
- [x] Crear `docs/14-CHANGELOG.md`.
- [x] Crear `docs/05-ARQUITECTURA.md`.
- [x] Crear `docs/06-MODELO-DATOS.md`.
- [x] Crear `docs/10-PLAN-FASES.md` (este archivo).
- [x] Crear `docs/15-ESTADO-ACTUAL.txt`.
- [x] Actualizar `README.md`.
- [ ] Fundadora revisa y aprueba el diagnóstico.

**Puerta de aprobación**: diagnóstico real aprobado por la fundadora.

---

## FASE 1 — Fundación del Frontend

**Objetivo**: completar la base del frontend: navegación, responsive, páginas esenciales y calidad de código.

**Estado**: PENDIENTE (esperando aprobación de Fase 0)

### Tareas propuestas

1. **Inicializar Git** — proteger el trabajo existente con control de versiones.
2. **Crear página 404** — componente `NotFoundPage` para rutas desconocidas.
3. **Conectar búsqueda en /buscar** — pasar `onSearch` a `SearchBar` y filtrar resultados.
4. **Corregir `name` en package.json** — cambiar de `"proyectos_futuros"` a `"cerca-de-ti"`.
5. **Ejecutar lint y build** — verificar que no hay errores con `npm run lint` y `npm run build`.
6. **Verificar responsive** — probar en móvil (360px), tableta (768px) y escritorio (1280px).
7. **Revisar accesibilidad básica** — teclado, contraste y etiquetas semánticas.

### Puerta de aprobación
- Rutas `/#/`, `/#/buscar`, `/#/registro`, `/#/categoria/:slug` y ruta desconocida funcionan correctamente.
- Sin errores en consola del navegador ni en lint.
- Build de producción exitoso.

---

## FASE 2 — Diseño UX Detallado

**Objetivo**: definir y documentar los flujos completos de cliente, proveedor y empresa antes de implementar el backend.

**Estado**: PENDIENTE

### Tareas propuestas

1. Documentar flujo de registro/login (cliente y proveedor).
2. Documentar flujo de búsqueda y contacto.
3. Documentar flujo de publicación de servicio.
4. Documentar flujo de solicitud y cotización.
5. Crear `docs/03-FLUJOS-USUARIO.md`.
6. Crear `docs/04-DISENO-UX-UI.md` con tokens, componentes y maquetas.
7. Revisar accesibilidad y responsive en todas las páginas planificadas.

### Puerta de aprobación
- Flujos y maquetas aprobadas por la fundadora.
- `docs/03-FLUJOS-USUARIO.md` completo.

---

## FASE 3 — Backend y Autenticación

**Objetivo**: conectar la aplicación a Supabase con autenticación real, perfiles y RLS.

**Estado**: PENDIENTE

### Tareas propuestas

1. Crear proyecto en Supabase (gratuito).
2. Configurar variables de entorno (`.env.local`, nunca en repositorio).
3. Instalar `@supabase/supabase-js`.
4. Crear archivo `src/lib/supabase.js` (cliente Supabase).
5. Implementar registro con correo y contraseña.
6. Implementar inicio de sesión y cierre de sesión.
7. Implementar recuperación de contraseña.
8. Crear tablas: `cities`, `profiles`, `user_roles`.
9. Activar RLS en todas las tablas.
10. Crear rutas protegidas (requieren sesión activa).
11. Crear `docs/07-SEGURIDAD-PRIVACIDAD.md`.
12. Probar con cuentas separadas: cliente, proveedor y admin.

### Dependencias
- Aprobación de Fase 2 (flujos definidos).
- Cuenta de Supabase (gratuita).
- Dominio o URL temporal para confirmación de correo.

### Puerta de aprobación
- Registro, login y recuperación de contraseña funcionan.
- RLS impide acceso no autorizado (probado con cuentas separadas).
- Secretos no expuestos en el código ni en el repositorio.

---

## FASE 4 — Proveedores y Empresas

**Objetivo**: perfil profesional y comercial funcional con edición y estados.

**Estado**: PENDIENTE (depende de Fase 3)

### Tareas propuestas

1. Crear tabla `provider_profiles` con RLS.
2. Formulario de creación/edición de perfil de proveedor.
3. Subida de avatar a Supabase Storage.
4. Estados del perfil: borrador, pendiente de revisión, activo, pausado.
5. Vista pública del perfil de proveedor.
6. Zonas de atención y modalidades.

### Puerta de aprobación
- Perfiles se guardan y muestran correctamente.
- Solo el propietario puede editar su perfil (probado con RLS).

---

## FASE 5 — Categorías y Servicios

**Objetivo**: CRUD de servicios con imágenes y moderación básica.

**Estado**: PENDIENTE (depende de Fase 4)

### Tareas propuestas

1. Crear tablas: `categories`, `services`, `service_images`, `provider_gallery`.
2. Cargar categorías desde base de datos (reemplazar hardcoded en frontend).
3. Formulario de publicación de servicio.
4. Subida de imágenes a Storage con validación de MIME y tamaño.
5. Estados del servicio: borrador, pendiente, publicado, pausado, rechazado.
6. Moderación básica desde panel admin.

### Puerta de aprobación
- Publicar, editar y pausar servicios funciona.
- Imágenes inválidas son bloqueadas.
- Permisos verificados (proveedor no edita servicios ajenos).

---

## FASE 6 — Búsqueda

**Objetivo**: búsqueda y descubrimiento real conectado a la base de datos.

**Estado**: PENDIENTE (depende de Fase 5)

### Tareas propuestas

1. Búsqueda por texto libre en servicios y proveedores.
2. Filtro por categoría.
3. Filtro por ciudad.
4. Filtro por modalidad.
5. Paginación o carga progresiva.
6. Estado sin resultados con sugerencias.
7. Crear `docs/08-API-CONTRATOS.md` con contratos de búsqueda.

### Puerta de aprobación
- Resultados correctos en diferentes combinaciones de filtros.
- Estado vacío y de error se muestran correctamente.
- Sin filtros que aparenten funcionar sin estar conectados.

---

## FASE 7 — Solicitudes y Cotizaciones

**Objetivo**: flujo completo de solicitud de servicio entre cliente y proveedor.

**Estado**: PENDIENTE (depende de Fase 6)

### Tareas propuestas

1. Crear tablas: `service_requests`, `quotes`.
2. Formulario de solicitud (cliente).
3. Panel de solicitudes recibidas (proveedor).
4. Responder, cotizar, aceptar o rechazar.
5. Cancelación con reglas claras.
6. Notificaciones básicas (dentro de la app o correo).
7. Evitar duplicados por doble clic.

### Puerta de aprobación
- Flujo completo probado con cuentas de prueba separadas.
- Estados de solicitud correctos y trazables.
- Sin duplicados por doble envío.

---

## FASE 8 — Favoritos, Reseñas y Reportes

**Estado**: PENDIENTE (depende de Fase 7)

### Tareas propuestas

1. Favoritos: agregar/quitar proveedor o servicio.
2. Reseñas vinculadas a solicitudes completadas.
3. Reportes de perfil, servicio o reseña.
4. Moderación de reportes desde panel admin.

### Puerta de aprobación
- Integridad de datos verificada.
- Permisos correctos (solo el dueño ve sus favoritos).
- No es posible fabricar reseñas sin solicitud completada.

---

## FASE 9 — Comunicación

**Estado**: PENDIENTE (depende de Fase 7)

### Tareas propuestas

1. Contacto por WhatsApp: enlace seguro y explícito, solo cuando el proveedor lo autorice.
2. (Fase posterior) Chat interno: solo después de diseñar seguridad, moderación y retención.

### Puerta de aprobación
- Consentimiento del proveedor verificado.
- No se exponen números privados sin autorización.

---

## FASE 10 — Administración

**Estado**: PENDIENTE (depende de Fase 8)

### Tareas propuestas

1. Panel administrativo con acceso exclusivo (roles validados en backend).
2. Gestión de categorías desde panel.
3. Revisión de perfiles y servicios.
4. Gestión de reportes y reseñas.
5. Suspender/reactivar contenido o cuentas.
6. Métricas agregadas básicas.
7. Registro de auditoría.

### Puerta de aprobación
- Acceso privilegiado validado solo desde backend.
- Admin no puede asignarse rol desde el navegador.

---

## FASE 11 — Seguridad y Prelanzamiento

**Estado**: PENDIENTE

### Tareas propuestas

1. Pruebas integrales de seguridad y RLS.
2. Revisión de accesibilidad (WCAG básico).
3. Revisión legal: privacidad, términos, Ley 1581 de 2012.
4. Configurar copias de seguridad.
5. Monitoreo de errores.
6. Pruebas de rendimiento básicas.
7. Crear `docs/12-DESPLIEGUE-RESPALDO.md`.

### Puerta de aprobación
- Checklist de lanzamiento completado y aprobado por la fundadora.
- Revisión legal confirmada (asesoría jurídica si es necesario).

---

## FASE 12 — Monetización

**Estado**: PENDIENTE (no implementar sin validación comercial)

### Condiciones previas
- Validación de disposición a pagar con proveedores reales.
- Definición de precios, impuestos y facturación.
- Revisión legal y contable.
- Proveedor de pagos seleccionado (sin almacenar datos de tarjetas).

---

## FASE 13 — Piloto Jamundí / Cali

**Estado**: PENDIENTE

### Tareas propuestas

1. Incorporación de proveedores reales en las 6 categorías.
2. Pruebas con usuarios reales.
3. Soporte y resolución de problemas.
4. Métricas: búsquedas → contactos → solicitudes respondidas.

### Puerta de aprobación
- Métricas positivas y problemas críticos resueltos.

---

## FASE 14 — Expansión

**Estado**: PENDIENTE

Nuevas ciudades solo cuando la operación piloto sea estable y medida.

---

## MVP mínimo viable

Según el Manual Maestro, el MVP debe incluir:

- [x] Página de inicio.
- [x] Categorías.
- [x] Selector de Jamundí/Cali.
- [ ] Registro e inicio de sesión (Fase 3).
- [ ] Perfil básico de cliente (Fase 3).
- [ ] Perfil de proveedor (Fase 4).
- [ ] Publicación de servicios (Fase 5).
- [ ] Búsqueda y filtros esenciales (Fase 6).
- [ ] Ver perfil y contactar/solicitar cotización (Fase 7).
- [ ] Panel sencillo para gestionar solicitudes (Fase 7).
- [ ] Reportar contenido (Fase 8).
- [ ] Administración básica (Fase 10).
- [ ] Políticas de privacidad y términos (Fase 11).
- [ ] RLS y pruebas de seguridad (Fase 3-11).
