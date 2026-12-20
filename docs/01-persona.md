# 01. Persona y hallazgos del Progreso 1

## Persona

| Campo | Contenido |
|---|---|
| Nombre y edad | Don Carlos, 72 años |
| Ocupación y contexto | Jubilado. Vive con su hija, que es mayor de edad. Toma varias pastillas al día, en casa. |
| Objetivo con la interfaz | Saber qué pastilla le toca ahora y no olvidarla ni repetirla. |
| Frustraciones | Ansiedad cuando olvida una dosis. Frustración con los menús complejos de las apps de recordatorios. |
| Dispositivo y habilidades | Smartphone, que usa sobre todo para WhatsApp. Tiene presbicia (le cuesta leer texto pequeño) y motricidad fina reducida (le cuesta tocar botones pequeños). |
| De dónde sale | Investigación de usuario de la presentación "Prototipo MediFácil" (P1) y descripción del público objetivo del documento "Idea de prototipo". |

## Escenario

Son las 4 de la tarde y Don Carlos está viendo la televisión. El celular suena y muestra "Alerta Crítica: Recordatorio Activo - Debes tomar Carvedilol 25 mg". Abre MediFácil y ve la fecha de hoy, la pastilla de la presión arriba, en "Recordatorios Activos", y abajo la que ya tomó en la mañana. Se toma la pastilla y toca el botón verde grande de la tarjeta, sin necesidad de puntería. La tarjeta baja a "Pastillas ya tomadas" con la hora y un visto grande, y él se queda tranquilo porque sabe que ya no le falta ninguna.

## Hallazgos de la evaluación heurística (Nielsen)

Revisión heurística del prototipo de Figma, tomada del Taller ágil (columna "Origen").

| # | Heurística | Problema observado (pantalla y elemento) | Gravedad (0 a 4) |
|---|---|---|---|
| 1 | Reconocer antes que recordar | Inicio, tarjeta del recordatorio: la flecha de deslizar no indica qué hace. | TODO: gravedad |
| 2 | Consistencia y estándares | Alerta e inicio: la alerta dice "Cardevil" y el inicio "Carvedil" (el mismo medicamento escrito de dos formas). | TODO: gravedad |
| 3 | Consistencia y estándares | Inicio, tarjeta: la hora dice "16:00 PM" (mezcla formato de 24 y de 12 horas). | TODO: gravedad |
| 4 | Accesibilidad / diseño estético | Inicio: el botón "Agregar Recordatorio" es gris claro y casi no se ve. | TODO: gravedad |
| 5 | Control y libertad del usuario; prevención de errores | No hay forma de corregir ni borrar un recordatorio. | TODO: gravedad |

## Patrones de Tidwell que usaron o propusieron

(Del documento "Idea de prototipo", sección 4, y de la presentación, "Decisiones de diseño".)

- **Satisficing:** tarjetas grandes con el nombre del medicamento en letra grande e íconos (el visto) para ver el estado de un vistazo, con muy poco texto. En la app: tarjetas anchas y el visto verde en "Pastillas ya tomadas".
- **Safe Exploration:** separar "Activos" de "Tomados" y áreas táctiles grandes para equivocarse menos; el documento sugiere un "Deshacer" fácil de encontrar. En la app: el aviso "¡Muy bien! Tomaste ..." trae "Deshacer" y cada pastilla tomada tiene "No la tomé, deshacer".
- **Spatial Memory:** estructura vertical fija, pendientes siempre arriba y completados siempre abajo. En la app se mantiene igual.
- **Accesibilidad motriz** (decisión de diseño del P1): el área de acción verde ocupa todo el alto de la tarjeta para no requerir precisión.
