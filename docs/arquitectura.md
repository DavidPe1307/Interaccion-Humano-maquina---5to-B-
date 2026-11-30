# Arquitectura

```
Navegador (public/index.html, SPA)  ⇄  API HTTP (server.js)  ⇄  data/db.json
                                              │
                                              └─ Google Gemini (opcional, con respaldo por reglas)
```

## Componentes
- **Interfaz:** una sola página con rutas por hash (`#dashboard`, `#registrar`, `#hallazgos`, `#ia`, `#backlog`, `#tablero`, `#sus`).
- **API:** `GET /api/datos`, `POST /api/evaluaciones`, `POST|PATCH /api/hallazgos`, `POST /api/ia/analizar`, `PUT /api/backlog`, `POST /api/sus`, `POST /api/pdf`.
- **Persistencia:** `data/db.json` (evaluaciones, hallazgos, backlog, SUS). Se inicializa con la línea base de `seed.js`.

## Flujo de la IA
1. El usuario puede pegar observaciones nuevas (una por línea); el servidor las convierte en hallazgos y las clasifica por heurística y severidad.
2. Se calculan las métricas por tarea con los datos reales; las tareas con éxito menor al 70 % suben la prioridad de sus hallazgos.
3. Con `GEMINI_API_KEY` se envía un resumen de datos a Gemini y se valida la respuesta JSON; si falla o no hay clave, se usa el análisis por reglas.
4. El resultado se guarda como Sprint Backlog editable y se exporta a Markdown (en el navegador) y PDF (`/api/pdf`).

## Privacidad
Los participantes se registran con códigos (P-01…). La clave de Gemini solo vive en el entorno del servidor (`.env`, fuera del repositorio).
