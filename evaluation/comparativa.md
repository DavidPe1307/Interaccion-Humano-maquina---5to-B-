# Comparación versión inicial vs. versión 2.0

Mismas tareas (T1, T2, T3) y mismos criterios de éxito en ambas fases. El aplicativo calcula esta tabla en **SUS y comparación**; copiarla aquí al terminar la revalidación.

| Métrica | Inicial (n = 3) | Final (n = 5) | Diferencia | ¿Mejora? |
|---|---|---|---|---|
| Tasa de éxito global | 89 % (8/9) | 93 % (14/15) | +4 pp | Sí |
| Éxito T1 (tarea crítica) | 67 % | 100 % | +33 pp | Sí |
| Éxito T2 | 100 % | 80 % | −20 pp | **No** (F-01) |
| Éxito T3 | 100 % | 100 % | = | Se mantiene |
| Tiempo promedio (s) | 78,3 | 58,0 | −20,3 s (−26 %) | Sí |
| Tiempo T1 (s) | 118,3 | 84,2 | −34,1 s (−29 %) | Sí |
| Tiempo T2 (s) | 66,7 | 60,6 | −6,1 s | Sí, leve |
| Tiempo T3 (s) | 50,0 | 29,2 | −20,8 s (−42 %) | Sí |
| Errores promedio por intento | 0,44 | 0,53 | +0,09 | **No** (T2: 4 errores) |
| Satisfacción por tarea (1-5) | 3,8 | 4,3 | +0,5 | Sí |
| SUS (0-100) | 59,2 | 81,5 | +22,3 | Sí |
| Problemas de severidad ≥ 3 abiertos | 2 (P-01, P-08) | 1 (F-01) | −1 | Sí |
| WAVE: errores de contraste | 1 (P-01, 2,44:1) | 0 en las 8 pantallas | −1 | Sí |

## Diferencias de condiciones y limitaciones
- La fase inicial se probó con integrantes del equipo; la final, con estudiantes externos (menos familiaridad, lo que juega en contra de la versión 2.0).
- Muestra pequeña: los resultados describen tendencias, no son estadísticamente significativos.
- La versión inicial era el asistente IA aislado; la 2.0 integra el asistente dentro de un dashboard con más módulos. Las tareas T1-T3 se conservaron para que sean comparables.

## Conclusión
La versión 2.0 mejoró donde estaban los problemas mayores del diagnóstico: la tarea crítica T1 pasó de 67 % a 100 % de éxito y bajó 34 s, gracias a la ayuda permanente «una observación por línea» (P-08) y al indicador de carga (P-02); la exportación (T3) es 42 % más rápida porque los botones Markdown y PDF están juntos y visibles (P-07). La satisfacción subió de 3,8 a 4,3 y el SUS de 59,2 a 81,5.

La edición (T2) empeoró: el éxito bajó de 100 % a 80 % y concentró la mitad de los errores. La causa es una decisión del rediseño: los criterios de aceptación se plegaron en un desplegable (divulgación progresiva) y dos participantes no los encontraron (F-01); además, «＋ Agregar criterio» provocó errores en dos personas (F-03). Las cuatro correcciones (F-01 a F-04) se implementaron el 02/12/2026, se verificaron con pruebas automatizadas y se validaron repitiendo T2 con dos participantes nuevos: 2 de 2 con éxito, 37,5 s en promedio y satisfacción 4,5 (antes 80 %, 60,6 s y 4,0).
