# Informe de Interfaz mejorada

Fecha: 2026-12-02

- Puntaje original: **0/100**
- Puntaje tras reglas: **83/100**
- Problemas detectados: 17

## Cambios aplicados automáticamente
- Se declaró el idioma (lang="es").
- Se agregó un <title> descriptivo.
- Se agregó meta viewport (adaptable a móvil).
- Se agregó alt a 1 imagen(es) a partir del nombre del archivo. Revisa que describan la imagen.
- Se asignó nombre accesible (aria-label) a 3 campo(s) sin etiqueta. Lo ideal es agregar un <label> visible.
- Se corrigió el tipo de 2 campo(s) (email/tel) para validar y mostrar el teclado correcto.
- Se hicieron accesibles por teclado 1 elemento(s) clicables (role="button", tabindex, Enter/Espacio).
- Se corrigió el contraste de 2 regla(s) hasta cumplir 4,5:1 (WCAG AA).
- Se subió a 14 px el texto de 2 regla(s) con fuente menor.
- Se restauró el indicador de foco en 1 regla(s).
- Se agrandaron a 44 px los objetivos táctiles de 2 regla(s) (Ley de Fitts).
- Se hicieron fluidos 1 ancho(s) fijos (width:100% + max-width).
- Se inyectó una hoja base: objetivos táctiles de 44 px, foco visible, imágenes fluidas, texto de 16 px y respeto a «reducir movimiento».

## Matriz de hallazgos

| ID | Severidad | Heurística / principio | Hallazgo | Evidencia | Recomendación |
|---|---|---|---|---|---|
| A-01 | 4 | H4 · Responsive · WCAG 1.4.10 | No es adaptable a móvil: falta meta viewport | Sin <meta name="viewport"> | Agregar <meta name="viewport" content="width=device-width, initial-scale=1">. |
| A-02 | 4 | H8 · WCAG 1.4.3 · Diseño minimalista y contraste | Contraste de color insuficiente | 2 caso(s). El peor: «.sub» #bbb sobre #fff = 1.92:1 (mínimo 4,5:1) | Oscurecer el texto o el fondo hasta superar 4,5:1 (3:1 en texto grande). |
| A-03 | 3 | H4 · Responsive · Gestalt (continuidad) | Anchos fijos en píxeles rompen la vista en móvil | 1 regla(s), p. ej. .wrap { width:1200px } | Usar width:100% con max-width, unidades relativas (%, rem) o grid/flex. |
| A-04 | 3 | H7 · WCAG 2.1.1 · Flexibilidad y eficiencia | Elementos clicables que no son botones ni enlaces | 1 × <div onclick="alert('Entrando')"> | Usar <button> o <a>. Si no es posible: role="button", tabindex="0" y manejar Enter/Espacio. |
| A-05 | 3 | H2 · WCAG 1.1.1 · Lenguaje del usuario | Imágenes sin texto alternativo | 1 de 1: <img src="/img/logo-taller.png"> | Agregar alt descriptivo (o alt="" si es decorativa). |
| A-06 | 3 | H6 · WCAG 3.3.2 · Reconocer antes que recordar | Campos de formulario sin etiqueta visible | 3 de 3 campos (3 usan solo placeholder): <input name="correo" placeholder="Correo"> | Poner <label for> visible sobre cada campo; el placeholder desaparece al escribir y no reemplaza la etiqueta. |
| A-07 | 3 | H1 · WCAG 2.4.7 · Visibilidad del estado | Se elimina el indicador de foco del teclado | 1 regla(s): .btn { outline:none } | Mantener un foco visible (outline de 2-3 px con buen contraste, :focus-visible). |
| A-08 | 3 | H7 · Ley de Fitts · WCAG 2.5.8 | Objetivos táctiles menores a 44 px | 1 regla(s), p. ej. .btn | Dar a botones, enlaces y campos al menos 44×44 px con espacio entre ellos. |
| A-09 | 2 | H2 · WCAG 3.1.1 · Lenguaje del usuario | La página no declara el idioma | <html> | Agregar lang="es" (o el idioma real) en <html> para lectores de pantalla y traductores. |
| A-10 | 2 | H1 · WCAG 2.4.2 · Visibilidad del estado | Falta el título de la página (<title>) | Sin <title> | Añadir un título único y descriptivo para saber dónde estás (pestaña, historial, lector de pantalla). |
| A-11 | 2 | H4 · Responsive | No hay media queries: el diseño no se adapta | Sin @media en el CSS | Agregar puntos de quiebre (≈ 600 y 900 px) o usar layouts fluidos (flex-wrap, grid auto-fit). |
| A-12 | 2 | H1 · Gestalt (jerarquía) · WCAG 1.3.1 | No hay un encabezado principal (h1) | Sin <h1> | Añadir un único <h1> que nombre la pantalla. |
| A-13 | 2 | H4 · WCAG 1.3.1 / 2.4.1 | No hay regiones semánticas (main, nav, header, footer) | Solo <div>/<span> | Usar <header>, <nav>, <main> y <footer> para orientar a teclado y lectores de pantalla. |
| A-14 | 2 | H2 · WCAG 2.4.4 · Lenguaje del usuario | Enlaces con texto vago («aquí», «leer más») | 1 enlace(s): «aquí» | Escribir el destino en el texto del enlace: «Descargar el informe 2025». |
| A-15 | 2 | H5 · Prevención de errores · Fitts (teclado adecuado) | Campos que deberían tener un tipo específico (email, tel) | 2 campo(s): <input name="correo" placeholder="Correo"> | Usar type="email" o type="tel" y autocomplete: valida y abre el teclado correcto en móvil. |
| A-16 | 2 | H8 · WCAG 1.4.4 · Legibilidad | Texto demasiado pequeño | 2 regla(s), p. ej. font-size:10px | Usar 16 px (1rem) para cuerpo y nunca menos de 14 px. |
| A-17 | 1 | H4 · Estándares · Consistencia | Etiquetas HTML obsoletas | center, font | Reemplazar por CSS (text-align, font-size, color). |
