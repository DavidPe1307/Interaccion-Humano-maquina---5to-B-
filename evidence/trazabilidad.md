# Matriz de trazabilidad: hallazgo → historia → mejora → validación

Fuente de los hallazgos: `Diagnostico_Matriz_de_Problemas_S1.xlsx` (Sprint 1, versión inicial del asistente).
Las historias HU-xx son las que generó el Asistente IA a partir de estos hallazgos (`ai/ejemplos/sprint-backlog.md`).
La columna **Validación** se completa con los datos de la revalidación (fase Final) registrados en el aplicativo.

Estados: **Implementado** = el cambio está en el código y se verificó por inspección · **Validado** = además, la revalidación con usuarios confirma la mejora · **Parcial** = resuelto solo en parte.

| Hallazgo | Sev. | Heurística | Problema (versión inicial) | HU | Mejora implementada (versión 2.0) | Dónde verificar | Validación | Estado |
|---|---|---|---|---|---|---|---|---|
| P-01 | 3 | H8 · WCAG 1.4.3 | Botón principal con texto blanco sobre #A599FF: contraste 2,44:1 | HU-01 | Botón primario #5B4BD5 con texto blanco: contraste 6,15:1 (supera 4,5:1 AA) | `public/index.html` (variables CSS), captura 06 | WAVE sin errores de contraste: [completar] · T1 final: [__] % éxito | Implementado |
| P-02 | 2 | H1 | Carga solo con texto, sin indicador de progreso | HU-05 | Indicador animado (`.spin`) junto al mensaje en una región `role="status"` | captura 06 durante la generación | [completar] | Implementado |
| P-03 | 2 | H10 | Severidad sin escala explicada y todas del mismo color | HU-06 | Leyenda desplegable «Escala de severidad (Nielsen)» e insignias con color + icono + texto (○ ▫ ▲ ◆ ✖) | captura 05 | [completar] | Implementado |
| P-04 | 2 | H6 · WCAG 4.1.2 | Campos editables apenas visibles y sin nombre accesible | HU-07 | Cada campo de la tarjeta tiene `<label>` visible (Título, Prioridad, Story Points, Historia) y borde de campo | captura 06 | T2 final: [__] % éxito | Implementado |
| P-05 | 2 | H3 | No se pueden agregar/quitar criterios ni descartar historias | HU-08 | Botón «＋ Agregar criterio», criterios editables (uno por línea), «Descartar historia» con opción de deshacer | captura 06 | [completar] | Implementado |
| P-06 | 2 | H2 | Clasificación por heurística inconsistente y severidad sin justificar | HU-09 | El resumen muestra el conteo por severidad y por heurística; al registrar un hallazgo se elige la heurística. **Falta:** cambiar la heurística de un hallazgo ya generado | captura 06 y 05 | [completar] | Parcial |
| P-07 | 2 | H2 | Exportación con jerga técnica, poco visible y sin PDF | HU-10 | Botones «⤓ Markdown (.md) para GitHub» y «⤓ PDF» visibles sobre las historias | captura 06, `ai/ejemplos/` | T3 final: [__] % éxito | Implementado |
| P-08 | 3 | H10 | Sin guía para redactar observaciones (1 de 3 fracasó en T1) | HU-02 | Ayuda permanente «Escribe una observación por línea» con ejemplo, enlazada con `aria-describedby` | captura 06 | T1 final: [__] % éxito (inicial 67 %) | Implementado |
| P-09 | 2 | H9 | Mensaje de error con bajo contraste y lejos del campo | HU-11 | Errores bajo cada campo, en #C0392B sobre blanco (5,44:1), con icono ✕ y `role="alert"` | captura 03 | [completar] | Implementado |

## Hallazgos de la verificación de la vista funcional (Sprint 2)

Detalle en `docs/diseno/Verificacion_Vista_Funcional_vs_Guia_de_Estilo.xlsx`.

| Hallazgo | Sev. | Problema | Estado |
|---|---|---|---|
| V-01 | 2 | Estado «Cargando» sin recuadro ni icono | [revisar en la versión final] |
| V-02 | 2 | `aria-invalid` vacío en campos con error | [revisar en la versión final] |
| V-03 | 1 | Enlaces del menú con `#` (alerta WAVE) | Resuelto: rutas por hash con destino real (`#dashboard`, `#registrar`…) |
| V-04 | 1 | Fuente Inter declarada pero no cargada | [revisar] |
| V-05 | 1 | Interlineado y peso tipográfico distintos a la guía | [revisar] |

## Cómo se actualiza

1. Tras la revalidación, abrir **Hallazgos y trazabilidad** en el aplicativo, escribir la mejora y la validación de cada hallazgo y cambiar su estado a **Validado**.
2. Pulsar **⤓ Descargar matriz (.md)** y reemplazar este archivo (o pegar la tabla aquí).
3. Enlazar en cada fila el Issue y el PR (ej. `#23`, `PR #31`).
