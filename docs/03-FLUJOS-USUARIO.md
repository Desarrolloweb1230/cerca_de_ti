# Cerca de Ti — Flujos de Usuario

Estado: IMPLEMENTADO (documentación) | Fase 2
Última actualización: 2026-12-06
Autor: GitHub Copilot — revisión pendiente de la fundadora

> Este documento describe los recorridos completos por rol en la plataforma.
> No es código: es el diseño de la experiencia antes de programar el backend.
> Los flujos siguen las definiciones del Manual Maestro (secciones 2, 4 y 16).

---

## Convenciones

| Símbolo | Significado |
|---|---|
| ➡️ | Paso siguiente |
| ⚠️ | Error o caso especial |
| 🔒 | Requiere autenticación |
| 📱 | Consideración especial para móvil |
| ✅ | Estado de éxito |
| ❌ | Estado de error |
| `[DEC-XX]` | Decisión pendiente de la fundadora |
| **PROPUESTO** | Diseñado, no implementado |
| **IMPLEMENTADO** | Código existente |

---

## Resumen de roles

| Rol | Puede hacer | Restricciones |
|---|---|---|
| **Visitante** | Explorar, buscar, ver perfiles públicos | No puede contactar, guardar ni reseñar |
| **Cliente** | Todo lo anterior + contactar, solicitar, guardar, calificar | No puede publicar servicios |
| **Profesional** | Todo lo de cliente + publicar servicios, recibir solicitudes | No puede moderar otros perfiles |
| **Empresa** | Igual que profesional + gestionar equipo (fase posterior) | No puede asignarse rol de admin |
| **Administrador** | Gestión completa de la plataforma | Solo se asigna desde servidor; nunca desde frontend |

> Una misma persona puede tener rol de cliente y proveedor simultáneamente.
> `[DEC-A3]` Ver sección A — Decisión pendiente sobre cómo mostrar el cambio de modo.

---

## A. Registro e inicio de sesión

### A1. Pantalla de bienvenida y elección de tipo de cuenta

**Quién**: cualquier visitante que hace clic en "Crear cuenta".

**Pasos**:
1. Usuario llega a la pantalla de selección de tipo de cuenta.
2. Ve tres opciones claramente diferenciadas:
   - 👤 **Busco un servicio** (cliente)
   - 🧰 **Ofrezco mis servicios** (profesional independiente)
   - 🏢 **Tenemos una empresa** (empresa)
3. Texto de apoyo bajo cada opción explica en una línea qué implica.
4. Enlace "¿Ya tienes cuenta? Inicia sesión" visible en la parte superior.

**Estados de pantalla**:
- Normal: tres tarjetas de selección.
- En el flujo de Google/OAuth futuro: `[DEC-A5]` omitido en MVP.

```mermaid
flowchart TD
    A([Visitante]) --> B[Clic en Crear cuenta]
    B --> C{¿Qué tipo de cuenta?}
    C -->|Busco un servicio| D[Registro de cliente]
    C -->|Ofrezco mis servicios| E[Registro de profesional]
    C -->|Tenemos una empresa| F[Registro de empresa]
    D & E & F --> G[Formulario de registro]
    G --> H[Validación de datos]
    H -->|Errores| G
    H -->|OK| I[Cuenta creada]
    I --> J[Completar perfil]
```

---

### A2. Registro de cliente

**Quién**: visitante que elige "Busco un servicio".

**Datos requeridos**:
- Nombre visible (cómo aparece en la plataforma).
- Correo electrónico.
- Contraseña (mínimo 8 caracteres, con al menos un número).
- Ciudad principal (Jamundí o Cali en MVP).
- Aceptación de términos y política de privacidad con fecha.

**Datos opcionales**:
- Teléfono (privado, solo visible para él/ella).
- Barrio o zona aproximada.

**Pasos**:
1. Usuario completa el formulario en una sola pantalla (máximo 6 campos).
2. Sistema valida en tiempo real (correo con formato válido, contraseña suficiente).
3. Al enviar:
   - Si hay errores: mensajes específicos bajo cada campo.
   - Si OK: Supabase Auth crea la cuenta y envía correo de confirmación.
4. `[DEC-A1]` ¿Se requiere confirmar el correo antes de usar la plataforma?
5. Usuario ve pantalla de éxito con instrucciones.
6. Puede acceder inmediatamente o después de confirmar el correo.

**Errores comunes**:
- ⚠️ Correo ya registrado → mensaje: "Este correo ya tiene una cuenta. ¿Quieres iniciar sesión?"
- ⚠️ Contraseña débil → sugerencia visual de requisitos.
- ⚠️ Fallo de red → mensaje amigable, botón "Intentar de nuevo".

