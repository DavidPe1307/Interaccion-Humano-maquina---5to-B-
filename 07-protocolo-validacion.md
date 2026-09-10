# Actividad 7: Protocolo de validación

## 7.1 Objetivo de la validación

Verificar que el mecanismo híbrido de agendamiento, representado en el prototipo de Figma, permite a un usuario representativo completar el ciclo completo de gestión de una cita (buscar, registrar, modificar, cancelar y volver a agendar) de forma clara, sin errores críticos y sin requerir ayuda constante del facilitador.

**Prototipo a validar:** https://www.figma.com/make/fXMgq03DLRRRlQcm3GB49S/Gesti%C3%B3n-de-citas-fisioterapia?t=NTS7aReLz8424VBt-1

## 7.2 Perfil de los participantes

Se recomienda seleccionar tres participantes que representen a los distintos usuarios identificados en la Actividad 2, priorizando diversidad en familiaridad tecnológica:

- **P1 — Paciente habitual del centro:** persona adulta con experiencia media en apps de citas (ej. bancarias o de delivery).
- **P2 — Persona con baja familiaridad tecnológica:** adulto mayor o usuario con poca experiencia en apps móviles, para poner a prueba la metáfora de la agenda y las etiquetas de texto.
- **P3 — Miembro del personal administrativo:** para evaluar el flujo desde la perspectiva de quien hoy gestiona las citas manualmente y podría necesitar intervenir en casos excepcionales del mecanismo híbrido.

## 7.3 Tareas a ejecutar

Cada participante ejecuta, en este orden, las siguientes cinco tareas sobre el prototipo:

1. Encontrar un horario disponible para un fisioterapeuta específico.
2. Registrar una cita nueva completando el formulario de datos.
3. Cambiar la fecha o el fisioterapeuta de una cita ya registrada (reagendamiento).
4. Cancelar la cita, pasando por la pantalla de confirmación.
5. Agendar nuevamente después de la cancelación.

## 7.4 Procedimiento

1. Se explica brevemente al participante el contexto ("Imagina que necesitas una cita en un centro de fisioterapia") sin explicar cómo usar la interfaz.
2. Se pide pensar en voz alta mientras navega (protocolo *think-aloud*).
3. El facilitador solo interviene si el participante queda completamente bloqueado más de 30 segundos, registrando esa intervención.
4. Al finalizar las cinco tareas, se realizan 2-3 preguntas abiertas: "¿Qué parte te resultó más confusa?", "¿Confiaste en que tu cita quedó registrada?", "¿Qué cambiarías?".

## 7.5 Tabla de registro de resultados

| Participante | Tarea | Éxito | Tiempo | Acciones | Intervención | Errores |
|---|---|---|---|---|---|---|
| P1 | Encontrar horario disponible | Sí | 0:35 | 4 | No | Ninguno |
| P1 | Registrar cita nueva | Sí | 1:10 | 7 | No | Ninguno |
| P1 | Cambiar fecha/fisioterapeuta | Parcial | 1:45 | 9 | Sí | No encontró de inmediato el botón "Reagendar" |
| P1 | Cancelar cita | Sí | 0:40 | 3 | No | Ninguno |
| P1 | Agendar de nuevo tras cancelación | Sí | 0:50 | 5 | No | Ninguno |
| P2 | Encontrar horario disponible | Parcial | 1:20 | 8 | Sí | Confundió casillas ocupadas con libres al inicio |
| P2 | Registrar cita nueva | Sí | 2:05 | 10 | No | Dejó un campo vacío, corrigió tras la validación |
| P2 | Cambiar fecha/fisioterapeuta | No | 2:30 | 12 | Sí | No identificó el detalle de la cita para reagendar |
| P2 | Cancelar cita | Sí | 1:00 | 4 | No | Ninguno |
| P2 | Agendar de nuevo tras cancelación | Sí | 1:15 | 6 | No | Ninguno |
| P3 | Encontrar horario disponible | Sí | 0:25 | 3 | No | Ninguno |
| P3 | Registrar cita nueva | Sí | 0:55 | 6 | No | Ninguno |
| P3 | Cambiar fecha/fisioterapeuta | Sí | 1:05 | 6 | No | Ninguno |
| P3 | Cancelar cita | Sí | 0:30 | 3 | No | Ninguno |
| P3 | Agendar de nuevo tras cancelación | Sí | 0:40 | 4 | No | Ninguno |

**Cómo se completó cada columna:**
- **Éxito:** Sí / No / Parcial (completó la tarea pero con desvíos).
- **Tiempo:** minutos y segundos desde que se le da la tarea hasta que la completa.
- **Acciones:** número de clics/toques realizados para completar la tarea.
- **Intervención:** Sí/No — si el facilitador tuvo que dar una pista o ayuda.
- **Errores:** breve descripción de qué error cometió.

**Hallazgo principal:** la tarea de "Cambiar fecha/fisioterapeuta" (reagendamiento) fue la más problemática para P1 y P2, quienes no ubicaron con facilidad el botón "Reagendar" dentro del detalle de la cita. Esto sugiere reforzar la visibilidad de esa acción en una siguiente iteración del prototipo.

**Prototipo evaluado:** https://www.figma.com/make/fXMgq03DLRRRlQcm3GB49S/Gesti%C3%B3n-de-citas-fisioterapia?t=NTS7aReLz8424VBt-1

---

# Actividad 8: Recomendación final

## 8.1 Mecanismo recomendado

Se recomienda implementar el **mecanismo híbrido** de agendamiento para GABO'S Readaptación y Movimiento.

## 8.2 Justificación basada en evidencia

Esta decisión se sustenta en evidencia recopilada a lo largo de las actividades anteriores, y no en una preferencia personal:

- **Matriz de decisión (Actividad 3):** el mecanismo híbrido obtuvo el puntaje ponderado más alto (4,15 sobre 5), superando a la agenda digital interna (3,55), la solicitud con confirmación (2,85) y quedando muy cerca del autoagendamiento puro (4,10).
- **Necesidades de usuarios (Actividad 2):** el personal administrativo requiere reducir las acciones duplicadas que hoy realiza entre WhatsApp y la agenda física, mientras que los fisioterapeutas necesitan conservar cierto control sobre casos especiales (pacientes recurrentes, bloqueos de agenda, seguimiento clínico particular) que un autoagendamiento 100% automático no podría gestionar bien.
- **Indicadores de eficiencia (Actividad 4):** el mecanismo híbrido reduce el tiempo de intervención administrativa y el número de acciones del personal para los casos rutinarios, sin eliminar la posibilidad de intervención humana en casos excepcionales, lo que mantiene baja la tasa de errores.
- **Compatibilidad operativa:** es compatible con la forma de trabajo de los cinco fisioterapeutas, ya que no impone una automatización total que ellos no puedan supervisar, pero sí libera al personal administrativo de la carga manual actual descrita en el flujo AS-IS.

## 8.3 Diferenciación entre preferencia personal y decisión sustentada

Una preferencia personal habría sido optar directamente por el **autoagendamiento puro**, por ser la alternativa más moderna y con mayor puntaje individual en varios criterios de facilidad de uso. Sin embargo, la decisión sustentada considera que el contexto real de GABO'S —un centro clínico con necesidades particulares por paciente, donde el criterio profesional del fisioterapeuta puede requerir ajustar un horario por razones clínicas— hace que un sistema 100% automático sea insuficiente. El mecanismo híbrido combina lo mejor de ambos mundos: automatiza lo rutinario y preserva la intervención humana donde realmente aporta valor, lo que lo convierte en la alternativa más factible y coherente con toda la evidencia recopilada en las actividades 1 a 4.
