# Arquitectura

![Diagrama de arquitectura](arquitectura.png)

Fuente del diagrama: `arquitectura.dot` (Graphviz).

## Componentes
- **Interfaz:** una sola página con rutas por hash (`#dashboard`, `#registrar`, `#sus`, `#hallazgos`, `#ia`, `#mejorar`, `#backlog`, `#tablero`).
- **API:** `GET /api/datos`, `POST /api/evaluaciones`, `POST|PATCH /api/hallazgos`, `POST /api/ia/analizar`, `PUT /api/backlog`, `POST /api/sus`, `POST /api/pdf`, `POST /api/mejorar/analizar`, `POST /api/mejorar/ia`.
- **Persistencia:** `data/db.json` (evaluaciones, hallazgos, backlog, SUS). Se inicializa con la línea base de `seed.js`.

## Flujo de la IA
1. El usuario puede pegar observaciones nuevas (una por línea); el servidor las convierte en hallazgos y las clasifica por heurística y severidad.
2. Se calculan las métricas por tarea con los datos reales; las tareas con éxito menor al 70 % suben la prioridad de sus hallazgos.
3. Con `GEMINI_API_KEY` se envía un resumen de datos a Gemini y se valida la respuesta JSON; si falla o no hay clave, se usa el análisis por reglas.
4. El resultado se guarda como Sprint Backlog editable y se exporta a Markdown (en el navegador) y PDF (`/api/pdf`).

## Privacidad
Los participantes se registran con códigos (P-01…). La clave de Gemini solo vive en el entorno del servidor (`.env`, fuera del repositorio).

## Despliegue
- **Producción de demostración:** https://interaccion-humano-maquina-5to-b.onrender.com (Render, plan gratuito, despliegue desde `proyecto/main`). La primera visita tras un periodo inactivo tarda alrededor de un minuto en arrancar.
- El disco de Render es efímero: al reiniciar, `data/db.json` vuelve a la línea base de `seed.js`. Los resultados de la evaluación final están documentados en `evaluation/` y se cargan automáticamente en las pruebas E2E.
- La IA usa Gemini solo si la variable `GEMINI_API_KEY` está configurada en el servicio; sin ella responde el análisis por reglas.
- Local: `node server.js` o `docker compose up --build` (ver README).

## Pruebas
| Nivel | Archivo | Qué cubre | Resultado |
|---|---|---|---|
| Unitarias | `test/ia.test.js` | Servicio de IA con `fetch` simulado: errores HTTP, cuota, modelos, JSON inválido, seguridad de la clave | 27/27 |
| Integración | `test/integracion.test.js` | Servidor real en carpeta temporal + Gemini simulado: API, validaciones, persistencia, SUS, IA con y sin Gemini, respaldo, backlog, PDF, flujo completo | 15/15 |
| Interacción y responsive | `e2e/interaccion.e2e.js` | Navegador real (Playwright): 8 módulos, formulario, filtros, SUS, IA, F-01 a F-04, exportación, deshacer, tablero, teclado, 390 px, objetivos táctiles | 13/13 |

`npm test` ejecuta las unitarias y las de integración (42). Las E2E necesitan Playwright: `npm i -D playwright && npx playwright install chromium && node e2e/interaccion.e2e.js`. Salidas guardadas en `evidence/pruebas/`.
