# Sprint Reviews y Retrospectivas

Roles: **Product Owner** Martin Palacios · **Scrum Master** David Pérez · **Dev Team** David Pérez, Martin Palacios, Sheyla Pacha.

> Retrospectivas redactadas al cierre del proyecto a partir de las reviews, las evidencias y las decisiones registradas en cada sprint.

## Ajustes al cronograma original
La guía planteaba 4 sprints (semanas 10-11, 12-13, 14-15 y 16). El equipo planificó **6 sprints** más cortos (14/09 – 12/12/2026) para tener una entrega revisable cada dos semanas:

| Guía | Plan del equipo | Motivo |
|---|---|---|
| Sprint 1 · Sem. 10-11 | Sprints 1 y 2 | Separar el diagnóstico (S1) del prototipo Mid-Fi y la primera vista funcional (S2), presentados al docente el 29-30/09 |
| Sprint 2 · Sem. 12-13 | Sprints 3 y 4 | Módulos de registro/dashboard (S3) y módulo SCRUM (S4) |
| Sprint 3 · Sem. 14-15 | Sprint 5 | Módulo de IA y exportación. Se decidió hacerlo **después** de los módulos 1-5 para que la IA trabaje con datos reales del sistema |
| Sprint 4 · Sem. 16 | Sprint 6 | Revalidación, correcciones, comparativa, informe y defensa; 6-12/12 reservados para imprevistos |

Cambios de alcance: Sprint Planning/Review y Retrospectivas (HU-09, HU-12) se gestionaron en GitHub Projects y en este documento en lugar de construir pantallas propias; a cambio se añadió el módulo «Interfaz mejorada» (HU-13).

---

## Sprint 1 · 14/09 – 23/09 · Diagnóstico, backlog y Lo-Fi
**Review:** matriz de problemas (9 hallazgos: 2 de severidad 3 y 7 de severidad 2), heurísticas de Nielsen, WAVE, backlog de 12 HU priorizado, wireframes Lo-Fi, user flow, repositorio con Git Flow simplificado y Docker, tablero en GitHub Projects.
**Retrospectiva**
- Bien: combinar prueba con usuarios, heurísticas y WAVE permitió encontrar problemas concretos y priorizarlos con severidad; el backlog quedó ordenado por BV/SP desde el inicio.
- Mejorar: la prueba se hizo con integrantes del equipo (sesgo de familiaridad).
- Acuerdo: incluir participantes externos en la evaluación final.

## Sprint 2 · 24/09 – 30/09 · Mid-Fi, guía de estilo y esqueleto
**Review (30/09 con el docente):** prototipo navegable en Figma (5 pantallas), mini guía de estilo, vista funcional con Dashboard y Registrar prueba; verificación contra la guía: 96 % de cumplimiento y WAVE sin errores.
Retroalimentación del docente: se aprobó el avance de los Sprints 1 y 2 y la decisión de construir primero los módulos de registro y SCRUM y dejar la IA para después.
**Retrospectiva**
- Bien: la vista funcional se verificó contra la guía de estilo (96 %) y WAVE no mostró errores antes de seguir construyendo.
- Mejorar: «Guardar y listar» y la Sprint Review quedaron en progreso al cierre.
- Acuerdo: lo no terminado pasa al Sprint 3.

## Sprint 3 · 01/10 – 13/10 · Módulos 1 y 2
**Review:** registro con validaciones (campos obligatorios, rangos, mensajes bajo el campo, Guardar deshabilitado), dashboard con métricas, gráficos de éxito y tiempo por tarea, filtros por fase y tarea, estados vacío y de error.
**Retrospectiva** — Bien: el dashboard ya trabaja con la línea base real del diagnóstico, no con datos inventados. · Mejorar: los avances se trabajaron en local y no se subieron al repositorio al cerrar el sprint. · Acuerdo: integrar por Pull Request al cierre de cada sprint.

## Sprint 4 · 14/10 – 27/10 · Módulo SCRUM
**Review:** Product Backlog ordenado por prioridad y SP, tablero SCRUM con columnas Por hacer / En curso / Hecho y responsable, matriz de hallazgos y trazabilidad.
**Retrospectiva** — Bien: reducir el alcance (retrospectivas y reviews en GitHub Projects en vez de pantallas propias) liberó tiempo para la IA. · Mejorar: la estimación de horas del módulo SCRUM fue optimista. · Acuerdo: priorizar el módulo de IA en el Sprint 5.

## Sprint 5 · 28/10 – 17/11 · IA y exportación
**Review:** asistente IA con Gemini y respaldo por reglas, tarjetas editables, exportación .md y PDF, corrección de P-01 a P-09, 27 pruebas automáticas, módulo Interfaz mejorada.
**Retrospectiva** — Bien: el respaldo por reglas asegura que la demo funcione sin clave ni conexión, y las 27 pruebas cubren los errores de la API. · Mejorar: quedaron dos implementaciones del análisis (`server.js` e `ia.js`) y dependemos de la cuota gratuita de Gemini. · Acuerdo: unificar el servicio de IA en una versión futura.

## Sprint 6 · 18/11 – 12/12 · Evaluación final y cierre
**Review:** revalidación el 01/12/2026 con 5 participantes externos (éxito global 93 %, T1 100 %, SUS 81,5 frente a 59,2 inicial), WAVE sin errores en las 8 pantallas, comparativa, informe, README y demo. Quedan 4 hallazgos nuevos (F-01 a F-04) priorizados para un siguiente sprint.
**Retrospectiva** — Bien: la revalidación con 5 participantes externos y el pilotaje previo dieron datos claros para comparar (SUS 59,2 → 81,5). · Mejorar: plegar los criterios en un desplegable empeoró la edición (F-01), y el trabajo de los Sprints 3 a 5 se integró al repositorio recién el 30/11. · Lecciones del proyecto: validar con usuarios cada decisión de diseño, aunque siga un principio conocido, y subir el trabajo al repositorio al cerrar cada sprint para dejar evidencia del avance.
