# Usability Test Dashboard 2.0

**Asistente IA para Pruebas de Usabilidad** · Proyecto integrador de Interacción Humano-Computador · Universidad Técnica de Ambato.

Plataforma para registrar pruebas de usabilidad, consolidar los problemas por severidad y usar IA para convertir observaciones en borradores de historias de usuario con criterios de aceptación, exportables a Markdown y PDF. La IA complementa el juicio del investigador; no lo reemplaza.

## Equipo

| Rol | Integrante |
|---|---|
| Product Owner | Martin Palacios |
| Scrum Master | David Pérez |
| Dev Team | David Pérez, Martin Palacios, Sheyla Pacha |

Docente: Ing. Jose Caiza, Mg.

## Stack

Node.js 20 sin dependencias externas · **Frontend:** HTML/CSS/JS (SPA responsive y accesible) · **Persistencia:** archivo JSON en `data/db.json` · **Entorno:** Docker Compose · **IA:** Google Gemini con respaldo por reglas.

## Ejecutar

Opción 1, local (requiere Node 20+):

```bash
git clone https://github.com/DavidPe1307/Interaccion-Humano-maquina---5to-B-.git
cd Interaccion-Humano-maquina---5to-B-
git checkout proyecto/main
node server.js          # abre http://localhost:3000
npm test                # 42 pruebas: 27 unitarias de IA + 15 de integración de la API
node e2e/interaccion.e2e.js   # 13 pruebas de interacción y responsive (requiere Playwright)
```

Opción 2, Docker:

```bash
cp .env.example .env     # opcional: agrega GEMINI_API_KEY
docker compose up --build
```

Sin `GEMINI_API_KEY` la IA usa un análisis por reglas (clasificación y priorización por severidad y desempeño de la tarea). Con la clave, Gemini redacta el resumen y las historias.

## Entrega final (enlaces)

| Recurso | Enlace |
|---|---|
| Repositorio | https://github.com/DavidPe1307/Interaccion-Humano-maquina---5to-B- (rama `proyecto/main`, etiqueta `v2.0-final`) |
| Prototipo final (Figma) | https://www.figma.com/make/44QMAGtvYyb9djOGZS9qJj/Usability-Test-Dashboard-2.0 |
| Aplicativo desplegado | https://interaccion-humano-maquina-5to-b.onrender.com (puede tardar ~1 min en despertar) · ejecución local en «Ejecutar» |
| Informe técnico final | `evidence/Informe_Final_Usability_Test_Dashboard_2.0.pdf` |

## Documentación de la entrega

| Carpeta | Contenido |
|---|---|
| `docs/diagnostico/` | Diagnóstico de la versión inicial (matriz de problemas, heurísticas, WAVE) |
| `docs/diseno/` | Wireframes Lo-Fi, user flow, guía de estilo, verificación y decisiones IHC |
| `docs/sprints/` | Sprint Backlog de los 6 sprints |
| `scrum/` | Product Backlog, reviews y retrospectivas |
| `evaluation/` | Protocolo, consentimiento, resultados, SUS, accesibilidad y comparativa |
| `ai/` | Integración de IA: servicio, prompt, manejo de errores y exportaciones de ejemplo |
| `evidence/` | Matriz de trazabilidad y capturas |
| `test/` | 27 pruebas unitarias de IA y 15 de integración de la API (`npm test`) |
| `e2e/` | 13 pruebas de interacción y responsive en navegador real |

## Demostración (flujo de la defensa)

1. **Dashboard:** revisar la línea base (9 registros, éxito 89 %) y filtrar por fase o tarea.
2. **Registrar prueba:** registrar un intento con fase *Final*.
3. **Asistente IA:** escribir observaciones (una por línea) → *Generar Sprint Backlog con IA*.
4. Editar el título y un criterio de la primera historia; descartar y deshacer.
5. Exportar en **Markdown** y **PDF**.
6. **Hallazgos y trazabilidad:** mostrar un hallazgo con su mejora y validación.
7. **SUS y comparación:** puntaje SUS y tabla inicial vs. final.

## Módulos

| Módulo | Qué hace |
|---|---|
| Dashboard | Métricas, gráficos de éxito y tiempo por tarea, filtros por fase y tarea, estados vacío y de error |
| Registrar prueba | Formulario validado: tarea, participante, tiempo, errores, resultado y satisfacción |
| Hallazgos y trazabilidad | Matriz hallazgo → mejora → validación con escala de severidad explicada |
| Asistente IA | Genera el Sprint Backlog (historias, tareas técnicas, criterios), editable y exportable a .md y PDF |
| Product Backlog | Historias priorizadas con Story Points |
| Tablero SCRUM | Por hacer / En curso / Hecho con responsable |
| SUS y comparación | Cuestionario SUS y comparación inicial vs. final |

Los registros marcados «Línea base» son el diagnóstico real del Sprint 1; los de la revalidación se registran con fase «Final».

## Estructura

```
server.js           API HTTP y generación de PDF (sin dependencias)
seed.js             línea base del diagnóstico (Sprint 1)
public/index.html   interfaz
data/               db.json (se crea solo, no se versiona)
test/               pruebas automáticas del servicio de IA
docs/
  arquitectura.md   componentes, flujo de datos e IA
  colaboracion.md   integrantes, usuarios de GitHub y aportes
  diagnostico/      diagnóstico de la versión inicial
  diseno/           wireframes, user flow, guía de estilo
  evaluacion/       guion de revalidación
  sprints/          objetivo y tareas de cada sprint
  planificacion/    Excel de planificación de sprints
scrum/              Product Backlog, reviews y retrospectivas
evaluation/         protocolo, resultados, SUS, accesibilidad, comparativa
ai/                 integración de IA y exportaciones de ejemplo
evidence/           trazabilidad y capturas
.github/            plantilla de PR y automatizaciones
```

## Ramas y flujo de trabajo

Este repositorio también contiene las ramas de las tareas de la materia. El proyecto vive **solo** en las ramas `proyecto/*`:

- `proyecto/main`: versión estable (una por cierre de sprint).
- `proyecto/develop`: integración diaria.
- `proyecto/feature/<n.º issue>-<descripcion>`: una rama por tarea.

Detalle de convenciones, commits y Pull Requests en [CONTRIBUTING.md](CONTRIBUTING.md).

## Sprints

| Sprint | Fechas | Objetivo |
|---|---|---|
| 1 | 14/09 – 23/09 | Diagnóstico, backlog y prototipos Lo-Fi |
| 2 | 24/09 – 29/09 | Prototipo Mid-Fi, mini guía de estilo y esqueleto con Módulo 1 inicial |
| 3 | 30/09 – 13/10 | Módulos 1 y 2 con validaciones y accesibilidad |
| 4 | 14/10 – 27/10 | Módulo SCRUM y evidencia de mejora |
| 5 | 28/10 – 17/11 | Módulo de IA y exportación |
| 6 | 18/11 – 12/12 | Evaluación final, comparativa y exposición |

Las tareas de cada sprint están en el tablero de GitHub Projects y resumidas en [docs/sprints](docs/sprints).