**Regla de seguridad**: no revelar si un correo está registrado en mensajes de error ambiguos.
> Nota: en caso de correo duplicado, el mensaje puede ser más específico en el flujo de registro
> (ya que el usuario está intentando registrarse) pero nunca en el flujo de login.

---

### A3. Registro de profesional independiente

**Quién**: visitante que elige "Ofrezco mis servicios".

**Datos requeridos**:
- Nombre visible o nombre comercial.
- Correo electrónico.
- Contraseña.
- Categoría principal de servicio.
- Ciudad principal de trabajo.
- `[DEC-A2]` ¿Teléfono/WhatsApp obligatorio? (Recomendación: sí, para activar contacto).
- Aceptación de términos y política.

**Datos opcionales**:
- Descripción breve (completar después en el perfil).
- Zona de atención.
- Modalidad (a domicilio / en establecimiento / remoto).

**Pasos**:
1. Formulario de registro similar al de cliente, con campos adicionales de proveedor.
2. Al crear la cuenta, se genera automáticamente un **perfil de proveedor en estado borrador**.
3. El sistema muestra un indicador de completitud del perfil.
4. Se guía al profesional a completar su perfil antes de publicar servicios.

**Diferencias respecto al registro de cliente**:
- Aparece campo de categoría.
- Aparece campo de modalidad.
- Se crea `provider_profiles` automáticamente en estado `draft`.
- El dashboard inicial muestra el flujo de completar perfil.

---

### A4. Registro de empresa

**Quién**: visitante que elige "Tenemos una empresa".

**Datos requeridos**:
- Nombre comercial o razón social visible.
- Correo electrónico del responsable.
- Contraseña.
- Ciudad principal.
- Categoría principal.
- `[DEC-A2]` Teléfono o WhatsApp de contacto empresarial.
- Aceptación de términos.

**Datos opcionales**:
- NIT o identificación tributaria (privado, solo para administración).
- Logo.
- Descripción.

**Diferencias respecto al profesional independiente**:
- El perfil se marca como `provider_type: business`.
- En fases posteriores podrá agregar miembros del equipo (tabla `business_members`).
- En el MVP, una empresa funciona igual que un profesional independiente.

> `[DEC-A4]` ¿Se requiere validación del NIT antes de publicar como empresa?
> Recomendación: no en MVP; agregar proceso de verificación manual en Fase 4.

---

### A5. Inicio de sesión

**Quién**: cualquier usuario registrado.

**Pasos**:
1. Usuario ingresa correo y contraseña.
2. Sistema valida con Supabase Auth.
3. Si OK: redirige según el rol principal del usuario.
4. Si error: mensaje genérico ("Correo o contraseña incorrectos") — no revelar cuál falló.
5. Sesión persiste en el navegador (Supabase maneja el token).

**Comportamiento tras iniciar sesión**:
- Si solo es cliente: va a la página de inicio con opciones de cliente.
- Si solo es proveedor: va al dashboard del proveedor.
- Si tiene ambos roles: `[DEC-A3]` ¿Cuál vista se muestra primero?
  - Recomendación: mostrar la vista de cliente por defecto; botón para cambiar a modo proveedor.

```mermaid
flowchart TD
    A([Usuario]) --> B[Ingresar correo y contraseña]
    B --> C{¿Olvidó contraseña?}
    C -->|Sí| D[Ir a recuperación]
    C -->|No| E[Enviar formulario]
    E --> F{Supabase Auth}
    F -->|Error| G[Mensaje genérico de error]
    G --> B
    F -->|OK| H{¿Qué roles tiene?}
    H -->|Solo cliente| I[Vista de cliente]
    H -->|Solo proveedor| J[Dashboard proveedor]
    H -->|Ambos| K[Vista de cliente con acceso a proveedor]
```

---

### A6. Cierre de sesión

**Quién**: cualquier usuario autenticado.

**Pasos**:
1. Usuario hace clic en su nombre/avatar en el menú.
2. Ve opción "Cerrar sesión".
3. Sistema cierra la sesión de Supabase.
4. Redirige a la página de inicio pública.
5. Las rutas protegidas quedan inaccesibles.

📱 **En móvil**: "Cerrar sesión" disponible en el menú hamburguesa.

---

### A7. Recuperación de contraseña

**Quién**: usuario registrado que olvidó su contraseña.

**Pasos**:
1. En la pantalla de inicio de sesión, clic en "¿Olvidaste tu contraseña?".
2. Formulario con un solo campo: correo electrónico.
3. Al enviar:
   - Si el correo está registrado: se envía enlace de recuperación.
   - Si no está registrado: mismo mensaje ("Si ese correo está registrado, recibirás las instrucciones"). No revelar si existe.
4. Usuario recibe correo con enlace válido por 1 hora.
5. Al hacer clic: pantalla para crear nueva contraseña.
6. Contraseña actualizada → redirige a inicio de sesión.

