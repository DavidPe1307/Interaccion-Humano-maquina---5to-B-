/* ── Usability Test Dashboard 2.0 — App ─────────────────────── */
/* globals Chart */
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const MODS = [
  ['dashboard',     'Dashboard'],
  ['registrar',     'Registrar prueba'],
  ['observaciones', 'Observaciones'],
  ['backlog',       'Product Backlog'],
  ['tablero',       'Tablero SCRUM']
];
const PRONTO = {};

const HEURISTICAS = [
  'Visibilidad del estado del sistema',
  'Coincidencia entre el sistema y el mundo real',
  'Control y libertad del usuario',
  'Consistencia y estándares',
  'Prevención de errores',
  'Reconocimiento antes que recuerdo',
  'Flexibilidad y eficiencia de uso',
  'Diseño estético y minimalista',
  'Ayuda al usuario a reconocer y recuperarse de errores',
  'Ayuda y documentación'
];

const SEVERIDADES = [
  { n: 0, label: 'No es un problema', color: '#2E7D32' },
  { n: 1, label: 'Cosmético',         color: '#F57F17' },
  { n: 2, label: 'Menor',             color: '#E65100' },
  { n: 3, label: 'Mayor',             color: '#BF360C' },
  { n: 4, label: 'Catastrófico',      color: '#B71C1C' }
];

let evals = [], hallazgos = [], flash = '';
let filtro = { q: '', res: '' };
let filtroH = { categoria: '', severidad: '' };
let chartBarras = null, chartDona = null;

/* ── Tooltip accesible ───────────────────────────────────────── */
let tipN = 0;
function tooltip(texto) {
  const id = 'tip' + (++tipN);
  return `<span class="tooltip-wrap"><button type="button" class="tooltip-btn" aria-label="Más información" aria-describedby="${id}">?</button><span class="tooltip-content" role="tooltip" id="${id}">${esc(texto)}</span></span>`;
}
// Los tooltips se pueden cerrar con Escape (WCAG 1.4.13)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.activeElement && document.activeElement.classList.contains('tooltip-btn')) document.activeElement.blur();
});

/* ── Badges ───────────────────────────────────────────────────── */
const badge = r => `<span class="badge b-${{ 'Éxito': 'ok', 'Fracaso': 'bad', 'Parcial': 'mid' }[r]}">${{ 'Éxito': '✓', 'Fracaso': '✕', 'Parcial': '◐' }[r]} ${r}</span>`;
const badgeSev = s => `<span class="badge b-sev${s}">${s} — ${SEVERIDADES[s].label}</span>`;

/* ══════════════════════════════════════════════════════════════ *
 *  DASHBOARD                                                     *
 * ══════════════════════════════════════════════════════════════ */
const FILAS = () => evals.filter(e =>
  (!filtro.res || e.resultado === filtro.res) &&
  (!filtro.q || (e.nombre + ' ' + e.participante).toLowerCase().includes(filtro.q.toLowerCase()))
);

function tabla() {
  if (!evals.length) return '<div class="vacio">Aún no hay evaluaciones. Crea la primera.<br><br><a class="btn" href="#registrar">Registrar prueba</a></div>';
  const fs = FILAS();
  if (!fs.length) return '<div class="vacio">No hay evaluaciones con ese filtro.</div>';
  return `<table><thead><tr><th>ID</th><th>Prueba</th><th>Resultado</th><th>Fecha</th><th>Tiempo (s)</th><th>Satisf.</th><th>Versión</th><th>Acciones</th></tr></thead><tbody>` +
    [...fs].reverse().map(e => `<tr><td>${e.id}</td><td>${esc(e.nombre)}<br><span class="help">${esc(e.participante)}</span>
    <details><summary>Ver detalle</summary><p class="help"><b>Tarea:</b> ${esc(e.tarea)}<br><b>Errores:</b> ${e.errores}<br><b>Notas:</b> ${esc(e.notas || '—')}</p></details></td>
    <td>${badge(e.resultado)}</td><td>${e.fecha}</td><td>${e.tiempo}</td><td>${e.satisfaccion}/5</td><td>${esc(e.version || 'inicial')}</td>
    <td class="acc"><a class="btn sm" href="#editar/${e.id}" aria-label="Editar ${e.id}">Editar</a> <button class="sm del" data-id="${e.id}" aria-label="Eliminar ${e.id}">Eliminar</button></td></tr>`).join('') + '</tbody></table>';
}

