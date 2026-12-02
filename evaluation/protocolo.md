# Protocolo de evaluación de usabilidad

**Sesión final:** 01/12/2026, presencial en laboratorio FISEI (UTA), Google Chrome 131 en laptop Windows 11 (1366 × 768) con mouse externo. Moderadora: Sheyla Pacha · Observador: David Pérez.

## 1. Objetivo
Comprobar si la versión 2.0 resuelve los problemas detectados en la versión inicial del asistente (P-01 a P-09) y medir eficacia, eficiencia y satisfacción con las mismas tareas del diagnóstico, para comparar el **antes** (fase Inicial) con el **después** (fase Final).

## 2. Alcance
Módulo **Asistente IA** (flujo crítico del producto): generar el Sprint Backlog, editarlo y exportarlo. Se complementa con una revisión de accesibilidad de todas las pantallas.

## 3. Participantes
| Fase | N.º | Perfil | Código |
|---|---|---|---|
| Inicial (Sprint 1) | 3 | Integrantes del equipo (conocían el sistema) | P-01 a P-03 |
| Final (Sprint 6, 01/12/2026) | 5 | Estudiantes externos al equipo: 3.º, 5.º y 7.º de Software y 5.º de Ingeniería Industrial | P-04 a P-08 |

Los participantes se registran solo con código. No se guardan nombres, correos ni grabaciones con rostro.

**Limitación:** la línea base se hizo con integrantes del equipo y la evaluación final con estudiantes externos; las condiciones no son idénticas y la muestra es pequeña, por lo que los resultados son indicativos, no estadísticamente concluyentes.

## 4. Tareas y criterios de éxito
| Tarea | Consigna | Éxito si… | Fracaso si… |
|---|---|---|---|
| T1 | En **Asistente IA** escribe 3 observaciones (una por línea) y genera el Sprint Backlog | Aparecen las historias sin ayuda en menos de 3 min | Pide ayuda o no lo logra en 3 min |
| T2 | Cambia el título de la primera historia de la lista y uno de sus criterios | El cambio queda guardado y visible | No descubre cómo editar o pide ayuda |
| T3 | Descarga el resultado en Markdown y en PDF | Se descargan ambos archivos | No encuentra los botones |

Observaciones sugeridas para T1: «El filtro no se encuentra» / «La página tarda mucho en cargar» / «No entendí el mensaje de error al guardar».

## 5. Indicadores
| Indicador | Cálculo |
|---|---|
| Tasa de éxito | tareas con éxito / tareas intentadas × 100 |
| Tiempo | segundos desde la consigna hasta el éxito o el abandono; se reporta el promedio por tarea |
| Errores | acciones incorrectas observadas (clic en lugar equivocado, campo mal usado, pedir ayuda cuenta como fracaso, no como error) |
| Satisfacción por tarea | escala 1 (muy difícil) a 5 (muy fácil) |
| SUS | 10 ítems 1-5; impares: respuesta − 1; pares: 5 − respuesta; suma × 2,5 (escala 0-100, no porcentaje) |

## 6. Procedimiento (≈15 min por participante)
1. Leer el consentimiento (`consentimiento.md`) y obtener aceptación verbal o escrita.
2. Leer: «Estamos probando el sistema, no a ti. Piensa en voz alta. No te voy a ayudar durante las tareas.»
3. Dar cada tarea por escrito, cronometrar y anotar errores y frases textuales, sin guiar.
4. Tras cada tarea, preguntar la satisfacción 1-5.
5. Al final, aplicar el cuestionario SUS (en el aplicativo, módulo **SUS y comparación**, fase Final).
6. Registrar cada intento en **Registrar prueba** con fase **Final**.

## 7. Pilotaje
Antes de las sesiones, Martin Palacios ejecutó el protocolo completo. Ajustes: en T2 se aclaró «la primera historia de la lista» porque no quedaba claro cuál editar, y el texto de T1 se dejó impreso para dictarlo igual a todos. El piloto no se incluye en los resultados.

## 8. Revisión de accesibilidad
WAVE en cada pantalla, navegación completa solo con teclado (Tab, Shift+Tab, Enter, Esc) y revisión del foco visible y del contraste. Resultados en `accesibilidad.md`.