**Estados**:
- ✅ Correo enviado: "Revisa tu bandeja de entrada (y la carpeta de spam)."
- ⚠️ Enlace expirado: "Este enlace ya no es válido. Solicita uno nuevo."
- ⚠️ Fallo de red: "No pudimos enviar el correo. Intenta más tarde."

---

### A8. Verificación de identidad de proveedores

**Estado**: PROPUESTO — no para MVP.

**Regla del Manual Maestro**: "Insignias de verificación solo después de un proceso real."

**Proceso propuesto para Fase 4**:
1. Proveedor solicita verificación desde su panel.
2. Sube documento de identidad (cédula o RUT para empresas).
3. Admin recibe solicitud y revisa manualmente.
4. Si aprueba: aparece insignia "Verificado" en el perfil.
5. Si rechaza: se notifica al proveedor con motivo.

> `[DEC-A6]` ¿Qué documentos se aceptan para verificación?
> Recomendación: cédula de ciudadanía para independientes; RUT + cédula del representante para empresas.

---

## B. Búsqueda y descubrimiento

### B1. Desde la página de inicio

**Quién**: visitante o usuario autenticado.

**Puntos de entrada**:
1. **Buscador del hero**: campo de texto + selector de ciudad → navega a `/buscar`.
2. **Tarjetas de categoría**: clic en categoría → navega a `/categoria/:slug`.
3. **"Ver todas"**: navega a `/buscar` con todas las categorías.
4. **"Buscar profesionales"** (ActionCard): navega a `/buscar`.

**Estado actual**: IMPLEMENTADO con datos mock.

---

### B2. Búsqueda por texto y categoría

**Quién**: cualquier visitante.

**Campos de búsqueda**:
- Texto libre: nombre del proveedor, tipo de servicio, descripción.
- Ciudad: Jamundí / Cali (selector).
- `[DEC-B1]` Categoría como filtro adicional en `/buscar`.

**Comportamiento esperado**:
1. Usuario escribe "niñera" → sistema busca en nombre, profesión, descripción, categoría.
2. Normalización de tildes: "educacion" = "educación".
3. Búsqueda insensible a mayúsculas.
4. Resultados ordenados por relevancia (a definir en Fase 6 con datos reales).

**Estado actual**: IMPLEMENTADO con datos mock. Búsqueda en 4 campos con normalización de tildes.

```mermaid
flowchart TD
    A([Visitante]) --> B{¿Cómo busca?}
    B -->|Texto en hero| C[Escribe + selecciona ciudad]
    B -->|Categoría| D[Clic en tarjeta de categoría]
    B -->|Ver todas| E[Navega a /buscar sin filtro]
    C --> F[Página /buscar con resultados]
    D --> G[Página /categoria/:slug]
    E --> F
    F --> H{¿Hay resultados?}
    G --> H
    H -->|Sí| I[Ver tarjetas de proveedores]
    H -->|No| J[Estado vacío con sugerencias]
    J --> K[Limpiar filtros o buscar diferente]
    I --> L[Ver perfil completo del proveedor]
    L --> M{¿Desea contactar?}
    M -->|Sí| N[Flujo C: Contacto]
    M -->|No| O[Seguir explorando]
```

---

### B3. Filtros de búsqueda (PROPUESTO — Fase 6)

**Filtros disponibles**:
- Ciudad/zona.
- Categoría.
- Modalidad: a domicilio / en establecimiento / remoto.
- Rango de precio: `[DEC-B2]` ¿se muestran si no hay suficientes datos?
- Calificación mínima: solo cuando existan calificaciones verificadas.

**Regla importante**: no mostrar filtros de precio o calificación si no hay datos suficientes.
> "No presentar 'mejores' si no hay datos fiables." — Manual Maestro.

**Ordenamiento**:
- Por relevancia (defecto).
- Por más recientes.
- Por calificación (solo con datos reales).
- ❌ No mostrar "mejores" sin evidencia.

---

### B4. Resultados de búsqueda

**Tarjeta de proveedor** muestra:
- Avatar (inicial del nombre o foto).
- Nombre visible.
- Profesión/tipo de servicio.
- Ciudad.
- Calificación (solo si tiene reseñas verificadas).
- Número de reseñas.
- Descripción breve (máximo 2 líneas).
- Botón "Ver perfil".

**Estado sin resultados**:
- Mensaje amigable: "No encontramos servicios para '[búsqueda]' en [ciudad]."
- Sugerencias: revisar ortografía, ampliar a otra ciudad, ver todas las categorías.
- Botón para limpiar y volver a empezar.

**Estado actual**: IMPLEMENTADO con datos mock y estado vacío funcional.

---

### B5. Perfil público del proveedor (PROPUESTO — Fase 4-5)

