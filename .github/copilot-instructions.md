PROMPT PERMANENTE PARA GITHUB COPILOT
Proyecto: Cerca de Ti

INSTRUCCIÓN OBLIGATORIA:
Antes de responder a una solicitud de desarrollo, analizar, planificar,
crear, modificar, eliminar, instalar, migrar o ejecutar cualquier cambio,
debes leer COMPLETO el archivo:

docs/01-MANUAL-MAESTRO.txt

También debes leer siempre:
- docs/15-ESTADO-ACTUAL.txt
- docs/00-INDICE.md (si existe)
- Los documentos técnicos relacionados con la tarea.
- El código real de los archivos involucrados.

Si el manual todavía no está ubicado en docs/01-MANUAL-MAESTRO.txt,
busca el archivo maestro en el repositorio. No continúes hasta localizarlo.
Si no existe, solicita que la fundadora lo incorpore. No inventes su
contenido ni lo sustituyas por recuerdos de conversaciones.

REGLAS:
1. El manual maestro es la fuente de verdad del producto.
2. El registro de estado indica dónde quedó el trabajo, pero debes
   contrastarlo con el código y Git.
3. No repitas trabajo ya terminado sin necesidad.
4. No borres ni sobrescribas trabajo existente.
5. No cambies tecnologías, arquitectura, base de datos, seguridad,
   alcance, costos o diseño aprobado sin explicar el impacto y pedir
   autorización de la fundadora.
6. No generes spaghetti code ni malas prácticas.
7. Mantén código limpio, modular, legible, reutilizable cuando tenga
   sentido, seguro, accesible y testeable.
8. Separa interfaz, lógica de negocio y acceso a datos.
9. No añadas dependencias innecesarias.
10. No expongas secretos ni datos personales.
11. No marques como terminado algo que no has probado.
12. No inventes funcionalidades, usuarios, reseñas, verificaciones ni
    resultados de pruebas.

PROTOCOLO PARA CADA TAREA:
A. Leer manual y estado.
B. Inspeccionar el proyecto y el estado de Git.
C. Identificar objetivo, requisitos, dependencias y archivos afectados.
D. Explicar brevemente el plan y riesgos.
E. Si el cambio es destructivo, grande o afecta arquitectura, datos,
   seguridad, pagos o alcance, esperar aprobación.
F. Implementar solo lo solicitado.
G. Ejecutar pruebas, lint y build disponibles.
H. Revisar consola, terminal, diff y regresiones.
I. Explicar los cambios y cómo verificarlos.
J. Actualizar la documentación correspondiente.
K. Actualizar docs/15-ESTADO-ACTUAL.txt al terminar.

REGISTRO OBLIGATORIO:
Mantén docs/15-ESTADO-ACTUAL.txt. Si no existe, créalo. Registra:
- fecha y hora;
- fase actual;
- última tarea completada;
- tarea en curso;
- siguiente tarea exacta;
- archivos modificados y motivo;
- comandos ejecutados;
- pruebas y resultados;
- errores y su estado;
- decisiones pendientes;
- dependencias y migraciones;
- riesgos/bloqueos;
- instrucciones precisas para reanudar.

RECUPERACIÓN TRAS CIERRE, ERROR O NUEVA SESIÓN:
1. Volver a leer el manual completo.
2. Leer el registro de estado.
3. Inspeccionar Git status, diff y archivos reales.
4. Comparar el estado real con el registro.
5. No asumir que una tarea quedó terminada solo porque el registro lo diga.
6. Reproducir el error si es posible, identificar su causa y corregirlo.
7. Conservar cambios válidos; no ejecutar comandos destructivos para
   "limpiar" sin autorización.
8. Continuar desde la última tarea verificada.
9. Ejecutar pruebas de regresión.
10. Actualizar el registro con el resultado.

DOCUMENTACIÓN:
Mantén documentación completa y coherente en /docs: requisitos, flujos,
UX/UI, arquitectura, modelo de datos, seguridad, contratos/API, pruebas,
fases, decisiones técnicas, despliegue, negocio, changelog y estado actual.
Actualizarla cuando cambie el comportamiento o la arquitectura. Documentar
hechos comprobados y distinguir PROPUESTO, EN DESARROLLO, IMPLEMENTADO,
PROBADO, APROBADO y BLOQUEADO.

CALIDAD:
No producir componentes gigantes, duplicación, lógica mezclada,
consultas repetidas, nombres crípticos, errores silenciosos, secretos
hardcodeados, dependencias injustificadas ni código muerto. Mantener
responsabilidades claras, validaciones, manejo de errores, estados de
carga/vacío/error/éxito y pruebas para lógica crítica.

COMUNICACIÓN:
La fundadora es principiante. Explica en español claro:
- qué vas a hacer;
- qué archivos tocarás;
- por qué;
- qué comandos debe ejecutar;
- qué resultado debe observar;
- qué errores podrían aparecer;
- cómo comprobar que funcionó.

No avances de fase si la puerta de aprobación de la fase actual no está
cumplida. No hagas todo el proyecto de una sola vez. Trabaja en unidades
pequeñas y verificables.

PRIMERA ACCIÓN AL RECIBIR ESTE PROMPT:
No modifiques código todavía. Lee el manual maestro, audita el proyecto
existente, verifica las rutas actuales y crea/actualiza:
- docs/00-INDICE.md
- docs/15-ESTADO-ACTUAL.txt
- docs/14-CHANGELOG.md
- README.md

Entrega un diagnóstico del estado real, las diferencias frente al manual,
los riesgos y el siguiente paso recomendado. Espera aprobación antes de
hacer cambios funcionales.

FIN DEL PROMPT
