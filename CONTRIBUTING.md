# Guía de trabajo del equipo

Flujo Git Flow simplificado + tablero Kanban en GitHub Projects. Cada línea de código fusionada tiene un Issue que la justifica.

## Ramas

| Rama | Uso | Quién escribe |
|---|---|---|
| `proyecto/main` | Versión estable. Se actualiza al cerrar cada sprint. | Solo por PR desde `proyecto/develop` |
| `proyecto/develop` | Integración del trabajo en curso. | Solo por PR desde ramas de tarea |
| `proyecto/feature/<issue>-<slug>` | Una tarea (Issue). | Quien tiene la tarea |
| `proyecto/fix/<issue>-<slug>` | Corrección de un error. | Quien lo corrige |
| `proyecto/docs/<issue>-<slug>` | Solo documentación o diseño. | Quien lo documenta |

Ejemplo: `proyecto/feature/12-esqueleto-app`.

> Las ramas `PRIMER-PARCIAL`, `develop/...`, `feature/...` y `martin/...` son de la materia. No se mezclan con el proyecto.

## Commits (Conventional Commits)

```
<tipo>(<HU>): <descripción corta en presente>
```

Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

```
feat(HU-01): formulario para registrar una evaluación
docs(HU-11): wireframes Lo-Fi del dashboard
chore(HU-07): configuración base de Docker
```

## Flujo por tarea

1. Toma el Issue en el tablero y muévelo a **In Progress**.
2. Crea tu rama desde `proyecto/develop`:
   ```bash
   git checkout proyecto/develop && git pull
   git checkout -b proyecto/feature/12-esqueleto-app
   ```
3. Trabaja con commits pequeños y push frecuente.
4. Abre un Pull Request hacia `proyecto/develop` con `Closes #12` en la descripción y muévelo a **Review**.
5. Otro integrante revisa. Al fusionar, el Issue se cierra solo y pasa a **Done**.
6. Anota el tiempo real en el Issue o en el Excel de planificación.

## Cierre de sprint

1. Abrir PR `proyecto/develop` → `proyecto/main`.
2. Fusionar tras la Sprint Review.
3. Etiquetar la versión:
   ```bash
   git checkout proyecto/main && git pull
   git tag -a sprint-1 -m "Sprint 1"
   git push origin sprint-1
   ```
4. Registrar la retrospectiva.

## Cierre automático de Issues

GitHub solo cierra Issues con `Closes #N` cuando el PR entra a la rama por defecto del repositorio (`main`, que es la de la materia). Por eso el workflow `.github/workflows/cerrar-issues.yml` cierra los Issues cuando un PR se fusiona en `proyecto/develop` o `proyecto/main`.

## Reglas

- Nadie hace push directo a `proyecto/main` ni a `proyecto/develop`.
- Un PR sin Issue asociado no se fusiona.
- Nunca subir `.env` ni claves (Gemini, base de datos).
