# Cerca de Ti — Modelo de Datos

Estado: PROPUESTO (sin migraciones ejecutadas)
Última actualización: 2026-12-06

> **IMPORTANTE**: este documento describe el modelo lógico propuesto en el Manual Maestro.
> **No ejecutar ninguna migración** hasta configurar Supabase con aprobación de la fundadora (Fase 3).
> Cada tabla se implementará por fases, en orden de dependencia.

---

## Convenciones

- Nombres de tablas y columnas en inglés (consistencia técnica).
- La interfaz de usuario está en español.
- Todos los `id` son `UUID` generados por la base de datos.
- Timestamps en UTC (`TIMESTAMPTZ`).
- Claves foráneas con `ON DELETE` definido caso a caso.
- RLS activado en todas las tablas expuestas al cliente.

---

## Tablas por fase de implementación

### FASE 3 — Autenticación y usuarios base

#### `auth.users` (gestionada por Supabase)
Supabase Auth gestiona esta tabla internamente.
No duplicar contraseñas. No modificar su esquema directamente.

#### `profiles`
Perfil público y privado de cada usuario registrado.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK, FK auth.users(id) ON DELETE CASCADE | Mismo id que Supabase Auth |
| display_name | TEXT | NOT NULL | Nombre visible en la plataforma |
| email_contact | TEXT | nullable | Correo opcional (protegido) |
| phone | TEXT | nullable | Teléfono privado |
| avatar_path | TEXT | nullable | Ruta en Supabase Storage |
| city_id | UUID | FK cities(id) | Ciudad del usuario |
| neighborhood | TEXT | nullable | Barrio aproximado |
| account_status | TEXT | DEFAULT 'active' | active / suspended / deleted_pending |
| preferred_language | TEXT | DEFAULT 'es' | Idioma preferido |
| terms_version | TEXT | nullable | Versión de términos aceptada |
| privacy_version | TEXT | nullable | Versión de política aceptada |
| accepted_terms_at | TIMESTAMPTZ | nullable | Fecha de aceptación |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

> No almacenar documentos de identidad aquí.

#### `user_roles`
Roles asignados a cada usuario (puede tener múltiples).

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK profiles(id) | |
| role | TEXT | NOT NULL | customer / provider / business / moderator / admin |
| assigned_by | UUID | nullable | Usuario que asignó el rol |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

Restricciones: `UNIQUE(user_id, role)`.
> `admin` y `moderator` solo se asignan desde proceso seguro del servidor. Nunca desde el frontend.

#### `cities`
Ciudades disponibles en la plataforma.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| name | TEXT | NOT NULL | Nombre de la ciudad |
| department | TEXT | NOT NULL | Departamento |
| country_code | CHAR(2) | DEFAULT 'CO' | Código de país |
| slug | TEXT | UNIQUE NOT NULL | URL amigable |
| is_active | BOOLEAN | DEFAULT true | Si está disponible en la plataforma |

Datos iniciales:
- Jamundí / Valle del Cauca / CO / jamundi
- Cali / Valle del Cauca / CO / cali

---

### FASE 5 — Categorías y servicios

#### `categories`
Categorías y subcategorías de servicios.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| parent_id | UUID | FK categories(id) nullable | Para subcategorías |
| name | TEXT | NOT NULL | Nombre visible |
| slug | TEXT | UNIQUE NOT NULL | URL amigable |
| description | TEXT | nullable | Descripción opcional |
| icon_key | TEXT | nullable | Clave del ícono (coincide con Icon.jsx) |
| sort_order | INTEGER | DEFAULT 0 | Orden de presentación |
| is_active | BOOLEAN | DEFAULT true | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

Categorías iniciales (corresponden con el frontend actual):
1. Belleza y cuidado personal — `belleza-y-cuidado-personal` — icon: `paint`
2. Hogar y limpieza — `hogar-y-limpieza` — icon: `clean`
3. Reparaciones y mantenimiento — `reparaciones-y-mantenimiento` — icon: `wrench`
4. Educación y clases — `educacion-y-clases` — icon: `education`
5. Eventos y celebraciones — `eventos-y-celebraciones` — icon: `calendar`
6. Servicios especiales — `servicios-especiales` — icon: `special`

