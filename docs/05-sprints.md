# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)). Los ids son los de `docs/04-backlog.md`.

## Sprint 1 (lun 7 al dom 13 de diciembre)

- **Objetivo:** publicar en una URL pública el inicio donde la persona mayor agrega sus recordatorios, los ve por hora y marca las tomadas.
- **Historias:** H1 (Andrés Valarezo), H2 (Micael Toro), H3 (Andrés Valarezo) y H13.
- **Roles:** PO Micael Toro • SM Andrés Valarezo.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H1 | Inicio con la fecha de hoy, "Recordatorios Activos" ordenados por hora (nombre, dosis y hora) y "Pastillas ya tomadas". La primera vez carga los dos ejemplos del Figma. | Micael Toro | `916596a` |
| H2 | Pantalla "Agregar Recordatorio" (para qué es, nombre, dosis, hora). Se guarda en `localStorage` y sigue al volver a abrir. Errores que dicen cómo corregir. | Micael Toro | `916596a` |
| H3 | La flecha verde de la tarjeta ahora dice "Ya la tomé" (texto visible, todo el alto de la tarjeta). Al tocarla, la pastilla pasa a "Pastillas ya tomadas" con la hora. También se puede deslizar, como en el Figma. | Micael Toro | `916596a`, último commit |
| H13 | Aviso "¡Muy bien! Tomaste ..." con "Deshacer", y "No la tomé, deshacer" en cada pastilla tomada. | Micael Toro | `916596a` |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO: sí sin ayuda, sí con ayuda o no (si no hubo prueba con el equipo vecino, escriban "No se hizo")
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| La flecha dice "Ya la tomé" y se puede tocar, no solo deslizar | La dejamos | Revisión heurística: la flecha no indica qué hace (H3). Persona: motricidad fina reducida |
| "Carvedil" / "Cardevil" → "Carvedilol" | La dejamos | Revisión heurística: el nombre no coincidía entre la alerta y el inicio (H4) |
| Hora "16:00 PM" → "4:00 PM" | La dejamos | Revisión heurística, consistencia (H8) |
| Estado en texto ("Pendiente", "Ya es hora de tomarla") | La dejamos | No comunicar el estado solo con color (DESIGN.md) |
| "Deshacer" | La dejamos | "Idea de prototipo": Safe Exploration sugiere un "Deshacer" fácil de encontrar (H13) |
| La pantalla "Agregar Recordatorio" no estaba dibujada | La dejamos | El Figma tiene el botón pero no la pantalla |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): alta. Misma estructura, colores, tarjetas y textos del Figma; las diferencias están en la tabla de arriba.
- **Qué hace** (baja, media o alta): alta. El flujo principal (ver, agregar y marcar) funciona de punta a punta y se guarda.

### Al cerrar: qué sigue y qué nos frena

Sigue el sprint 2: la alerta a la hora y posponer. Freno conocido: una página web no puede avisar con la app cerrada del todo.

## Sprint 2 (lun 14 al dom 20 de diciembre)

- **Objetivo:** que la alerta avise a la hora correcta con el nombre bien escrito y se pueda posponer.
- **Historias:** H4, H5, más H11 y H12. Se adelantaron H6, H7, H8 (sprint 3) y H9 (sprint 4).
- **Roles:** PO Andrés Valarezo • SM Micael Toro.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| H4 | "Alerta Crítica · Recordatorio Activo - Debes tomar Carvedilol 25 mg" a la hora exacta, con el mismo nombre y dosis que se registró. Pitido y vibración. Si se activan los avisos en el Menú y la app está en segundo plano, sale como notificación del celular. Botón "Probar la alerta" en el Menú. | Micael Toro | `916596a` |
| H5 | Botón "Posponer 10 minutos" en la alerta: vuelve a sonar 10 minutos después y la pastilla sigue en "Recordatorios Activos". | Micael Toro | Último commit |
| H11 | "¿Qué días?" en el formulario: "Todos los días" o "Solo algunos días" (lunes a domingo). Inicio y la alerta solo muestran las pastillas que tocan hoy. | Micael Toro | `c22bc1d` |
| H12 | Lupa → "Buscar una pastilla", con sus días, su hora y si ya se tomó hoy. | Micael Toro | `916596a` |
| H6 (adelantada) | Texto principal de 24 px (18 pt), botones de 60 px y frases de ayuda en cada pantalla, siempre activas y sin interruptores (decisión de Micael Toro al revisar). "Agregar Recordatorio" con texto oscuro sobre gris: contraste mayor a 4.5:1. | Micael Toro | `01a10f6`, último commit |
| H7 (adelantada) | Menú → "Mis recordatorios" con "Editar" (abre el formulario lleno) y "Borrar" (pide confirmar). | Micael Toro | Último commit |
| H8 (adelantada) | Todas las horas en un solo formato: "4:00 PM". | Micael Toro | `916596a` |
| H9 (adelantada) | Menú → "Historial de 7 días": cada día con las pastillas tomadas y su hora. | Micael Toro | Último commit |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| La alerta sale dentro de la app y como notificación del navegador, no en la pantalla de bloqueo | La dejamos | Una página web no puede escribir en la pantalla de bloqueo como una app nativa |
| Botones "Ya me la tomé" y "Posponer 10 minutos" en la alerta | La dejamos | H5 del backlog |
| Letra grande y lectura fácil fijas, sin interruptores | La dejamos | H6 y persona (presbicia). Decisión de Micael Toro: un ajuste más es una cosa más que aprender |
| Menú, búsqueda e historial no estaban dibujados | La dejamos | El Figma tiene los íconos, no las pantallas; H7, H9 y H12 |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): alta. La alerta usa los mismos textos del Figma, pero dentro de la app y no en la pantalla de bloqueo.
- **Qué hace** (baja, media o alta): media-alta. La alerta, posponer, días, editar e historial funcionan; con la app cerrada del todo no hay aviso.

### Al cerrar: qué sigue y qué nos frena

Sprint 3 (4 al 10 de enero): como H6, H7 y H8 ya están hechas, usarlo para probar con adultos mayores (la prueba del sprint 4) y corregir lo que salga. Freno: sin servidor no hay avisos con la app cerrada; H10 (aviso a la hija) sigue fuera por la misma razón.