function renderGraficos(resumen) {
  let html = '<div class="chart-grid">';

  /* ── Barras: problemas por categoría ────────────────────────── */
  const cats = Object.entries(resumen.porCategoria);
  html += '<div class="chart-wrap"><h3>Hallazgos por categoría ' + tooltip('Muestra cuántos hallazgos de usabilidad se encontraron en cada categoría. Las categorías más frecuentes indican áreas prioritarias de mejora.') + '</h3>';
  if (cats.length === 0) {
    html += '<div class="vacio">Aún no hay hallazgos registrados. <a href="#observaciones">Registra el primero</a>.</div>';
  } else {
    html += '<canvas id="chartBarras" role="img" aria-label="Gráfico de barras: hallazgos por categoría"></canvas>';
    html += '<details class="alt-table"><summary>Ver datos en tabla</summary><table><thead><tr><th>Categoría</th><th>Cantidad</th></tr></thead><tbody>';
    cats.forEach(([c, n]) => { html += `<tr><td>${esc(c)}</td><td>${n}</td></tr>`; });
    html += '</tbody></table></details>';
  }
  html += '</div>';

  /* ── Dona: porcentaje de resultados ─────────────────────────── */
  const n = evals.length;
  html += '<div class="chart-wrap"><h3>Resultados de tareas ' + tooltip('Distribución porcentual de los resultados (Éxito, Parcial, Fracaso) de todas las evaluaciones registradas.') + '</h3>';
  if (n === 0) {
    html += '<div class="vacio">Registra evaluaciones para ver la distribución de resultados.</div>';
  } else {
    const exito = evals.filter(e => e.resultado === 'Éxito').length;
    const parcial = evals.filter(e => e.resultado === 'Parcial').length;
    const fracaso = evals.filter(e => e.resultado === 'Fracaso').length;
    html += '<canvas id="chartDona" role="img" aria-label="Gráfico circular: distribución de resultados de tareas"></canvas>';
    html += '<details class="alt-table"><summary>Ver datos en tabla</summary><table><thead><tr><th>Resultado</th><th>Cantidad</th><th>Porcentaje</th></tr></thead><tbody>';
    html += `<tr><td>Éxito</td><td>${exito}</td><td>${n ? Math.round(100 * exito / n) : 0}%</td></tr>`;
    html += `<tr><td>Parcial</td><td>${parcial}</td><td>${n ? Math.round(100 * parcial / n) : 0}%</td></tr>`;
    html += `<tr><td>Fracaso</td><td>${fracaso}</td><td>${n ? Math.round(100 * fracaso / n) : 0}%</td></tr>`;
    html += '</tbody></table></details>';
  }
  html += '</div></div>';

  return html;
}

