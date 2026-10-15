# Touchpoints y valoración emocional

**Flujo analizado:** Registrar una evaluación de usabilidad → verla en el listado de hallazgos (Usability Test Dashboard 2.0).
**Usuario:** Evaluador de usabilidad (ver `../01_Analisis/analisis_experiencia.md`).
**Escala:** de -3 (muy negativa) a +3 (muy positiva), 0 = neutra.
**Fuente de los valores:** recorrido del flujo por parte del equipo en el prototipo (`evidencias/01_metodo.md` y `evidencias/02_recorrido_por_pasos.md`). Son estimaciones del equipo, no mediciones con usuarios reales.

## Tabla de touchpoints

| # | Touchpoint | Pantalla / elemento | Emoción | Valor | Evidencia | Momento de verdad |
|---|------------|---------------------|---------|-------|-----------|-------------------|
| 1 | Abre el módulo «Registrar prueba» | Formulario y menú lateral | Curiosidad y expectativa | +1 | Menú con módulo activo resaltado, título y subtítulo claros (recorrido, paso 1) | No |
| 2 | Lee la escala de severidad y las ayudas | Ayudas bajo cada campo y escala 0-4 colapsada | Claridad | +1 | Ayudas con ejemplo bajo cada campo; escala disponible con un clic (recorrido, paso 2) | No |
| 3 | Llena Identificación y Métricas | 6 campos obligatorios; escala de satisfacción 1-5 | Cansancio y duda | -1 | Cantidad de campos y escala sin etiquetas en los extremos (recorrido, paso 3) | No |
| 4 | Ingresa un dato inválido (tiempo = -5) | Campo de tiempo | Frustración y confusión | -3 | Campo sin mensaje de error: no sabe si el dato fue aceptado o rechazado (recorrido, paso 4) | **Sí** |
| 5 | Corrige y completa las observaciones | Botón «Guardar evaluación» deshabilitado | Incertidumbre | -2 | Botón apagado sin texto que explique qué falta (recorrido, paso 5) | No |
| 6 | Pulsa «Guardar evaluación» | Respuesta del sistema al guardar | Expectativa (neutra) | 0 | La confianza depende de la confirmación que reciba (recorrido, paso 6) | **Sí** |
| 7 | Ve su evaluación en el listado de Hallazgos | Tabla de Hallazgos del Dashboard | Alivio y logro | +2 | La tabla muestra el registro con severidad, resultado y tiempo (recorrido, paso 7) | No |

## Curva en cifras

| Touchpoint | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Valor | +1 | +1 | -1 | -3 | -2 | 0 | +2 |

Promedio del recorrido: **-0,3**. La experiencia empieza bien, cae en los touchpoints 3 a 5 (formulario, error y botón apagado) y se recupera al ver el registro en el listado.

## Momentos de verdad

1. **Touchpoint 4: dato inválido (-3).** Es el punto más bajo de la curva. Si el sistema no explica el error, el usuario duda de si puede confiar en él.
2. **Touchpoint 6: guardar (0).** El usuario envía su trabajo y necesita confirmación. De esa respuesta depende que confíe en que sus datos quedaron registrados. Es neutro porque la emoción todavía no se define: puede subir o bajar según lo que el sistema le muestre.

## Relación con las siguientes fases

| Touchpoint con emoción negativa | Problema para la matriz (#40) | Principio HCI |
|---|---|---|
| 4 (-3) | El dato inválido no recibe retroalimentación | Retroalimentación · Heurística 9 |
| 5 (-2) | El botón Guardar aparece apagado sin explicación | Visibilidad del estado · Heurísticas 1 y 5 |
| 3 (-1) | La escala de satisfacción no tiene etiquetas en los extremos | Reconocer antes que recordar · Heurística 6 |

Estos mismos valores alimentan la curva emocional (#39).