**Quién puede ver**: todos (visitantes y usuarios).

**Contenido**:
- Nombre comercial / nombre visible.
- Foto de perfil o logo.
- Descripción y experiencia declarada.
- Categorías de servicio.
- Zona de atención aproximada (nunca dirección exacta).
- Modalidades.
- Servicios publicados (con precios o "Cotizar").
- Galería de trabajos (con consentimiento del proveedor).
- Calificación promedio y reseñas publicadas.
- Botón para contactar / solicitar cotización.
- Botón para reportar.
- Insignia de verificación (si aplica).

**Lo que NO se muestra**:
- ❌ Dirección residencial exacta.
- ❌ Teléfono/WhatsApp (a menos que el proveedor lo haya configurado como público).
- ❌ Documentos de identidad.
- ❌ Calificaciones de solicitudes en disputa.

---

### B6. Comparación de opciones

**Estado**: PROPUESTO — Fase 6.

**Comportamiento esperado**:
- Usuario puede seleccionar hasta 3 proveedores para comparar.
- Comparación muestra: precio estimado, calificación, zona, modalidad.
- `[DEC-B3]` ¿Implementar comparación en MVP o solo en expansión?
  - Recomendación: no en MVP; agregar en Fase 6 cuando haya datos reales.

---

## C. Contacto y solicitud de cotización

### C1. Contactar por WhatsApp (MVP)

**Quién**: usuario autenticado como cliente, visitando el perfil de un proveedor.

**Precondición**: el proveedor ha configurado su WhatsApp como visible (`contact_visibility: public` o `after_request`).

**Pasos**:
1. Cliente ve botón "Contactar por WhatsApp" en el perfil del proveedor.
2. Sistema genera enlace: `https://wa.me/[número]?text=[mensaje predefinido]`.
3. El mensaje predefinido incluye: "Hola, te escribo desde Cerca de Ti. Estoy interesado/a en tu servicio de [nombre del servicio]."
4. Se abre WhatsApp en el dispositivo.

**Reglas de privacidad**:
- El número solo se muestra si el proveedor lo autorizó explícitamente.
- Si `contact_visibility: after_request`: el número se revela solo después de que el proveedor acepta una solicitud.
- Si `contact_visibility: hidden`: no se muestra botón de WhatsApp.

> `[DEC-C1]` ¿Debe requerirse inicio de sesión para contactar por WhatsApp?
> Recomendación: sí — reduce spam y permite registro de interacciones.

```mermaid
flowchart TD
    A([Cliente autenticado]) --> B[Ve perfil del proveedor]
    B --> C{¿Proveedor tiene WhatsApp visible?}
    C -->|Sí - público| D[Botón Contactar por WhatsApp visible]
    C -->|Solo tras solicitud| E[Botón visible tras solicitud aceptada]
    C -->|Oculto| F[Sin botón de WhatsApp]
    D --> G[Clic en botón]
    G --> H[Se abre WhatsApp con mensaje predefinido]
    E --> I[Cliente crea solicitud primero]
    I --> J[Proveedor acepta]
    J --> K[WhatsApp se revela]
    K --> G
```

---

### C2. Solicitar cotización formal (PROPUESTO — Fase 7)

**Quién**: usuario autenticado como cliente.

**Pasos**:
1. Cliente hace clic en "Solicitar cotización" en el perfil del proveedor.
2. Ve formulario de solicitud:
   - Descripción de la necesidad (texto libre, requerido).
   - Zona aproximada de atención.
   - Modalidad preferida (a domicilio / en establecimiento / remoto).
   - Fecha aproximada (opcional).
   - Presupuesto estimado (opcional, rango).
3. Revisa la información antes de enviar.
4. `[DEC-E1]` Confirmación antes de enviar para evitar doble envío.
5. Sistema crea `service_request` con estado `submitted`.
6. Proveedor recibe notificación.

**Validaciones**:
- Descripción mínima: 20 caracteres.
- No permite crear solicitud duplicada al mismo proveedor dentro de 24 horas.
- No muestra botón de enviar hasta que se completen los campos requeridos.

---

### C3. Consultar estado de una solicitud (PROPUESTO — Fase 7)

**Quién**: cliente autenticado.

**Pasos**:
1. Cliente entra a "Mis solicitudes" desde su panel.
2. Ve lista de solicitudes con estado actual.
3. Hace clic en una solicitud para ver el detalle.
4. Ve la historia de la solicitud: enviada → vista → cotizada → aceptada → completada.

**Estados en español**:
| Estado interno | Texto en la interfaz |
|---|---|
| `draft` | Borrador |
| `submitted` | Enviada |
| `viewed` | Vista por el proveedor |
| `quoted` | Cotización recibida |
| `accepted` | Aceptada |
| `declined` | Rechazada |
| `cancelled` | Cancelada |
| `completed` | Completada |
| `disputed` | En revisión |

