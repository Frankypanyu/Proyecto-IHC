# 04. Backlog (Taller ágil, semana 11)

Backlog del Taller ágil del equipo 07 (NRC 5445, 6 de diciembre de 2026), con la revisión INVEST interna. H11, H12 y H13 se agregaron durante la construcción (ver su origen).

- **Product Owner y Scrum Master:** rotan cada sprint (ver el plan de sprints). Como somos dos, los dos también construimos.

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| H1 | Como adulta mayor que toma varias pastillas al día, quiero ver en el inicio mis recordatorios de hoy ordenados por hora, para saber cuál me toca ahora. | Dado que tengo 3 recordatorios hoy, cuando abro la app, entonces los veo ordenados por hora, con nombre, dosis y hora, sin desplazarme. | Requisito del caso: pantalla de inicio del prototipo P1 (flujo principal). | Debe | M | 1 | Hecha |
| H2 | Como adulta mayor, quiero agregar un recordatorio con nombre, dosis y hora, para no depender de alguien que me lo configure. | Dado que estoy en el inicio, cuando toco "Agregar recordatorio", lleno nombre, dosis y hora y guardo, entonces aparece en "Recordatorios activos" y sigue ahí al cerrar y volver a abrir la app. | Requisito del caso: botón "Agregar recordatorio" del prototipo P1. | Debe | M | 1 | Hecha |
| H3 | Como adulta mayor, quiero marcar una pastilla como tomada con un botón visible, para saber que ya la tomé y no repetir la dosis. | Dado un recordatorio activo, cuando toco "Ya la tomé", entonces pasa a "Pastillas ya tomadas" con la hora en que la marqué. | Requisito del caso + revisión heurística del prototipo: la flecha de deslizar no indica qué hace (reconocer antes que recordar). | Debe | S | 1 | Hecha |
| H4 | Como adulta mayor, quiero recibir una alerta a la hora de mi pastilla con su nombre y dosis, para no olvidarla aunque no tenga la app abierta. | Dado un recordatorio a las 16:00, cuando llega esa hora, entonces el celular muestra una notificación con el mismo nombre y dosis que registré. | Requisito del caso (alerta crítica del prototipo) + revisión heurística: la alerta dice "Cardevil" y el inicio "Carvedil" (consistencia). | Debe | M | 2 | Hecha, con un límite: con la app cerrada del todo no hay alerta (`docs/07-tecnologia.md`) |
| H5 | Como adulta mayor, quiero posponer la alerta 10 minutos, para tomar la pastilla cuando termine lo que estoy haciendo. | Dado que suena una alerta, cuando toco "Posponer", entonces vuelve a sonar 10 minutos después y el recordatorio sigue activo. | Requisito del caso (uso diario de la alerta). | Debería | S | 2 | Hecha |
| H6 | Como adulta mayor con poca visión, quiero textos grandes y un botón de agregar bien contrastado, para leer y usar la app sin lentes. | Dado el inicio, cuando lo abro en un celular, entonces el texto principal mide al menos 18 pt y el botón "Agregar recordatorio" tiene contraste de 4.5:1 o más. | Revisión heurística del prototipo: el botón de agregar es gris claro y casi no se ve (accesibilidad). | Debería | S | 3 | Hecha (adelantada) |
| H7 | Como adulta mayor, quiero editar o eliminar un recordatorio y confirmar antes de borrarlo, para corregir errores sin perder mis datos. | Dado un recordatorio guardado, cuando toco eliminar, entonces la app pide confirmar y solo lo borra si acepto. | Revisión heurística del prototipo: no hay forma de corregir un recordatorio (control y libertad, prevención de errores). | Debería | M | 3 | Hecha (adelantada) |
| H8 | Como adulta mayor, quiero ver la hora en un solo formato claro, para no confundir la hora de la toma. | Dado un recordatorio a las 4 de la tarde, cuando lo veo en el inicio, entonces dice "16:00" o "4:00 p. m.", nunca "16:00 PM". | Revisión heurística del prototipo: la tarjeta muestra "16:00 PM" (consistencia y estándares). | Podría | S | 3 | Hecha (adelantada) |
| H9 | Como adulta mayor, quiero ver qué pastillas tomé en los últimos 7 días, para contarle a mi médico si cumplí el tratamiento. | Dado que marqué tomas durante la semana, cuando abro "Historial", entonces veo cada día con las pastillas tomadas y su hora. | Requisito del caso ("Pastillas ya tomadas" solo muestra hoy). | Podría | M | 4 | Hecha (adelantada) |
| H10 | Como hija que cuida a su madre, quiero recibir un aviso si ella no marca una toma en 30 minutos, para llamarla a tiempo. | Dado un recordatorio de las 08:00 sin marcar, cuando son las 08:30, entonces me llega un aviso con el nombre de la pastilla. | Requisito del caso (familiar como usuario secundario). | No esta vez: necesita cuentas y otro dispositivo. | L | – | No esta vez |
| H11 | Como adulta mayor, quiero elegir qué días de la semana tomo una pastilla (por ejemplo, lunes, miércoles y viernes), para que no me avise los días que no me toca. | Dado que estoy en "Agregar Recordatorio", cuando elijo "Solo algunos días" y marco lunes, miércoles y viernes, entonces la pastilla solo sale en el inicio y solo avisa esos días. Si no marco ningún día, un mensaje me pide elegir al menos uno. | Revisión del equipo al probar la app (Micael Toro, 20 de diciembre): no todas las pastillas son diarias. | Debería | M | 2 | Hecha |
| H12 | Como adulta mayor, quiero buscar una pastilla por su nombre, para saber a qué hora me toca y si ya la tomé. | Dado que toco la lupa, cuando escribo parte del nombre, entonces veo las pastillas que coinciden, con sus días, su hora y si ya la tomé hoy. | Prototipo P1: la lupa de la barra superior. | Podría | S | 2 | Hecha |
| H13 | Como adulta mayor, quiero deshacer si marqué una pastilla por error, para que la lista diga la verdad. | Dado que marqué una pastilla, cuando toco "Deshacer" o "No la tomé, deshacer", entonces vuelve a "Recordatorios Activos". | "Idea de prototipo", Safe Exploration: se sugiere un "Deshacer" fácil de encontrar. | Debería | S | 1 | Hecha |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