#### `provider_profiles`
Perfil profesional de cada proveedor.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK profiles(id) UNIQUE | Un perfil por usuario |
| provider_type | TEXT | NOT NULL | individual / business |
| public_name | TEXT | NOT NULL | Nombre visible al público |
| description | TEXT | nullable | Descripción del proveedor |
| avatar_path | TEXT | nullable | Ruta en Storage |
| city_id | UUID | FK cities(id) | |
| service_area_description | TEXT | nullable | Descripción de zona de atención |
| contact_whatsapp | TEXT | nullable | Número WhatsApp (privado por defecto) |
| contact_visibility | TEXT | DEFAULT 'hidden' | hidden / after_request / public |
| verification_status | TEXT | DEFAULT 'unverified' | unverified / pending / verified / rejected |
| profile_status | TEXT | DEFAULT 'draft' | draft / pending_review / active / paused / suspended |
| years_experience | INTEGER | nullable | Años de experiencia declarados |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

> No exponer documentos privados ni ubicación residencial exacta.

#### `services`
Servicios publicados por proveedores.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| provider_id | UUID | FK provider_profiles(id) | |
| category_id | UUID | FK categories(id) | |
| title | TEXT | NOT NULL | Título del servicio |
| slug | TEXT | nullable | URL amigable |
| description | TEXT | NOT NULL | Descripción detallada |
| price_type | TEXT | NOT NULL | fixed / starting_at / range / quote |
| price_min | NUMERIC(12,2) | nullable | CHECK >= 0 |
| price_max | NUMERIC(12,2) | nullable | CHECK >= price_min |
| currency | CHAR(3) | DEFAULT 'COP' | |
| service_mode | TEXT | NOT NULL | at_home / at_business / online |
| city_id | UUID | FK cities(id) | |
| service_area | TEXT | nullable | Zona de atención |
| status | TEXT | DEFAULT 'draft' | draft / pending_review / published / paused / rejected / archived |
| moderation_note | TEXT | nullable | Solo visible a roles autorizados |
| published_at | TIMESTAMPTZ | nullable | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

#### `service_images`
Imágenes de servicios (ruta en Storage, no blob en base de datos).

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| service_id | UUID | FK services(id) | |
| storage_path | TEXT | NOT NULL | Ruta en Supabase Storage |
| alt_text | TEXT | nullable | Texto alternativo de accesibilidad |
| sort_order | INTEGER | DEFAULT 0 | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

#### `provider_gallery`
Galería de trabajos del proveedor (requiere consentimiento).

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| provider_id | UUID | FK provider_profiles(id) | |
| storage_path | TEXT | NOT NULL | |
| caption | TEXT | nullable | |
| sort_order | INTEGER | DEFAULT 0 | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

---

### FASE 7 — Solicitudes y cotizaciones

#### `service_requests`
Solicitudes de servicio de clientes a proveedores.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| customer_id | UUID | FK profiles(id) | |
| provider_id | UUID | FK provider_profiles(id) | |
| service_id | UUID | FK services(id) nullable | Servicio específico (opcional) |
| category_id | UUID | FK categories(id) | |
| city_id | UUID | FK cities(id) | |
| description | TEXT | NOT NULL | Descripción de la necesidad |
| preferred_mode | TEXT | nullable | Modalidad preferida |
| preferred_date | TIMESTAMPTZ | nullable | |
| budget_min | NUMERIC(12,2) | nullable | |
| budget_max | NUMERIC(12,2) | nullable | |
| status | TEXT | DEFAULT 'draft' | Ver estados abajo |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |
| completed_at | TIMESTAMPTZ | nullable | |

Estados de solicitud (interfaz en español):
- `draft` → Borrador
- `submitted` → Enviada
- `viewed` → Vista por el proveedor
- `quoted` → Cotización enviada
- `accepted` → Aceptada
- `declined` → Rechazada
- `cancelled` → Cancelada
- `completed` → Completada
- `disputed` → En disputa

#### `quotes`
Cotizaciones enviadas por proveedores.

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| request_id | UUID | FK service_requests(id) | |
| provider_id | UUID | FK provider_profiles(id) | |
| amount | NUMERIC(12,2) | nullable | |
| currency | CHAR(3) | DEFAULT 'COP' | |
| description | TEXT | NOT NULL | Detalle de la cotización |
| valid_until | TIMESTAMPTZ | nullable | |
| status | TEXT | DEFAULT 'pending' | pending / accepted / rejected / expired / withdrawn |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

