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

| Participante | Tarea | Éxito | Tiempo | Acciones | Intervención | Errores / Dificultades | Severidad |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :---: |
| **P1** | Encontrar horario disponible | Sí | 0:35 | 4 | No | Ninguno | **0** |
| **P1** | Registrar cita nueva | Sí | 1:10 | 7 | No | Ninguno | **0** |
| **P1** | Cambiar fecha/fisioterapeuta | Parcial | 1:45 | 9 | Sí | No encontró de inmediato el botón "Reagendar" | **3** |
| **P1** | Cancelar cita | Sí | 0:40 | 3 | No | Ninguno | **0** |
| **P1** | Agendar de nuevo tras cancelación | Sí | 0:50 | 5 | No | Ninguno | **0** |
| **P2** | Encontrar horario disponible | Parcial | 1:20 | 8 | Sí | Confundió casillas ocupadas con libres al inicio | **3** |
| **P2** | Registrar cita nueva | Sí | 2:05 | 10 | No | Dejó un campo vacío, corrigió tras la validación | **2** |
| **P2** | Cambiar fecha/fisioterapeuta | No | 2:30 | 12 | Sí | No identificó el detalle de la cita para reagendar | **4** |
| **P2** | Cancelar cita | Sí | 1:00 | 4 | No | Ninguno | **0** |
| **P2** | Agendar de nuevo tras cancelación | Sí | 1:15 | 6 | No | Ninguno | **0** |
| **P3** | Encontrar horario disponible | Sí | 0:25 | 3 | No | Ninguno | **0** |
| **P3** | Registrar cita nueva | Sí | 0:55 | 6 | No | Ninguno | **0** |
| **P3** | Cambiar fecha/fisioterapeuta | Sí | 1:05 | 6 | No | Ninguno | **0** |
| **P3** | Cancelar cita | Sí | 0:30 | 3 | No | Ninguno | **0** |
| **P3** | Agendar de nuevo tras cancelación | Sí | 0:40 | 4 | No | Ninguno | **0** |

### Criterios de Completitud de Columnas

* **Éxito:** `Sí` (completó la tarea de forma autónoma), `Parcial` (completó con desvíos/pistas) o `No` (abandonó o no encontró la opción).
* **Tiempo:** Medido en minutos y segundos desde la indicación inicial hasta la finalización de la tarea.
* **Acciones:** Cantidad total de clics o toques realizados en la interfaz del prototipo.
* **Intervención:** `Sí` / `No` según si el facilitador tuvo que brindar alguna pista o ayuda verbal para desbloquear al usuario.
* **Errores / Dificultades:** Descripción cualitativa del obstáculo o falla cometida durante el flujo.
* **Severidad (0 a 4):** Evaluación del impacto del problema según la escala estandarizada de usabilidad (0: Sin problema, 1: Cosmético, 2: Menor, 3: Grave/Importante, 4: Catastrófico).

---

### Evaluación y Fundamentación del Desempeño de las Metáforas de Interfaz 

Los resultados de las pruebas empíricas con los usuarios $P_1$, $P_2$ y $P_3$ permiten validar el grado de usabilidad, la carga cognitiva y el nivel de alineación mental alcanzado por las tres metáforas de interfaz diseñadas en la Actividad 5:

#### 1. Metáfora de Navegación (Ruta de Pasos / Breadcrumbs)
* **Validación en la prueba:** Evaluada en las tareas *"Registrar cita nueva"* y *"Agendar de nuevo tras cancelación"*.
* **Fundamentación:** Mostró una **alta efectividad y cero intervenciones** en todos los participantes. $P_1$, $P_2$ y $P_3$ completaron los registros con tiempos óptimos y un número reducido de acciones. La barra de progreso guiada (`Paso 1 > Paso 2 > Paso 3`) redujo la carga de memoria de trabajo, transmitiendo un mapa de ruta claro que evitó la desorientación conversacional observada en el proceso manual por WhatsApp.

#### 2. Metáfora Organizacional / Familiar (Agenda Semanal Matricial)
* **Validación en la prueba:** Evaluada en la tarea *"Encontrar horario disponible"*.
* **Fundamentación:** Tuvo un desempeño mixto. Mientras $P_1$ y $P_3$ ubicaron los cupos de inmediato ($0:35$ s y $0:25$ s), $P_2$ requirió ayuda facilitada (Severidad 3) al confundir la codificación de las casillas libres frente a las ocupadas. Esto demuestra que, aunque la estructura matricial traslada correctamente el modelo mental de la agenda en papel de GABO'S, el *affordance* gráfico (contraste de color y sombras entre bloques habilitados/deshabilitados) requiere un refuerzo visual para usuarios con menor competencia digital.

#### 3. Metáfora de Estado (Semáforo de Tráfico y Detalle de Cita)
* **Validación en la prueba:** Evaluada en las tareas *"Cambiar fecha/fisioterapeuta"* (reagendamiento) y *"Cancelar cita"*.
* **Fundamentación:** Representó el punto de mayor fricción del sistema. La tarea de reagendamiento registró los niveles de severidad más altos (**Severidad 3 en $P_1$ y Severidad 4 en $P_2$**). Aunque la metáfora del semáforo comunicó con claridad si la cita estaba "Confirmada" o "Pendiente" (reforzando N1 – Visibilidad), las opciones interactivas asociadas al estado (botón "Reagendar" dentro de la ficha de detalle) carecieron de suficiente jerarquía y visibilidad. Por el contrario, la acción de cancelar funcionó correctamente gracias a la presencia del modal de confirmación (*Constraint* para prevención de errores - N5).

---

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