---

## D. Publicación de servicios

### D1. Crear perfil de proveedor (PROPUESTO — Fase 4)

**Quién**: usuario con rol de proveedor (creado al registrarse como tal).

**Precondición**: usuario autenticado. El perfil de proveedor existe en estado `draft` desde el registro.

**Campos del perfil**:

Requeridos:
- Nombre visible/comercial.
- Categoría principal.
- Ciudad.
- Descripción breve (mínimo 50 caracteres).

Opcionales:
- Foto de perfil o logo.
- Zona de atención (barrio, corregimiento, vereda).
- Modalidades de servicio.
- WhatsApp de contacto y visibilidad.
- Años de experiencia.

**Pasos**:
1. Proveedor va a su panel → "Mi perfil".
2. Ve indicador de completitud (ej. "60% completo").
3. Completa los campos uno a uno (puede salir y volver).
4. Al guardar por primera vez: perfil queda en `pending_review`.
5. Admin revisa y aprueba (`active`) o solicita correcciones.
6. Con perfil activo, puede publicar servicios.

```mermaid
flowchart TD
    A([Proveedor autenticado]) --> B[Ir a Mi perfil]
    B --> C{¿Perfil completo?}
    C -->|No| D[Completar campos requeridos]
    D --> E[Guardar perfil]
    E --> F[Estado: Pendiente de revisión]
    F --> G{Moderación por admin}
    G -->|Aprobado| H[Perfil activo]
    G -->|Correcciones| I[Notificar al proveedor]
    I --> D
    C -->|Sí y activo| H
    H --> J[Puede publicar servicios]
```

---

### D2. Publicar un servicio (PROPUESTO — Fase 5)

**Quién**: proveedor con perfil activo.

**Campos del servicio**:

Requeridos:
- Título (máximo 80 caracteres).
- Descripción (mínimo 100 caracteres, máximo 1000).
- Categoría.
- Modalidad.
- Ciudad.

Opcionales:
- Tipo de precio: fijo / desde / rango / cotizar.
- Precio mínimo y máximo (en COP).
- Zona de atención específica.
- Fotografías (máximo 5, formatos: JPG, PNG, WebP, máximo 2 MB cada una).

**Pasos**:
1. Proveedor va a "Mis servicios" → "Crear servicio".
2. Formulario en pasos o en una página con secciones.
3. Puede guardar como borrador y continuar después.
4. Al publicar: estado pasa a `pending_review`.
5. Admin revisa y aprueba o rechaza con motivo.
6. Proveedor recibe notificación del resultado.

**Validaciones**:
- Título y descripción: sin contenido ofensivo (filtro básico por palabras).
- Imágenes: validar MIME real (no solo extensión), tamaño y dimensiones.
- Precio: si se indica rango, precio_min ≤ precio_max.
- `[DEC-D1]` ¿La moderación inicial es manual o automática?
  - Recomendación: manual en MVP; en Fase 5 evaluar moderación automática básica.

```mermaid
flowchart TD
    A([Proveedor]) --> B[Crear servicio]
    B --> C[Completar formulario]
    C --> D{¿Guardar o publicar?}
    D -->|Guardar borrador| E[Estado: Borrador]
    E --> C
    D -->|Publicar| F[Estado: Pendiente de revisión]
    F --> G{Admin modera}
    G -->|Aprobado| H[Estado: Publicado - visible al público]
    G -->|Rechazado| I[Estado: Rechazado]
    I --> J[Notificación al proveedor con motivo]
    J --> C
    H --> K{¿Gestionar servicio?}
    K -->|Editar| C
    K -->|Pausar| L[Estado: Pausado - no visible]
    K -->|Eliminar| M[Estado: Archivado]
    L --> K
```

---

### D3. Gestionar servicios publicados (PROPUESTO — Fase 5)

**Panel del proveedor** mostrará:
- Lista de servicios con estado visual (publicado, pausado, borrador, etc.).
- Contador de solicitudes recibidas por servicio.
- Botones rápidos: Editar / Pausar / Publicar / Eliminar.
- Fecha de última actualización.

**Reglas de edición**:
- Editar un servicio publicado no lo despublica automáticamente.
- `[DEC-D2]` ¿Cambios en precio o descripción requieren nueva moderación?
  - Recomendación: solo cambios en imágenes o título requieren nueva revisión; precio y descripción se actualizan sin moderación.

---

## E. Solicitudes y cotizaciones

