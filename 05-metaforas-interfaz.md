# Actividad 5: Metáforas de interfaz

## 5.1 Introducción

Para resolver los problemas de visibilidad, retroalimentación y orientación identificados en el flujo AS-IS (ver `01-analisis-asis.md`), se seleccionaron tres metáforas de interfaz que trasladan modelos mentales ya conocidos por los usuarios de GABO'S hacia el entorno digital: una metáfora **organizacional/familiar** (la agenda física), una metáfora de **estado** (el semáforo) y una metáfora de **navegación** (la ruta de pasos o breadcrumbs). Cada metáfora se analiza desde dos perspectivas:

- **Perspectiva lingüística:** cómo se nombra y comunica la metáfora al usuario (etiquetas, mensajes, terminología).
- **Perspectiva computacional:** cómo se implementa internamente (estados, reglas, validaciones, comportamiento del sistema).

## 5.2 Tabla de mapeo de metáforas

| Dominio fuente | Elemento digital | Etiqueta o mensaje | Comportamiento | Riesgo |
|---|---|---|---|---|
| Agenda física semanal (organizacional/familiar) | Calendario semanal con casillas por fisioterapeuta y franja horaria. | "Tu horario en GABO'S" | Al tocar una casilla libre se abre el formulario de registro; las casillas ocupadas se muestran bloqueadas y en gris; al pasar el cursor/dedo sobre una casilla libre esta se resalta. | Pacientes de mayor edad o poco familiarizados con calendarios digitales pueden no reconocer la cuadrícula como una agenda editable, esperando que alguien más la llene por ellos como ocurre hoy con la agenda de papel. |
| Semáforo / estado de tráfico | Indicador de color y texto en cada cita (verde: confirmada, amarillo: pendiente, rojo: cancelada, gris: finalizada). | "Estado de tu cita" | El color y el texto cambian automáticamente según el estado que reporta el backend; un toque sobre el indicador despliega el detalle textual del estado y la fecha del último cambio. | El uso exclusivo de color como codificación puede excluir a usuarios con daltonismo si no se refuerza siempre con una etiqueta de texto visible. |
| Mapa de ruta / breadcrumbs (navegación) | Barra superior de progreso con pasos: Buscar horario > Elegir fisioterapeuta > Confirmar datos > Cita creada. | "Paso 2 de 4: Elige tu fisioterapeuta" | Permite retroceder a un paso anterior sin perder los datos ya ingresados en pasos posteriores; resalta visualmente el paso activo y marca con un check los pasos completados. | Si son muchos pasos en pantallas pequeñas (móvil), el usuario puede perder de vista el progreso general si la barra se comprime demasiado o se oculta al hacer scroll. |

## 5.3 Justificación de la selección de metáforas

La prueba exige incluir al menos una metáfora organizacional/familiar y una de navegación; se añade además la metáfora de estado (semáforo) porque el AS-IS mostró que el problema más crítico del proceso actual no es solo "dónde se agenda" sino "qué tan visible es el estado de una cita" — en WhatsApp y la agenda física esta información se pierde o depende de preguntar directamente al personal. Las tres metáforas en conjunto cubren las tres etapas críticas de la experiencia: encontrar disponibilidad (agenda), saber en qué va mi cita (semáforo) y completar procesos sin perderme (ruta de pasos).

## 5.4 Problema de usabilidad que resuelve cada metáfora

### Agenda semanal (organizacional/familiar)
Resuelve la falta de visibilidad de disponibilidad real. En el proceso actual, el paciente no puede ver los horarios disponibles: debe preguntar y esperar respuesta manual. Al replicar el modelo mental de una agenda —que todos en GABO'S ya usan a diario en papel— el usuario reconoce inmediatamente la estructura (días en columnas, horas en filas, fisioterapeutas como filtro) sin necesidad de aprender un nuevo paradigma, pero ahora con actualización en tiempo real y sin doble transcripción entre la agenda física y WhatsApp.

### Semáforo de estado
Resuelve la ausencia total de retroalimentación sobre el estado de una cita, identificada en el punto 1.4 del análisis AS-IS. Actualmente el paciente no tiene manera de saber si su cita sigue en pie sin escribir por WhatsApp y esperar respuesta. El código de color permite un reconocimiento instantáneo (procesamiento preatencional) sin necesidad de leer texto completo, aunque siempre se acompaña de una etiqueta textual por accesibilidad.

### Ruta de pasos / breadcrumbs
Resuelve la desorientación durante procesos multi-paso como el registro de una cita nueva o el reagendamiento. Actualmente estos procesos ocurren de forma conversacional y desestructurada en WhatsApp, sin que el paciente sepa "cuánto falta" para terminar. La ruta de pasos da un mapa mental claro del progreso y reduce la ansiedad de abandono a mitad del proceso, además de permitir retroceder sin perder los datos ya ingresados.

## 5.5 Affordances, mapeo, consistencia y retroalimentación

**Affordances (lo que el elemento "sugiere" que se puede hacer con él):**
- Las casillas libres del calendario se ven "presionables": color distinto al de las ocupadas, cursor de mano al pasar por encima, ligera elevación (sombra) que sugiere que es un elemento interactivo.
- Las casillas ocupadas se muestran visualmente planas, sin sombra, con un ícono de bloqueo, comunicando que no son interactivas.
- Los botones de "Confirmar", "Cancelar" y "Reagendar" usan color y jerarquía visual distinta (el destructivo en rojo, el positivo en verde/azul) para que su función sea reconocible sin necesidad de leer el texto.

