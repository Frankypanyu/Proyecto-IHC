# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** ver las pastillas del día, marcarlas y agregar nuevas, publicado.
- **Historias:** H1, H2, H3, H4.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H1 | Pantalla Inicio con la fecha de hoy, "Recordatorios Activos" ordenados por hora y "Pastillas ya tomadas". Dos ejemplos del Figma la primera vez. | TODO: nombre | Ver historial: "H1-H8: MediFácil..." |
| H2 | Flecha verde que se toca o se desliza; la pastilla pasa a "Tomada a las ...". Se guarda por día en `localStorage`. | TODO: nombre | Ídem |
| H3 | Aviso "¡Muy bien! Tomaste ..." con "Deshacer" y enlace "No la tomé, deshacer". | TODO: nombre | Ídem |
| H4 | Pantalla "Agregar Recordatorio" con errores que dicen cómo corregir. | TODO: nombre | Ídem |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO: sí sin ayuda, sí con ayuda o no
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| Hora "16:00 PM" → "4:00 PM" | La dejamos | "16:00 PM" mezcla formatos (sin dato de usuarios) |
| "Carvedil" / "Cardevil" → "Carvedilol" | La dejamos | Nombre real del medicamento |
| Estado en texto ("Pendiente", "Ya es hora de tomarla") | La dejamos | No depender solo del color (DESIGN.md) |
| La flecha también se toca, no solo se desliza | La dejamos | Deslizar cuesta con temblor en las manos (sin dato de usuarios: confirmarlo en la prueba) |
| Pantalla "Agregar Recordatorio" no estaba dibujada | La dejamos | El Figma tiene el botón pero no la pantalla |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): TODO
- **Qué hace** (baja, media o alta): TODO

### Al cerrar: qué sigue y qué nos frena

Sigue el sprint 2 (alerta, buscar, letra grande y lectura fácil, borrar). Freno conocido: una web no puede avisar con la app cerrada.

## Sprint 2 (semana 13)

- **Objetivo:** que la app avise a la hora y se adapte a quien lee con dificultad.
- **Historias:** H5, H6, H7, H8, H9.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H5 | Pantalla "Buscar una pastilla" (lupa) con su hora y si ya se tomó hoy. | TODO: nombre | Ver historial |
| H6 | Letra grande y lectura fácil siempre activas (texto de 22 px, botones de 60 px, ayudas en cada pantalla y la palabra "Tomada" en la flecha). Primero fueron interruptores en el Menú; el equipo decidió dejarlas fijas y sin botón. | TODO: nombre | Ídem |
| H7 | Menú → "Mis recordatorios" con "Borrar" y confirmación. | TODO: nombre | Ídem |
| H8 | "Alerta Crítica" dentro de la app cada vez que llega la hora, con pitido, vibración, "Ya me la tomé" y "Recordarme en 10 minutos". Notificación del navegador si se activan los avisos. Botón "Probar la alerta" en el Menú. | TODO: nombre | Ídem |
| H9 | En "Agregar Recordatorio": "¿Qué días?" con "Todos los días" o "Solo algunos días" (Lunes a Domingo). Inicio y la alerta solo muestran las pastillas que tocan hoy; Menú y Buscar dicen qué días toca. Antes todos los recordatorios eran diarios; el equipo lo pidió porque hay pastillas de lunes, miércoles y viernes. | TODO: nombre | Ídem |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| La alerta sale dentro de la app, no en la pantalla de bloqueo | La dejamos | Una web no puede escribir en la pantalla de bloqueo; la notificación del navegador es lo más cercano |
| Botones "Ya me la tomé" y "Recordarme en 10 minutos" en la alerta | La dejamos | El Figma solo muestra el aviso; sin estos botones no hay cómo responder (sin dato de usuarios) |
| Letra grande y lectura fácil fijas, sin interruptores | La dejamos | Decisión del equipo: un ajuste más es una cosa más que aprender para una persona mayor (sin dato de usuarios) |
| Menú y búsqueda no estaban dibujados | La dejamos | El Figma tiene los íconos, no las pantallas |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): TODO
- **Qué hace** (baja, media o alta): TODO

### Al cerrar: qué sigue y qué nos frena

Probar con personas mayores (sprint 3). Freno: sin servidor no hay avisos con la app cerrada.
