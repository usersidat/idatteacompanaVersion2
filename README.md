# idatteacompanaVersion2

**Nombre del proyecto:** `idatteacompanaVersion2`  
**Producto:** IDAT Te Acompaña · Versión 2

Plataforma académica de demostración construida con React, TypeScript y Vite.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm 10+

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir la URL local que muestre Vite. En esta configuración el puerto predeterminado es `8443` (por ejemplo, `http://localhost:8443/`).

Para validar TypeScript:

```bash
npm run typecheck
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Cuentas de demostración

| Perfil | Correo | Contraseña |
|---|---|---|
| Estudiante | estudiante@idat.edu.pe | `Idat2026!` |
| Asesor | asesor@idat.edu.pe | `Asesor2026!` |
| Administrador | admin@idat.edu.pe | `Admin2026!` |

## Funcionalidades disponibles

- Autenticación de demostración con tres perfiles y redirección por rol.
- Panel de estudiante con acceso destacado a «Registrar solicitud» y «Consultar mis tickets».
- Formulario guiado con explicación de categorías, descripción orientativa, validaciones y evidencias locales.
- Confirmación de registro con código, fecha, estado inicial y acceso al seguimiento.
- Detalle de ticket conectado al código seleccionado desde el panel, la bandeja y las notificaciones.
- Línea de tiempo, área responsable, prioridad evaluada, respuestas del asesor, historial y evidencias descargables.
- Conversación del ticket con mensajes del estudiante, adjuntos y persistencia local.
- Confirmación de solución disponible cuando el asesor marca la solicitud como atendida.
- Notificaciones que abren el ticket correspondiente, marcan novedades como leídas y vuelven a avisar cuando el ticket recibe una nueva actualización.
- IDAT IA ampliado con orientación por ámbitos académicos, administrativos, económicos, plataformas, soporte y seguimiento contextual de tickets.
- Panel independiente del asesor para revisar casos, definir prioridad, actualizar estado y guardar respuestas visibles para el estudiante.
- Panel administrativo para revisar solicitudes, asignar responsables, administrar asesores y categorías, y exportar reportes CSV.
- Categorías y asesores administrativos guardados localmente y categorías disponibles en el formulario de solicitud.
- Filtros funcionales por texto, categoría y estado; paginación real cuando existen suficientes tickets.
- Historial separado de solicitudes atendidas o derivadas.
- Centro de ayuda con preguntas frecuentes; preferencias de perfil guardadas localmente.
- Persistencia local de sesión y solicitudes mediante `localStorage`.
- Tema claro/oscuro automático según la preferencia `prefers-color-scheme` del navegador o sistema operativo; se actualiza si el usuario cambia esa preferencia.
- Asistente de orientación local con clasificación de intenciones, respuestas guiadas, reconocimiento de códigos de ticket, consulta contextual de solicitudes y acceso directo al formulario de atención.

## Alcance y limitaciones de la demostración

Este proyecto no tiene backend ni base de datos remota. Los datos se almacenan en el navegador y no se sincronizan entre equipos. La autenticación y los permisos del frontend sirven para una demostración académica; no sustituyen autenticación, autorización ni almacenamiento seguros en un servidor. Las cuentas y hashes de demostración forman parte del código cliente y no deben utilizarse en producción. IDAT IA utiliza un motor local de orientación basado en reglas y una base de conocimiento integrada. No se conecta a un modelo generativo externo ni consulta datos institucionales en tiempo real; por ello, fechas oficiales, importes, requisitos y decisiones deben confirmarse con el área responsable. No tiene un límite artificial de mensajes, pero sus respuestas se restringen al ámbito de acompañamiento académico y a la información incorporada al proyecto.

Las solicitudes iniciales son datos de ejemplo. Las evidencias pequeñas (máximo 2 MB en total) se guardan como datos locales en el navegador; no se suben a ningún servidor y pueden aumentar el uso de almacenamiento del navegador.


## Rediseño visual premium

- Sistema visual refinado con morado IDAT, lavanda, superficies claras, bordes suaves y sombras consistentes.
- Navegación lateral con estados activos, hover y microinteracciones.
- Tarjetas y paneles con elevación sutil, jerarquía tipográfica y animaciones de entrada.
- Estados de foco visibles para teclado y controles con transiciones suaves.
- Adaptaciones adicionales para pantallas pequeñas.
- Respeto a `prefers-reduced-motion` para reducir animaciones cuando el sistema operativo lo solicita.
- Configuración de Vite ajustada para importar JSON con atributos de tipo y resolver rutas ESM sin depender de `__dirname` global.

## Mejoras aplicadas según la validación de usabilidad

- Acceso principal «Registrar solicitud» y acceso secundario «Consultar mis tickets» en el panel.
- Formulario con ayuda contextual por categoría, descripción guiada, validaciones y archivos adjuntos locales (hasta 2 MB en total).
- Confirmación con código único, fecha, estado inicial y accesos de seguimiento.
- Detalle de ticket conectado al registro seleccionado, con línea de tiempo y datos de la solicitud.
- Bandeja del asesor con filtros por estado, categoría y prioridad; la prioridad solo la puede cambiar el asesor.
- Respuesta y observaciones del asesor visibles para el estudiante.
- Notificaciones generadas a partir de las solicitudes locales.
- IDAT IA con preguntas sugeridas, orientación ampliada por categoría y acceso a atención de un asesor.
- Los datos de demostración se comparten dentro del mismo navegador mediante localStorage. No se sincronizan entre dispositivos.


## Estado de verificación de esta entrega

Se revisó la transpilación sintáctica de los archivos React/TypeScript principales y no se detectaron errores de sintaxis. También se ejecutó una comprobación TypeScript local con declaraciones auxiliares para los tipos de React y pasó. La instalación de dependencias (`npm ci`) no terminó en el entorno de preparación, por lo que no se pudo ejecutar `vite build` ni completar pruebas reales de navegador/E2E. Antes de presentar o desplegar, ejecuta `npm install`, `npm run typecheck` y `npm run build`; después revisa los flujos con las tres cuentas de demostración.

## Acentos visuales con emojis

- Emojis discretos en títulos de páginas y secciones para reforzar la orientación visual.
- Estados de tickets identificados con símbolos consistentes (recibido, revisión, atención, derivación y atención completada).
- Prioridades diferenciadas con indicadores visuales de color.
- Preguntas sugeridas de IDAT IA y acceso a atención humana con emojis contextuales.
- Los emojis son complementarios: se mantienen las etiquetas de texto y los iconos lineales para conservar claridad y accesibilidad.


## Mejoras funcionales de navegación y seguimiento

- El estado global del ticket seleccionado se mantiene en el componente principal; los accesos «Ver detalle» de la tabla y las notificaciones abren el mismo registro.
- La confirmación de registro incluye un acceso directo al detalle del ticket recién creado.
- Las respuestas y mensajes de la conversación se conservan en el almacenamiento local y se reflejan en las notificaciones.
- El botón de adjuntar de la conversación permite seleccionar imágenes o PDF de hasta 1 MB por archivo.
- «Centro de ayuda» abre una ventana de preguntas frecuentes; «Editar datos» explica cómo solicitar una corrección de datos institucionales.
- El apartado «Historial» tiene una vista independiente para tickets atendidos o derivados.
- El botón «Crear mi solicitud» del panel del estudiante tiene un halo animado de destellos morados y lavanda. El efecto se desactiva cuando el sistema tiene activado `prefers-reduced-motion`.

## Nota de persistencia

Toda la información de esta versión continúa siendo local al navegador. No se envían correos ni notificaciones push reales, y las conversaciones no se sincronizan entre distintos dispositivos. La integración con backend/API queda preparada como siguiente etapa, pero no forma parte de esta entrega frontend.


## Versión 2 · IDAT IA y nombre del proyecto

- El proyecto se identifica como `idatteacompanaVersion2` en la carpeta, el manifiesto npm, el archivo lock y la documentación.
- IDAT IA reconoce consultas en lenguaje natural mediante un catálogo de temas ampliado: matrícula, pagos, notas, evaluaciones, horarios, asistencia, EVA, credenciales, soporte técnico, certificados, constancias, traslados, convalidaciones, actualización de datos y acompañamiento estudiantil.
- Puede combinar dos temas en una misma consulta, solicitar información adicional cuando la pregunta es ambigua y ofrecer pasos ordenados sin inventar políticas institucionales.
- Orienta sobre estados de tickets, prioridad (evaluada por el asesor), selección de categorías y notificaciones internas.
- Puede mostrar los tickets asociados a la sesión, localizar un ticket por código y abrir su detalle directamente desde el chat.
- El historial de IDAT IA se guarda con una clave de almacenamiento propia de la Versión 2 para separar la conversación anterior.
- El motor de esta versión es local y no depende de servicios externos. Para convertirlo en una IA generativa capaz de responder dinámicamente a consultas no previstas, se requerirá una API/backend con proveedor de modelo, controles de privacidad y una base documental oficial de IDAT.

## Ajustes de esta entrega

- La plataforma selecciona automáticamente el tema claro o oscuro usando la configuración del navegador/sistema (`prefers-color-scheme`) y escucha los cambios de preferencia en tiempo real.
- La cuenta de demostración del estudiante corresponde a Valeria Quispe, del programa de Marketing.
- Las solicitudes iniciales de ejemplo utilizan fechas relativas al día en que se abre el proyecto, y sus códigos utilizan el año actual para evitar datos de demostración antiguos.
- IDAT IA presenta un encabezado renovado, introducción más clara, preguntas frecuentes compactas, caja de mensaje refinada y acceso visible a atención humana.
- No se añadieron dependencias nuevas.
