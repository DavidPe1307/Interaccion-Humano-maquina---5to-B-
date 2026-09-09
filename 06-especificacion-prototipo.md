# Actividad 6: Especificación del prototipo

## 6.1 Herramienta y alcance

El prototipo se construyó en **Figma** con fidelidad media (wireframes con color, tipografía y estados definidos, sin ser un diseño final pulido), suficiente para validar flujo, comportamiento y accesibilidad sin necesidad de programar el sistema.

**Enlace navegable del prototipo:**
https://www.figma.com/make/fXMgq03DLRRRlQcm3GB49S/Gesti%C3%B3n-de-citas-fisioterapia?t=NTS7aReLz8424VBt-1

*(Recuerden dar permisos de visualización pública o "cualquiera con el enlace puede ver" antes de entregar, para que el docente pueda acceder sin necesidad de una cuenta de Figma con permisos explícitos.)*

## 6.2 Pantallas del prototipo

El prototipo contempla, como mínimo, las siguientes ocho pantallas, todas enlazadas mediante navegación funcional real (no capturas estáticas):

### 1. Inicio de gestión de citas
Pantalla principal del paciente con dos accesos claros: "Nueva cita" y "Mis citas". Muestra un resumen breve si el paciente ya tiene una cita próxima confirmada (aplicando la metáfora del semáforo desde el inicio).

### 2. Consulta de disponibilidad
Vista de calendario semanal (metáfora de agenda física) filtrable por fisioterapeuta. Las casillas libres se muestran resaltadas y clicables; las ocupadas, bloqueadas visualmente. Incluye navegación entre semanas (adelante/atrás) sin perder el fisioterapeuta seleccionado.

### 3. Selección de fisioterapeuta
Listado de los cinco fisioterapeutas del centro, cada uno con nombre, especialidad/enfoque y un indicador de disponibilidad general (ej. "Disponible esta semana" / "Agenda llena"). Al seleccionar uno, se filtra automáticamente la vista de disponibilidad (pantalla 2).

### 4. Registro de datos del paciente
Formulario con los campos mínimos: nombre completo, motivo de consulta, teléfono de contacto y, opcionalmente, si es paciente nuevo o recurrente. Aplica validación en tiempo real (campos obligatorios resaltados en rojo si se dejan vacíos al intentar avanzar).

### 5. Resumen y confirmación de la cita
Pantalla de revisión final que muestra fisioterapeuta, fecha, hora y datos del paciente antes de confirmar, con opción de "Editar" que regresa a la pantalla correspondiente sin perder el resto de los datos ya ingresados (parte del comportamiento de la ruta de pasos).

### 6. Detalle de una cita existente
Vista de "Mis citas" con fecha, hora, fisioterapeuta asignado y el indicador de estado tipo semáforo (confirmada/pendiente/cancelada). Desde aquí se accede a las acciones de "Reagendar" y "Cancelar".

### 7. Reagendamiento
Flujo que parte del detalle de la cita (pantalla 6) y reutiliza la vista de consulta de disponibilidad (pantalla 2) para elegir un nuevo horario, mostrando en todo momento cuál era la cita original que se está modificando.

### 8. Confirmación de cancelación
Modal de verificación ("¿Seguro que deseas cancelar tu cita del [fecha] con [fisioterapeuta]?") con dos botones claramente diferenciados: "Sí, cancelar" (rojo) y "No, mantener cita" (neutro), evitando cancelaciones accidentales.

## 6.3 Comportamientos evidenciados en el prototipo

| Requisito de la prueba | Cómo se evidencia en el prototipo |
|---|---|
| Navegación hacia adelante y atrás sin pérdida de información | Los botones "Atrás" en cada paso del flujo de registro regresan a la pantalla anterior conservando los datos ya ingresados en los campos. |
| Retroalimentación inmediata y estado visible de la cita | El indicador de semáforo aparece en la pantalla de inicio, en "Mis citas" y en el detalle de cada cita, siempre con color + texto. |
| Prevención de citas duplicadas y mensajes de error comprensibles | Al intentar seleccionar una casilla ya ocupada, el sistema la muestra bloqueada y, si dos usuarios intentan tomarla casi simultáneamente, se despliega el mensaje "Este horario ya no está disponible, elige otro" en lenguaje natural. |
| Confirmación antes de cancelar o reemplazar un horario | Modal de doble confirmación (pantalla 8) antes de ejecutar cualquier cancelación o reemplazo de horario. |
| Estados de carga, éxito, error y recuperación | Se incluyen variantes de pantalla para: carga (spinner al consultar disponibilidad), éxito (check animado al confirmar), error (mensaje en rojo si falla el registro) y recuperación (botón "Reintentar" si la conexión falla). |
| Contraste, etiquetas legibles y operación mediante teclado | Se usó una paleta con contraste mínimo AA (texto oscuro sobre fondos claros y viceversa), etiquetas de texto visibles en todos los botones e íconos, y se definió el orden de tabulación (tab order) para que los formularios sean operables sin mouse. |

## 6.4 Notas de accesibilidad aplicadas

- Ningún estado se comunica solo por color: siempre hay texto o ícono de apoyo (ej. el semáforo incluye la palabra "Confirmada", "Pendiente", etc.).
- Los botones tienen un tamaño mínimo táctil adecuado para uso en dispositivos móviles, pensando en pacientes que agendarán desde su celular.
- Los mensajes de error se redactan en lenguaje natural y orientado a la acción (ej. "Este horario ya no está disponible, elige otro" en lugar de un código de error técnico).

## 6.5 Corrección: confirmación explícita en reagendamiento

Se identificó que el enunciado exige confirmación tanto al **cancelar** como al **reemplazar** un horario, y el prototipo inicial solo contemplaba el modal de confirmación para la cancelación (pantalla 8). Se corrige lo siguiente:

- Se agrega un **modal de confirmación explícito también en el flujo de Reagendamiento** (pantalla 7), que se despliega justo antes de reemplazar el horario original por el nuevo seleccionado: "¿Confirmas mover tu cita del [fecha/hora original] al [fecha/hora nueva] con [fisioterapeuta]?", con botones "Sí, reagendar" y "No, mantener horario actual".
- Este modal sigue el mismo patrón visual y de interacción que el modal de cancelación, manteniendo la consistencia definida en la Actividad 5.

## 6.6 Nota de verificación sobre accesibilidad por teclado

La afirmación de que el prototipo "permite operación mediante teclado" se valida directamente en el **modo Presentar de Figma**, navegando cada pantalla únicamente con la tecla Tab (para avanzar entre elementos) y Enter/Espacio (para activar botones), verificando que el orden de tabulación siga una secuencia lógica (de arriba hacia abajo, de izquierda a derecha) y que el elemento con foco sea visualmente identificable. Se deja constancia de que Figma no siempre replica con exactitud el comportamiento de tabulación de un navegador real, por lo que esta verificación se considera una aproximación de diseño y no una prueba de accesibilidad definitiva; una implementación real del sistema requeriría pruebas adicionales con lectores de pantalla y herramientas de auditoría (ej. Lighthouse, axe).
