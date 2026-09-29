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

TypeScript en ambas capas · **Backend:** NestJS · **Frontend:** React · **Base de datos:** PostgreSQL · **Entorno:** Docker Compose · **IA:** Google Gemini (con respaldo por reglas).

## Levantar el entorno

Requisitos: Git y Docker.

```bash
git clone <url-del-repo>
cd <carpeta>
git checkout proyecto/develop
cp .env.example .env
docker compose up -d
```

Por ahora levanta la base de datos. El backend y el frontend se suman al `docker-compose.yml` con el esqueleto de la app (Sprint 2).

## Estructura

```
backend/            API NestJS
frontend/           App React
docs/
  analisis/         usuarios, tareas críticas, escenarios
  diseno/           wireframes, user flow, guía de estilo
  evaluacion/       matriz de usability test y heurísticas
  sprints/          objetivo y tareas de cada sprint
  planificacion/    Excel de planificación de sprints
.github/            plantilla de PR y automatizaciones
docker-compose.yml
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
