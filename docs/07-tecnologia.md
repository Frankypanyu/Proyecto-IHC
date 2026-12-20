# 07. Tecnología

## Qué usamos y por qué

- **Tecnología:** la plantilla del curso: HTML, CSS y JavaScript sin librerías ni paso de build. Datos en `localStorage` del navegador.
- **IA:** Claude Code (Anthropic), ver `docs/06-ia.md`.
- **Publicación:** GitHub Pages, desde la rama `main`.
- **Por qué:** no hay que instalar nada y se abre igual en el computador del laboratorio y en el celular.
  - **Ventaja:** funciona con doble clic en `index.html` y cada commit se publica solo.
  - **Limitación:** sin servidor ni service worker con push, el aviso de la pastilla solo sale si la app está abierta (en primer o segundo plano). Si la persona cierra la pestaña o el celular mata la app, no hay alerta. Para un producto real haría falta una app nativa o notificaciones push.

## Cómo se ejecuta

1. Descargar o clonar el repositorio.
2. Doble clic en `index.html` (o en VS Code: clic derecho → *Open with Live Server*).
3. La primera vez se cargan dos recordatorios de ejemplo (los del Figma). Para empezar de cero: en el navegador, F12 → Application → Local Storage → borrar las claves que empiezan con `medifacil:`.

## Cómo se publica

Está en GitHub Pages: **Settings → Pages → Deploy from a branch → main → /(root)**. URL: <https://frankypanyu.github.io/Proyecto-IHC/>.

Para publicar un cambio: hacer commit y push a `main`. En 1 o 2 minutos se actualiza.

## Qué tendría que saber otra persona para seguir

| Parte | Dónde |
|---|---|
| Pantallas (inicio, agregar/editar, buscar, menú, historial) y la alerta | `index.html`: una `<section data-pantalla="...">` por pantalla; la alerta es un `<div id="alerta">` encima de todo |
| Navegación entre pantallas (`#/inicio`, `#/agregar`...) | `js/app.js` (de la plantilla, sin cambios) |
| Lógica de MediFácil: lista del día, marcar tomada, agregar, buscar, menú, alerta | `js/medifacil.js` |
| Guardar y leer datos | `js/datos.js` (prefijo `medifacil:`) |
| Colores, letra y espacios (la letra grande está aquí: es la de siempre) | `css/tokens.css` (igual a `docs/DESIGN.md`) |
| Estilos de los componentes | `css/estilos.css` |

**Cómo se guardan los datos** (`localStorage`, solo en ese navegador):

- `recordatorios`: lista de `{ id, para, nombre, dosis, hora, dias }`. `dias` son los días de la semana en que toca (0 = domingo, 1 = lunes ... 6 = sábado); `tocaHoy()` decide si sale hoy en Inicio y en la alerta.
- `tomas`: por fecha (`"2026-12-20"`), qué recordatorio se tomó y a qué hora. Al cambiar el día, la lista vuelve a quedar pendiente sola.
- `avisados` y `pospuestos`: para no repetir la alerta y para "Posponer 10 minutos".
- `nombresTomas`: el nombre de cada pastilla tomada, para que el historial de 7 días la muestre aunque luego se edite o se borre el recordatorio.

**Cómo funciona la alerta:** cada 20 segundos `revisarHoras()` busca una pastilla cuya hora ya llegó y que no se ha tomado. Muestra la Alerta Crítica dentro de la app, vibra (si el celular lo permite), suena un pitido y, si el usuario activó los avisos en el Menú y la app está en segundo plano, manda una notificación del sistema. Para probarla sin esperar: Menú → *Probar la alerta*.

Nunca pongan claves, tokens ni contraseñas en este archivo ni en el repositorio.
