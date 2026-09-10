## Matriz de heurísticas de Nielsen — Proceso AS-IS de GABO'S

| Heurística | Estado | Evidencia en el AS-IS | Severidad |
|---|---|---|---|
| N1 – Visibilidad del estado del sistema | Vulnerada | El paciente no recibe ninguna señal visible del estado de su cita entre que la solicita y recibe respuesta por WhatsApp. | 3 – Problema importante |
| N2 – Correspondencia entre el sistema y el mundo real | Cumple (parcial) | El proceso usa una agenda física, modelo mental ya conocido por pacientes y personal, aunque no está digitalizado. | No aplica – Cumple |
| N3 – Control y libertad del usuario | Vulnerada | El paciente no puede modificar ni cancelar una cita por sí mismo; depende de escribir por WhatsApp y esperar que el personal procese el cambio. | 3 – Problema importante |
| N4 – Consistencia y estándares | Vulnerada | La información varía entre la agenda física y el historial de WhatsApp, generando datos distintos para dos miembros del personal sobre el mismo horario. | 3 – Problema importante |
| N5 – Prevención de errores | Vulnerada | No existe bloqueo automático de horarios, lo que permite el doble agendamiento (overbooking) de un mismo fisioterapeuta. | 4 – Problema catastrófico |
| N6 – Reconocer antes que recordar | Vulnerada | El paciente debe recordar si ya escribió, a quién y cuándo, sin ninguna vista consultable del estado de su solicitud. | 2 – Problema menor |
| N9 – Ayuda para reconocer, diagnosticar y recuperarse de errores | Vulnerada | No hay mensajes de error; una anotación tachada o ilegible en la agenda física no se detecta hasta que alguien la nota manualmente. | 3 – Problema importante |

*(N7, N8 y N10 no se incluyen por no ser aplicables de forma relevante a un proceso manual sin interfaz digital.)*

### Escala de severidad

| Nivel | Significado |
|---|---|
| **1 – Problema cosmético** | No afecta el uso ni genera confusión real; se corrige solo si hay tiempo disponible. |
| **2 – Problema menor de usabilidad** | Genera fricción o demora leve, pero el usuario logra completar la tarea sin ayuda externa. |
| **3 – Problema importante** | Dificulta significativamente la tarea, genera confusión real o requiere intervención de otra persona para resolverse; debe corregirse con prioridad alta. |
| **4 – Problema catastrófico** | Impide completar la tarea o genera un error grave (ej. pérdida de información, conflicto de datos); debe corregirse antes de cualquier lanzamiento. |

## 5.4 Problema de usabilidad que resuelve cada metáfora (ligado a Nielsen)

**Agenda semanal (organizacional/familiar):** resuelve la vulneración de **N1 (Visibilidad del estado del sistema)** y **N6 (Reconocer antes que recordar)**: el paciente pasa de no ver ninguna disponibilidad a reconocerla visualmente en tiempo real, sin depender de la memoria.

**Semáforo de estado:** resuelve directamente **N1** y **N9 (Ayuda para reconocer y recuperarse de errores)**: el color más el texto permiten reconocer de inmediato si la cita sigue vigente, sin preguntar por WhatsApp.

**Ruta de pasos / breadcrumbs:** resuelve la vulneración de **N3 (Control y libertad del usuario)**: permite retroceder y corregir datos sin perder lo ingresado, algo imposible en el proceso conversacional actual.
