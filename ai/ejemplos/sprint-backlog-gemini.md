# Sprint Backlog - Usability Test Dashboard 2.0

Borrador generado con IA (Google Gemini) y revisado por el equipo. Fecha: 2026-12-02

## HU-01 - Contraste insuficiente en el botón principal

**Prioridad:** Alta · **Story Points:** 2 · **Hallazgo:** P-01 · **Estado:** Por hacer

Como usuario, quiero que el botón principal tenga un contraste adecuado para poder identificarlo y accionarlo sin esfuerzo visual.

**Tareas técnicas:**
- Ajustar el color de fondo del botón para cumplir con el ratio de contraste 4,5:1 de WCAG AA.

**Criterios de aceptación:**
- [ ] El ratio de contraste del texto sobre el fondo del botón es superior a 4,5:1.
- [ ] El botón es claramente distinguible en condiciones de baja luminosidad.

## HU-02 - Falta de guía para redacción de observaciones

**Prioridad:** Alta · **Story Points:** 2 · **Hallazgo:** P-08 · **Estado:** Por hacer

Como usuario, quiero contar con instrucciones claras al redactar observaciones para saber exactamente qué formato se espera y evitar errores.

**Tareas técnicas:**
- Implementar un texto de ayuda permanente con un ejemplo de formato 'una observación por línea'.

**Criterios de aceptación:**
- [ ] El usuario comprende cómo ingresar múltiples observaciones sin dudar.
- [ ] El texto de ayuda es visible y persistente durante la edición.

## HU-03 - Ausencia de indicador de progreso visual

**Prioridad:** Media · **Story Points:** 2 · **Hallazgo:** P-02 · **Estado:** Por hacer

Como usuario, quiero ver un indicador de carga visual para saber que el sistema está procesando mi solicitud y no sentir que la aplicación se ha bloqueado.

**Tareas técnicas:**
- Integrar un componente de spinner o barra de progreso junto al mensaje de texto durante la carga.

**Criterios de aceptación:**
- [ ] El indicador visual aparece inmediatamente al iniciar una acción.
- [ ] El usuario recibe feedback constante mientras el proceso ocurre.

## HU-04 - Falta de claridad en la escala de severidad

**Prioridad:** Media · **Story Points:** 2 · **Hallazgo:** P-03 · **Estado:** Por hacer

Como usuario, quiero entender qué significa cada nivel de severidad para poder clasificar correctamente los hallazgos.

**Tareas técnicas:**
- Añadir una leyenda explicativa de la escala 0-4 y aplicar códigos de color e iconos distintivos por nivel.

**Criterios de aceptación:**
- [ ] La escala de severidad es legible y explicada en la interfaz.
- [ ] Cada nivel de severidad tiene un color e icono único asociado.

## HU-05 - Mensaje de error poco visible y mal ubicado

**Prioridad:** Media · **Story Points:** 2 · **Hallazgo:** P-09 · **Estado:** Por hacer

Como usuario, quiero que los mensajes de error sean legibles y aparezcan cerca del campo afectado para corregir mis datos rápidamente.

**Tareas técnicas:**
- Reposicionar el mensaje de error debajo del campo correspondiente y aumentar su contraste.

**Criterios de aceptación:**
- [ ] El mensaje de error es visible inmediatamente después de la validación fallida.
- [ ] El usuario identifica sin ambigüedad qué campo debe corregir.
