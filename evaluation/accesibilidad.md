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
| Operable | 2.1.1 Teclado | Todos los controles son `button`, `a`, `input`, `select`; atajo Alt+Mayús+N para «Nueva prueba» | Cumple (recorrido completo con teclado) |
| Operable | 2.4.1 Saltar bloques | Enlace «Saltar al contenido» | Cumple |
| Operable | 2.4.7 Foco visible | Contorno de 3 px #5B4BD5 | Cumple |
| Operable | 2.5.8 Tamaño del objetivo | Alto mínimo 44 px en botones, menú y campos | Cumple |
| Comprensible | 3.3.1 / 3.3.3 Errores y sugerencias | Mensaje bajo el campo con qué falta y cómo corregirlo; botón Guardar deshabilitado hasta completar lo obligatorio | Cumple |
| Comprensible | 3.3.2 Etiquetas | Todos los campos con `<label>`; ayuda con `aria-describedby` | Cumple |
| Robusto | 4.1.3 Mensajes de estado | Estados de carga y confirmaciones en `role="status"`; errores en `role="alert"` | Cumple |

## 4. WAVE y teclado — versión final (01/12/2026)

| Pantalla | Errores | Errores de contraste | Alertas |
|---|---|---|---|
| Dashboard | 0 | 0 | 2 |
| Registrar prueba | 0 | 0 | 1 |
| SUS y comparación | 0 | 0 | 3 |
| Hallazgos y trazabilidad | 0 | 0 | 2 |
| Asistente IA | 0 | 0 | 1 |
| Interfaz mejorada | 0 | 0 | 4 |
| Product Backlog | 0 | 0 | 1 |
| Tablero SCRUM | 0 | 0 | 2 |
| **Total** | **0** | **0** | **16** |

Las alertas no son errores: WAVE las marca para revisión manual.

**Navegación solo con teclado:** se completaron todas las tareas. En el Tablero SCRUM las tarjetas se mueven con los botones «Mover a…»; para editar criterios hay que abrir el desplegable con Enter (relacionado con F-01).

**Comparación:** la versión inicial tenía 1 error de contraste (P-01, 2,44:1) y campos sin nombre accesible (P-04); la versión final tiene 0 errores y 0 errores de contraste en las 8 pantallas.
