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
git clone <url-del-repo>
cd <carpeta>
git checkout proyecto/main
node server.js          # abre http://localhost:3000
```

Opción 2, Docker:

```bash
cp .env.example .env     # opcional: agrega GEMINI_API_KEY
docker compose up --build
```

Sin `GEMINI_API_KEY` la IA usa un análisis por reglas (clasificación y priorización por severidad y desempeño de la tarea). Con la clave, Gemini redacta el resumen y las historias.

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
docs/
  arquitectura.md   componentes, flujo de datos e IA
  evaluacion/       guion de revalidación
  sprints/          objetivo y tareas de cada sprint
  planificacion/    Excel de planificación de sprints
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
