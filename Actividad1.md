# Actividad 1: Análisis del Proceso Actual (AS-IS)

## 1.1 Flujo Actual

El proceso actual de gestión de citas en **GABO'S Readaptación y Movimiento** se ejecuta de forma manual y distribuida entre WhatsApp y una agenda física, sin un sistema centralizado que consolide la información.

| Paso | Acción Actual | Medio Utilizado |
| :---: | :--- | :--- |
| **1** | El paciente solicita una cita enviando un mensaje no estructurado. | WhatsApp |
| **2** | El personal revisa los mensajes recibidos y consulta disponibilidad. | WhatsApp y Agenda física |
| **3** | Se coordina el horario con el fisioterapeuta de ser necesario. | Conversación directa o revisión manual |
| **4** | La cita se registra a mano y se confirma al paciente. | Agenda física y WhatsApp |
| **5** | Los cambios o cancelaciones se procesan manualmente. | WhatsApp y Agenda física |

### Diagrama del Flujo AS-IS

![Diagrama del Flujo AS-IS](./images/FLUJO%20ASI-IS%20GABO'S.png)

> **Figura 1.** *Modelo del proceso actual de agendamiento en GABO'S Readaptación y Movimiento.*

---

## 1.2 Actores, Información y Decisiones

* **Actores:**
  * Paciente (Solicitante).
  * Personal Administrativo (Recepción / Gestor de agenda).
  * Fisioterapeutas (5 profesionales).
  * Administrador del Centro (Supervisión indirecta).

* **Información Necesaria:**
  * Disponibilidad de horarios por cada uno de los 5 fisioterapeutas.
  * Datos personales del paciente (nombre, teléfono, cédula).
  * Historial de citas previas y tipo de tratamiento/readaptación.
  * Estado de la agenda física (espacios tachados, libres u ocupados).

* **Decisiones Clave:**
  * Definir qué horario y profesional ofrecer según la disponibilidad.
  * Determinar si se confirma, reprograma o rechaza una solicitud.
  * Seleccionar la vía de notificación de cambios al paciente.

---

## 1.3 Fricciones Identificadas

* **Esperas:** El paciente experimenta demoras en WhatsApp mientras la recepción revisa manualmente los cuadernos de notas.
* **Transcripciones:** La información suministrada digitalmente por el paciente en el chat se transcribe manualmente en la agenda de papel.
* **Acciones Duplicadas:** El personal debe cotejar en paralelo el historial de conversaciones de WhatsApp y el cuaderno de papel.
* **Errores Posibles:** 
  * Doble reserva de un mismo horario (*overbooking*).
  * Pérdida de visibilidad de mensajes antiguos en el chat.
  * Letra ilegible, borrones o tachones en la agenda física.

---

## 1.4 Problemas de Retroalimentación, Visibilidad y Consistencia

* **Retroalimentación:** No existe confirmación inmediata del estado de la cita; el paciente depende totalmente de la disponibilidad de respuesta del personal.
* **Visibilidad:** El paciente no puede consultar los horarios libres. Los fisioterapeutas tampoco visualizan su jornada actualizada en tiempo real sin pedir el cuaderno a recepción.
* **Consistencia:** La información no está centralizada. Existe discrepancia constante entre el chat de WhatsApp y la agenda física. Tampoco existen indicadores consolidados para analizar la carga de trabajo.

---

## 1.5 Factores Humanos y Tecnológicos

### Factores Humanos
1. **Carga Cognitiva e Interrupciones:** Dependencia absoluta de la recepción para responder chats, generando saturación e interrupciones constantes a los fisioterapeutas durante sus consultas.
2. **Sesgo de Transcripción:** Riesgo latente de error humano al copiar manualmente datos entre la agenda física y el entorno digital de WhatsApp.

### Factores Tecnológicos
1. **Limitación de Canales de Mensajería:** WhatsApp no es una base de datos ni posee lógica para gestionar disponibilidad, bloquear cupos o prevenir solapamientos.
2. **Inexistencia de un Sistema Centralizado:** La falta de un software unificado impide la persistencia de datos y la generación automática de métricas o reportes analíticos del centro.