**Talla:** S = menos de un día de trabajo; M = 2 o 3 días; L = una semana o más.

**Revisión INVEST:** no tuvimos ficha del equipo vecino. En nuestra revisión interna partimos "gestionar recordatorios" (no cabía en un sprint) en H2 agregar y H7 editar/eliminar, y pusimos una medida verificable en H6 (18 pt y contraste 4.5:1).

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias | Roles |
|---|---|---|---|---|
| 1 | lun 7 al dom 13 dic | Publicar en una URL pública el inicio donde la persona mayor agrega sus recordatorios, los ve por hora y marca las tomadas. | H1, H2, H3 (+ H13) | PO: Micael • SM: Andrés |
| 2 | lun 14 al dom 20 dic | Que la alerta avise a la hora correcta con el nombre bien escrito y se pueda posponer. | H4, H5 (+ H11, H12) | PO: Andrés • SM: Micael |
| 3 | lun 4 al dom 10 ene | Pulir el estilo de interacción: legible, consistente y a prueba de errores. | H6, H7, H8 (adelantadas al sprint 2) | PO: Micael • SM: Andrés |
| 4 | lun 11 al dom 17 ene | Probar la app con usuarios mayores, corregir lo que salga y sumar el historial si alcanza. | H9 (adelantada) + ajustes de la prueba | PO: Andrés • SM: Micael |

**Sprint 1, quién toma cada historia:** H1 Andrés Valarezo • H2 Micael Toro • H3 Andrés Valarezo.
