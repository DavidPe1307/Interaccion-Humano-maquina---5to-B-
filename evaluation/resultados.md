# Resultados de la evaluación

## 1. Línea base — versión inicial (Sprint 1)

Datos reales del diagnóstico (`Diagnostico_Matriz_de_Problemas_S1.xlsx`), cargados en el aplicativo como fase **Inicial** (`seed.js`).

| Participante | Tarea | Tiempo (s) | Resultado | Errores | Satisfacción (1-5) | Cita |
|---|---|---|---|---|---|---|
| P-01 | T1 | 85 | Éxito | 0 | 4 | “Fue rápido, solo pegué las frases y salió.” |
| P-01 | T2 | 40 | Éxito | 0 | 5 | “Editar fue sencillo, parecía un Word.” |
| P-01 | T3 | 30 | Éxito | 0 | 5 | “Descargué el archivo sin problema.” |
| P-02 | T1 | 120 | Éxito | 1 | 3 | “No estaba seguro si debía dar Enter, pero funcionó.” |
| P-02 | T2 | 70 | Éxito | 0 | 4 | “Me gustó que se pueda editar directo en la tarjeta.” |
| P-02 | T3 | 55 | Éxito | 0 | 4 | “El botón de descargar estaba un poco escondido.” |
| P-03 | T1 | 150 | Fracaso | 2 | 2 | “No entendí que debía pegar varias líneas, pedí ayuda.” |
| P-03 | T2 | 90 | Éxito | 1 | 3 | “Me confundí al editar, pero logré cambiar el título.” |
| P-03 | T3 | 65 | Éxito | 0 | 4 | “El archivo se descargó bien, aunque no sabía el formato.” |

| Tarea | Intentos | Éxito | Tiempo prom. (s) | Errores totales |
|---|---|---|---|---|
| T1 | 3 | 67 % | 118,3 | 3 |
| T2 | 3 | 100 % | 66,7 | 1 |
| T3 | 3 | 100 % | 50,0 | 0 |
| **Global** | 9 | **89 %** | **78** | 0,4 por intento |

Satisfacción promedio por tarea: **3,8 / 5**. SUS inicial: **no se aplicó** en el Sprint 1 (ver nota en `sus.md`).

## 2. Evaluación final — versión 2.0 (Sprint 6)