function crearGraficos(resumen) {
  // Destruir anteriores
  if (chartBarras) { chartBarras.destroy(); chartBarras = null; }
  if (chartDona) { chartDona.destroy(); chartDona = null; }

  const cats = Object.entries(resumen.porCategoria);
  if (cats.length > 0 && typeof Chart !== 'undefined') {
    const ctx = document.getElementById('chartBarras');
    if (ctx) {
      chartBarras = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: cats.map(c => c[0]),
          datasets: [{
            label: 'Hallazgos',
            data: cats.map(c => c[1]),
            backgroundColor: '#5B4BD5',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { ticks: { maxRotation: 45, minRotation: 0 } }
          }
        }
      });
    }
  }

  const n = evals.length;
  if (n > 0 && typeof Chart !== 'undefined') {
    const ctx2 = document.getElementById('chartDona');
    if (ctx2) {
      chartDona = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Éxito', 'Parcial', 'Fracaso'],
          datasets: [{
            data: [
              evals.filter(e => e.resultado === 'Éxito').length,
              evals.filter(e => e.resultado === 'Parcial').length,
              evals.filter(e => e.resultado === 'Fracaso').length
            ],
            backgroundColor: ['#1E7B4F', '#C98A00', '#C0392B']
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }
  }
}

async function dash() {
  evals = await (await fetch('/api/evaluaciones')).json();
  let resumen;
  try { resumen = await (await fetch('/api/hallazgos/resumen')).json(); } catch { resumen = { total: 0, porCategoria: {}, porSeveridad: {} }; }

  const n = evals.length, f = flash; flash = '';
  const ok = n ? Math.round(100 * evals.filter(e => e.resultado === 'Éxito').length / n) + '%' : '—';
  const sat = n ? (evals.reduce((a, e) => a + e.satisfaccion, 0) / n).toFixed(1) : '—';
  const opc = ['', 'Éxito', 'Parcial', 'Fracaso'].map(o => `<option value="${o}"${filtro.res === o ? ' selected' : ''}>${o || 'Todos'}</option>`).join('');

  let html = `<h2>Dashboard de resultados</h2><p class="sub">Resumen de las evaluaciones y hallazgos registrados.</p><p class="ok" role="status">${f}</p>
  <div class="cards">
    <div class="card"><span>Pruebas realizadas</span><b>${n}</b></div>
    <div class="card"><span>Tasa de éxito</span><b>${ok}</b></div>
    <div class="card"><span>Satisfacción promedio (1-5)</span><b>${sat}</b></div>
    <div class="card"><span>Total de hallazgos ${tooltip('Número total de problemas de usabilidad registrados mediante el módulo Observaciones.')}</span><b>${resumen.total}</b></div>
  </div>`;

  /* ── Tarjetas de severidad ──────────────────────────────────── */
  if (resumen.total > 0) {
    html += '<div class="cards">';
    SEVERIDADES.forEach(s => {
      const cnt = resumen.porSeveridad['Severidad ' + s.n] || 0;
      html += `<div class="card"><span>${tooltip('Severidad ' + s.n + ': ' + s.label)} Sev. ${s.n} — ${esc(s.label)}</span><b>${cnt}</b></div>`;
    });
    html += '</div>';
  }

  /* ── Gráficos ──────────────────────────────────────────────── */
  html += renderGraficos(resumen);

  /* ── Tabla de evaluaciones ──────────────────────────────────── */
  html += `<h3>Evaluaciones registradas</h3>
  <div class="row filtros"><div><label for="q">Buscar</label><input id="q" placeholder="Prueba o participante" value="${esc(filtro.q)}"></div>
  <div><label for="res">Resultado</label><select id="res">${opc}</select></div><a class="btn" href="#registrar">+ Nueva evaluación</a></div>
  <div id="tbl">${tabla()}</div>`;

  return html;
}

function enlazarDash() {
  const q = $('#q'), res = $('#res');
  if (q) q.oninput = e => { filtro.q = e.target.value; $('#tbl').innerHTML = tabla(); };
  if (res) res.onchange = e => { filtro.res = e.target.value; $('#tbl').innerHTML = tabla(); };
  const tbl = $('#tbl');
  if (tbl) tbl.onclick = async e => {
    const id = e.target.dataset.id;
    if (!id || !confirm(`¿Eliminar la evaluación ${id}? Esta acción no se puede deshacer.`)) return;
    await fetch('/api/evaluaciones/' + id, { method: 'DELETE' }); flash = 'Evaluación ' + id + ' eliminada.'; ruta();
  };
}

/* ══════════════════════════════════════════════════════════════ *
 *  REGISTRAR / EDITAR EVALUACIÓN                                 *
 * ══════════════════════════════════════════════════════════════ */
const inp = (id, label, type, ph, help, extra = '') =>
  `<div class="fld"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" placeholder="${ph}" ${extra} aria-describedby="${id}-h ${id}-e"><div class="help" id="${id}-h">${help}</div><div class="err" id="${id}-e"></div></div>`;

function registrar() {
  return `<h2>Registrar evaluación</h2><p class="sub">Completa los campos obligatorios (*) para activar Guardar.</p>
  <form id="f" novalidate><div class="cols"><div><h3>Identificación</h3>
  ${inp('nombre', 'Nombre de la prueba *', 'text', 'Ej. Prueba de registro de cuenta v2', 'Nombre descriptivo: módulo + versión.')}
  ${inp('participante', 'Código del participante *', 'text', 'Ej. P-08 (diseñador, 29 años)', 'Código anónimo. No registres nombre ni datos personales.')}
  <div class="fld"><label for="tarea">Tarea asignada *</label><textarea id="tarea" name="tarea" rows="3" aria-describedby="tarea-h tarea-e"></textarea><div class="help" id="tarea-h">Describe la tarea en tiempo pasado e incluye el objetivo.</div><div class="err" id="tarea-e"></div></div></div>
  <div><h3>Métricas de desempeño</h3>
  ${inp('tiempo', 'Tiempo (segundos) *', 'number', 'Ej. 245', 'Duración total (máx. 7200 = 2 h).', 'min="1" max="7200"')}
  ${inp('errores', 'Errores observados', 'number', 'Ej. 3', 'Clics incorrectos, retrocesos y acciones no deseadas.', 'min="0"')}
  <div class="fld"><label for="resultado">Resultado de la tarea *</label><select id="resultado" name="resultado" aria-describedby="resultado-e"><option value="">— Selecciona un resultado —</option><option>Éxito</option><option>Parcial</option><option>Fracaso</option></select><div class="err" id="resultado-e"></div></div>
  <fieldset id="satisfaccion" aria-describedby="satisfaccion-e"><legend>Satisfacción del participante *</legend><div class="rates">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="satisfaccion" value="${i}"><span>${i}</span></label>`).join('')}</div><div class="help">1 = muy insatisfecho · 5 = muy satisfecho</div><div class="err" id="satisfaccion-e"></div></fieldset>
  <div class="fld"><label for="version">Versión ${tooltip('Indica si esta evaluación corresponde a la versión inicial del sistema o a la versión final (después de aplicar mejoras de usabilidad).')}</label><select id="version" name="version" aria-describedby="version-h"><option value="inicial">Inicial</option><option value="final">Final</option></select><div class="help" id="version-h">Selecciona "Final" solo si evalúas la versión mejorada del sistema.</div></div>
  </div></div>
  <div class="fld"><label for="notas">Notas de la sesión</label><textarea id="notas" name="notas" rows="3"></textarea><div class="help">Citas literales entre comillas. No incluyas datos identificables.</div></div>
  <div class="row"><button class="p" id="save" disabled>Guardar evaluación</button><a class="btn" href="#dashboard">Cancelar</a><span class="help" id="hint" role="status">Completa los campos marcados con * para activar el guardado.</span></div></form>`;
}

function revisar() {
  const v = id => $('#' + id).value.trim(), e = {}, s = Number(v('tiempo')), er = v('errores');
  if (!v('nombre')) e.nombre = 'El nombre de la prueba es obligatorio.';
  if (!v('participante')) e.participante = 'El código del participante es obligatorio.';
  if (!v('tarea')) e.tarea = 'Describe la tarea asignada.';
  if (!v('tiempo') || !Number.isInteger(s) || s < 1 || s > 7200) e.tiempo = 'Escribe los segundos (de 1 a 7200).';
  if (er !== '' && (!Number.isInteger(Number(er)) || Number(er) < 0)) e.errores = 'Escribe un número entero (0 o más).';
  if (!v('resultado')) e.resultado = 'Selecciona un resultado.';
  if (!document.querySelector('input[name=satisfaccion]:checked')) e.satisfaccion = 'Elige una satisfacción de 1 a 5.';
  return e;
}

function enlazar(eid) {
  const f = $('#f'), tocado = {}, ed = eid && evals.find(e => e.id === eid);
  if (ed) {
    ['nombre', 'participante', 'tarea', 'tiempo', 'errores', 'resultado', 'notas'].forEach(k => $('#' + k).value = ed[k]);
    document.querySelector(`input[name=satisfaccion][value="${ed.satisfaccion}"]`).checked = true;
    if (ed.version) $('#version').value = ed.version;
    $('#main h2').textContent = 'Editar evaluación ' + ed.id; $('#save').textContent = 'Guardar cambios'; $('#save').disabled = false;
    $('#hint').textContent = 'Modifica lo necesario y guarda los cambios.';
  }
  const mostrar = errs => ['nombre', 'participante', 'tarea', 'tiempo', 'errores', 'resultado', 'satisfaccion'].forEach(k => {
    const m = errs[k] && tocado[k];
    const el = $('#' + k + '-e');
    if (el) el.textContent = m ? '✕ ' + errs[k] : '';
    const inp = $('#' + k);
    if (inp) inp.toggleAttribute('aria-invalid', !!m);
  });
  f.addEventListener('input', () => { $('#save').disabled = Object.keys(revisar()).length > 0; mostrar(revisar()); });
  f.addEventListener('focusout', ev => { if (ev.target.name) { tocado[ev.target.name] = true; mostrar(revisar()); } });
  f.onsubmit = async ev => {
    ev.preventDefault();
    const errs = revisar();
    if (Object.keys(errs).length) { Object.keys(errs).forEach(k => tocado[k] = true); mostrar(errs); return; }
    $('#save').disabled = true; $('#hint').textContent = 'Guardando…';
    const cuerpo = Object.fromEntries(new FormData(f)); cuerpo.tiempo = Number(cuerpo.tiempo); cuerpo.satisfaccion = Number(cuerpo.satisfaccion);
    const r = await fetch('/api/evaluaciones' + (ed ? '/' + ed.id : ''), { method: ed ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    if (r.ok) { flash = ed ? 'Evaluación ' + ed.id + ' actualizada.' : 'Evaluación guardada correctamente.'; location.hash = '#dashboard'; return; }
    const j = await r.json(); Object.keys(j.errores || {}).forEach(k => tocado[k] = true);
    mostrar(j.errores || {}); $('#hint').textContent = 'Revisa los campos marcados.';
  };
}

/* ══════════════════════════════════════════════════════════════ *
 *  OBSERVACIONES (Hallazgos)                                     *
 * ══════════════════════════════════════════════════════════════ */
function hallazgoFormulario(h) {
  const pre = h || {};
  const heuOpts = HEURISTICAS.map((heu, i) => `<option value="${esc(heu)}"${pre.heuristica === heu ? ' selected' : ''}>${i + 1}. ${esc(heu)}</option>`).join('');
  const sevOpts = SEVERIDADES.map(s => `<option value="${s.n}"${pre.severidad === s.n ? ' selected' : ''}>${s.n} — ${esc(s.label)}</option>`).join('');
  const evalOpts = evals.map(e => `<option value="${e.id}"${pre.evaluacionId === e.id ? ' selected' : ''}>${e.id} — ${esc(e.nombre)}</option>`).join('');

  return `<form id="fh" novalidate>
    <div class="cols"><div>
      <div class="fld"><label for="h-cat">Categoría *</label><input id="h-cat" name="categoria" type="text" placeholder="Ej. Navegación, Formularios, Contraste" value="${esc(pre.categoria || '')}" aria-describedby="h-cat-h h-cat-e"><div class="help" id="h-cat-h">Agrupa el hallazgo en una categoría descriptiva.</div><div class="err" id="h-cat-e"></div></div>
      <div class="fld"><label for="h-heu">Heurística de Nielsen * ${tooltip('Las 10 heurísticas de usabilidad de Jakob Nielsen se usan para clasificar problemas de interfaz. Cada una describe un principio de diseño que, si se viola, causa problemas de usabilidad.')}</label><select id="h-heu" name="heuristica" aria-describedby="h-heu-e"><option value="">— Selecciona una heurística —</option>${heuOpts}</select><div class="err" id="h-heu-e"></div></div>
      <div class="fld"><label for="h-sev">Severidad (0-4) * ${tooltip('Escala de severidad según Nielsen: 0 = No es un problema de usabilidad, 1 = Cosmético (corregir si hay tiempo), 2 = Menor (prioridad baja), 3 = Mayor (prioridad alta, corregir pronto), 4 = Catastrófico (impide usar el sistema, corregir antes de lanzar).')}</label><select id="h-sev" name="severidad" aria-describedby="h-sev-h h-sev-e"><option value="">— Selecciona —</option>${sevOpts}</select><div class="help" id="h-sev-h">0 = no es problema · 4 = catastrófico.</div><div class="err" id="h-sev-e"></div></div>
    </div><div>
      <div class="fld"><label for="h-eval">Evaluación relacionada (opcional)</label><select id="h-eval" name="evaluacionId" aria-describedby="h-eval-h"><option value="">— Ninguna —</option>${evalOpts}</select><div class="help" id="h-eval-h">Vincula este hallazgo con una evaluación existente.</div></div>
      <div class="fld"><label for="h-desc">Descripción del problema *</label><textarea id="h-desc" name="descripcion" rows="3" placeholder="Describe el problema encontrado" aria-describedby="h-desc-e">${esc(pre.descripcion || '')}</textarea><div class="err" id="h-desc-e"></div></div>
      <div class="fld"><label for="h-rec">Recomendación *</label><textarea id="h-rec" name="recomendacion" rows="3" placeholder="Propón cómo solucionarlo" aria-describedby="h-rec-e">${esc(pre.recomendacion || '')}</textarea><div class="err" id="h-rec-e"></div></div>
    </div></div>
    <div class="row"><button class="p" id="h-save">${h ? 'Guardar cambios' : 'Registrar hallazgo'}</button><button type="button" class="btn" id="h-cancel">Cancelar</button></div>
  </form>`;
}

function validarHallazgoCliente() {
  const v = id => { const el = $('#' + id); return el ? el.value.trim() : ''; };
  const e = {};
  if (!v('h-cat')) e.categoria = 'La categoría es obligatoria.';
  if (!v('h-heu')) e.heuristica = 'Selecciona una heurística de Nielsen válida.';
  if (v('h-sev') === '') e.severidad = 'La severidad debe ser un entero de 0 a 4.';
  if (!v('h-desc')) e.descripcion = 'La descripción es obligatoria.';
  if (!v('h-rec')) e.recomendacion = 'La recomendación es obligatoria.';
  return e;
}

function listaHallazgos() {
  const filtrados = hallazgos.filter(h =>
    (!filtroH.categoria || h.categoria === filtroH.categoria) &&
    (filtroH.severidad === '' || h.severidad === Number(filtroH.severidad))
  );

  if (!hallazgos.length) return '<div class="vacio">Aún no hay hallazgos registrados. Usa el botón "Nuevo hallazgo" para registrar el primero.</div>';
  if (!filtrados.length) return '<div class="vacio">No hay hallazgos con ese filtro.</div>';

  return `<table><thead><tr><th>ID</th><th>Categoría</th><th>Heurística</th><th>Severidad</th><th>Descripción</th><th>Fecha</th><th>Acciones</th></tr></thead><tbody>` +
    [...filtrados].reverse().map(h => `<tr>
      <td>${h.id}</td>
      <td>${esc(h.categoria)}</td>
      <td>${esc(h.heuristica)}</td>
      <td>${badgeSev(h.severidad)}</td>
      <td>${esc(h.descripcion)}<br><span class="help"><b>Recomendación:</b> ${esc(h.recomendacion)}</span>${h.evaluacionId ? `<br><span class="help"><b>Eval:</b> ${esc(h.evaluacionId)}</span>` : ''}</td>
      <td>${h.fecha}</td>
      <td class="acc"><button class="btn sm" data-edit="${h.id}" aria-label="Editar ${h.id}">Editar</button> <button class="sm del" data-del="${h.id}" aria-label="Eliminar ${h.id}">Eliminar</button></td>
    </tr>`).join('') + '</tbody></table>';
}

async function observaciones() {
  evals = await (await fetch('/api/evaluaciones')).json();
  hallazgos = await (await fetch('/api/hallazgos')).json();
  const f = flash; flash = '';

  // Categorías únicas para filtro
  const categorias = [...new Set(hallazgos.map(h => h.categoria))].sort();
  const catOpts = categorias.map(c => `<option value="${esc(c)}"${filtroH.categoria === c ? ' selected' : ''}>${esc(c)}</option>`).join('');
  const sevOpts = SEVERIDADES.map(s => `<option value="${s.n}"${filtroH.severidad === String(s.n) ? ' selected' : ''}>${s.n} — ${esc(s.label)}</option>`).join('');

  return `<h2>Observaciones y Hallazgos</h2>
    <p class="sub">Registra problemas de usabilidad encontrados durante las pruebas y clasifícalos según las heurísticas de Nielsen.</p>
    ${Asistente.html()}
    <p class="ok" role="status">${f}</p>
    <div id="h-form-area"></div>
    <div class="row" style="margin-bottom:16px">
      <button class="p" id="h-nuevo">+ Nuevo hallazgo</button>
    </div>
    <h3>Hallazgos registrados (${hallazgos.length})</h3>
    <div class="row filtros" style="margin-bottom:12px">
      <div><label for="fh-cat">Categoría</label><select id="fh-cat"><option value="">Todas</option>${catOpts}</select></div>
      <div><label for="fh-sev">Severidad ${tooltip('Filtra los hallazgos por nivel de severidad según Nielsen.')}</label><select id="fh-sev"><option value="">Todas</option>${sevOpts}</select></div>
    </div>
    <div id="h-list">${listaHallazgos()}</div>`;
}

function enlazarObservaciones() {
  let editandoId = null;
  const area = $('#h-form-area');
  const list = $('#h-list');

  function mostrarForm(h) {
    editandoId = h ? h.id : null;
    area.innerHTML = '<h3>' + (h ? 'Editar hallazgo ' + h.id : 'Nuevo hallazgo') + '</h3>' + hallazgoFormulario(h);
    enlazarFormH();
    area.scrollIntoView({ behavior: 'smooth' });
  }

  function cerrarForm() {
    editandoId = null;
    area.innerHTML = '';
  }

  function enlazarFormH() {
    const form = $('#fh');
    if (!form) return;

    const tocado = {};
    const campos = [['h-cat', 'categoria'], ['h-heu', 'heuristica'], ['h-sev', 'severidad'], ['h-desc', 'descripcion'], ['h-rec', 'recomendacion']];

    const mostrarErrores = errs => {
      campos.forEach(([htmlId, key]) => {
        const elErr = $('#' + htmlId + '-e');
        const elInp = $('#' + htmlId);
        if (elErr) elErr.textContent = (errs[key] && tocado[key]) ? '✕ ' + errs[key] : '';
        if (elInp) elInp.toggleAttribute('aria-invalid', !!(errs[key] && tocado[key]));
      });
    };

    form.addEventListener('input', () => mostrarErrores(validarHallazgoCliente()));
    form.addEventListener('focusout', ev => { if (ev.target.name) { tocado[ev.target.name] = true; mostrarErrores(validarHallazgoCliente()); } });

    $('#h-cancel').onclick = () => cerrarForm();

    form.onsubmit = async ev => {
      ev.preventDefault();
      const errs = validarHallazgoCliente();
      if (Object.keys(errs).length) {
        campos.forEach(([, key]) => tocado[key] = true);
        mostrarErrores(errs);
        return;
      }
      const body = {
        categoria: $('#h-cat').value.trim(),
        heuristica: $('#h-heu').value,
        severidad: Number($('#h-sev').value),
        descripcion: $('#h-desc').value.trim(),
        recomendacion: $('#h-rec').value.trim(),
        evaluacionId: $('#h-eval').value
      };
      const url = editandoId ? '/api/hallazgos/' + editandoId : '/api/hallazgos';
      const method = editandoId ? 'PUT' : 'POST';
      const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (r.ok) {
        flash = editandoId ? 'Hallazgo ' + editandoId + ' actualizado.' : 'Hallazgo registrado correctamente.';
        ruta();
      } else {
        const j = await r.json();
        if (j.errores) { Object.keys(j.errores).forEach(k => tocado[k] = true); mostrarErrores(j.errores); }
      }
    };
  }

  // Botón nuevo
  const btnNuevo = $('#h-nuevo');
  if (btnNuevo) btnNuevo.onclick = () => mostrarForm(null);

  // Filtros
  const fhCat = $('#fh-cat');
  const fhSev = $('#fh-sev');
  if (fhCat) fhCat.onchange = e => { filtroH.categoria = e.target.value; list.innerHTML = listaHallazgos(); enlazarListaH(); };
  if (fhSev) fhSev.onchange = e => { filtroH.severidad = e.target.value; list.innerHTML = listaHallazgos(); enlazarListaH(); };

  function enlazarListaH() {
    if (!list) return;
    list.onclick = async e => {
      const editId = e.target.dataset.edit;
      const delId = e.target.dataset.del;
      if (editId) {
        const h = hallazgos.find(x => x.id === editId);
        if (h) mostrarForm(h);
      }
      if (delId) {
        if (!confirm(`¿Eliminar el hallazgo ${delId}? Esta acción no se puede deshacer.`)) return;
        await fetch('/api/hallazgos/' + delId, { method: 'DELETE' });
        flash = 'Hallazgo ' + delId + ' eliminado.';
        ruta();
      }
    };
  }
  enlazarListaH();
}

/* ══════════════════════════════════════════════════════════════ *
 *  ROUTER                                                        *
 * ══════════════════════════════════════════════════════════════ */
async function ruta() {
  const [hh, sub] = (location.hash || '#dashboard').slice(1).split('/');
  const k = hh === 'editar' ? 'registrar' : hh;
  const eid = hh === 'editar' ? sub : undefined;
  const cur = MODS.some(m => m[0] === k) ? k : 'dashboard';
  const t = MODS.find(m => m[0] === cur)[1];

  if (eid) {
    evals = await (await fetch('/api/evaluaciones')).json();
    if (!evals.some(e => e.id === eid)) { location.hash = '#dashboard'; return; }
  }

  $('#nav').innerHTML = MODS.map(([id, n]) => `<a href="#${id}"${id === cur ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  const migas = n => `<p class="crumb">Dashboard › ${n}</p>`;

  let cuerpo;
  if (cur === 'dashboard') {
    $('#main').innerHTML = `<p class="crumb">Dashboard</p><h2>Dashboard de resultados</h2><p class="sub">Cargando datos…</p><div aria-live="polite"><span class="loader"></span> Cargando…</div>`;
    cuerpo = await dash();
  } else if (cur === 'registrar') {
    cuerpo = registrar();
  } else if (cur === 'observaciones') {
    $('#main').innerHTML = `${migas('Observaciones')}<h2>Observaciones y Hallazgos</h2><div aria-live="polite"><span class="loader"></span> Cargando hallazgos…</div>`;
    cuerpo = await observaciones();
  } else if (cur === 'backlog') {
    $('#main').innerHTML = `${migas(t)}<h2>${t}</h2><div aria-live="polite"><span class="loader"></span> Cargando backlog…</div>`;
    cuerpo = await Scrum.backlog();
  } else if (cur === 'tablero') {
    $('#main').innerHTML = `${migas(t)}<h2>${t}</h2><div aria-live="polite"><span class="loader"></span> Cargando…</div>`;
    cuerpo = await Scrum.tablero(sub);
  } else if (PRONTO[cur]) {
    cuerpo = `<h2>${t}</h2><p class="sub">${PRONTO[cur][1]}</p><div class="pronto"><strong>Próximamente</strong><p>Este módulo se construye en el ${PRONTO[cur][0]} según el plan del proyecto.</p></div>`;
  } else {
    cuerpo = `<h2>${t}</h2><p class="sub">Módulo en desarrollo.</p>`;
  }

  $('#main').innerHTML = `<p class="crumb">${cur === 'dashboard' ? 'Dashboard' : 'Dashboard › ' + (eid ? 'Editar prueba' : t)}</p>` + cuerpo;
  document.title = t + ' · Usability Test Dashboard 2.0';

  if (cur === 'registrar') enlazar(eid);
  if (cur === 'dashboard') { enlazarDash(); crearGraficos(await (await fetch('/api/hallazgos/resumen')).json()); }
  if (cur === 'observaciones') { enlazarObservaciones(); Asistente.enlazar(); }
  if (cur === 'backlog') Scrum.enlazarBacklog();
  if (cur === 'tablero') Scrum.enlazarTablero(sub);

  $('#main').focus();
}

window.addEventListener('hashchange', ruta);
ruta();
