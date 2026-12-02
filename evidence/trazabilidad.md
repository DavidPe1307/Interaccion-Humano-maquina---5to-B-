# Matriz de trazabilidad: hallazgo → historia → mejora → validación

Fuente de los hallazgos: `Diagnostico_Matriz_de_Problemas_S1.xlsx` (Sprint 1, versión inicial del asistente).
Las historias HU-xx son las que generó el Asistente IA a partir de estos hallazgos (`ai/ejemplos/sprint-backlog.md`).
La columna **Validación** se completa con los datos de la revalidación (fase Final) registrados en el aplicativo.

Estados: **Implementado** = el cambio está en el código y se verificó por inspección · **Validado** = además, la revalidación con usuarios del 01/12/2026 (P-04 a P-08) confirma la mejora · **Parcial** = resuelto solo en parte.

| Hallazgo | Sev. | Heurística | Problema (versión inicial) | HU | Mejora implementada (versión 2.0) | Dónde verificar | Validación | Estado |
|---|---|---|---|---|---|---|---|---|
| P-01 | 3 | H8 · WCAG 1.4.3 | Botón principal con texto blanco sobre #A599FF: contraste 2,44:1 | HU-01 | Botón primario #5B4BD5 con texto blanco: contraste 6,15:1 (supera 4,5:1 AA) | `public/index.html` (variables CSS), captura 06 | WAVE final: 0 errores de contraste en 8 pantallas | **Validado** |
| P-02 | 2 | H1 | Carga solo con texto, sin indicador de progreso | HU-05 | Indicador animado (`.spin`) junto al mensaje en una región `role="status"` | captura 06 durante la generación | P-06: «Muestra que está cargando… no pensé que se colgó»; nadie creyó que el sistema se había colgado | **Validado** |
| P-03 | 2 | H10 | Severidad sin escala explicada y todas del mismo color | HU-06 | Leyenda desplegable «Escala de severidad (Nielsen)» e insignias con color + icono + texto (○ ▫ ▲ ◆ ✖) | captura 05 | No hubo tarea que la midiera; WAVE sin errores | Implementado (sin medición directa) |
| P-04 | 2 | H6 · WCAG 4.1.2 | Campos editables apenas visibles y sin nombre accesible | HU-07 | Cada campo de la tarjeta tiene `<label>` visible (Título, Prioridad, Story Points, Historia) y borde de campo | captura 06 | T2 final: 80 % de éxito; P-08 escribió el criterio en el campo del título | Parcial (ver F-01) |
| P-05 | 2 | H3 | No se pueden agregar/quitar criterios ni descartar historias | HU-08 | Botón «＋ Agregar criterio», criterios editables (uno por línea), «Descartar historia» con opción de deshacer | captura 06 | «＋ Agregar criterio» causó errores en P-05 y P-07 | Parcial (ver F-03) |
| P-06 | 2 | H2 | Clasificación por heurística inconsistente y severidad sin justificar | HU-09 | El resumen muestra el conteo por severidad y por heurística; al registrar un hallazgo se elige la heurística. **Falta:** cambiar la heurística de un hallazgo ya generado | captura 06 y 05 | Sin cambios en la evaluación final | Parcial |
| P-07 | 2 | H2 | Exportación con jerga técnica, poco visible y sin PDF | HU-10 | Botones «⤓ Markdown (.md) para GitHub» y «⤓ PDF» visibles sobre las historias | captura 06, `ai/ejemplos/` | T3: 100 % de éxito, tiempo 50 → 29 s; P-08 no entendió «Markdown» (F-04) | **Validado** |
| P-08 | 3 | H10 | Sin guía para redactar observaciones (1 de 3 fracasó en T1) | HU-02 | Ayuda permanente «Escribe una observación por línea» con ejemplo, enlazada con `aria-describedby` | captura 06 | T1: 100 % de éxito (antes 67 %), tiempo 118 → 84 s; P-08: «El ejemplo de abajo me ayudó» | **Validado** |
| P-09 | 2 | H9 | Mensaje de error con bajo contraste y lejos del campo | HU-11 | Errores bajo cada campo, en #C0392B sobre blanco (5,44:1), con icono ✕ y `role="alert"` | captura 03 | No hubo tarea que la midiera; recorrido con teclado completo | Implementado (sin medición directa) |

## Hallazgos de la verificación de la vista funcional (Sprint 2)

Detalle en `docs/diseno/Verificacion_Vista_Funcional_vs_Guia_de_Estilo.xlsx`.

| Hallazgo | Sev. | Problema | Estado |
|---|---|---|---|
| V-01 | 2 | Estado «Cargando» sin recuadro ni icono | [revisar en la versión final] |
| V-02 | 2 | `aria-invalid` vacío en campos con error | [revisar en la versión final] |
| V-03 | 1 | Enlaces del menú con `#` (alerta WAVE) | Resuelto: rutas por hash con destino real (`#dashboard`, `#registrar`…) |
| V-04 | 1 | Fuente Inter declarada pero no cargada | [revisar] |
| V-05 | 1 | Interlineado y peso tipográfico distintos a la guía | [revisar] |

## Hallazgos nuevos de la revalidación

| Hallazgo | Sev. | Problema | Estado |
|---|---|---|---|
| F-01 | 3 | Criterios de aceptación ocultos en un desplegable cerrado (único fracaso de T2) | Corregido: criterios siempre visibles · revalidación pendiente |
| F-02 | 2 | «Cambios guardados» solo al salir del campo | Corregido: guardado mientras se escribe con estado en la tarjeta · revalidación pendiente |
| F-03 | 2 | «＋ Agregar criterio» crea un criterio de relleno si se pulsa por error | Corregido: línea vacía con cursor, sin relleno · revalidación pendiente |
| F-04 | 1 | «Markdown (.md)» no se entiende para usuarios no técnicos | Corregido: ayuda bajo los botones · revalidación pendiente |

Detalle en `evaluation/resultados.md`.

## Resumen
Validados 4 (P-01, P-02, P-07, P-08) · Parciales 3 (P-04, P-05, P-06) · Implementados sin medición directa 2 (P-03, P-09) · Nuevos corregidos 4 (F-01 a F-04), verificados con prueba automatizada y pendientes de revalidar con usuarios.
