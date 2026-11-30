# Usability Test Dashboard 2.0

Dashboard para registrar pruebas de usabilidad, clasificar hallazgos (heurísticas de Nielsen), gestionar el proyecto con SCRUM y **generar historias de usuario con IA gratuita** (Gemini) o con un respaldo por reglas.

## 1. Ejecutar

**Con Docker**
1. (Opcional) `cp .env.example .env` y pon tu clave de Gemini.
2. `docker compose up --build`
3. Abre http://localhost:3000

**Sin Docker** (Node 18 o superior)
1. (Opcional) `cp .env.example .env` y pon tu clave de Gemini.
2. `node server.js` (o `npm start`)
3. Abre http://localhost:3000

Los datos quedan en `data/*.json`. El backlog se precarga con 12 historias la primera vez.

### Cargar los sprints 1 a 4 del Excel
Con el servidor corriendo: `node scripts/cargar-excel.js`. Crea los 4 sprints y sus 42 tareas con la API (se puede repetir sin duplicar). El zip ya trae `data/sprints.json` y `data/tareas.json` listos; los estados son los del Excel, así que actualízalos en el Tablero.

## 2. IA gratuita (Gemini) — sin tarjeta y sin PC potente
La IA corre en la nube de Google; tu computador solo envía texto.
1. Entra a https://aistudio.google.com/app/api-keys con tu cuenta de Google y crea una clave (gratis).
2. Pégala en `.env`: `GEMINI_API_KEY=tu_clave`.
3. Corre `node scripts/diagnostico-gemini.js`: lista los modelos de tu clave y mide cuánto tarda cada uno (no imprime la clave). Pon en `GEMINI_MODEL` los que den OK, el más rápido primero, separados por coma.
4. Reinicia el servidor. En **Observaciones** verás "Modo: Gemini (gratuito)".

Variables de `.env` (todas opcionales salvo la clave):

| Variable | Por defecto | Qué hace |
|---|---|---|
| `GEMINI_API_KEY` | — | Clave gratuita. Sin ella se usan reglas. |
| `GEMINI_MODEL` | `gemini-2.5-flash,gemini-flash-latest,gemini-flash-lite-latest` | Modelos en orden; si uno no existe, no tiene cuota o tarda demasiado, prueba el siguiente. |
| `GEMINI_TIMEOUT_MS` | `30000` | Espera máxima por modelo. |
| `GEMINI_THINKING` | `off` | `off` apaga el "thinking" (más rápido). `on` lo deja activo. |
| `GEMINI_AUTO_MODELOS` | `on` | Si ningún modelo configurado existe, busca uno "flash" disponible. |

Si la IA cae al respaldo por reglas, la **terminal del servidor** explica el motivo real (modelo, código HTTP, milisegundos). La clave nunca se imprime.

Importante:
- **Los límites gratuitos son bajos y cambian** (por minuto y por día). Si se agotan, la app usa el análisis por reglas y te lo avisa.
- En el plan gratuito Google puede usar lo que envíes para mejorar sus modelos: **no escribas datos personales** de los participantes.
- Sin clave todo funciona igual, con reglas en lugar de IA.

## 3. Módulos
| Menú | Qué hace |
|---|---|
| Dashboard | Tarjetas, gráficos y tabla de evaluaciones con filtros |
| Registrar prueba | Evaluaciones con tiempo, errores, satisfacción y versión (inicial / final) |
| Observaciones | **Asistente de IA** (observaciones → historias con criterios Dado/Cuando/Entonces, exportar .md y .pdf) y hallazgos con severidad 0-4 |
| Product Backlog | Historias con BV, SP y cociente (BV ÷ SP), con criterios de aceptación |
| Tablero SCRUM | Kanban · Sprints (planning y review) · Retrospectivas · Antes/Después con evidencia |

## 4. API
`GET/POST/PUT/DELETE` en `/api/evaluaciones`, `/api/hallazgos`, `/api/backlog`, `/api/sprints`, `/api/tareas`, `/api/retros`, `/api/evidencias` (con `/:id` para uno solo).
Además: `GET /api/hallazgos/resumen`, `GET /api/sprints/:id/review`, `GET /api/comparativa`, `GET /api/equipo`, `GET /api/ia/estado`, `POST /api/analisis` (cuerpo: `{"observaciones": "una por línea"}`).

## 5. Estructura
```
server.js            API + archivos estáticos (sin dependencias)
ia.js                IA: Gemini, validación de respuesta y respaldo por reglas
public/index.html    página base
public/styles.css    guía de estilo
public/app.js        router, Dashboard, Registrar, Observaciones
public/scrum.js      Backlog y módulo Tablero SCRUM
public/asistente.js  interfaz del asistente de IA
test/ia.test.js      pruebas automáticas de la IA (sin llamadas reales)
data/                archivos JSON (ignorados por Git)
.env.example         plantilla de configuración
```

## 6. Pruebas
`npm test` (o `node --test`). Simulan Gemini: éxito, error HTTP, cuota agotada, modelo inexistente, JSON inválido, falla de red, tiempo agotado y sin clave.

## 7. Git
Commits pequeños con prefijo: `feat:`, `fix:`, `docs:`, `chore:`. Pull Request hacia `develop` con `Closes #N`.

## 8. Checklist de entrega final
- [ ] `docker compose up --build` y `node server.js` funcionan desde cero
- [ ] `.env` NO está en Git; `.env.example` sí
- [ ] `npm test` en verde
- [ ] Las 12 historias del backlog y los sprints reflejan el trabajo real
- [ ] Review y retrospectiva registradas en cada sprint cerrado
- [ ] Evaluaciones "inicial" y "final" cargadas; comparativa y evidencias con capturas
- [ ] WAVE / Lighthouse sin errores de severidad 2 o más
- [ ] Informe final, presentación y ensayo de la demo
