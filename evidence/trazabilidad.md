# Matriz de trazabilidad: hallazgo → historia → mejora → validación

Fuente de los hallazgos: `Diagnostico_Matriz_de_Problemas_S1.xlsx` (Sprint 1, versión inicial del asistente).
Las historias HU-xx son las que generó el Asistente IA a partir de estos hallazgos (`ai/ejemplos/sprint-backlog.md`).
La columna **Validación** se completa con los datos de la revalidación (fase Final) registrados en el aplicativo.

Estados: **Implementado** = el cambio está en el código y se verificó por inspección · **Validado** = además, la revalidación con usuarios del 01/12/2026 (P-04 a P-08) o la de T2 del 02/12/2026 (P-09, P-10) confirma la mejora · **Parcial** = resuelto solo en parte.

| Hallazgo | Sev. | Heurística | Problema (versión inicial) | HU | Mejora implementada (versión 2.0) | Dónde verificar | Validación | Estado |
|---|---|---|---|---|---|---|---|---|
| P-01 | 3 | H8 · WCAG 1.4.3 | Botón principal con texto blanco sobre #A599FF: contraste 2,44:1 | HU-01 | Botón primario #4338CA con texto blanco: contraste 7,9:1 (supera 4,5:1 AA y 7:1 AAA) | `public/index.html` (variables CSS), captura 06 | WAVE final: 0 errores de contraste en 8 pantallas | **Validado** |
| P-02 | 2 | H1 | Carga solo con texto, sin indicador de progreso | HU-05 | Indicador animado (`.spin`) junto al mensaje en una región `role="status"` | captura 06 durante la generación | P-06: «Muestra que está cargando… no pensé que se colgó»; nadie creyó que el sistema se había colgado | **Validado** |
| P-03 | 2 | H10 | Severidad sin escala explicada y todas del mismo color | HU-06 | Leyenda desplegable «Escala de severidad (Nielsen)» e insignias con color + icono + texto (○ ▫ ▲ ◆ ✖) | captura 05 | No hubo tarea que la midiera; WAVE sin errores | Implementado (sin medición directa) |
| P-04 | 2 | H6 · WCAG 4.1.2 | Campos editables apenas visibles y sin nombre accesible | HU-07 | Cada campo de la tarjeta tiene `<label>` visible (Título, Prioridad, Story Points, Historia) y borde de campo | captura 06 | T2: 80 % en la 1.ª revalidación; 100 % tras corregir F-01 (P-09, P-10) | **Validado** |
| P-05 | 2 | H3 | No se pueden agregar/quitar criterios ni descartar historias | HU-08 | Botón «＋ Agregar criterio», criterios editables (uno por línea), «Descartar historia» con opción de deshacer | captura 06 | Sin texto de relleno tras F-03; P-10 aún confundió agregar con editar | **Validado con observación** |
| P-06 | 2 | H2 | Clasificación por heurística inconsistente y severidad sin justificar | HU-09 | El resumen muestra el conteo por severidad y por heurística; al registrar un hallazgo se elige la heurística. **Falta:** cambiar la heurística de un hallazgo ya generado | captura 06 y 05 | Sin cambios en la evaluación final | Parcial |
| P-07 | 2 | H2 | Exportación con jerga técnica, poco visible y sin PDF | HU-10 | Botones «⤓ Markdown (.md) para GitHub» y «⤓ PDF» visibles sobre las historias | captura 06, `ai/ejemplos/` | T3: 100 % de éxito, tiempo 50 → 29 s; P-08 no entendió «Markdown» (F-04) | **Validado** |
| P-08 | 3 | H10 | Sin guía para redactar observaciones (1 de 3 fracasó en T1) | HU-02 | Ayuda permanente «Escribe una observación por línea» con ejemplo, enlazada con `aria-describedby` | captura 06 | T1: 100 % de éxito (antes 67 %), tiempo 118 → 84 s; P-08: «El ejemplo de abajo me ayudó» | **Validado** |
| P-09 | 2 | H9 | Mensaje de error con bajo contraste y lejos del campo | HU-11 | Errores bajo cada campo, en #B42318 sobre blanco (6,6:1), con icono ✕, asociados con `aria-describedby` | captura 03 | No hubo tarea que la midiera; recorrido con teclado completo | Implementado (sin medición directa) |

## Hallazgos de la verificación de la vista funcional (Sprint 2)

Detalle en `docs/diseno/Verificacion_Vista_Funcional_vs_Guia_de_Estilo.xlsx`.

| Hallazgo | Sev. | Problema | Estado |
|---|---|---|---|
| V-01 | 2 | Estado «Cargando» sin recuadro ni icono | Resuelto: indicador animado `.spin` junto al mensaje |
| V-02 | 2 | `aria-invalid` vacío en campos con error | Resuelto: `aria-invalid` solo se agrega cuando el campo tiene error |
| V-03 | 1 | Enlaces del menú con `#` (alerta WAVE) | Resuelto: rutas por hash con destino real (`#dashboard`, `#registrar`…) |
| V-04 | 1 | Fuente Inter declarada pero no cargada | Resuelto: se usa la pila de fuentes del sistema (system-ui, Segoe UI, Roboto), sin descargas externas |
| V-05 | 1 | Interlineado y peso tipográfico distintos a la guía | Ajustado: interlineado 1,55 y tamaño base fluido de 16-17 px |

## Hallazgos nuevos de la revalidación

| Hallazgo | Sev. | Problema | Estado |
|---|---|---|---|
| F-01 | 3 | Criterios de aceptación ocultos en un desplegable cerrado (único fracaso de T2) | Validado: criterios siempre visibles; P-09 y P-10 los encontraron sin buscarlos |
| F-02 | 2 | «Cambios guardados» solo al salir del campo | Validado: guardado mientras se escribe; P-09 y P-10 notaron «✓ Guardado» |
| F-03 | 2 | «＋ Agregar criterio» crea un criterio de relleno si se pulsa por error | Validado con observación: P-10 aún confundió agregar con editar, pero no quedó relleno |
| F-04 | 1 | «Markdown (.md)» no se entiende para usuarios no técnicos | Corregido: ayuda bajo los botones (verificado con E2E-08) |
| F-05 | 1 | El nombre accesible de «Descartar historia» era «Descartar HU-01» y no contenía el texto visible (WCAG 2.5.3, detectado con axe-core el 02/12/2026) | Corregido: `aria-label="Descartar historia HU-n"`; axe-core sin violaciones en las 8 pantallas (`evidence/pruebas/resultado-axe.txt`) |

Detalle en `evaluation/resultados.md`.

## Resumen
Validados 6 (P-01, P-02, P-04, P-05 con observación, P-07, P-08) · Parcial 1 (P-06) · Implementados sin medición directa 2 (P-03, P-09) · Nuevos 5: F-01 a F-04 corregidos, verificados con pruebas automatizadas y validados repitiendo T2 con P-09 y P-10 (2/2 con éxito); F-05 corregido y verificado con axe-core.
