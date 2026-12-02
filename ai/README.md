# Integración de inteligencia artificial

El Asistente IA convierte los datos reales de evaluación (métricas por tarea + hallazgos pendientes + observaciones nuevas) en un **borrador editable de Sprint Backlog**: historias de usuario, tareas técnicas, criterios de aceptación, prioridad, Story Points y vínculo con el hallazgo. La IA propone; el equipo revisa y decide.

## Servicio elegido y justificación
| Opción | Motivo |
|---|---|
| **Google Gemini** (API `generativelanguage.googleapis.com/v1beta`, modelo `gemini-2.5-flash` por defecto, configurable con `GEMINI_MODEL`) | Plan gratuito suficiente para un proyecto académico; responde en JSON estricto (`responseMimeType: application/json`); buena calidad en español; se usa con `fetch` nativo de Node, sin dependencias. |
| **Respaldo por reglas** (sin IA externa) | Garantiza que el módulo funcione sin clave, sin internet o cuando se agota la cuota, y que la demo no dependa de un servicio externo. |

## Flujo (corresponde a la guía del proyecto)
| Paso | Implementación (`server.js` → `analizar`) |
|---|---|
| 1. Entrada | Lee `data/db.json`: evaluaciones (usa la fase Final si hay ≥ 3 registros; si no, todas), hallazgos no validados y observaciones nuevas escritas por el usuario (una por línea, máx. 30). |
| 2. Procesamiento | Calcula éxito, tiempo, errores y satisfacción por tarea. Las tareas con éxito < 70 % suben la prioridad de sus hallazgos. Clasifica cada observación por heurística (H1-H10) y severidad (0-4). |
| 3. Borrador | Con clave: envía el resumen a Gemini y valida el JSON (prioridad ∈ Alta/Media/Baja, SP ∈ 1,2,3,5,8, listas de texto). Sin clave o con error: genera las historias por reglas. |
| 4. Revisión humana | Tarjetas editables (título, prioridad, SP, historia, tareas, criterios), agregar criterio, descartar historia con deshacer. Los cambios se guardan en `PUT /api/backlog`. |
| 5. Exportación | Markdown en el navegador (`sprint-backlog.md`) y PDF en el servidor (`POST /api/pdf`, generador propio sin librerías). |

## Instrucción enviada al modelo (prompt)
```
Eres analista UX. Con estos datos reales de pruebas de usabilidad, devuelve SOLO JSON
{"resumen":"3 frases","historias":[{"hallazgo":"id","titulo":"","historia":"Como...quiero...para...",
"prioridad":"Alta|Media|Baja","sp":2,"tareas":["tarea técnica"],"criterios":["criterio verificable"]}]}.
Una historia por hallazgo, prioriza por severidad y por tareas con éxito bajo (<tareas>). Español.
DATOS: {"metricas":{...},"hallazgos":[{id, titulo, heuristica, severidad, tarea, recomendacion}]}
```
Solo se envían códigos de participante y métricas agregadas: ningún dato personal sale del servidor.

## Manejo de errores
- Sin `GEMINI_API_KEY` → aviso «No hay GEMINI_API_KEY: se usó el análisis por reglas».
- Modelo inexistente (404) → consulta la lista de modelos de la clave y usa el `flash` más reciente.
- Error HTTP, tiempo de espera (25 s), JSON inválido o sin historias → aviso con el motivo y respaldo por reglas.
- La interfaz muestra en una insignia si el borrador salió de **Google Gemini** o de **reglas**.
- La clave vive solo en `.env` (excluido por `.gitignore`); `ia.js` además oculta cualquier clave en los mensajes (`sinClave`).

## Pruebas automáticas
`npm test` ejecuta `test/ia.test.js`: **27 pruebas, 27 aprobadas** (parseo y límites de entrada, reglas, validación de la respuesta del modelo, error HTTP, JSON inválido, falla de red, cuota agotada y que la clave nunca aparezca en avisos).

> Nota técnica: estas pruebas cubren el servicio `ia.js`; el endpoint del servidor usa su propia función `analizar` en `server.js`. Unificar ambos queda como mejora futura.

## Evidencias en esta carpeta
| Archivo | Qué es |
|---|---|
| `ejemplos/entrada-observaciones.txt` | Observaciones escritas en la demo (T1) |
| `ejemplos/respuesta-api-reglas.json` | Respuesta real de `POST /api/ia/analizar` sin clave (fuente: reglas) |
| `ejemplos/sprint-backlog.md` | Exportación Markdown generada por el aplicativo |
| `ejemplos/sprint-backlog.pdf` | Exportación PDF generada por el aplicativo |
| `ejemplos/respuesta-gemini.json` | **[Pendiente]** respuesta real con `GEMINI_API_KEY` (ver abajo) |

### Cómo generar la evidencia con Gemini
```bash
cp .env.example .env            # escribir GEMINI_API_KEY=... (no se sube)
docker compose up --build       # o: node --env-file=.env server.js
curl -s -X POST http://localhost:3000/api/ia/analizar -H "Content-Type: application/json" \
  -d "{\"observaciones\":\"El filtro no se encuentra\nLa página tarda mucho en cargar\"}" > ai/ejemplos/respuesta-gemini.json
```
Comprobar que el JSON dice `"fuente": "gemini"`, tomar captura de la insignia «✦ Generado con Google Gemini» y exportar de nuevo el .md y el PDF.
