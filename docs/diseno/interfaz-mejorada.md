# Módulo «Interfaz mejorada»

Recibe el código HTML de **cualquier** pantalla (propia o de otra app) y devuelve hallazgos, mejoras y una versión rediseñada.

## Flujo
1. Pegar el HTML (o cargar un `.html`). Opcional: contexto de la evaluación (hallazgos de usuarios).
2. `POST /api/mejorar/analizar` → auditoría + **mejoras por reglas** (sin IA, sin internet).
3. `POST /api/mejorar/ia` → **Gemini** rediseña la pantalla (3 reintentos con espera ante 429/5xx, modelos de respaldo, tope de 110 s). Si falla, se conserva la versión por reglas y aparece «Reintentar con IA».
4. Vista previa en `iframe` aislado (`sandbox`), con ancho móvil / tablet / escritorio; descarga `.html`, copia de código, informe `.md` y envío de los hallazgos a la matriz de trazabilidad.

## Qué detecta (reglas de `mejorar.js`)
| Área | Reglas |
|---|---|
| Responsive | meta viewport, zoom bloqueado, anchos fijos en px, ausencia de media queries |
| Nielsen / WCAG | idioma, `<title>`, contraste < 4,5:1, foco eliminado, texto < 14 px, etiquetas de formulario, alt en imágenes, botones sin nombre, enlaces «aquí», tablas sin `th`, elementos clicables que no son botones |
| Fitts | objetivos táctiles < 44 px |
| Hick | menús con más de 7 opciones, `select` con más de 12, exceso de botones |
| Gestalt / consistencia | jerarquía de encabezados, regiones semánticas, mezcla de familias tipográficas, etiquetas obsoletas |

Puntaje 0-100 ponderado por severidad (4 → 15 pts, 3 → 8, 2 → 4, 1 → 1,5).

## Qué corrige solo (sin IA)
lang, title, viewport, zoom, alt, aria-label, tipo `email`/`tel` + autocomplete, teclado en elementos clicables, contraste (oscurece texto o fondo), fuentes mínimas, foco visible, anchos fluidos, objetivos de 44 px y una hoja base con `:where()` (no pisa el diseño original).

## Seguridad
- La vista previa usa `sandbox="allow-scripts allow-forms"` sin `allow-same-origin`: el HTML pegado no puede leer los datos de la app.
- Límite de 300 000 caracteres; la clave de Gemini solo vive en el servidor (`.env`).

## Pruebas realizadas
HTML mal diseñado (0 → 83/100 solo con reglas), HTML correcto (100/100), fragmento sin `<html>`, texto vacío y no-HTML, Gemini simulado con 503 intermitente (éxito en el 2.º intento) y 503 persistente (queda la versión por reglas).
