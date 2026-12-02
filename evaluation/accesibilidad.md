# Evaluación de accesibilidad (WCAG 2.2 AA · principios POUR)

## 1. Versión inicial (Sprint 1)
| Criterio | Resultado | Evidencia |
|---|---|---|
| 1.4.3 Contraste mínimo | **Falla**: botón «Generar historias» 2,44:1 | WAVE, pestaña Contrast (P-01) |
| 4.1.2 Nombre, función, valor | **Falla**: campos editables sin nombre ni rol | WAVE, Order (P-04) |
| 3.3.1 Identificación de errores | Parcial: mensaje claro pero de bajo contraste y lejos del campo | P-09 |

## 2. Vista funcional (Sprint 2)
WAVE en Dashboard y Registrar prueba: **0 errores, 0 errores de contraste, 11 alertas** (enlaces de menú con `#`), AIM Score 9,9. Detalle: `docs/diseno/Verificacion_Vista_Funcional_vs_Guia_de_Estilo.xlsx`.

## 3. Versión 2.0 — revisión de código y contraste medido

| Principio | Criterio WCAG | Cómo se cumple | Estado |
|---|---|---|---|
| Perceptible | 1.4.3 Contraste | Texto principal #22262E sobre blanco; botón primario blanco sobre #5B4BD5 = 6,15:1; texto secundario #667085 = 4,97:1; error #C0392B = 5,44:1 | Cumple (medido) |
| Perceptible | 1.4.1 Uso del color | Severidad y resultado con color + icono + texto (✓ Éxito, ✕ Fracaso, ▲ Menor…) | Cumple |
| Perceptible | 1.4.10 Reflujo | Diseño adaptable: menú lateral en escritorio, barra inferior con «Más» en móvil (390 px) | Cumple (captura responsive) |
| Operable | 2.1.1 Teclado | Todos los controles son `button`, `a`, `input`, `select`; atajo Alt+Mayús+N para «Nueva prueba» | [verificar recorrido completo] |
| Operable | 2.4.1 Saltar bloques | Enlace «Saltar al contenido» | Cumple |
| Operable | 2.4.7 Foco visible | Contorno de 3 px #5B4BD5 | Cumple |
| Operable | 2.5.8 Tamaño del objetivo | Alto mínimo 44 px en botones, menú y campos | Cumple |
| Comprensible | 3.3.1 / 3.3.3 Errores y sugerencias | Mensaje bajo el campo con qué falta y cómo corregirlo; botón Guardar deshabilitado hasta completar lo obligatorio | Cumple |
| Comprensible | 3.3.2 Etiquetas | Todos los campos con `<label>`; ayuda con `aria-describedby` | Cumple |
| Robusto | 4.1.3 Mensajes de estado | Estados de carga y confirmaciones en `role="status"`; errores en `role="alert"` | Cumple |

## 4. WAVE y teclado — versión final
> Completar con capturas guardadas en `evidence/capturas/` (nombre: `wave_<pantalla>.png`).

| Pantalla | Errores | Errores de contraste | Alertas | AIM | Teclado OK | Captura |
|---|---|---|---|---|---|---|
| Dashboard | | | | | | |
| Registrar prueba | | | | | | |
| SUS y comparación | | | | | | |
| Hallazgos y trazabilidad | | | | | | |
| Asistente IA | | | | | | |
| Interfaz mejorada | | | | | | |
| Product Backlog | | | | | | |
| Tablero SCRUM | | | | | | |
