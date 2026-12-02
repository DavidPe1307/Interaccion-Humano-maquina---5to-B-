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
| Perceptible | 1.4.3 Contraste | Texto #1B1F2A sobre fondo #F4F5FA = 15,1:1; botón primario blanco sobre #4338CA = 7,9:1; texto secundario #475069 = 8,0:1; error #B42318 = 6,6:1; insignias de éxito 5,8:1, error 5,6:1 y aviso 7,1:1; bordes de controles #6B7490 = 4,6:1 (WCAG 1.4.11 pide 3:1). En modo oscuro, texto 16,3:1 y botón 9,2:1 | Cumple (medido) |
| Perceptible | 1.4.1 Uso del color | Severidad y resultado con color + icono + texto (✓ Éxito, ✕ Fracaso, ▲ Menor…) | Cumple |
| Perceptible | 1.4.10 Reflujo | Diseño adaptable: menú lateral en escritorio, barra inferior con «Más» en móvil (390 px) | Cumple (captura responsive) |
| Operable | 2.1.1 Teclado | Todos los controles son `button`, `a`, `input`, `select`; atajo Alt+Mayús+N para «Nueva prueba» | Cumple (recorrido completo con teclado) |
| Operable | 2.4.1 Saltar bloques | Enlace «Saltar al contenido» | Cumple |
| Operable | 2.4.7 Foco visible | `:focus-visible` con contorno de 3 px del color primario y separación de 3 px | Cumple |
| Operable | 2.5.8 Tamaño del objetivo | Variable `--tap: 48px`: botones, menú y campos de 44-48 px de alto (comprobado en E2E-13) | Cumple |
| Comprensible | 3.3.1 / 3.3.3 Errores y sugerencias | Mensaje bajo el campo con qué falta y cómo corregirlo, asociado con `aria-describedby` y `aria-invalid`; botón Guardar deshabilitado hasta completar lo obligatorio | Cumple |
| Comprensible | 3.3.2 Etiquetas | Todos los campos con `<label>`; ayuda con `aria-describedby` | Cumple |
| Robusto | 4.1.3 Mensajes de estado | Estados de carga y guardado en `role="status"`/`aria-live="polite"`; errores generales en `role="alert"` | Cumple |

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

## 5. Revisión automática con axe-core (02/12/2026)

Complementa a WAVE y al recorrido con teclado. Se ejecutó axe-core 4.14.1 en Chromium sobre las 8 pantallas, en modo claro y oscuro, con las reglas WCAG 2.0, 2.1 y 2.2 de niveles A y AA (datos de la revalidación cargados).

- **Primera ejecución:** 1 problema que WAVE no detecta. En el Asistente IA, los botones «Descartar historia» tenían como nombre accesible «Descartar HU-01», que no contiene el texto visible (WCAG 2.5.3 Etiqueta en el nombre, nivel A; 9 botones). Quien usa control por voz no podía activarlos diciendo lo que ve. Se registró como **F-05** (severidad 1).
- **Corrección:** `aria-label="Descartar historia HU-n"` en `public/index.html`.
- **Segunda ejecución:** 0 violaciones en las 16 combinaciones (8 pantallas × 2 modos). `npm test` (42) y las 13 pruebas E2E siguen aprobadas.

| Pantalla | Reglas aprobadas | Violaciones (claro) | Violaciones (oscuro) |
|---|---|---|---|
| Dashboard | 27 | 0 | 0 |
| Registrar prueba | 26 | 0 | 0 |
| SUS y comparación | 28 | 0 | 0 |
| Hallazgos y trazabilidad | 29 | 0 | 0 |
| Asistente IA | 26 | 0 | 0 |
| Interfaz mejorada | 25 | 0 | 0 |
| Product Backlog | 24 | 0 | 0 |
| Tablero SCRUM | 25 | 0 | 0 |

Salida completa en `evidence/pruebas/resultado-axe.txt`.
