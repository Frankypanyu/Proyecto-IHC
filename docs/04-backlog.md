# 04. Backlog (Taller ágil, semana 11)

- **Product Owner:** TODO: nombre
- **Scrum Master:** TODO: nombre

En "Origen" está la pantalla del Figma de la que sale cada historia. Equipo: agreguen al lado el dato del P1 o del P2 que la respalda (hallazgo o "x de n").

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| H1 | Como persona mayor, quiero ver al abrir la app las pastillas que me faltan hoy con su hora, para saber qué me toca. | Dado que tengo recordatorios, cuando abro la app, entonces veo la fecha de hoy y "Recordatorios Activos" con nombre, dosis y hora de cada pastilla, ordenadas por hora. | Figma, pantalla Inicio | Debe | M | 1 | Hecha |
| H2 | Como persona mayor, quiero marcar una pastilla como tomada con un toque, para no tomármela dos veces. | Dado un recordatorio activo, cuando toco la flecha verde (o deslizo la tarjeta), entonces pasa a "Pastillas ya tomadas" con "Tomada a las ..." y queda guardado al recargar. | Figma, flecha de la tarjeta | Debe | M | 1 | Hecha |
| H3 | Como persona mayor, quiero deshacer si marqué una pastilla por error, para que la lista diga la verdad. | Dado que marqué una pastilla, cuando toco "Deshacer" o "No la tomé, deshacer", entonces vuelve a "Recordatorios Activos". | Nielsen 3 (control del usuario) | Debería | S | 1 | Hecha |
| H4 | Como persona mayor, quiero agregar un recordatorio con nombre, dosis y hora, para que la app me avise todos los días. | Dado que estoy en "Agregar Recordatorio", cuando escribo el nombre y la hora y toco "Guardar recordatorio", entonces aparece en Inicio. Si falta un dato, un mensaje dice cuál y cómo corregirlo. | Figma, botón "Agregar Recordatorio" | Debe | M | 1 | Hecha |
| H5 | Como persona mayor, quiero buscar una pastilla por su nombre, para saber a qué hora me toca y si ya la tomé. | Dado que toco la lupa, cuando escribo parte del nombre, entonces veo las pastillas que coinciden con su hora y si ya la tomé hoy. | Figma, lupa de la barra | Podría | S | 2 | Hecha |
| H6 | Como persona mayor con poca vista, quiero letra grande y lectura fácil, para entender la app sin esfuerzo. | Dado que abro la app, sin configurar nada, entonces el texto es de 22 px o más, los botones miden 60 px o más, cada pantalla tiene una frase que dice qué hacer y la flecha dice "Tomada". | W3C COGA (punto 4 de "funcionando") | Debe | M | 2 | Hecha |
| H7 | Como persona mayor, quiero borrar un recordatorio que ya no uso, para que no me siga avisando. | Dado que estoy en el Menú, cuando toco "Borrar" y confirmo, entonces el recordatorio desaparece de todas las pantallas. | Nielsen 5 (prevención de errores) | Debería | S | 2 | Hecha |
| H9 | Como persona mayor, quiero elegir qué días de la semana tomo una pastilla (por ejemplo, lunes, miércoles y viernes), para que no me avise los días que no me toca. | Dado que estoy en "Agregar Recordatorio", cuando elijo "Solo algunos días" y marco lunes, miércoles y viernes, entonces la pastilla solo sale en Inicio y solo avisa esos días, y el Menú dice "Lunes, miércoles y viernes". Si no marco ningún día, un mensaje me pide elegir al menos uno. | Pedido del equipo al revisar la app (sprint 2) | Debe | M | 2 | Hecha |
| H8 | Como persona mayor, quiero una alerta a la hora de la pastilla, para no olvidarla aunque no esté mirando la app. | Dado que llega la hora de una pastilla no tomada, cuando la app está abierta, entonces aparece "Alerta Crítica - Recordatorio Activo - Debes tomar ..." con "Ya me la tomé" y "Recordarme en 10 minutos"; con los avisos activados también sale como notificación. | Figma, pantalla de bloqueo | Debe | L | 2 | Hecha |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 | Ver las pastillas del día, marcarlas y agregar nuevas, publicado. | H1, H2, H3, H4 |
| 2 | 13 | Que la app avise a la hora y se adapte a quien lee con dificultad. | H5, H6, H7, H8, H9 |
| 3 | 14 | Probar con personas mayores y corregir lo que falle. | Según la prueba |
| 4 | 15 | Pulir y preparar la exposición de enero. | Según la prueba |