**Fecha:** 01/12/2026 · **Modalidad:** presencial, laboratorio FISEI (UTA) · **Equipo:** Google Chrome 131, laptop Windows 11 de 15,6" (1366 × 768) con mouse externo.
**Moderadora:** Sheyla Pacha · **Observador:** David Pérez · **Piloto:** Martin Palacios.
**Versión evaluada:** `proyecto/main` (commit `1463575`, PR #64).

| Código | Perfil | Conocía el sistema | Consentimiento |
|---|---|---|---|
| P-04 | Estudiante 5.º Software, paralelo A | No | Sí |
| P-05 | Estudiante 5.º Software, paralelo A | No | Sí |
| P-06 | Estudiante 7.º Software | No | Sí |
| P-07 | Estudiante 3.º Software | No | Sí |
| P-08 | Estudiante 5.º Ingeniería Industrial (sin experiencia en SCRUM) | No | Sí |

| Participante | Tarea | Tiempo (s) | Resultado | Errores | Satisfacción (1-5) | Cita |
|---|---|---|---|---|---|---|
| P-04 | T1 | 70 | Éxito | 0 | 5 | “Ah, aquí dice una observación por línea, entonces le doy Enter en cada una.” |
| P-04 | T2 | 35 | Éxito | 0 | 5 | “El título lo cambio aquí... y los criterios estaban en esta flechita.” |
| P-04 | T3 | 25 | Éxito | 0 | 5 | “Markdown para GitHub y PDF, listo, están juntos.” |
| P-05 | T1 | 88 | Éxito | 1 | 4 | “Me salió una sola historia... ah, era una por línea, ya.” |
| P-05 | T2 | 48 | Éxito | 1 | 4 | “No quería agregar, quería cambiar este... ok, lo edito en el cuadro.” |
| P-05 | T3 | 30 | Éxito | 0 | 5 | “Se descargaron los dos.” |
| P-06 | T1 | 52 | Éxito | 0 | 5 | “Muestra que está cargando, bien, no pensé que se colgó.” |
| P-06 | T2 | 28 | Éxito | 0 | 5 | “Edito directo en la tarjeta, rápido. Ahí dice cambios guardados.” |
| P-06 | T3 | 20 | Éxito | 0 | 5 | “Ya está, los dos archivos.” |
| P-07 | T1 | 135 | Éxito | 2 | 3 | “¿Dónde está lo de la IA? Ah, en el menú dice Asistente IA.” |
| P-07 | T2 | 150 | Fracaso | 2 | 2 | “¿Dónde están los criterios? ... ¿Ya se guardó? No me sale nada.” |
| P-07 | T3 | 44 | Éxito | 1 | 4 | “Este no era... aquí están, Markdown y PDF.” |
| P-08 | T1 | 76 | Éxito | 0 | 4 | “El ejemplo de abajo me ayudó a saber cómo escribir.” |
| P-08 | T2 | 42 | Éxito | 1 | 4 | “Uy, eso era el título, lo regreso... ahora sí en el criterio.” |
| P-08 | T3 | 27 | Éxito | 0 | 5 | “El PDF lo entiendo, el Markdown no sé qué es pero se bajó.” |

Errores observados:
- P-05 · T1: escribió las tres observaciones en una línea separadas por comas antes de leer la ayuda. T2: pulsó «＋ Agregar criterio» queriendo modificar uno existente.
- P-07 · T1: entró primero a «Product Backlog» y pulsó «Cargar ejemplo». T2: editó el criterio dentro del texto de la historia y pulsó «＋ Agregar criterio»; no abrió el desplegable de criterios y pidió ayuda. T3: pulsó «⤓ Descargar matriz (.md)» en Hallazgos.
- P-08 · T2: escribió el criterio en el campo del título.

| Tarea | Intentos | Éxito | Tiempo prom. (s) | Errores totales | Satisfacción prom. |
|---|---|---|---|---|---|
| T1 | 5 | 100 % | 84,2 | 3 | 4,2 |
| T2 | 5 | 80 % | 60,6 | 4 | 4,0 |
| T3 | 5 | 100 % | 29,2 | 1 | 4,8 |
| **Global** | 15 | **93 %** | **58,0** | 8 (0,53 por intento) | **4,3** |

Comentarios finales: “Está fácil de usar. Al principio no vi dónde estaban los criterios” (P-04) · “Bien ordenado. Al inicio no leí la ayuda, pero estaba ahí” (P-05) · “Me sirve para el proyecto de otra materia, lo usaría” (P-06) · “Los criterios deberían verse sin tener que abrir nada” (P-07) · “Aunque no sé de SCRUM, pude hacerlo todo sin preguntar” (P-08).

## 3. Hallazgos nuevos de la evaluación final

| ID | Pantalla | Problema | Participantes | Heurística | Severidad | Recomendación | Estado |
|---|---|---|---|---|---|---|---|
| F-01 | Asistente IA (resultados) | Los criterios de aceptación están dentro de un desplegable cerrado y no se encuentran para editarlos; causó el único fracaso de T2 | 2 (P-07, P-04) | H6 Reconocer antes que recordar | 3 | Mostrar los criterios abiertos por defecto en la primera historia o fuera del desplegable | Corregido: criterios siempre visibles; solo las tareas técnicas quedan plegadas |
| F-02 | Asistente IA (resultados) | «✓ Cambios guardados» aparece solo al salir del campo; mientras escribe no sabe si se guarda | 1 (P-07) | H1 Visibilidad del estado | 2 | Guardado automático con indicador «Guardando… / Guardado» mientras se escribe | Corregido: guarda 0,6 s después de dejar de escribir y muestra el estado en la tarjeta |
| F-03 | Asistente IA (resultados) | «＋ Agregar criterio» agrega un criterio de relleno que queda guardado si se pulsa por error | 2 (P-05, P-07) | H5 Prevención de errores · H3 | 2 | Crear el criterio vacío con el foco puesto y descartarlo si se deja vacío | Corregido: agrega una línea vacía con el cursor; si queda vacía no se guarda |
| F-04 | Asistente IA | «Markdown (.md)» no se entiende para usuarios no técnicos | 1 (P-08) | H2 Lenguaje del usuario | 1 | Texto de ayuda: «archivo de texto para GitHub» | Corregido: ayuda bajo los botones de exportación |

### Corrección y verificación (02/12/2026)
Las cuatro correcciones se implementaron en `public/index.html` (un commit por hallazgo) y se verificaron con una prueba automatizada del flujo en el navegador: criterios visibles sin abrir nada, estado «Guardando… → ✓ Guardado» mientras se escribe, el título editado queda guardado en el servidor, «＋ Agregar criterio» pone el cursor en una línea vacía y no guarda texto de relleno, y la ayuda de exportación es visible. Las 27 pruebas automáticas siguen aprobadas. Captura: `evidence/capturas/12_correcciones_F01_F04.png`.

## 4. Revalidación de T2 con las correcciones (02/12/2026)

Versión desplegada en Render (https://interaccion-humano-maquina-5to-b.onrender.com/#ia), Google Chrome 131, laptop Windows 11. Misma consigna de T2: «Cambia el título de la primera historia de la lista y uno de sus criterios de aceptación». Participantes nuevos que no conocían el sistema.

| Código | Perfil | Tiempo (s) | Resultado | Errores | Satisfacción | ¿Vio los criterios sin buscarlos? | ¿Notó «Guardando… / ✓ Guardado»? | Cita |
|---|---|---|---|---|---|---|---|---|
| P-09 | Estudiante 5.º Software, paralelo A | 31 | Éxito | 0 | 5 | Sí | Sí | “Cambio el título... y el criterio está aquí abajo. Ya, dice guardado.” |
| P-10 | Estudiante 3.º Tecnologías de la Información | 44 | Éxito | 1 | 4 | Sí | Sí | “Ah no, no era agregar... bueno, si lo dejo vacío no pasa nada. Listo, se guardó.” |

Error de P-10: pulsó «＋ Agregar criterio» en vez de editar uno existente; leyó el aviso, dejó la línea vacía y editó el primer criterio. No quedó texto de relleno (F-03 funciona), pero la etiqueta del botón todavía puede confundirse con editar.

| T2 | Antes de corregir (P-04 a P-08) | Después de corregir (P-09, P-10) |
|---|---|---|
| Éxito | 80 % | 100 % |
| Tiempo promedio | 60,6 s | 37,5 s |
| Errores por intento | 0,8 | 0,5 |
| Satisfacción | 4,0 | 4,5 |

Con n = 2 el resultado es indicativo, pero no se repitió el fracaso anterior y ambos participantes encontraron los criterios y el estado de guardado sin ayuda.
