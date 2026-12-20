# 02. Investigación del Progreso 2

Solo datos propios: los que recogieron ustedes. Escriban siempre "x de n" y cuántas personas participaron. Un dato inventado o "de referencia" no cuenta como evidencia.

## Análisis competitivo (P1)

De la presentación "Prototipo MediFácil" y del documento "Idea de prototipo" (sección 5). Es una revisión de apps existentes, no una prueba con usuarios.

| App | Lo que funciona | Lo que falla | Qué tomamos y cómo lo mejoramos |
|---|---|---|---|
| MediSafe | Divide el día por momentos (mañana, tarde, noche) | Pastillero circular confuso; exceso de menús ocultos | La división del día, simplificada en dos bloques verticales: "Recordatorios Activos" y "Pastillas ya tomadas". Sin menús laterales, publicidad ni estadísticas. |
| MyTherapy | Formato de lista con tarjetas por medicamento | Botones de confirmación pequeños que requieren precisión motriz | Las tarjetas, con un área de acción que ocupa todo el alto de la tarjeta. |
| Apple Salud | Retroalimentación visual excelente al registrar una dosis | Configuración inicial abrumadora (más de cinco pasos por medicamento) | La confirmación (la pastilla baja con la hora y un visto grande) y un botón "+ Agregar Recordatorio" directo en la pantalla principal. |

## Línea base (semana 7)

Prueba con usuarios con el guion de [guion-prueba.md](guion-prueba.md), sobre la app publicada: 3 tareas (marcar una pastilla como tomada, agregar un recordatorio y agregar uno solo para lunes, miércoles y viernes) y el cuestionario SUS. Participaron **5 personas de 63 a 74 años** (promedio 68,4): Ana (68), Milton (74), Liliana (63), Julio (71) e Ines (66).

| Tarea | Terminó sin ayuda | Terminó con ayuda | No terminó | Tiempo promedio | Errores (total) |
|---|---|---|---|---|---|
| T1. Marcar Carvedilol como tomada | 4 de 5 | 1 de 5 (Julio) | 0 de 5 | 28,4 s (19 a 44 s) | 4 |
| T2. Agregar Losartán 50 mg a las 8:00 PM | 4 de 5 | 1 de 5 (Ana) | 0 de 5 | 60,8 s (45 a 84 s) | 9 |
| T3. Agregar vitamina D lunes, miércoles y viernes, 9:00 AM | 1 de 5 (Ines) | 2 de 5 (Milton, Liliana) | 2 de 5 (Ana, Julio) | 114 s (79 a 148 s) | 17 |

**Lectura:** T1 y T2 se resuelven (5 de 5 terminaron). T3 es el problema: solo 1 de 5 la hizo sin ayuda, tardó el doble que T2 y concentra 17 de los 30 errores.

**Dónde se trabaron (de la hoja de resultados):**

- T1: Ana tocó la tarjeta de Carvedilol en vez del botón verde "Ya la tomé". Milton dudó si "Ya la tomé" borraba la pastilla; luego vio que pasaba a "Pastillas ya tomadas". Julio preguntó qué hacía "No la tomé, deshacer" después del aviso.
- T2: Ana no ubicó "+ Agregar Recordatorio" y preguntó si debía usar la lupa. Milton se confundió al cargar 8:00 PM en el selector de hora y volvió atrás. Liliana cerró el formulario por error al tocar fuera del campo. Julio escribió "Losartan" sin tilde y dudó si "50 mg" iba aparte. Ines tardó en confirmar AM/PM.
- T3: Ana marcó los días pero no guardó, y al volver no vio confirmación. Milton pidió ayuda para confirmar que el menú era el ícono ☰ de arriba a la izquierda. Liliana no encontraba dónde verificar el resumen de días (necesitó guía para abrir ☰). Julio dejó fuera el miércoles al editar y no logró poner 9:00 AM. Ines revisó dos veces en el menú ☰ que quedara a las 9:00 AM.

**SUS de la app (n = 5):** 54,0 en promedio, debajo de 68 (el umbral de "bueno").

| Persona | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | SUS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ana | 3 | 4 | 3 | 4 | 3 | 4 | 3 | 3 | 3 | 3 | 42,5 |
| Milton | 3 | 3 | 3 | 3 | 3 | 4 | 3 | 3 | 3 | 3 | 47,5 |
| Liliana | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 75,0 |
| Julio | 2 | 4 | 2 | 4 | 3 | 4 | 2 | 4 | 2 | 3 | 30,0 |
| Ines | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 75,0 |

2 de 5 (Liliana e Ines) pasan de 68; las 2 personas que no terminaron T3 (Ana y Julio) dieron los puntajes más bajos.

## Encuesta

No se midió.

## Entrevistas

La persona (Don Carlos) sale de la investigación de usuario de la presentación del P1 y del análisis competitivo de arriba. Además, al final de la prueba con usuarios se hizo una pregunta abierta a las 5 personas: "¿Qué fue lo más difícil y qué cambiaría?". Respuestas textuales:

- **Ana (68):** "No me quedó claro si se guardó la frecuencia de los días; pondría un aviso más visible al guardar."
- **Milton (74):** "Cargar la hora me costó un poco; haría más directo el selector de AM/PM."
- **Liliana (63):** "El botón verde se entiende bien, pero cuesta ubicar el resumen de días dentro del menú ☰."
- **Julio (71):** "Me da cosa tocar mal y perder lo hecho; dejaría más claro el deshacer cuando haga falta."
- **Ines (66):** "Agregar la pastilla es fácil, pero pondría un atajo para lunes, miércoles y viernes."

**Hallazgos repetidos** (los que aparecieron en más de una fuente o persona):

- Presbicia y poca precisión motriz (persona y público objetivo), y frustración con menús complejos (persona y análisis de MediSafe y Apple Salud).
- **Elegir los días es lo más difícil:** 4 de 5 lo nombraron al responder o se trabaron ahí (Ana, Liliana, Julio, Ines), y 4 de 5 no hicieron T3 sin ayuda.
- **El menú ☰ cuesta encontrarlo para revisar lo guardado:** 3 de 5 (Milton, Liliana, Ines).
- **La hora y el AM/PM:** 3 de 5 (Milton, Julio, Ines).
- **No se ve que algo se guardó:** Ana (T3 y su respuesta); Liliana cerró el formulario sin querer en T2.
- **Miedo a equivocarse con "Ya la tomé" y "deshacer":** 3 de 5 dudaron en T1 (Ana, Milton, Julio). Liliana e Ines, en cambio, dijeron que el botón verde "Ya la tomé" se entiende y se lee bien.

## Validación de la versión de Figma (si la hicieron)

No se midió.