---

### FASE 8 — Favoritos, reseñas y reportes

#### `favorites`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK profiles(id) | |
| provider_id | UUID | FK provider_profiles(id) nullable | |
| service_id | UUID | FK services(id) nullable | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

> CHECK: exactamente uno de `provider_id` o `service_id` debe ser no nulo.

#### `reviews`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| request_id | UUID | FK service_requests(id) UNIQUE | Una reseña por solicitud |
| customer_id | UUID | FK profiles(id) | |
| provider_id | UUID | FK provider_profiles(id) | |
| rating | SMALLINT | CHECK 1..5 | |
| comment | TEXT | nullable | |
| status | TEXT | DEFAULT 'pending' | pending / published / hidden / rejected |
| provider_response | TEXT | nullable | Respuesta del proveedor |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

#### `reports`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| reporter_id | UUID | FK profiles(id) | |
| target_type | TEXT | NOT NULL | profile / service / review / message |
| target_id | UUID | NOT NULL | ID del elemento reportado |
| reason | TEXT | NOT NULL | Motivo |
| description | TEXT | nullable | |
| status | TEXT | DEFAULT 'new' | new / reviewing / resolved / dismissed |
| assigned_to | UUID | nullable | Moderador asignado |
| resolution_note | TEXT | nullable | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

---

### FASE 10 — Administración y auditoría

#### `notifications`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| user_id | UUID | FK profiles(id) | |
| type | TEXT | NOT NULL | Tipo de notificación |
| title | TEXT | NOT NULL | |
| body | TEXT | NOT NULL | |
| data | JSONB | nullable | Datos adicionales |
| read_at | TIMESTAMPTZ | nullable | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

#### `audit_logs`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| id | UUID | PK | |
| actor_user_id | UUID | nullable | Usuario que realizó la acción |
| action | TEXT | NOT NULL | Acción realizada |
| entity_type | TEXT | NOT NULL | Tipo de entidad afectada |
| entity_id | UUID | nullable | |
| metadata | JSONB | nullable | Sin secretos |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

#### `app_settings`

| Columna | Tipo | Restricciones | Descripción |
|---|---|---|---|
| key | TEXT | PK | |
| value | JSONB | NOT NULL | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

---

### FASE 9 — Chat (fase posterior)

#### `conversations`
#### `conversation_participants`
#### `messages`

> Diseñar seguridad, moderación y retención antes de implementar.
> Ver sección 7.19-7.21 del Manual Maestro para el esquema detallado.

---

### FASE 12 — Monetización (fase futura)

#### `plans`
#### `subscriptions`
#### `payments`

> No implementar sin validación comercial, revisión legal, contable y técnica.
> Ver sección 7.22-7.24 del Manual Maestro.

---

## Índices recomendados

```sql
-- Búsqueda de proveedores
CREATE INDEX ON provider_profiles(city_id, profile_status);
CREATE INDEX ON services(category_id, city_id, status);
CREATE INDEX ON services(provider_id, status);

-- Solicitudes
CREATE INDEX ON service_requests(customer_id, created_at DESC);
CREATE INDEX ON service_requests(provider_id, status, created_at DESC);

-- Favoritos y reseñas
CREATE INDEX ON favorites(user_id);
CREATE INDEX ON reviews(provider_id, status);

-- Notificaciones
CREATE INDEX ON notifications(user_id, read_at, created_at DESC);
```

> Crear índices según consultas reales medidas. No crear índices indiscriminadamente.

---

## Políticas RLS (resumen)

| Tabla | Leer | Escribir |
|---|---|---|
| profiles | Propio perfil completo; datos públicos según configuración | Solo el propietario |
| user_roles | Solo autenticado (sus propios roles) | Solo servidor/admin |
| services | Publicados: público; borradores: solo propietario | Solo propietario |
| service_requests | Cliente y proveedor involucrados; admin | Solo el cliente (crear); transiciones controladas |
| favorites | Solo el propietario | Solo el propietario |
| reviews | Publicadas: público; pendientes: solo involucrados | Solo el cliente asociado |
| notifications | Solo el destinatario | Solo servidor |
| audit_logs | Solo admin | Solo servidor |

> RLS se configura y prueba antes de conectar el frontend en Fase 3.
