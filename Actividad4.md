# Actividad 4: Operacionalización de la eficiencia

| Operación | Inicio | Final | Indicadores seleccionados |
|---|---|---|---|
| Consultar disponibilidad | El usuario abre la vista de horarios de un fisioterapeuta. | El usuario visualiza los horarios libres y ocupados. | Tiempo de respuesta de la consulta; número de acciones (clics/pantallas) para llegar al resultado; errores de visualización (horarios mostrados incorrectamente). |
| Registrar una cita | El usuario selecciona un horario disponible. | El sistema confirma la cita y la refleja en el estado "Confirmada". | Tiempo total de registro; número de campos e interacciones requeridas; tasa de citas duplicadas evitadas; nivel de intervención humana (0% en autoagendamiento, 100% en registro manual). |
| Modificar una cita | El usuario abre el detalle de una cita existente y selecciona "Modificar". | La cita queda actualizada con el nuevo dato y notificada a las partes. | Tiempo de modificación; acciones requeridas; errores de sincronización (ej. el fisioterapeuta no ve el cambio); intervención del personal administrativo. |
| Cancelar una cita | El usuario selecciona "Cancelar" sobre una cita existente. | La cita cambia a estado "Cancelada" y el horario vuelve a estar disponible. | Tiempo de cancelación; confirmaciones requeridas antes de ejecutar; errores (cancelaciones accidentales); liberación correcta del horario en el sistema. |
| Reagendar una cita | El usuario selecciona "Reagendar" sobre una cita cancelada o existente. | Se crea o actualiza la cita con el nuevo horario confirmado. | Tiempo de reagendamiento; número de acciones respecto a un registro nuevo; tasa de conflictos generados; nivel de intervención humana requerida. |

**Variable dependiente:** Eficiencia del proceso de agendamiento: grado en que una operación se completa correctamente utilizando menor tiempo y esfuerzo humano, sin incrementar errores ni reprocesos.

La variable dependiente se opera mediante una combinación de tres indicadores, y no únicamente el tiempo:

- **Tiempo de intervención administrativa:** minutos que el personal dedica activamente a cada operación.
- **Número de acciones requeridas:** cantidad de pasos o interacciones necesarias para completar la operación, tanto del paciente como del personal, contadas por separado.
- **Nivel o porcentaje de intervención humana:** proporción de operaciones que requieren revisión manual del personal frente al total de operaciones ejecutadas.

Se combinan estos tres indicadores porque el tiempo por sí solo no refleja el esfuerzo humano invertido ni el riesgo de error: una operación puede ser rápida pero requerir muchas acciones o mucha intervención manual, lo cual también representa baja eficiencia.
