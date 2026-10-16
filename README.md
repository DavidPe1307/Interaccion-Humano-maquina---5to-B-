# Interaccion-Humano-maquina---5to-B-
Repositorio orientado a la materia de HCI de la carrera de Software de la Facultad de Ingeniería en Sistemas Electrónica e Industrial. 

## Finalidad:
Compartir el desarrollo de actividades, practicas o talleres que se realicen dentro del primer parcial de la materia.

## Integrantes de grupo:
* Sheyla Pacha
* Martin Palacios
* David Pérez
---


## MD - Taller G1
# 🛒 Emoción y experiencia de usuario – SuperOfertas Ecuador (Paso 4 «Mapa»)

Taller de **Interacción Humano–Computador** en el que se evalúa, con usuarios reales, el impacto emocional de la pantalla de confirmación de dirección (paso 4 de 5 del checkout) de una tienda en línea ficticia, y se propone un rediseño ético y centrado en la persona.

---

## 📋 Datos generales

| | |
|---|---|
| **Universidad** | Universidad Técnica de Ambato – FISEI |
| **Carrera** | Software |
| **Ciclo académico** | Agosto – Diciembre 2026 |
| **Nivel y paralelo** | 5.º «B» |
| **Asignatura** | Interacción Humano–Computador |
| **Docente** | Ing. MSc. Jose Rubén Caiza Caizabuano |
| **Unidad de organización curricular** | Profesional |
| **Tema** | Emoción y experiencia de usuario |
| **Caso de estudio** | SuperOfertas Ecuador – Paso 4 «Mapa» (checkout) |

### 👥 Integrantes

- Pacha Lucintuña Sheyla Eliana
- Palacios Vaca Martín Sebastián
- Pérez Alvarez David Alexander

