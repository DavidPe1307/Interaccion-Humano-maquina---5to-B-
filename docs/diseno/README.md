# Diseño UX/UI

| Archivo | Contenido |
|---|---|
| `01_Wireframes_LoFi.svg` | Wireframes de baja fidelidad de las pantallas principales |
| `02_User_Flow.svg` | User flow de las 3 tareas críticas (generar, editar, exportar) |
| `04_Sitemap.png` (`.dot`) | Mapa del sitio de la versión 2.0: 8 módulos en 3 grupos |
| `05_Curva_emocional.png` | Satisfacción por tarea inicial vs. final con los puntos de dolor citados por los participantes |
| `03_Guia_de_Estilo.svg` | Mini guía de estilo: paleta, tipografía, estados (normal, foco, error, cargando, vacío, deshabilitado) |
| `Verificacion_Vista_Funcional_vs_Guia_de_Estilo.xlsx` | Comparación de la vista funcional con la guía (96 % de cumplimiento) y WAVE del Sprint 2 |
| `interfaz-mejorada.md` | Diseño del módulo «Interfaz mejorada» |
| Prototipo navegable | Figma: https://www.figma.com/make/44QMAGtvYyb9djOGZS9qJj/Usability-Test-Dashboard-2.0 |

## Decisiones de diseño (IHC)
- **Ley de Hick:** 8 módulos agrupados en 3 categorías (Medir, Mejorar, Gestionar); en móvil, 4 destinos + «Más».
- **Gestalt (proximidad, semejanza, región común):** tarjetas para cada métrica e historia; misma insignia (color + icono + texto) para severidad y resultado.
- **Divulgación progresiva:** en cada historia, tareas y criterios van en un bloque plegable.
- **Metáforas:** tablero Kanban con columnas como «tablas de tareas» físicas; iconos de descarga (⤓) y ✦ para la IA.
- **Ley de Fitts:** objetivos táctiles de 48 px (`--tap: 48px`) y acción principal «＋ Nueva prueba» siempre visible.
- **Feedback (H1):** mensajes en `role="status"`, indicador de carga, confirmaciones tipo *toast* y opción de deshacer.