**Mapeo (relación entre el control y su efecto):**
- La posición de cada casilla en el calendario corresponde directamente al día y hora reales, igual que en una agenda física, evitando aprendizaje adicional.
- El avance de la barra de pasos de izquierda a derecha corresponde al avance temporal real del proceso de agendamiento, respetando la lectura occidental natural.

**Consistencia:**
- El mismo código de color (verde/amarillo/rojo/gris) se usa en todas las vistas del sistema: lista de citas, detalle de cita, notificaciones y confirmaciones.
- Los mismos íconos (calendario, reloj, fisioterapeuta) se repiten en todas las pantallas para representar los mismos conceptos, sin variaciones entre módulos.

**Retroalimentación:**
- Cada acción (seleccionar horario, confirmar, cancelar, reagendar) despliega un mensaje inmediato de éxito, error o carga (spinner) en menos de un segundo perceptible.
- Al confirmar una cita, se muestra una animación breve de check y un mensaje "Tu cita fue confirmada para el [fecha] con [fisioterapeuta]", replicando la confirmación verbal que hoy da el personal por WhatsApp.

## 5.6 Estados, reglas, validaciones y persistencia

**Estados de una cita:**
`Disponible` → `Pendiente` → `Confirmada` → (`Cancelada` | `Reagendada` | `Finalizada`)

**Reglas de negocio y validaciones:**
- No se puede confirmar una cita sobre un horario ya ocupado; el sistema bloquea la selección apenas otro usuario la reserva, recargando la disponibilidad automáticamente.
- No se puede reagendar una cita que ya está en estado `Finalizada` o `Cancelada` sin pasar antes por el flujo de "Nueva cita".
- Toda cancelación requiere una confirmación explícita en un modal (doble confirmación) para prevenir cancelaciones accidentales.
- El sistema valida que los datos obligatorios del paciente (nombre, motivo de consulta, contacto) estén completos antes de habilitar el botón "Confirmar cita".

**Persistencia:**
- El estado de la cita se guarda inmediatamente en el sistema tras cada acción, de forma que si el usuario cierra la app y vuelve a entrar, el estado se mantiene actualizado y consistente para todos los actores (paciente, fisioterapeuta, personal administrativo).
- El historial de cambios de estado de cada cita queda registrado para que el administrador del centro pueda generar reportes consolidados.

## 5.7 Límites o riesgos culturales de cada metáfora

- **Agenda semanal:** usuarios acostumbrados exclusivamente a la agenda física en papel pueden requerir una breve orientación inicial (tutorial de un solo uso) para adoptar el equivalente digital, especialmente pacientes de mayor edad, que son un segmento relevante en un centro de fisioterapia.
- **Semáforo de estado:** en algunas culturas o contextos el rojo no siempre se asocia únicamente a "cancelado", y el daltonismo afecta a una porción no despreciable de la población; por ello se refuerza siempre con texto explícito y no solo color.
- **Ruta de pasos:** usuarios con poca familiaridad con apps estructuradas por pasos pueden sentir que el proceso es más largo de lo que realmente es si no se indica claramente cuántos pasos faltan y cuánto tiempo toma cada uno en promedio.

## 5.8 Perspectivas lingüística y computacional por metáfora

Cada metáfora se analiza desde dos perspectivas complementarias, tal como exige la prueba:

- **Perspectiva lingüística:** cómo se nombra y comunica la metáfora al usuario mediante etiquetas, mensajes y terminología cotidiana, buscando un lenguaje que el paciente reconozca sin necesidad de explicación técnica.
- **Perspectiva computacional:** cómo se traduce esa metáfora en estructuras internas del sistema (estados, reglas, validaciones y persistencia), de modo que el comportamiento visible al usuario esté respaldado por una lógica consistente en el backend.

**Agenda física semanal:**
- Lingüística: se presenta como "Tu horario en GABO'S", replicando el vocabulario que el personal ya usa a diario para referirse a la agenda.
- Computacional: cada casilla del calendario corresponde a un registro de disponibilidad (`horario_id`, `fisioterapeuta_id`, `fecha`, `estado`) que se actualiza en tiempo real en el backend apenas se reserva o libera un horario.

**Semáforo de estado:**
- Lingüística: usa palabras cotidianas y no técnicas ("Confirmada", "Pendiente", "Cancelada") acompañando siempre al color, evitando jerga de sistema como "status: active".
- Computacional: cada cita mantiene un campo `estado` con un conjunto cerrado de valores posibles (`disponible`, `pendiente`, `confirmada`, `cancelada`, `reagendada`, `finalizada`) y una transición de estados controlada por reglas de negocio en el servidor, no editable directamente por el cliente.

**Ruta de pasos / breadcrumbs:**
- Lingüística: enuncia el progreso en lenguaje de instrucción directa ("Paso 2 de 4: Elige tu fisioterapeuta"), en segunda persona, para mantener cercanía con el paciente.
- Computacional: el flujo de registro se modela como una máquina de estados finita donde cada paso valida sus propios datos antes de habilitar el avance al siguiente, y permite retroceder sin perder los datos ya capturados en memoria de sesión.