### E1. Ciclo de vida de una solicitud

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Borrador : Cliente crea
    Borrador --> Enviada : Cliente confirma
    Enviada --> Vista : Proveedor abre
    Vista --> Cotizada : Proveedor envía cotización
    Cotizada --> Aceptada : Cliente acepta
    Cotizada --> Rechazada : Cliente rechaza
    Aceptada --> Completada : Trabajo finalizado
    Completada --> [*] : Reseña opcional
    Enviada --> Cancelada : Cliente cancela
    Vista --> Cancelada : Cliente cancela
    Cotizada --> Cancelada : Cliente cancela
    Rechazada --> [*]
    Cancelada --> [*]
    Completada --> EnDisputa : Reclamación
    EnDisputa --> Resuelto : Admin interviene
    Resuelto --> [*]
```

---

### E2. Crear solicitud (cliente) — PROPUESTO Fase 7

**Validaciones**:
- No permitir doble envío (deshabilitar botón tras primer clic).
- Confirmar antes de enviar: "¿Enviar solicitud a [Nombre del proveedor]?"
- No crear solicitud si ya hay una activa al mismo proveedor.

**Notificaciones**:
- Cliente: "Solicitud enviada. Te avisaremos cuando el proveedor responda."
- Proveedor: notificación en la app + correo opcional.

---

### E3. Responder solicitud (proveedor) — PROPUESTO Fase 7

**Opciones del proveedor**:
1. **Enviar cotización**: precio, descripción del trabajo, validez de la cotización.
2. **Declinar**: con motivo opcional.
3. **Pedir más información**: mensaje al cliente (pre-chat o formulario).

**Reglas**:
- El proveedor tiene `[DEC-E2]` horas/días para responder antes de que la solicitud expire.
  - Recomendación: 72 horas para responder.
- Una cotización tiene validez por `[DEC-E3]` días.
  - Recomendación: 7 días.

---

### E4. Comparar cotizaciones — PROPUESTO Fase 7

Si un cliente envió solicitudes a varios proveedores:
- Ve lista de cotizaciones recibidas.
- Puede comparar precio, descripción y valoración del proveedor.
- `[DEC-E4]` ¿Límite de cotizaciones simultáneas para un mismo servicio?
  - Recomendación: máximo 5 proveedores por solicitud de servicio.

---

### E5. Aceptar o rechazar cotización — PROPUESTO Fase 7

**Al aceptar**:
- Sistema cambia estado a `accepted`.
- Si la visibilidad del WhatsApp es `after_request`: se revela el contacto.
- Las demás cotizaciones se marcan como `withdrawn`.
- Proveedor recibe notificación.

**Al rechazar**:
- Estado pasa a `declined`.
- Proveedor recibe notificación.
- El cliente puede seguir buscando o crear nueva solicitud.

---

### E6. Marcar como completado — PROPUESTO Fase 7

`[DEC-E5]` ¿Quién puede marcar la solicitud como completada?
- **Opción A**: solo el cliente (el que pagó/recibió el servicio).
- **Opción B**: cualquiera de los dos.
- **Opción C**: ambos deben confirmar.
- **Recomendación**: el cliente marca como completado; si no lo hace en 15 días tras la fecha acordada, se completa automáticamente.

Marcar como completado habilita la opción de escribir reseña.

---

## F. Reputación

### F1. Calificar servicio y escribir reseña

**Precondición**: solicitud en estado `completed`.

**Regla del Manual Maestro**: "Solo permitir reseña asociada a solicitud completada o mecanismo verificable aprobado. Una reseña por solicitud/usuario."

**Pasos**:
1. Cliente recibe notificación: "¿Cómo fue tu experiencia con [Proveedor]?"
2. Ve formulario de reseña:
   - Calificación de 1 a 5 estrellas (obligatoria).
   - Comentario de texto libre (opcional, máximo 500 caracteres).
3. Envía la reseña.
4. La reseña queda en estado `pending` hasta revisión.
5. Si pasa la moderación: aparece en el perfil del proveedor.
6. Proveedor puede responder (una sola respuesta por reseña).

```mermaid
flowchart TD
    A([Solicitud completada]) --> B[Notificación al cliente]
    B --> C{¿Califica?}
    C -->|No| D[Sin reseña - puede calificar después durante 30 días]
    C -->|Sí| E[Formulario de reseña]
    E --> F[1-5 estrellas + comentario opcional]
    F --> G[Enviar]
    G --> H[Estado: Pendiente]
    H --> I{Moderación}
    I -->|OK| J[Publicada en perfil]
    I -->|Rechazada| K[Notificación al cliente con motivo]
    J --> L{¿Proveedor responde?}
    L -->|Sí| M[Respuesta visible bajo la reseña]
    L -->|No| N[Sin respuesta]