### 🔗 Enlaces
- **Figma (antes y después):** [Antes_Despues_TallerG2.1]([https://www.figma.com/design/TMkIheo9og3matLZZSO79s/Antes_Despues_TallerG2.1?node-id=0-1&t=mFUsHinajleesNB3-1](https://www.figma.com/design/TMkIheo9og3matLZZSO79s/Antes_Despues_TallerG2.1?node-id=0-1&t=mFUsHinajleesNB3-1 )
- **Repositorio:** [Interaccion-Humano-maquina---5to-B-](https://github.com/DavidPe1307/Interaccion-Humano-maquina---5to-B-/tree/2-Parcial)

---

## 🎯 Objetivo

Identificar cómo los elementos de diseño del prototipo original (urgencia falsa, jerarquía engañosa de botones y mapa ambiguo) afectan la emoción del usuario en cinco momentos de interacción, y verificar si un rediseño sin presión artificial mejora esa experiencia.

---

## 🖥️ Prototipo original

La pantalla corresponde al paso 4 de 5 del proceso de compra: **Carrito → Domicilio → Quién recibe → Mapa → Pagar**.

Problemas observados:

- Fondo amarillo saturado, banner rojo «¡OFERTA ÚNICA!» con errores ortográficos y cronómetro «TERMINA EN 09:59».
- Barra de pasos con estilos inconsistentes; el paso activo solo se distingue por un recuadro verde.
- Mapa con un pin rojo y un marcador azul «123» en lugares distintos (ambigüedad sobre la ubicación real) y controles +/− diminutos.
- Mensaje en rojo «¡¡No pierdas la Ofertta!!» que genera presión.
- Botón «Guardar dirección» gris y casi deshabilitado frente a un enorme botón verde «OMITIR »».
- Enlaces «ayuda??» y «Volver a quien recibe» pequeños y de bajo contraste.

### Cinco momentos de interacción

| # | Fase | Momento |
|---|------|---------|
| 1 | Antes | Llegada a la pantalla |
| 2 | Durante | Lectura del mapa y la dirección |
| 3 | Durante | Presión del temporizador y mensajes de urgencia |
| 4 | Durante | Decisión: Guardar vs. Omitir |
| 5 | Después | Avance al pago / posible error de entrega |

---

## 🧪 Evaluación con usuarios reales

### Participantes

| Usuario | Edad | Experiencia en compras en línea | Fecha de la prueba |
|---------|------|----------------------------------|--------------------|
| U1 | 20-25 años | Media: compra una vez al mes | 15/10/2026 |
| U2 | 35-45 años | Baja: 2 o 3 compras al año | 16/10/2026 |
| U3 | 25-35 años | Alta: varias compras al mes | 15/10/2026 |

### Protocolo (se aplica igual en la prueba inicial y en la de verificación)

1. Consentimiento verbal y explicación: se evalúa la interfaz, no a la persona.
2. Tarea: *«Imagina que compras un producto y debes confirmar que tu dirección de entrega es correcta, luego continuar al pago»*, pensando en voz alta.
3. Observación y registro de expresiones, pausas, clics erróneos, comentarios y tiempo hasta decidir.
4. En cada uno de los 5 momentos, el usuario marca su emoción en la escala de **−2 a +2** (−2 muy negativa, 0 neutra, +2 muy positiva) y la nombra.
5. Preguntas finales: ¿qué fue lo más molesto?, ¿confiarías en este sitio para comprar?, ¿qué cambiarías?
6. Evidencia: fotos o capturas (con permiso), hoja de observación y audio opcional.

### Resultados del prototipo original (valor / emoción)

| Momento | U1 | U2 | U3 | Promedio |
|---------|----|----|----|----------|
| 1. Llegada | −1 / Desconfianza | −1 / Agobio | −1 / Desconfianza | **−1.0** |
| 2. Lectura mapa/dirección | −1 / Confusión | −2 / Frustración | −1 / Confusión | **−1.3** |
| 3. Temporizador y urgencia | −1 / Presión | −2 / Ansiedad | 0 / Indiferencia | **−1.0** |
| 4. Guardar vs. Omitir | −2 / Sensación de manipulación | −1 / Duda | −2 / Molestia | **−1.7** |
| 5. Avance al pago | −1 / Inseguridad | −2 / Miedo a equivocarse | −1 / Inseguridad | **−1.3** |
| **Promedio general** | | | | **−1.3** |

### Curva emocional


> **Interpretación:** el punto más bajo está en el momento 4, «Guardar vs. Omitir» (promedio −1.7), donde U1 y U3 reportaron manipulación y molestia por la jerarquía engañosa de los botones. Los cinco momentos se mantienen en zona negativa. U2, con menos experiencia en compras en línea, fue el más afectado, sobre todo por el temporizador.

---

## 🧩 Matriz UX: momento – emoción – mejora

| Momento | Emoción observada | Propuesta de mejora |
|---------|-------------------|---------------------|
| 1. Llegada | Agobio y desconfianza | Fondo neutro, quitar banner de «oferta única», corregir textos, jerarquía visual clara |
| 2. Lectura de mapa | Confusión y frustración | Un único pin arrastrable, dirección resaltada sobre el mapa, controles de zoom grandes y con buen contraste |
| 3. Temporizador y urgencia | Ansiedad y presión (indiferencia en usuarios con experiencia) | Eliminar el contador falso y el mensaje de urgencia |
| 4. Guardar vs. Omitir | Duda y sensación de manipulación | Botón principal «Confirmar dirección»; «Omitir» como enlace secundario con aviso de consecuencias |
| 5. Avance al pago | Inseguridad y miedo a equivocarse | Resumen de dirección confirmada antes de pagar, con opción de editar y confirmación visual de éxito |

### Heurísticas y patrones incumplidos

- **Nielsen:** visibilidad del estado del sistema, consistencia y estándares, prevención de errores, estética y diseño minimalista, ayuda y documentación.
- **Patrones oscuros (dark patterns):** urgencia falsa (temporizador), culpabilización/miedo a perder (mensaje rojo) y jerarquía engañosa de botones (*confirmshaming* visual).
- **Diseño emocional (Norman):** nivel visceral negativo (colores agresivos), conductual (uso difícil) y reflexivo (baja confianza en la marca).

---

## 🎨 Rediseño en Figma

Decisiones principales:

| Aspecto | Decisión |
|---------|----------|
| **Color y tipografía** | Fondo blanco/gris claro, un único color de acento para la acción principal, tipografía sans-serif con jerarquía de tamaños |
| **Barra de pasos** | Estilo uniforme, paso actual en color de acento, pasos completados con ícono de verificación |
| **Mapa** | Un solo pin arrastrable, tarjeta de dirección con campos editables y zoom accesible |
| **Acciones** | «Confirmar dirección» como botón principal; «Volver» secundario visible; «Omitir» como enlace de texto con advertencia |
| **Sin presión artificial** | Se eliminan banner, cronómetro y mensajes de urgencia |
| **Accesibilidad** | Contraste mínimo 4.5:1, objetivos táctiles de al menos 44 px y textos sin errores |


## ✅ Verificación del rediseño

> ⚠️ **Los valores «esperado» son una hipótesis previa a la prueba**, no resultados medidos. Se contrastarán con la prueba de usuario real sobre el prototipo interactivo de Figma, repitiendo el protocolo descrito arriba.

| Momento | U1 antes → esperado | U2 antes → esperado | U3 antes → esperado | Promedio antes → esperado |
|---------|---------------------|---------------------|---------------------|---------------------------|
| 1. Llegada | −1 → +1 | −1 → 0 | −1 → +1 | −1.0 → +0.7 |
| 2. Lectura mapa/dirección | −1 → +1 | −2 → +1 | −1 → +2 | −1.3 → +1.3 |
| 3. Presión/urgencia | −1 → 0 | −2 → +1 | 0 → 0 | −1.0 → +0.3 |
| 4. Confirmar dirección | −2 → +2 | −1 → +1 | −2 → +2 | −1.7 → +1.7 |
| 5. Avance al pago | −1 → +1 | −2 → 0 | −1 → +1 | −1.3 → +0.7 |
| **Promedio general** | | | | **−1.3 → +0.9** |

![Curva emocional: antes vs. esperado](evidencias/curva-emocional/curva_emocional_esperada.png)

**Métricas complementarias previstas:** tiempo para completar la tarea, número de errores, tasa de éxito y satisfacción (1–5).

---

## 📌 Conclusiones

1. **Hallazgo principal:** el momento más negativo fue «Guardar vs. Omitir» (−1.7), por la sensación de manipulación y la molestia que generó el botón «OMITIR» frente a un «Guardar dirección» casi deshabilitado.
2. **Causa de diseño:** la jerarquía engañosa de botones, la urgencia falsa y el mapa ambiguo, lo que coincide con las heurísticas de Nielsen incumplidas y los patrones oscuros identificados. La experiencia previa influyó: U2 fue el más afectado (−1.6), frente a U1 (−1.2) y U3 (−1.0).

3. **Limitaciones:** muestra de solo 3 usuarios; resultados indicativos, no estadísticos. La valoración emocional es subjetiva.
4. **Aprendizaje:** el diseño ético y la reducción de presión artificial mejoran la confianza y la experiencia emocional del usuario.

---



## 📚 Referencias

- Nielsen, J. (1994). *10 Usability Heuristics for User Interface Design*.
- Norman, D. (2004). *Emotional Design*.
- Brignull, H. *Deceptive Patterns* — [deceptive.design](https://www.deceptive.design).
