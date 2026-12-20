---
version: alpha
name: MediFácil
description: Tranquila, grande y sin sorpresas, para personas mayores que toman varias pastillas al día.
colors:
  primary: "#1e7b34"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#e3e3e3"
  on-surface: "#1a1a1a"
  on-surface-muted: "#4a4a4a"
  line: "#c4c4c4"
  success: "#1e7b34"
  error: "#b3261e"
  error-bg: "#fde8e7"
  accent: "#7ed389"
  on-accent: "#0f3d1a"
  focus: "#1565c0"
  frame: "#8aa3b8"
  backdrop: "#2a2a2a"
typography:
  title:
    fontFamily: Inter, Segoe UI, Arial
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Inter, Segoe UI, Arial
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter, Segoe UI, Arial
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 4px
  md: 12px
  pill: 999px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 60px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de MediFácil, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). Los valores del encabezado son los normativos y coinciden con `css/tokens.css`.

## Overview

Para personas mayores que deben recordar varias pastillas al día. Debe sentirse tranquila y obvia: pocas cosas por pantalla, letra grande, tarjetas anchas y un solo verde que indica "acción" o "hecho".

## Colors

- **accent `#7ed389`** (verde claro del Figma): logo "M" y franja de la flecha de cada tarjeta. Solo decorativo o con ícono oscuro encima (`on-accent`), nunca texto blanco.
- **primary `#1e7b34`**: botón principal de cada pantalla, visto de "tomada" e interruptores. El verde claro del Figma con texto blanco no llega a 4,5:1, por eso los botones usan este verde más oscuro (5,4:1 con blanco).
- **surface-alt `#e3e3e3`**: fondo gris de las tarjetas, como en el Figma.
- **error `#b3261e`** y **error-bg `#fde8e7`**: mensajes de error y tarjeta de pastilla atrasada (siempre con texto que lo dice).
- **frame `#8aa3b8`** y **backdrop `#2a2a2a`**: marco de celular en el computador, como el marco del Figma.

## Typography

El Figma usa una sans-serif tipo Inter. Usamos Inter si está instalada y si no Segoe UI o Arial, para no depender de internet. Letra grande siempre, sin ajuste para cambiarla: fecha 34 px, títulos 30 px, texto 24 px (18 pt, criterio de H6), etiquetas 20 px (nada menor).

## Layout

Celular primero (390 px de ancho), una columna.

**Vista:** celular. El Figma es solo de teléfono: en el computador la app se ve dentro de un marco de celular (`phone-frame`), con `data-vista="celular"` en `<html>`.

## Components

- **Barra superior:** menú, logo "M" y lupa, fija arriba (sticky).
- **Tarjeta de recordatorio activo:** franja verde a la izquierda con flecha y el texto "Ya la tomé" (botón de todo el alto de la tarjeta), nombre en el centro, hora con reloj arriba a la derecha y estado en texto ("Pendiente" o "Ya es hora de tomarla"). Atrasada: fondo rosado.
- **Tarjeta de pastilla tomada:** gris, nombre al centro, visto verde, enlace "No la tomé, deshacer". Encima: "Tomada a las ...".
- **Botón Agregar Recordatorio:** gris claro, ancho completo, con "+".
- **Botón principal:** verde oscuro con texto blanco; secundario: borde verde; peligro: borde rojo ("Borrar").
- **Campos:** etiqueta en negrita, ejemplo debajo y error en rojo que dice cómo corregir.
- **Alerta Crítica:** caja blanca sobre fondo oscuro, ícono de alerta rojo, dos botones apilados.
- **Aviso:** franja oscura abajo, 8 segundos, con "Deshacer" cuando aplica.

## Do's and Don'ts

- Sí: un solo botón principal por pantalla.
- Sí: objetivos táctiles de 60 px o más y letra de 20 px o más.
- Sí: una frase corta de ayuda arriba de cada pantalla que dice qué hacer.
- No: comunicar algo solo con color (agregar texto o ícono).
- Sí: toda acción importante se puede deshacer o pide confirmación (borrar).
- No: tiempos cortos. Los avisos duran 8 segundos y la alerta no se cierra sola.