```

---

### F2. Reportar contenido

**Quién**: cualquier usuario autenticado.

**Qué se puede reportar**:
- Perfil de proveedor.
- Servicio publicado.
- Reseña.
- Mensaje (cuando exista chat).

**Pasos**:
1. Usuario hace clic en "Reportar" (ícono discreto en el contenido).
2. Selecciona motivo (lista de opciones):
   - Contenido inapropiado u ofensivo.
   - Información falsa o engañosa.
   - Spam o publicidad no autorizada.
   - Acoso o comportamiento abusivo.
   - Otro (con campo de texto).
3. Descripción opcional.
4. Confirma el envío.
5. El reporte llega al panel de administración.

**Reglas anti-abuso**:
- Límite de reportes por usuario por período: `[DEC-F1]` máximo 10 reportes en 24 horas.
- Reportes repetidos del mismo usuario al mismo contenido se ignoran.

---

### F3. Reglas para evitar calificaciones falsas

1. Solo se puede reseñar una solicitud completada.
2. Una reseña por solicitud y por usuario.
3. Las reseñas pasan por moderación antes de publicarse.
4. El proveedor puede reportar una reseña como falsa.
5. `[DEC-F2]` ¿Se permite calificar sin haber pagado? (si no hay sistema de pagos)
   - Recomendación: en MVP, basar la validez en la solicitud completada, no en el pago.
6. No mostrar calificación promedio si tiene menos de 3 reseñas publicadas.
7. Las reseñas eliminadas/rechazadas no afectan el promedio.

---

## G. Administración

### G1. Acceso al panel administrativo

**Quién**: usuarios con rol `moderator` o `admin` asignado desde el servidor.

**Regla de seguridad**: el rol de administrador NUNCA se asigna desde el navegador ni por declaración del usuario. Solo un proceso seguro del servidor puede otorgarlo.

**Acceso**: ruta protegida (`/admin`) verificada en backend.

**Vistas disponibles** (PROPUESTO — Fase 10):
- Dashboard con métricas agregadas.
- Gestión de usuarios.
- Revisión de perfiles y servicios.
- Gestión de reportes.
- Gestión de reseñas.
- Configuración de categorías y ciudades.
- Registro de auditoría.

---

### G2. Gestión de usuarios

**Acciones del administrador**:
- Ver lista de usuarios con filtros (activos, suspendidos, eliminados).
- Ver detalle de un usuario.
- Suspender cuenta (con motivo registrado).
- Reactivar cuenta.
- Eliminar cuenta (proceso suave: `deleted_pending`).
- Ver historial de acciones del usuario.

**Reglas**:
- Toda acción queda registrada en `audit_logs`.
- No se puede eliminar definitivamente sin proceso definido.
- La fundadora aprueba cambios en cuentas de administradores.

---

### G3. Moderación de publicaciones

**Cola de moderación** muestra:
- Perfiles de proveedor en estado `pending_review`.
- Servicios en estado `pending_review`.
- Ordenados por fecha de envío (más antiguos primero).

**Por cada ítem, el moderador puede**:
- Aprobar → estado pasa a `active` / `published`.
- Rechazar → con motivo (el proveedor recibe notificación).
- Solicitar cambios → el proveedor edita y reenvía.
- Suspender → si detecta fraude grave.

`[DEC-G1]` ¿Tiempo máximo de respuesta para moderación?
- Recomendación: 48 horas hábiles para MVP.

---

### G4. Gestión de reportes

**Estados del reporte**:
| Estado | Significado |
|---|---|
| `new` | Recién recibido |
| `reviewing` | Moderador lo está analizando |
| `resolved` | Se tomó una acción |
| `dismissed` | Se descartó como inválido |

**Proceso**:
1. Moderador asigna el reporte a sí mismo.
2. Investiga el contenido reportado.
3. Toma acción: eliminar, advertir, suspender o descartar.
4. Registra nota de resolución.
5. `[DEC-G2]` ¿Se notifica al reportante el resultado?
   - Recomendación: sí, con mensaje genérico ("Revisamos tu reporte y tomamos las medidas necesarias").

---

### G5. Gestión de categorías y ciudades

**Categorías**:
- El administrador puede crear, editar, ordenar, activar o desactivar categorías.
- Una categoría desactivada no aparece para nuevos servicios ni en búsquedas.
- Los servicios existentes en una categoría desactivada siguen visibles.

**Ciudades**:
- El administrador activa/desactiva ciudades disponibles en la plataforma.
- En MVP: solo Jamundí y Cali.
- Expandir a nuevas ciudades en Fase 14.

---

## H. Monetización

> **Estado**: PROPUESTO — Fase 12.
> **Regla del Manual Maestro**: "Antes de cobrar: definir precios, impuestos, facturación, reembolsos, cancelaciones, términos y proveedor de pagos."
> **No implementar** hasta validar disposición a pagar y realizar revisión legal y contable.

### H1. Modelo de planes

| Plan | Nombre propuesto | Precio | Para quién |
|---|---|---|---|
| Gratuito | Básico | $0 | Todos los proveedores |
| De pago | Pro | `[DEC-H1]` | Profesionales independientes |
| De pago | Empresas | `[DEC-H1]` | Empresas con más de 1 servicio |

`[DEC-H1]` **El precio de los planes debe definirse tras:**
1. Entrevistas con al menos 10 proveedores sobre disposición a pagar.
2. Cálculo de costos operativos (Supabase, dominio, soporte).
3. Revisión contable y tributaria (IVA en Colombia).
4. Definición de los beneficios concretos de cada plan.
- **No inventar precios** sin esta validación.

---

### H2. Beneficios propuestos por plan (sujetos a aprobación)

**Plan gratuito**:
- Perfil básico.
- Publicar hasta `[DEC-H2]` servicios.
- Recibir solicitudes (con límite mensual).
- Acceso a métricas básicas.

**Plan Pro**:
- Todo lo del plan gratuito.
- Más servicios publicados.
- Aparición destacada en resultados (etiquetada como "Destacado").
- Galería ampliada.
- Respuesta prioritaria de soporte.
- Badge de plan pro en el perfil.

**Plan Empresas**:
- Todo lo del Plan Pro.
- Múltiples servicios bajo una misma marca.
- Gestión de equipo (fase posterior).
- Facturación.

---

### H3. Publicidad destacada (PROPUESTO)

**Regla**: toda publicación patrocinada debe etiquetarse claramente como "Destacado" o "Patrocinado". Nunca aparentar ser resultado orgánico.

`[DEC-H3]` ¿Publicidad de pago por período (semanal/mensual) o por clic?
- Recomendación: período fijo (más simple de gestionar en etapa inicial).

---

### H4. Comisiones (PROPUESTO — fase posterior)

Solo aplicar comisión si la plataforma gestiona y registra la transacción completa.
En MVP con contacto por WhatsApp: **no hay comisión** (no hay transacción registrada en la plataforma).

`[DEC-H4]` ¿Se implementará pago integrado en alguna fase?
- Recomendación: evaluar después de Fase 13 (piloto) con evidencia de demanda.

---

## Resumen de decisiones pendientes de la fundadora

| ID | Decisión | Recomendación |
|---|---|---|
| DEC-A1 | ¿Confirmar correo antes de usar la app? | Sí, con 24h de gracia |
| DEC-A2 | ¿Teléfono obligatorio en registro de proveedor? | Sí (para WhatsApp) |
| DEC-A3 | ¿Qué vista se muestra primero con doble rol? | Vista cliente + botón para cambiar |
| DEC-A4 | ¿Validar NIT de empresas en MVP? | No; validación manual en Fase 4 |
| DEC-A5 | ¿Login con Google/OAuth? | Evaluar en Fase 3; no en MVP inicial |
| DEC-A6 | ¿Qué documentos para verificación de proveedor? | Cédula + RUT |
| DEC-B1 | ¿Filtro de categoría en la página /buscar? | Sí, como desplegable |
| DEC-B2 | ¿Mostrar filtro de precio sin datos? | No; mostrar solo con datos suficientes |
| DEC-B3 | ¿Comparación de proveedores en MVP? | No; agregar en Fase 6 |
| DEC-C1 | ¿Requiere login para contactar por WhatsApp? | Sí |
| DEC-D1 | ¿Moderación de servicios: manual o automática? | Manual en MVP |
| DEC-D2 | ¿Cambios en precio requieren nueva moderación? | No; solo cambios de imágenes/título |
| DEC-E1 | ¿Confirmación antes de enviar solicitud? | Sí |
| DEC-E2 | ¿Tiempo máximo para responder solicitud? | 72 horas |
| DEC-E3 | ¿Validez de una cotización? | 7 días |
| DEC-E4 | ¿Límite de cotizaciones simultáneas? | 5 proveedores |
| DEC-E5 | ¿Quién marca solicitud como completada? | El cliente; auto-completado en 15 días |
| DEC-F1 | ¿Límite de reportes por usuario? | 10 en 24 horas |
| DEC-F2 | ¿Calificar sin pago registrado? | Sí, basado en solicitud completada |
| DEC-G1 | ¿Tiempo máximo de moderación? | 48 horas hábiles |
| DEC-G2 | ¿Notificar resultado al reportante? | Sí, con mensaje genérico |
| DEC-H1 | ¿Precios de los planes? | Definir tras entrevistas con proveedores |
| DEC-H2 | ¿Límite de servicios en plan gratuito? | Propuesta: 2 servicios |
| DEC-H3 | ¿Publicidad: período fijo o por clic? | Período fijo |
| DEC-H4 | ¿Pago integrado en la plataforma? | Evaluar después del piloto |
