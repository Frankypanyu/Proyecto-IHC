# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista): <https://www.figma.com/design/Af45SPsBtimMmGcvi5cShU/Sin-t%C3%ADtulo?node-id=0-1&t=Qt5Q2iLofeGyID3q-1>
- **Video del prototipo:** <https://youtu.be/ObE3qwekemc>
- **Flujo principal** (en orden): Inicio (Hoy) → Alerta Crítica cuando llega la hora → marcar la pastilla como tomada → aparece en "Pastillas ya tomadas".

## Pantallas

![Pantalla de inicio y alerta en la pantalla de bloqueo](figma/inicio-y-alerta.png)

### Pantalla 1: Inicio (Hoy)

- **Para qué sirve:** ver de un vistazo qué pastillas faltan hoy y cuáles ya se tomaron.
- **Textos exactos:** "HOY, DOMINGO 4 DE OCTUBRE" (la fecha del día), "Recordatorios Activos", tarjeta "Presion Arterial - Carvedil 25mg" con la hora "16:00 PM", botón "Agregar Recordatorio", "Pastillas ya tomadas", "Tomada a las 9:00 AM", tarjeta "Paracetamol 500 mg" con un visto verde.
- **Barra de arriba:** menú (tres rayas) a la izquierda, logo "M" verde al centro, lupa a la derecha.
- **Qué pasa al tocar cada botón:**
  - Flecha verde de la tarjeta (en la app dice "Ya la tomé"): la pastilla pasa a "Pastillas ya tomadas" con la hora en que se tomó.
  - "Agregar Recordatorio": abre la pantalla para crear un recordatorio.
  - Lupa: buscar una pastilla. Menú: avisos y mis recordatorios.

### Pantalla 2: Alerta Crítica (pantalla de bloqueo del celular)

- **Para qué sirve:** avisar a la hora de la pastilla aunque la persona no esté mirando la app.
- **Textos exactos:** "Alerta Crítica", "Recordatorio Activo - Debes tomar Cardevil 25 mg".
- **Qué pasa al tocarla:** abre la app para marcar la pastilla.

### Pantallas que no estaban en el Figma

El Figma muestra el botón "Agregar Recordatorio", la lupa y el menú, pero no sus pantallas. Las construimos con lo mínimo y los textos más cortos posibles:

- **Agregar Recordatorio:** "¿Para qué es?" (opcional), "Nombre de la pastilla", "Dosis" (opcional), "Hora" (hora, minutos y "AM (mañana)" o "PM (tarde o noche)"), "¿Qué días?" ("Todos los días" o "Solo algunos días", con el atajo "Lunes, miércoles y viernes" y Lunes a Domingo); resumen "Vas a guardar: ... Todavía no está guardado: toca "Guardar recordatorio"."; botones "Cancelar" y "Guardar recordatorio". Errores: "Escribe el nombre de la pastilla.", "Elige la hora y toca AM (mañana) o PM (tarde o noche)." y "Elige al menos un día. Toca el nombre del día." Al salir sin guardar: "Todavía no guardas este recordatorio. ¿Salir sin guardar?". Confirmación en Inicio: "Guardado: Vitamina D. Te avisaremos lunes, miércoles y viernes a las 9:00 AM." (o "todos los días").
- **Buscar una pastilla:** campo "Escribe el nombre"; sin resultados: "No encontramos esa pastilla. Revisa cómo está escrita."
- **Menú:** "Avisos" (Activar, Probar la alerta), "Historial" ("Ver las pastillas de los últimos 7 días"), "Mis recordatorios" ("Editar", "Borrar"), botón "Listo".
- **Editar Recordatorio:** el mismo formulario, ya lleno, con el botón "Guardar cambios". Confirmación: "Guardaste los cambios: ... Te avisaremos ...".
- **Historial de 7 días:** cada día ("Hoy", "Ayer", "Viernes 18 de diciembre"...) con "Tomada a las ..." o "No marcaste pastillas este día."
- **En la alerta:** botones "Ya me la tomé" y "Posponer 10 minutos" (H5). Al posponer: "Pospuesta. Te volvemos a avisar en 10 minutos."
- **Al marcar una pastilla:** "¡Muy bien! Tomaste Carvedilol 25 mg." con "Deshacer".

## Cambios respecto al Figma

| Cambio | Por qué | Pantalla |
|---|---|---|
| "16:00 PM" se muestra como "4:00 PM" | "16:00 PM" mezcla el formato de 24 y 12 horas; se presta a confusión | Inicio |
| "Carvedil" y "Cardevil" se escriben "Carvedilol" | Es el nombre real del medicamento; en el Figma estaba escrito de dos formas distintas | Inicio y alerta |
| La tarjeta dice "Pendiente" o "Ya es hora de tomarla" y se pone rosada cuando ya pasó la hora | No comunicar el estado solo con color (DESIGN.md) | Inicio |
| La flecha verde dice "Ya la tomé" y se puede tocar además de deslizar | Revisión heurística del Taller ágil: la flecha no indica qué hace (H3); persona con motricidad fina reducida | Inicio |
| La alerta sale dentro de la app y, si se activan los avisos, como notificación del navegador | Una web no puede escribir en la pantalla de bloqueo como una app nativa (`docs/07-tecnologia.md`) | Alerta |
| Letra grande (24 px = 18 pt el texto) y frases de ayuda en cada pantalla, siempre activas, sin botón para cambiarlas | Accesibilidad cognitiva (W3C COGA) para personas mayores; un ajuste más en el menú es una cosa más que aprender | Todas |
| "Deshacer" después de marcar una pastilla | Si se marca por error, se puede corregir (Nielsen: control y libertad del usuario) | Inicio |
| Texto "Menú" y "Buscar" bajo los íconos de la barra | Prueba con usuarios: 3 de 5 no encontraron el menú ☰ | Todas |
| Hora en tres partes con "AM (mañana)" y "PM (tarde o noche)", atajo de días y resumen antes de guardar | Prueba con usuarios: 3 de 5 se trabaron con la hora y 4 de 5 no hicieron T3 sin ayuda (`docs/05-sprints.md`) | Agregar Recordatorio |
