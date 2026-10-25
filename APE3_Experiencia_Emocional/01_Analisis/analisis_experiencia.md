# Fase 1 — Análisis de la experiencia

**Actividad:** APE3 – Emoción y experiencia de usuario
**Proyecto:** Usability Test Dashboard 2.0
**Issue:** APE3-02 · Rama `ape3/analisis` · Depende de #35

---

## 1. Flujo seleccionado

**Registrar una evaluación de usabilidad → verla en el listado de hallazgos.**

Recorrido del usuario:

1. Entra al módulo **Registrar prueba**.
2. Llena la identificación (nombre de la prueba, código del participante, tarea).
3. Llena las métricas (tiempo, errores observados, resultado, satisfacción).
4. Escribe las observaciones de la sesión.
5. Pulsa **Guardar evaluación**.
6. Ve la evaluación en la tabla de **Hallazgos** del Dashboard.

### Por qué se eligió este flujo

| Motivo | Explicación |
|---|---|
| Es el flujo central | Todo lo demás del sistema (dashboard, problemas frecuentes, backlog, exportación) depende de los datos que se registran aquí. |
| Concentra la interacción más exigente | Es el único flujo con muchos campos, validaciones y un botón que cambia de estado, así que ahí se generan la mayoría de las dudas y errores. |
| Tiene un inicio y un final claros | Empieza al abrir el formulario y termina cuando el registro aparece en el listado, lo que facilita medir la experiencia en cada momento. |
| Se conecta con el proyecto | Está relacionado con los issues #20 y #27 del proyecto. |

---

## 2. Usuario objetivo y sus expectativas

### Perfil

**Evaluador de usabilidad** (investigador UX o integrante del equipo que aplica pruebas a otros usuarios).

| Aspecto | Descripción |
|---|---|
| Quién es | Estudiante o profesional de software que realiza pruebas de usabilidad con 2 o 3 participantes. |
| Contexto de uso | Registra la prueba durante o justo después de la sesión, en computador, con poco tiempo y con la información fresca. |
| Conocimientos | Conoce conceptos de usabilidad (severidad, heurísticas), pero no necesariamente conoce el sistema. |
| Objetivo | Dejar documentada cada sesión de forma completa y confiable para analizarla después. |

### Expectativas

- Terminar el registro **rápido**, sin repetir información.
- **Entender qué se pide** en cada campo sin tener que adivinar.
- Que el sistema le diga **qué hizo mal** si se equivoca, y cómo corregirlo.
- Estar **seguro de que su registro se guardó** y de que aparece en el listado.
- No exponer datos personales de los participantes (uso de códigos anónimos).

---

## 3. Usabilidad vs. experiencia de usuario en este flujo

| | Usabilidad | Experiencia de usuario (UX) |
|---|---|---|
| **Pregunta que responde** | ¿El evaluador logra registrar la prueba de forma eficaz y eficiente? | ¿Cómo se siente el evaluador y qué percibe durante todo el proceso? |
| **Qué se mide** | Tiempo para completar el registro, número de errores, pasos necesarios, tasa de éxito. | Emociones, confianza, motivación, satisfacción y percepción de valor. |
| **Alcance** | La tarea concreta de llenar y guardar el formulario. | Todo el recorrido, desde que abre el formulario hasta que ve el registro en el listado. |

### Ejemplos del flujo

| Situación | Lectura desde la usabilidad | Lectura desde la UX |
|---|---|---|
| El formulario tiene todos los campos y valida los datos. | Cumple: el evaluador puede completar el registro. | Si el dato es inválido y no aparece ningún mensaje, siente confusión y frustración. |
| El botón **Guardar** está apagado hasta completar lo obligatorio. | Cumple: previene errores. | Si no dice qué falta, genera incertidumbre y sensación de falta de control. |
| La escala de satisfacción va de 1 a 5. | Cumple: el dato se registra. | Sin etiquetas en los extremos, el evaluador duda de qué significa cada número. |
| Al guardar, la evaluación aparece en el listado. | Cumple: el flujo termina. | Ver el registro con su severidad y resultado da sensación de logro y confianza. |

**Conclusión:** una interfaz puede ser **funcional y usable** y aun así generar emociones negativas. La usabilidad asegura que la tarea se pueda hacer; la UX determina si el usuario se siente tranquilo, seguro y satisfecho al hacerla.

---

## 4. Cualidades de la interfaz

### Cualidades pragmáticas (orientadas a la tarea)

| # | Cualidad | Cómo se ve en el flujo |
|---|---|---|
| 1 | **Claridad de los campos y ayudas** | Cada campo tiene etiqueta visible, marca de obligatorio (*) y un texto de ayuda con ejemplo (por ejemplo, el código anónimo del participante). |
| 2 | **Eficiencia y prevención de errores** | Formulario organizado en secciones (Identificación, Métricas, Observaciones), resultados y satisfacción con opciones predefinidas, y botón Guardar que solo se activa al completar lo obligatorio. |

### Cualidades hedónicas (orientadas a la experiencia y las emociones)

| # | Cualidad | Cómo se ve en el flujo |
|---|---|---|
| 1 | **Sensación de control y confianza** | El sistema indica el estado (campos obligatorios, mensaje de error, confirmación) y el evaluador sabe en todo momento qué pasa con su registro. |
| 2 | **Sensación de logro y progreso** | Al guardar, la evaluación aparece en el Dashboard con su severidad, resultado y tiempo; el evaluador ve que su trabajo se refleja en los indicadores del equipo. |

---

## 5. Relación con las siguientes fases

- Los momentos de este flujo se convierten en los **touchpoints** de la curva emocional (Fase 2).
- Los puntos donde la usabilidad y la experiencia no coinciden se registran en la **matriz de emociones, problemas y recomendaciones** (Fase 3, #40).
