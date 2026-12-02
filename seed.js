// Datos de línea base: diagnóstico real de la versión inicial (Sprint 1).
// Fuente: docs/diagnostico/Diagnostico_Matriz_de_Problemas_S1.xlsx. Participantes anonimizados.
const R = (n, p, t, d, s, e, r, q, c) => ({ id: 'E' + String(n).padStart(3, '0'), nombre: 'Diagnóstico versión inicial', participante: p,
  codigoTarea: t, tarea: d, tiempo: s, errores: e, resultado: r, satisfaccion: q, notas: c, fase: 'inicial', fecha: 'Sprint 1', origen: 'diagnostico' });
const T1 = 'Generar historias a partir de 3 observaciones', T2 = 'Editar título y un criterio de aceptación', T3 = 'Descargar el resultado en Markdown';
const H = (id, pantalla, titulo, heuristica, severidad, tarea, recomendacion, historia) =>
  ({ id, pantalla, titulo, heuristica, severidad, tarea, recomendacion, historia, mejora: '', validacion: '', estado: 'Pendiente', origen: 'diagnostico' });

exports.seed = () => ({
  evaluaciones: [
    R(1, 'P-01', 'T1', T1, 85, 0, 'Éxito', 4, '“Fue rápido, solo pegué las frases y salió.”'),
    R(2, 'P-01', 'T2', T2, 40, 0, 'Éxito', 5, '“Editar fue sencillo, parecía un Word.”'),
    R(3, 'P-01', 'T3', T3, 30, 0, 'Éxito', 5, '“Descargué el archivo sin problema.”'),
    R(4, 'P-02', 'T1', T1, 120, 1, 'Éxito', 3, '“No estaba seguro si debía dar Enter, pero funcionó.”'),
    R(5, 'P-02', 'T2', T2, 70, 0, 'Éxito', 4, '“Me gustó que se pueda editar directo en la tarjeta.”'),
    R(6, 'P-02', 'T3', T3, 55, 0, 'Éxito', 4, '“El botón de descargar estaba un poco escondido.”'),
    R(7, 'P-03', 'T1', T1, 150, 2, 'Fracaso', 2, '“No entendí que debía pegar varias líneas, pedí ayuda.”'),
    R(8, 'P-03', 'T2', T2, 90, 1, 'Éxito', 3, '“Me confundí al editar, pero logré cambiar el título.”'),
    R(9, 'P-03', 'T3', T3, 65, 0, 'Éxito', 4, '“El archivo se descargó bien, aunque no sabía el formato.”')
  ],
  hallazgos: [
    H('P-01', 'Pantalla principal', 'Contraste insuficiente en el botón principal: texto blanco sobre #A599FF, ratio 2,44:1 (falla WCAG AA).', 'H8', 3, 'T1', 'Oscurecer el fondo del botón hasta superar 4,5:1.', 'Como usuario con baja visión quiero botones con buen contraste para leer la acción principal.'),
    H('P-02', 'Pantalla principal', 'El estado de carga es solo texto, sin indicador de progreso.', 'H1', 2, 'T1', 'Agregar un indicador visual (spinner) junto al mensaje.', 'Como investigador quiero ver el progreso del análisis para saber que el sistema está trabajando.'),
    H('P-03', 'Resultados', 'La severidad se muestra sin explicar la escala y todas tienen el mismo color.', 'H10', 2, 'T1', 'Explicar la escala 0-4 y diferenciar severidad con color, icono y texto.', 'Como investigador quiero entender la escala de severidad para priorizar correctamente.'),
    H('P-04', 'Resultados', 'Los campos editables apenas se distinguen y no exponen nombre ni rol accesible.', 'H6', 2, 'T2', 'Dar etiqueta, rol y un indicador visual claro de campo editable.', 'Como investigador quiero identificar qué campos puedo editar para corregir la historia sin dudas.'),
    H('P-05', 'Resultados', 'No hay controles para agregar o quitar criterios ni para descartar una historia.', 'H3', 2, 'T2', 'Añadir controles para agregar, quitar y descartar.', 'Como investigador quiero agregar o quitar criterios y descartar historias para ajustar el borrador.'),
    H('P-06', 'Resultados', 'La clasificación por heurística es inconsistente y la severidad 4/4 no se justifica.', 'H2', 2, 'T1', 'Mostrar el criterio de severidad y permitir cambiar la heurística asignada.', 'Como investigador quiero corregir la heurística y ver por qué se asignó una severidad.'),
    H('P-07', 'Resultados', 'Botones de exportación con jerga técnica, poco visibles y sin opción de PDF.', 'H2', 2, 'T3', 'Renombrar (p. ej. «Descargar para GitHub») y sumar exportación a PDF.', 'Como investigador quiero exportar en formatos conocidos para compartir los resultados.'),
    H('P-08', 'Pantalla principal', 'Falta una guía visible para redactar observaciones: 1 de 3 fracasó en T1 y otro dudó si dar Enter.', 'H10', 3, 'T1', 'Agregar un texto de ayuda permanente («una observación por línea») con un ejemplo visible.', 'Como usuario nuevo quiero ver cómo redactar observaciones para obtener mejores resultados.'),
    H('P-09', 'Pantalla principal', 'El mensaje de error tiene contraste bajo y aparece lejos del campo.', 'H9', 2, 'T1', 'Aumentar el contraste y mostrar el error debajo del campo.', 'Como usuario quiero ver el error junto al campo con buen contraste para corregirlo rápido.')
  ],
  backlog: [],
  sus: []
});
