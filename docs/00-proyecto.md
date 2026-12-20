# 00. El proyecto

## Nombre de la aplicación

MediFácil

## El problema

Las personas mayores que toman varias pastillas al día necesitan acordarse de cada una a su hora y saber si ya se la tomaron. Si se olvidan, se saltan una dosis o la repiten por no estar seguros. Las apps de recordatorios que existen (MediSafe, MyTherapy, Apple Salud) son complejas: muchas pantallas, menús ocultos, textos pequeños y botones que piden precisión. Eso aumenta la carga cognitiva de quien tiene presbicia o poca destreza digital ("Idea de prototipo", sección 1).

## La interfaz original

- **Qué es:** el prototipo de Figma de MediFácil que diseñamos en el P1 y el P2 ([Figma](https://www.figma.com/design/Af45SPsBtimMmGcvi5cShU/Sin-t%C3%ADtulo?node-id=0-1&t=Qt5Q2iLofeGyID3q-1), [video](https://youtu.be/ObE3qwekemc)), basado en el análisis de MediSafe, MyTherapy y Apple Salud (`docs/02-investigacion.md`).
- **Tarea principal:** ver qué pastilla toca ahora, marcarla como tomada y agregar un recordatorio nuevo (flujo principal del Taller ágil: H1, H2 y H3).
- **Captura:**

  ![Prototipo de Figma: inicio y alerta en la pantalla de bloqueo](figma/inicio-y-alerta.png)

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

## Fuera de alcance

- Inicio de sesión y cuentas: los datos quedan solo en el celular de la persona.
- Avisos con la app cerrada (push desde un servidor): necesitaría servidor o app nativa.
- Base de datos de medicamentos, interacciones o recetas médicas.
- Pastillas cada cierto número de horas (por ejemplo, cada 8 horas) o por un número de días: se crea un recordatorio por cada hora.
- Cuenta de familiar o cuidador que vea las tomas (H10, "No esta vez": necesita cuentas y otro dispositivo).
