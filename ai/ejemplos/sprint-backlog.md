# Sprint Backlog - Usability Test Dashboard 2.0

Borrador generado con IA (análisis por reglas) y revisado por el equipo. Fecha: 2026-12-02

## HU-01 - Contraste insuficiente en el botón principal

**Prioridad:** Alta · **Story Points:** 5 · **Hallazgo:** P-01 · **Estado:** Por hacer

Como usuario con baja visión quiero botones con buen contraste para leer la acción principal.

**Tareas técnicas:**
- Implementar: Oscurecer el fondo del botón hasta superar 4,5:1.
- Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Pantalla principal», cuando usa la función afectada, entonces el problema P-01 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-02 - Falta una guía visible para redactar observaciones

**Prioridad:** Alta · **Story Points:** 5 · **Hallazgo:** P-08 · **Estado:** Por hacer

Como usuario nuevo quiero ver cómo redactar observaciones para obtener mejores resultados.

**Tareas técnicas:**
- Implementar: Agregar un texto de ayuda permanente («una observación por línea») con un ejemplo visible.
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Pantalla principal», cuando usa la función afectada, entonces el problema P-08 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-03 - El filtro no se encuentra

**Prioridad:** Alta · **Story Points:** 5 · **Hallazgo:** O-10 · **Estado:** Por hacer

Como investigador quiero que se resuelva: El filtro no se encuentra

**Tareas técnicas:**
- Implementar: Resolver la observación «El filtro no se encuentra»
- Probar la tarea afectada con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Observación de sesión», cuando usa la función afectada, entonces el problema O-10 ya no se reproduce.
- [ ] La tarea afectada alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-04 - No entendí el mensaje de error al guardar

**Prioridad:** Alta · **Story Points:** 5 · **Hallazgo:** O-12 · **Estado:** Por hacer

Como investigador quiero que se resuelva: No entendí el mensaje de error al guardar

**Tareas técnicas:**
- Implementar: Resolver la observación «No entendí el mensaje de error al guardar»
- Probar la tarea afectada con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Observación de sesión», cuando usa la función afectada, entonces el problema O-12 ya no se reproduce.
- [ ] La tarea afectada alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-05 - El estado de carga es solo texto, sin indicador de progreso

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-02 · **Estado:** Por hacer

Como investigador quiero ver el progreso del análisis para saber que el sistema está trabajando.

**Tareas técnicas:**
- Implementar: Agregar un indicador visual (spinner) junto al mensaje.
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Pantalla principal», cuando usa la función afectada, entonces el problema P-02 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-06 - La severidad se muestra sin explicar la escala y todas tienen el mismo color

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-03 · **Estado:** Por hacer

Como investigador quiero entender la escala de severidad para priorizar correctamente.

**Tareas técnicas:**
- Implementar: Explicar la escala 0-4 y diferenciar severidad con color, icono y texto.
- Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Resultados», cuando usa la función afectada, entonces el problema P-03 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-07 - Los campos editables apenas se distinguen y no exponen nombre ni rol accesible

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-04 · **Estado:** Por hacer

Como investigador quiero identificar qué campos puedo editar para corregir la historia sin dudas.

**Tareas técnicas:**
- Implementar: Dar etiqueta, rol y un indicador visual claro de campo editable.
- Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).
- Probar la tarea T2 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Resultados», cuando usa la función afectada, entonces el problema P-04 ya no se reproduce.
- [ ] La tarea T2 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-08 - No hay controles para agregar o quitar criterios ni para descartar una historia

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-05 · **Estado:** Por hacer

Como investigador quiero agregar o quitar criterios y descartar historias para ajustar el borrador.

**Tareas técnicas:**
- Implementar: Añadir controles para agregar, quitar y descartar.
- Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).
- Probar la tarea T2 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Resultados», cuando usa la función afectada, entonces el problema P-05 ya no se reproduce.
- [ ] La tarea T2 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-09 - La clasificación por heurística es inconsistente y la severidad 4/4 no se justif

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-06 · **Estado:** Por hacer

Como investigador quiero corregir la heurística y ver por qué se asignó una severidad.

**Tareas técnicas:**
- Implementar: Mostrar el criterio de severidad y permitir cambiar la heurística asignada.
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Resultados», cuando usa la función afectada, entonces el problema P-06 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-10 - Botones de exportación con jerga técnica, poco visibles y sin opción de PDF

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-07 · **Estado:** Por hacer

Como investigador quiero exportar en formatos conocidos para compartir los resultados.

**Tareas técnicas:**
- Implementar: Renombrar (p. ej. «Descargar para GitHub») y sumar exportación a PDF.
- Probar la tarea T3 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Resultados», cuando usa la función afectada, entonces el problema P-07 ya no se reproduce.
- [ ] La tarea T3 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-11 - El mensaje de error tiene contraste bajo y aparece lejos del campo

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** P-09 · **Estado:** Por hacer

Como usuario quiero ver el error junto al campo con buen contraste para corregirlo rápido.

**Tareas técnicas:**
- Implementar: Aumentar el contraste y mostrar el error debajo del campo.
- Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).
- Probar la tarea T1 con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Pantalla principal», cuando usa la función afectada, entonces el problema P-09 ya no se reproduce.
- [ ] La tarea T1 alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.

## HU-12 - La página tarda mucho en cargar

**Prioridad:** Media · **Story Points:** 3 · **Hallazgo:** O-11 · **Estado:** Por hacer

Como investigador quiero que se resuelva: La página tarda mucho en cargar

**Tareas técnicas:**
- Implementar: Resolver la observación «La página tarda mucho en cargar»
- Probar la tarea afectada con al menos 3 participantes y registrar el resultado en el dashboard.

**Criterios de aceptación:**
- [ ] Dado que el usuario está en «Observación de sesión», cuando usa la función afectada, entonces el problema O-11 ya no se reproduce.
- [ ] La tarea afectada alcanza al menos 80 % de éxito en la revalidación.
- [ ] El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.
