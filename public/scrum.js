/* ── Usability Test Dashboard 2.0 — Módulo SCRUM (Parte 2) ───── */
/* Backlog (HU-07) · Tablero (HU-08) · Sprints planning/review (HU-12) · Retros (HU-09) · Antes/Después (HU-03) */
/* Usa $, esc y tooltip definidos en app.js (se llaman en tiempo de ejecución, no al cargar). */
(() => {
  'use strict';

  const EQUIPO = ['David Pérez', 'Martin Palacios', 'Sheyla Pacha'];
  const ESTADOS = ['Pendiente', 'En progreso', 'En revisión', 'Terminado'];
  const PRIORIDADES = ['Alta', 'Media', 'Baja'];
  const SPRINTS = [1, 2, 3, 4, 5, 6];
  const MAX_IMG = 1024 * 1024;
  const TIPOS_IMG = ['image/png', 'image/jpeg', 'image/webp'];

  const cache = { backlog: [], tareas: [], sprints: [], retros: [], evidencias: [] };
  let aviso = '';
  const takeAviso = () => { const a = aviso; aviso = ''; return esc(a); };

  /* ── API ───────────────────────────────────────────────────── */
  async function api(url, method = 'GET', body) {
    try {
      const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
      let data = null; try { data = await r.json(); } catch { /* sin cuerpo */ }
      return { ok: r.ok, status: r.status, data };
    } catch { return { ok: false, status: 0, data: { errores: { general: 'No se pudo conectar con el servidor.' } } }; }
  }
  const lista = async url => { const r = await api(url); return r.ok && Array.isArray(r.data) ? r.data : []; };

  /* ── Utilidades ────────────────────────────────────────────── */
  const val = id => { const el = $('#' + id); return el ? el.value.trim() : ''; };
  const esEntero = (v, min, max) => v !== '' && Number.isInteger(Number(v)) && Number(v) >= min && Number(v) <= max;
  const marcados = name => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);
  const fechaES = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '—';
  const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const cargando = t => `<div aria-live="polite"><span class="loader"></span> ${t}</div>`;

  /* ── Constructores de campos accesibles ────────────────────── */
  const desc = id => `aria-describedby="${id}-h ${id}-e"`;
  const campo = (id, label, control, help) =>
    `<div class="fld"><label for="${id}">${label}</label>${control}<div class="help" id="${id}-h">${help || ''}</div><div class="err" id="${id}-e" aria-live="polite"></div></div>`;
  const inputC = (id, key, label, o = {}) =>
    campo(id, label, `<input id="${id}" name="${key}" type="${o.type || 'text'}" value="${esc(o.value ?? '')}" ${o.attrs || ''} ${desc(id)}>`, o.help);
  const areaC = (id, key, label, o = {}) =>
    campo(id, label, `<textarea id="${id}" name="${key}" rows="${o.rows || 3}" ${desc(id)}>${esc(o.value ?? '')}</textarea>`, o.help);
  const selC = (id, key, label, opts, o = {}) =>
    campo(id, label, `<select id="${id}" name="${key}" ${desc(id)}>${o.vacio ? `<option value="">${esc(o.vacio)}</option>` : ''}${opts.map(([v, l]) => `<option value="${esc(v)}"${String(o.value) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`, o.help);
  const grupoC = (id, key, leyenda, items, sel, help) =>
    `<fieldset id="${id}" class="grupo" ${desc(id)}><legend>${leyenda}</legend><div class="checks">${items.map(([v, l]) => `<label class="chk"><input type="checkbox" name="${key}" value="${esc(v)}"${sel.includes(v) ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div><div class="help" id="${id}-h">${help || ''}</div><div class="err" id="${id}-e" aria-live="polite"></div></fieldset>`;
  const pie = (txt, cancelId) =>
    `<div class="row"><button type="submit" class="p">${txt}</button><button type="button" class="btn" id="${cancelId}">Cancelar</button><span class="help form-status" role="status"></span></div>`;

  /* Validación en vivo + envío (patrón común de todos los formularios) */
  function enlazarForm(form, campos, validar, enviar) {
    const tocado = {}, status = form.querySelector('.form-status');
    const setStatus = t => { if (status) status.textContent = t; };
    const pintar = errs => campos.forEach(([id, k]) => {
      const e = $('#' + id + '-e'), i = $('#' + id), m = errs[k] && tocado[k];
      if (e) e.textContent = m ? '✕ ' + errs[k] : '';
      if (i) i.toggleAttribute('aria-invalid', !!m);
    });
    form.addEventListener('input', () => pintar(validar()));
    form.addEventListener('change', () => pintar(validar()));
    form.addEventListener('focusout', ev => { if (ev.target.name) { tocado[ev.target.name] = true; pintar(validar()); } });
    form.onsubmit = async ev => {
      ev.preventDefault();
      const errs = validar();
      if (Object.keys(errs).length) {
        campos.forEach(([, k]) => { tocado[k] = true; });
        pintar(errs); setStatus('Revisa los campos marcados.');
        const p = campos.find(([, k]) => errs[k]), el = p && $('#' + p[0]);
        if (el) (el.matches('fieldset') ? el.querySelector('input') : el).focus();
        return;
      }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; setStatus('Guardando…');
      const r = await enviar();
      if (!r.ok) {
        btn.disabled = false;
        const er = (r.data && r.data.errores) || {};
        Object.keys(er).forEach(k => { tocado[k] = true; });
        pintar(er); setStatus(er.general || 'Revisa los campos marcados.');
      }
    };
  }

  function abrirForm(areaSel, html, enlazar, cancelId, volverA) {
    const area = $(areaSel);
    area.innerHTML = html;
    enlazar();
    $('#' + cancelId).onclick = () => { area.innerHTML = ''; const b = $(volverA); if (b) b.focus(); };
    area.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const primero = area.querySelector('input:not([type=hidden]), select, textarea');
    if (primero) primero.focus();
  }

  const recargar = () => window.ruta();

  /* ══════════════════════════════════════════════════════════════ *
   *  PRODUCT BACKLOG (HU-07)                                       *
   * ══════════════════════════════════════════════════════════════ */
  const bl = { filtro: '' };

  function criteriosHTML(h) {
    const c = Array.isArray(h.criterios) ? h.criterios : [];
    if (!c.length) return '';
    return `<details class="crit-det"><summary>Criterios de aceptación (${c.length})</summary><ul>${c.map(x => `<li><b>Dado</b> ${esc(x.dado)}, <b>cuando</b> ${esc(x.cuando)}, <b>entonces</b> ${esc(x.entonces)}.</li>`).join('')}</ul></details>`;
  }

  function tablaBacklog() {
    const todos = cache.backlog;
    if (!todos.length) return '<div class="vacio">Aún no hay historias en el backlog. Crea la primera con "+ Nueva historia".</div>';
    const vis = todos.filter(h => !bl.filtro || h.prioridad === bl.filtro);
    if (!vis.length) return '<div class="vacio">No hay historias con esa prioridad.</div>';
    const rank = Object.fromEntries(todos.map((h, i) => [h.id, i + 1]));
    return `<div class="tabla-scroll"><table><caption class="sr-only">Product Backlog ordenado por cociente de decisión, de mayor a menor</caption><thead><tr><th scope="col">N.º</th><th scope="col">Código</th><th scope="col">Historia de usuario</th><th scope="col">Prioridad</th><th scope="col">BV</th><th scope="col">SP</th><th scope="col">Cociente</th><th scope="col">Acciones</th></tr></thead><tbody>` +
      vis.map(h => `<tr><td>${rank[h.id]}</td><td>${esc(h.id)}</td>
      <td><b>Como</b> ${esc(h.como)}, <b>quiero</b> ${esc(h.quiero)}, <b>para</b> ${esc(h.para)}${criteriosHTML(h)}</td>
      <td><span class="badge b-prio-${esc(h.prioridad)}">${esc(h.prioridad)}</span></td>
      <td>${h.businessValue}</td><td>${h.storyPoints}</td><td><b>${Number(h.cociente).toFixed(2)}</b></td>
      <td class="acc"><button type="button" class="btn sm" data-edit="${esc(h.id)}" aria-label="Editar ${esc(h.id)}">Editar</button> <button type="button" class="sm del" data-del="${esc(h.id)}" aria-label="Eliminar ${esc(h.id)}">Eliminar</button></td></tr>`).join('') +
      '</tbody></table></div>';
  }

  async function backlog() {
    cache.backlog = await lista('/api/backlog');
    const f = takeAviso(), n = cache.backlog.length;
    const sp = cache.backlog.reduce((a, h) => a + h.storyPoints, 0);
    const bv = cache.backlog.reduce((a, h) => a + h.businessValue, 0);
    const opc = ['', ...PRIORIDADES].map(o => `<option value="${o}"${bl.filtro === o ? ' selected' : ''}>${o || 'Todas'}</option>`).join('');
    return `<h2>Product Backlog</h2><p class="sub">Historias priorizadas por cociente de decisión (Business Value ÷ Story Points): mayor cociente, mayor prioridad relativa.</p>
    <p class="ok" role="status">${f}</p>
    <div class="cards"><div class="card"><span>Historias</span><b>${n}</b></div><div class="card"><span>Story Points totales</span><b>${sp}</b></div><div class="card"><span>Business Value total</span><b>${bv}</b></div></div>
    <div id="bl-form"></div>
    <div class="row"><button type="button" class="p" id="bl-nuevo">+ Nueva historia</button></div>
    <h3>Historias del backlog ${tooltip('El cociente de decisión se calcula como Business Value ÷ Story Points y se redondea a 2 decimales. La lista se ordena automáticamente de mayor a menor cociente.')}</h3>
    <div class="row filtros"><div><label for="bl-fprio">Filtrar por prioridad</label><select id="bl-fprio">${opc}</select></div></div>
    <div id="bl-tbl">${tablaBacklog()}</div>`;
  }

  function formHU(h) {
    h = h || {};
    return `<h3>${h.id ? 'Editar historia ' + esc(h.id) : 'Nueva historia de usuario'}</h3><form id="bl-f" novalidate>
      <div class="cols"><div>
        ${inputC('hu-como', 'como', 'Como (rol) *', { value: h.como, help: 'Quién necesita la función. Ej. evaluador.' })}
        ${areaC('hu-quiero', 'quiero', 'Quiero (acción) *', { value: h.quiero, rows: 2, help: 'Qué quiere hacer el usuario.' })}
        ${areaC('hu-para', 'para', 'Para (beneficio) *', { value: h.para, rows: 2, help: 'El valor que obtiene.' })}
      </div><div>
        ${selC('hu-prio', 'prioridad', 'Prioridad *', PRIORIDADES.map(p => [p, p]), { value: h.prioridad, vacio: '— Selecciona —' })}
        ${inputC('hu-bv', 'businessValue', 'Business Value (1-10) *', { type: 'number', value: h.businessValue, attrs: 'min="1" max="10" step="1"', help: 'Valor para el negocio: 10 es el máximo.' })}
        ${inputC('hu-sp', 'storyPoints', 'Story Points (1-21) *', { type: 'number', value: h.storyPoints, attrs: 'min="1" max="21" step="1"', help: 'Esfuerzo estimado por el equipo.' })}
        <p class="help" style="margin-top:12px">Cociente de decisión: <output id="hu-coc" for="hu-bv hu-sp"><b>—</b></output></p>
      </div></div>
      ${pie(h.id ? 'Guardar cambios' : 'Guardar historia', 'bl-cancel')}</form>`;
  }

  function enlazarBacklog() {
    const nuevo = $('#bl-nuevo'), tbl = $('#bl-tbl');
    const abrir = h => abrirForm('#bl-form', formHU(h), () => {
      const f = $('#bl-f'), pintarCoc = () => {
        const bv = Number(val('hu-bv')), sp = Number(val('hu-sp'));
        $('#hu-coc').innerHTML = `<b>${val('hu-bv') && val('hu-sp') && sp > 0 ? (Math.round(bv / sp * 100) / 100).toFixed(2) : '—'}</b>`;
      };
      pintarCoc(); f.addEventListener('input', pintarCoc);
      const validar = () => {
        const e = {};
        if (!val('hu-como')) e.como = 'Indica el rol ("Como…").';
        if (!val('hu-quiero')) e.quiero = 'Indica la acción ("Quiero…").';
        if (!val('hu-para')) e.para = 'Indica el beneficio ("Para…").';
        if (!val('hu-prio')) e.prioridad = 'Selecciona Alta, Media o Baja.';
        if (!esEntero(val('hu-bv'), 1, 10)) e.businessValue = 'El Business Value es un entero de 1 a 10.';
        if (!esEntero(val('hu-sp'), 1, 21)) e.storyPoints = 'Los Story Points son un entero de 1 a 21.';
        return e;
      };
      enlazarForm(f, [['hu-como', 'como'], ['hu-quiero', 'quiero'], ['hu-para', 'para'], ['hu-prio', 'prioridad'], ['hu-bv', 'businessValue'], ['hu-sp', 'storyPoints']], validar, async () => {
        const body = { como: val('hu-como'), quiero: val('hu-quiero'), para: val('hu-para'), prioridad: val('hu-prio'), businessValue: Number(val('hu-bv')), storyPoints: Number(val('hu-sp')) };
        const r = await api(h ? '/api/backlog/' + h.id : '/api/backlog', h ? 'PUT' : 'POST', body);
        if (r.ok) { aviso = h ? 'Historia ' + h.id + ' actualizada.' : 'Historia ' + r.data.id + ' agregada al backlog.'; recargar(); }
        return r;
      });
    }, 'bl-cancel', '#bl-nuevo');
    nuevo.onclick = () => abrir(null);
    $('#bl-fprio').onchange = e => { bl.filtro = e.target.value; tbl.innerHTML = tablaBacklog(); };
    tbl.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.edit) abrir(cache.backlog.find(x => x.id === b.dataset.edit));
      if (b.dataset.del) {
        const id = b.dataset.del;
        if (!confirm(`¿Eliminar la historia ${id}? Esta acción no se puede deshacer.`)) return;
        const r = await api('/api/backlog/' + id, 'DELETE');
        aviso = r.ok ? 'Historia ' + id + ' eliminada.' : 'No se pudo eliminar la historia.'; recargar();
      }
    };
  }

  /* ══════════════════════════════════════════════════════════════ *
   *  PESTAÑAS DEL MÓDULO "TABLERO SCRUM"                           *
   * ══════════════════════════════════════════════════════════════ */
  const TABS = [['', 'Tablero'], ['sprints', 'Sprints (planning y review)'], ['retros', 'Retrospectivas'], ['antes-despues', 'Antes / Después']];
  const tabsNav = cur => `<nav class="tabs" aria-label="Secciones del módulo SCRUM">${TABS.map(([id, n]) => `<a href="#tablero${id ? '/' + id : ''}"${id === cur ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
  const normTab = t => TABS.some(x => x[0] === t) ? t : '';

  async function tablero(tab) {
    tab = normTab(tab);
    const cuerpo = tab === 'sprints' ? await sprintsTab() : tab === 'retros' ? await retrosTab() : tab === 'antes-despues' ? await antesDespuesTab() : await kanbanTab();
    return `<h2>Tablero SCRUM</h2><p class="sub">Tareas, sprints, retrospectivas y evidencia de mejora del proyecto.</p>${tabsNav(tab)}${cuerpo}`;
  }
  function enlazarTablero(tab) {
    tab = normTab(tab);
    if (tab === 'sprints') enlazarSprints();
    else if (tab === 'retros') enlazarRetros();
    else if (tab === 'antes-despues') enlazarAntesDespues();
    else enlazarKanban();
  }

  /* ══════════════════════════════════════════════════════════════ *
   *  KANBAN (HU-08)                                                *
   * ══════════════════════════════════════════════════════════════ */
  const kb = { sprint: '', resp: '' };
  const tareasVis = () => cache.tareas.filter(t => (!kb.sprint || String(t.sprint) === kb.sprint) && (!kb.resp || t.responsable === kb.resp));

  function resumenKB() {
    const l = tareasVis(), ter = l.filter(t => t.estado === 'Terminado').length;
    const suma = k => Math.round(l.reduce((a, t) => a + (Number(t[k]) || 0), 0) * 10) / 10;
    return `<div class="card"><span>Tareas</span><b>${l.length}</b></div><div class="card"><span>Terminadas</span><b>${l.length ? Math.round(100 * ter / l.length) : 0}%</b></div><div class="card"><span>Horas estimadas</span><b>${suma('horasEstimadas')}</b></div><div class="card"><span>Horas reales</span><b>${suma('horasReales')}</b></div>`;
  }
  function tarjeta(t) {
    return `<article class="kcard" aria-label="Tarea ${esc(t.id)}"><h5>${esc(t.titulo)}</h5>
      <p class="help">${esc(t.id)} · Sprint ${t.sprint}${t.historiaId ? ' · ' + esc(t.historiaId) : ''}</p>
      <p class="help">Responsable: ${esc(t.responsable)}<br>${t.horasEstimadas} h estimadas · ${t.horasReales} h reales</p>
      <label class="lbl-sm" for="est-${esc(t.id)}">Estado de ${esc(t.id)}</label>
      <select id="est-${esc(t.id)}" data-estado="${esc(t.id)}">${ESTADOS.map(s => `<option${t.estado === s ? ' selected' : ''}>${s}</option>`).join('')}</select>
      <div class="row kbtn"><button type="button" class="btn sm" data-edit="${esc(t.id)}" aria-label="Editar ${esc(t.id)}">Editar</button> <button type="button" class="sm del" data-del="${esc(t.id)}" aria-label="Eliminar ${esc(t.id)}">Eliminar</button></div></article>`;
  }
  function tableroHTML() {
    if (!cache.tareas.length) return '<div class="vacio">Aún no hay tareas. Crea la primera con "+ Nueva tarea".</div>';
    const l = tareasVis();
    return `<div class="kanban">${ESTADOS.map((est, i) => {
      const col = l.filter(t => t.estado === est);
      return `<section class="kcol" aria-labelledby="kc-${i}"><h4 id="kc-${i}">${est} <span class="count" aria-label="${col.length} tareas">${col.length}</span></h4>${col.length ? col.map(tarjeta).join('') : '<p class="help kvacio">Sin tareas</p>'}</section>`;
    }).join('')}</div>`;
  }

  async function kanbanTab() {
    [cache.tareas, cache.backlog] = await Promise.all([lista('/api/tareas'), lista('/api/backlog')]);
    const f = takeAviso();
    const so = ['', ...SPRINTS.map(String)].map(s => `<option value="${s}"${kb.sprint === s ? ' selected' : ''}>${s ? 'Sprint ' + s : 'Todos'}</option>`).join('');
    const ro = ['', ...EQUIPO].map(r => `<option value="${esc(r)}"${kb.resp === r ? ' selected' : ''}>${esc(r) || 'Todos'}</option>`).join('');
    return `<h3>Tablero de tareas</h3><p class="ok" role="status">${f}</p>
    <p class="sr-only" id="kb-status" role="status" aria-live="polite"></p>
    <div class="cards" id="kb-resumen">${resumenKB()}</div>
    <div id="tk-form"></div>
    <div class="row filtros"><div><label for="kb-fsprint">Sprint</label><select id="kb-fsprint">${so}</select></div>
    <div><label for="kb-fresp">Integrante ${tooltip('Muestra solo las tareas del integrante elegido.')}</label><select id="kb-fresp">${ro}</select></div>
    <button type="button" class="p" id="tk-nuevo">+ Nueva tarea</button></div>
    <p class="help">Cambia el estado de una tarea con su lista "Estado"; se guarda al instante y funciona solo con teclado.</p>
    <div id="kb-board">${tableroHTML()}</div>`;
  }

  function formTarea(t) {
    t = t || {};
    return `<h3>${t.id ? 'Editar tarea ' + esc(t.id) : 'Nueva tarea'}</h3><form id="tk-f" novalidate>
      <div class="cols"><div>
        ${inputC('tk-titulo', 'titulo', 'Título de la tarea *', { value: t.titulo, attrs: 'maxlength="200"', help: 'Qué hay que hacer, en una frase.' })}
        ${selC('tk-sprint', 'sprint', 'Sprint *', SPRINTS.map(s => [s, 'Sprint ' + s]), { value: t.sprint, vacio: '— Selecciona —' })}
        ${selC('tk-hist', 'historiaId', 'Historia relacionada (opcional)', cache.backlog.map(h => [h.id, h.id + ' — ' + h.quiero.slice(0, 60)]), { value: t.historiaId, vacio: '— Ninguna —' })}
      </div><div>
        ${selC('tk-resp', 'responsable', 'Responsable *', EQUIPO.map(r => [r, r]), { value: t.responsable, vacio: '— Selecciona —' })}
        ${selC('tk-estado', 'estado', 'Estado *', ESTADOS.map(s => [s, s]), { value: t.estado || 'Pendiente' })}
        ${inputC('tk-he', 'horasEstimadas', 'Horas estimadas *', { type: 'number', value: t.horasEstimadas, attrs: 'min="0" max="200" step="0.5"', help: 'De 0 a 200.' })}
        ${inputC('tk-hr', 'horasReales', 'Horas reales', { type: 'number', value: t.horasReales || '', attrs: 'min="0" max="200" step="0.5"', help: 'Déjalo vacío hasta registrar horas trabajadas.' })}
      </div></div>${pie(t.id ? 'Guardar cambios' : 'Guardar tarea', 'tk-cancel')}</form>`;
  }

  function enlazarKanban() {
    const board = $('#kb-board'), setMsg = m => { $('#kb-status').textContent = m; };
    const repintar = () => { board.innerHTML = tableroHTML(); $('#kb-resumen').innerHTML = resumenKB(); };
    const abrir = t => abrirForm('#tk-form', formTarea(t), () => {
      const validar = () => {
        const e = {}, he = val('tk-he'), hr = val('tk-hr');
        if (!val('tk-titulo')) e.titulo = 'Escribe el título de la tarea.';
        if (!val('tk-sprint')) e.sprint = 'Selecciona el sprint.';
        if (!val('tk-resp')) e.responsable = 'Selecciona un integrante del equipo.';
        if (!val('tk-estado')) e.estado = 'Selecciona un estado.';
        if (he === '' || isNaN(Number(he)) || Number(he) < 0 || Number(he) > 200) e.horasEstimadas = 'Horas estimadas: un número de 0 a 200.';
        if (hr !== '' && (isNaN(Number(hr)) || Number(hr) < 0 || Number(hr) > 200)) e.horasReales = 'Horas reales: un número de 0 a 200.';
        return e;
      };
      enlazarForm($('#tk-f'), [['tk-titulo', 'titulo'], ['tk-sprint', 'sprint'], ['tk-resp', 'responsable'], ['tk-estado', 'estado'], ['tk-he', 'horasEstimadas'], ['tk-hr', 'horasReales']], validar, async () => {
        const body = { titulo: val('tk-titulo'), sprint: Number(val('tk-sprint')), historiaId: val('tk-hist'), responsable: val('tk-resp'), estado: val('tk-estado'), horasEstimadas: Number(val('tk-he')), horasReales: val('tk-hr') };
        const r = await api(t ? '/api/tareas/' + t.id : '/api/tareas', t ? 'PUT' : 'POST', body);
        if (r.ok) { aviso = t ? 'Tarea ' + t.id + ' actualizada.' : 'Tarea ' + r.data.id + ' creada.'; recargar(); }
        return r;
      });
    }, 'tk-cancel', '#tk-nuevo');
    $('#tk-nuevo').onclick = () => abrir(null);
    $('#kb-fsprint').onchange = e => { kb.sprint = e.target.value; repintar(); };
    $('#kb-fresp').onchange = e => { kb.resp = e.target.value; repintar(); };
    board.onchange = async e => {
      const id = e.target.dataset.estado; if (!id) return;
      const t = cache.tareas.find(x => x.id === id), nuevo = e.target.value;
      const r = await api('/api/tareas/' + id, 'PUT', { ...t, estado: nuevo });
      if (r.ok) { Object.assign(t, r.data); setMsg(`Tarea ${id} movida a «${nuevo}».`); }
      else setMsg(`No se pudo mover la tarea ${id}. Inténtalo de nuevo.`);
      repintar();
      const sel = $('#est-' + id); if (sel) sel.focus();
    };
    board.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.edit) abrir(cache.tareas.find(x => x.id === b.dataset.edit));
      if (b.dataset.del) {
        const id = b.dataset.del;
        if (!confirm(`¿Eliminar la tarea ${id}? Esta acción no se puede deshacer.`)) return;
        const r = await api('/api/tareas/' + id, 'DELETE');
        aviso = r.ok ? 'Tarea ' + id + ' eliminada.' : 'No se pudo eliminar la tarea.'; recargar();
      }
    };
  }

  /* ══════════════════════════════════════════════════════════════ *
   *  SPRINTS: PLANNING Y REVIEW (HU-12)                            *
   * ══════════════════════════════════════════════════════════════ */
  function tarjetaSprint(s) {
    const hs = s.historias.map(id => cache.backlog.find(h => h.id === id)).filter(Boolean);
    const sp = hs.reduce((a, h) => a + h.storyPoints, 0);
    return `<article class="scard" aria-labelledby="sp-t-${esc(s.id)}"><h4 id="sp-t-${esc(s.id)}">Sprint ${s.numero}: ${esc(s.objetivo)}</h4>
      <p class="help">${fechaES(s.fechaInicio)} – ${fechaES(s.fechaFin)} · Responsables: ${s.responsables.map(esc).join(', ')}</p>
      ${hs.length ? `<ul class="hlist">${hs.map(h => `<li><b>${esc(h.id)}</b> ${esc(h.quiero)} <span class="help">(${h.storyPoints} SP · cociente ${Number(h.cociente).toFixed(2)})</span></li>`).join('')}</ul><p class="help">Total comprometido: ${sp} Story Points</p>` : '<p class="help">Sin historias asignadas.</p>'}
      <div class="row"><button type="button" class="btn sm" data-review="${esc(s.id)}" aria-expanded="false" aria-controls="rev-${esc(s.id)}">Ver review</button>
      <button type="button" class="btn sm" data-edit="${esc(s.id)}" aria-label="Editar Sprint ${s.numero}">Editar</button>
      <button type="button" class="sm del" data-del="${esc(s.id)}" aria-label="Eliminar Sprint ${s.numero}">Eliminar</button></div>
      <div id="rev-${esc(s.id)}" class="review" hidden></div></article>`;
  }

  async function sprintsTab() {
    [cache.sprints, cache.backlog] = await Promise.all([lista('/api/sprints'), lista('/api/backlog')]);
    const f = takeAviso();
    return `<h3>Sprint Planning y Review</h3><p class="sub">Arma cada sprint con historias del backlog, su objetivo y responsables; luego abre su review para ver lo terminado y lo pendiente.</p>
    <p class="ok" role="status">${f}</p><div id="sp-form"></div>
    <div class="row"><button type="button" class="p" id="sp-nuevo">+ Nuevo sprint</button></div>
    <div id="sp-list">${cache.sprints.length ? cache.sprints.map(tarjetaSprint).join('') : '<div class="vacio">Aún no hay sprints planificados. Crea el primero con "+ Nuevo sprint".</div>'}</div>`;
  }

  function formSprint(s) {
    s = s || {};
    return `<h3>${s.id ? 'Editar Sprint ' + s.numero : 'Nuevo sprint'}</h3><form id="sp-f" novalidate>
      <div class="cols"><div>
        ${selC('sp-num', 'numero', 'Número de sprint *', SPRINTS.map(n => [n, 'Sprint ' + n]), { value: s.numero, vacio: '— Selecciona —' })}
        ${areaC('sp-obj', 'objetivo', 'Objetivo del sprint *', { value: s.objetivo, rows: 2, help: 'Qué se quiere lograr al cerrar el sprint.' })}
        ${inputC('sp-ini', 'fechaInicio', 'Fecha de inicio *', { type: 'date', value: s.fechaInicio })}
        ${inputC('sp-fin', 'fechaFin', 'Fecha de fin *', { type: 'date', value: s.fechaFin })}
      </div><div>
        ${grupoC('sp-resp', 'responsables', 'Responsables *', EQUIPO.map(r => [r, r]), s.responsables || [], 'Elige al menos un integrante.')}
        ${grupoC('sp-hist', 'historias', 'Historias del backlog', cache.backlog.map(h => [h.id, `${h.id} — ${h.quiero.slice(0, 55)} (${h.storyPoints} SP)`]), s.historias || [], 'Ordenadas por cociente de decisión.')}
      </div></div>${pie(s.id ? 'Guardar cambios' : 'Guardar sprint', 'sp-cancel')}</form>`;
  }

  function filasTareas(l, conEstado) {
    if (!l.length) return '<p class="help">Ninguna.</p>';
    return `<div class="tabla-scroll"><table><thead><tr><th scope="col">ID</th><th scope="col">Tarea</th><th scope="col">Responsable</th>${conEstado ? '<th scope="col">Estado</th>' : ''}<th scope="col">Horas est. / reales</th></tr></thead><tbody>${l.map(t => `<tr><td>${esc(t.id)}</td><td>${esc(t.titulo)}</td><td>${esc(t.responsable)}</td>${conEstado ? `<td>${esc(t.estado)}</td>` : ''}<td>${t.horasEstimadas} / ${t.horasReales}</td></tr>`).join('')}</tbody></table></div>`;
  }

  async function abrirReview(btn) {
    const id = btn.dataset.review, panel = $('#rev-' + id);
    if (!panel.hidden) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Ver review'; return; }
    panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.textContent = 'Ocultar review';
    panel.innerHTML = cargando('Cargando review…');
    const r = await api(`/api/sprints/${id}/review`);
    if (!r.ok) { panel.innerHTML = '<p class="err">✕ No se pudo cargar la review.</p>'; return; }
    const d = r.data, rs = d.resumen;
    panel.innerHTML = `<h5>Sprint Review — Sprint ${d.sprint.numero}</h5>
      ${rs.totalTareas ? `<p><b>${d.terminadas.length}</b> de <b>${rs.totalTareas}</b> tareas terminadas (${rs.porcentajeTerminado}%) · ${rs.horasEstimadas} h estimadas · ${rs.horasReales} h reales</p>` : '<p class="help">Este sprint aún no tiene tareas en el tablero. Créalas en la pestaña "Tablero".</p>'}
      <h5>Terminado (${d.terminadas.length})</h5>${filasTareas(d.terminadas, false)}
      <h5>Pendiente (${d.pendientes.length})</h5>${filasTareas(d.pendientes, true)}
      <form id="rv-f-${esc(id)}" novalidate><div class="fld"><label for="rv-n-${esc(id)}">Observaciones de la review</label>
      <textarea id="rv-n-${esc(id)}" rows="3" maxlength="2000" aria-describedby="rv-h-${esc(id)}">${esc(d.sprint.reviewNotas || '')}</textarea>
      <div class="help" id="rv-h-${esc(id)}">Qué se terminó, qué falta y la retroalimentación del docente.</div></div>
      <div class="row"><button type="submit" class="p">Guardar observaciones</button><span class="help" role="status" id="rv-s-${esc(id)}"></span></div></form>`;
    $('#rv-f-' + id).onsubmit = async ev => {
      ev.preventDefault();
      const s = cache.sprints.find(x => x.id === id), st = $('#rv-s-' + id);
      st.textContent = 'Guardando…';
      const g = await api('/api/sprints/' + id, 'PUT', { ...s, reviewNotas: $('#rv-n-' + id).value.trim() });
      if (g.ok) { Object.assign(s, g.data); st.textContent = 'Observaciones guardadas.'; }
      else st.textContent = '✕ ' + ((g.data && g.data.errores && (g.data.errores.reviewNotas || g.data.errores.general)) || 'No se pudo guardar.');
    };
  }

  function enlazarSprints() {
    const abrir = s => abrirForm('#sp-form', formSprint(s), () => {
      const validar = () => {
        const e = {}, num = val('sp-num');
        if (!num) e.numero = 'Selecciona el número de sprint.';
        else if (cache.sprints.some(x => x.numero === Number(num) && (!s || x.id !== s.id))) e.numero = 'Ya existe el Sprint ' + num + '.';
        if (!val('sp-obj')) e.objetivo = 'Escribe el objetivo del sprint.';
        if (!val('sp-ini')) e.fechaInicio = 'Indica una fecha de inicio válida.';
        if (!val('sp-fin')) e.fechaFin = 'Indica una fecha de fin válida.';
        else if (val('sp-ini') && val('sp-fin') < val('sp-ini')) e.fechaFin = 'La fecha de fin no puede ser anterior al inicio.';
        if (!marcados('responsables').length) e.responsables = 'Selecciona al menos un responsable del equipo.';
        return e;
      };
      enlazarForm($('#sp-f'), [['sp-num', 'numero'], ['sp-obj', 'objetivo'], ['sp-ini', 'fechaInicio'], ['sp-fin', 'fechaFin'], ['sp-resp', 'responsables'], ['sp-hist', 'historias']], validar, async () => {
        const body = { numero: Number(val('sp-num')), objetivo: val('sp-obj'), fechaInicio: val('sp-ini'), fechaFin: val('sp-fin'), responsables: marcados('responsables'), historias: marcados('historias'), reviewNotas: s ? s.reviewNotas || '' : '' };
        const r = await api(s ? '/api/sprints/' + s.id : '/api/sprints', s ? 'PUT' : 'POST', body);
        if (r.ok) { aviso = 'Sprint ' + r.data.numero + (s ? ' actualizado.' : ' creado.'); recargar(); }
        return r;
      });
    }, 'sp-cancel', '#sp-nuevo');
    $('#sp-nuevo').onclick = () => abrir(null);
    $('#sp-list').onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.review) abrirReview(b);
      if (b.dataset.edit) abrir(cache.sprints.find(x => x.id === b.dataset.edit));
      if (b.dataset.del) {
        const s = cache.sprints.find(x => x.id === b.dataset.del);
        if (!confirm(`¿Eliminar el Sprint ${s.numero}? Sus tareas del tablero no se borran. Esta acción no se puede deshacer.`)) return;
        const r = await api('/api/sprints/' + s.id, 'DELETE');
        aviso = r.ok ? 'Sprint ' + s.numero + ' eliminado.' : 'No se pudo eliminar el sprint.'; recargar();
      }
    };
  }

  /* ══════════════════════════════════════════════════════════════ *
   *  RETROSPECTIVAS (HU-09)                                        *
   * ══════════════════════════════════════════════════════════════ */
  const rt = { sprint: '' };
  const listaRetros = () => {
    if (!cache.retros.length) return '<div class="vacio">Aún no hay retrospectivas. Registra la primera al cerrar un sprint.</div>';
    const l = cache.retros.filter(r => !rt.sprint || String(r.sprint) === rt.sprint).sort((a, b) => b.sprint - a.sprint || b.fecha.localeCompare(a.fecha));
    if (!l.length) return '<div class="vacio">No hay retrospectivas de ese sprint.</div>';
    return l.map(r => `<article class="scard" aria-labelledby="rt-t-${esc(r.id)}"><h4 id="rt-t-${esc(r.id)}">Retrospectiva del Sprint ${r.sprint} <span class="help">· ${fechaES(r.fecha)}</span></h4>
      <h5>Qué salió bien</h5><p class="pre">${esc(r.bien)}</p><h5>Qué mejorar</h5><p class="pre">${esc(r.mejorar)}</p><h5>Acuerdos</h5><p class="pre">${esc(r.acuerdos)}</p>
      <div class="row"><button type="button" class="btn sm" data-edit="${esc(r.id)}" aria-label="Editar retrospectiva del Sprint ${r.sprint}">Editar</button> <button type="button" class="sm del" data-del="${esc(r.id)}" aria-label="Eliminar retrospectiva del Sprint ${r.sprint}">Eliminar</button></div></article>`).join('');
  };

  async function retrosTab() {
    cache.retros = await lista('/api/retros');
    const f = takeAviso();
    const so = ['', ...SPRINTS.map(String)].map(s => `<option value="${s}"${rt.sprint === s ? ' selected' : ''}>${s ? 'Sprint ' + s : 'Todos'}</option>`).join('');
    return `<h3>Retrospectivas</h3><p class="sub">Qué salió bien, qué mejorar y los acuerdos al cierre de cada sprint.</p><p class="ok" role="status">${f}</p>
    <div id="rt-form"></div><div class="row"><button type="button" class="p" id="rt-nuevo">+ Nueva retrospectiva</button></div>
    <div class="row filtros"><div><label for="rt-fsprint">Filtrar por sprint</label><select id="rt-fsprint">${so}</select></div></div>
    <div id="rt-list">${listaRetros()}</div>`;
  }

  function formRetro(r) {
    r = r || {};
    return `<h3>${r.id ? 'Editar retrospectiva' : 'Nueva retrospectiva'}</h3><form id="rt-f" novalidate>
      <div class="cols"><div>
        ${selC('rt-sprint', 'sprint', 'Sprint *', SPRINTS.map(s => [s, 'Sprint ' + s]), { value: r.sprint, vacio: '— Selecciona —' })}
        ${inputC('rt-fecha', 'fecha', 'Fecha', { type: 'date', value: r.fecha || hoy(), help: 'Por defecto, hoy.' })}
      </div><div></div></div>
      ${areaC('rt-bien', 'bien', 'Qué salió bien *', { value: r.bien })}
      ${areaC('rt-mejorar', 'mejorar', 'Qué mejorar *', { value: r.mejorar })}
      ${areaC('rt-acuerdos', 'acuerdos', 'Acuerdos *', { value: r.acuerdos, help: 'Acciones concretas para el siguiente sprint.' })}
      ${pie(r.id ? 'Guardar cambios' : 'Guardar retrospectiva', 'rt-cancel')}</form>`;
  }

  function enlazarRetros() {
    const abrir = r => abrirForm('#rt-form', formRetro(r), () => {
      const validar = () => {
        const e = {};
        if (!val('rt-sprint')) e.sprint = 'Selecciona el sprint.';
        if (!val('rt-bien')) e.bien = 'Cuenta qué salió bien.';
        if (!val('rt-mejorar')) e.mejorar = 'Indica qué se puede mejorar.';
        if (!val('rt-acuerdos')) e.acuerdos = 'Escribe al menos un acuerdo.';
        return e;
      };
      enlazarForm($('#rt-f'), [['rt-sprint', 'sprint'], ['rt-bien', 'bien'], ['rt-mejorar', 'mejorar'], ['rt-acuerdos', 'acuerdos']], validar, async () => {
        const body = { sprint: Number(val('rt-sprint')), fecha: val('rt-fecha') || hoy(), bien: val('rt-bien'), mejorar: val('rt-mejorar'), acuerdos: val('rt-acuerdos') };
        const x = await api(r ? '/api/retros/' + r.id : '/api/retros', r ? 'PUT' : 'POST', body);
        if (x.ok) { aviso = r ? 'Retrospectiva actualizada.' : 'Retrospectiva del Sprint ' + x.data.sprint + ' guardada.'; recargar(); }
        return x;
      });
    }, 'rt-cancel', '#rt-nuevo');
    $('#rt-nuevo').onclick = () => abrir(null);
    $('#rt-fsprint').onchange = e => { rt.sprint = e.target.value; $('#rt-list').innerHTML = listaRetros(); };
    $('#rt-list').onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.edit) abrir(cache.retros.find(x => x.id === b.dataset.edit));
      if (b.dataset.del) {
        if (!confirm('¿Eliminar esta retrospectiva? Esta acción no se puede deshacer.')) return;
        const x = await api('/api/retros/' + b.dataset.del, 'DELETE');
        aviso = x.ok ? 'Retrospectiva eliminada.' : 'No se pudo eliminar la retrospectiva.'; recargar();
      }
    };
  }

  /* ══════════════════════════════════════════════════════════════ *
   *  ANTES / DESPUÉS (HU-03)                                       *
   * ══════════════════════════════════════════════════════════════ */
  const METRICAS = [
    ['tiempoPromedio', 'Tiempo promedio (s)', false, ' s'],
    ['porcentajeExito', 'Tasa de éxito', true, '%'],
    ['erroresPromedio', 'Errores promedio', false, ''],
    ['satisfaccionPromedio', 'Satisfacción promedio (1-5)', true, '']
  ];
  function tablaComparativa(c) {
    const fila = ([k, nombre, mayorMejor, u]) => {
      const a = c.inicial[k], d = c.final[k], fmt = v => v == null ? '—' : v + u;
      let cambio = '—';
      if (a != null && d != null) {
        const delta = Math.round((d - a) * 10) / 10;
        if (delta === 0) cambio = '= Sin cambio';
        else { const mejora = mayorMejor ? delta > 0 : delta < 0; cambio = `<span class="cambio ${mejora ? 'mejora' : 'empeora'}">${delta > 0 ? '▲ +' : '▼ '}${delta}${u} · ${mejora ? 'Mejora' : 'Empeora'}</span>`; }
      }
      return `<tr><th scope="row">${nombre}</th><td>${fmt(a)}</td><td>${fmt(d)}</td><td>${cambio}</td></tr>`;
    };
    return `<div class="tabla-scroll"><table><caption class="sr-only">Comparativa de métricas entre la versión inicial y la versión final</caption><thead><tr><th scope="col">Métrica</th><th scope="col">Versión inicial (${c.inicial.n} eval.)</th><th scope="col">Versión final (${c.final.n} eval.)</th><th scope="col">Cambio</th></tr></thead><tbody>${METRICAS.map(fila).join('')}</tbody></table></div>` +
      (c.inicial.n && c.final.n ? '' : '<p class="help">Para comparar, registra evaluaciones con versión "Inicial" y con versión "Final" en el módulo Registrar prueba.</p>');
  }

  function figura(titulo, src, pantalla) {
    return `<figure class="fig"><figcaption>${titulo}</figcaption>${src ? `<img src="${esc(src)}" alt="Captura de la pantalla «${esc(pantalla)}» — ${titulo.toLowerCase()}">` : '<div class="vacio">Sin captura</div>'}</figure>`;
  }
  const tarjetaEvid = e => `<article class="scard" aria-labelledby="ev-t-${esc(e.id)}"><h4 id="ev-t-${esc(e.id)}">Pantalla: ${esc(e.pantalla)} <span class="help">· ${esc(e.id)}${e.hallazgoId ? ' · Hallazgo ' + esc(e.hallazgoId) : ''} · ${fechaES(e.fecha)}</span></h4>
    <div class="ab">${figura('Antes', e.capturaAntes, e.pantalla)}${figura('Después', e.capturaDespues, e.pantalla)}</div>
    <h5>Problema</h5><p class="pre">${esc(e.problema)}</p><h5>Propuesta</h5><p class="pre">${esc(e.propuesta)}</p><h5>Justificación del cambio</h5><p class="pre">${esc(e.justificacion)}</p>
    <div class="row"><button type="button" class="btn sm" data-edit="${esc(e.id)}" aria-label="Editar evidencia ${esc(e.id)}">Editar</button> <button type="button" class="sm del" data-del="${esc(e.id)}" aria-label="Eliminar evidencia ${esc(e.id)}">Eliminar</button></div></article>`;

  async function antesDespuesTab() {
    const [cmp, evs] = await Promise.all([api('/api/comparativa'), lista('/api/evidencias')]);
    cache.evidencias = evs;
    const f = takeAviso();
    const comp = cmp.ok ? tablaComparativa(cmp.data) : '<p class="err">✕ No se pudo cargar la comparativa.</p>';
    return `<h3>Comparativa de métricas ${tooltip('Compara el promedio de tiempo, éxito, errores y satisfacción de las evaluaciones marcadas como versión Inicial contra las de versión Final.')}</h3>${comp}
    <h3>Evidencia de mejora</h3><p class="sub">Registra por pantalla el problema, la propuesta y la justificación, con una captura del antes y otra del después.</p>
    <p class="ok" role="status">${f}</p><div id="ev-form"></div>
    <div class="row"><button type="button" class="p" id="ev-nuevo">+ Nueva evidencia</button></div>
    <div id="ev-list">${evs.length ? [...evs].reverse().map(tarjetaEvid).join('') : '<div class="vacio">Aún no hay evidencias de mejora. Registra la primera.</div>'}</div>`;
  }

  async function formEvid(e) {
    e = e || {};
    const hs = await lista('/api/hallazgos');
    const prev = (k, src, txt) => `<img id="ev-${k}-prev" class="prev" src="${esc(src || '')}" alt="Vista previa de la captura del ${txt}"${src ? '' : ' hidden'}>`;
    return `<h3>${e.id ? 'Editar evidencia ' + esc(e.id) : 'Nueva evidencia de mejora'}</h3><form id="ev-f" novalidate>
      <div class="cols"><div>
        ${inputC('ev-pantalla', 'pantalla', 'Pantalla *', { value: e.pantalla, help: 'Ej. Registrar evaluación.' })}
        ${selC('ev-hall', 'hallazgoId', 'Hallazgo relacionado (opcional)', hs.map(h => [h.id, `${h.id} — ${h.categoria} (sev. ${h.severidad})`]), { value: e.hallazgoId, vacio: '— Ninguno —' })}
        ${areaC('ev-problema', 'problema', 'Problema detectado *', { value: e.problema })}
      </div><div>
        ${areaC('ev-propuesta', 'propuesta', 'Propuesta de mejora *', { value: e.propuesta })}
        ${areaC('ev-just', 'justificacion', 'Justificación del cambio *', { value: e.justificacion })}
      </div></div>
      <div class="cols"><div>${campo('ev-antes', 'Captura del antes', `<input id="ev-antes" name="capturaAntes" type="file" accept="image/png,image/jpeg,image/webp" ${desc('ev-antes')}>`, 'PNG, JPG o WebP, máx. 1 MB.' + (e.capturaAntes ? ' Ya hay una captura guardada; elige otra solo si quieres reemplazarla.' : ''))}${prev('antes', e.capturaAntes, 'antes')}</div>
      <div>${campo('ev-despues', 'Captura del después', `<input id="ev-despues" name="capturaDespues" type="file" accept="image/png,image/jpeg,image/webp" ${desc('ev-despues')}>`, 'PNG, JPG o WebP, máx. 1 MB.' + (e.capturaDespues ? ' Ya hay una captura guardada; elige otra solo si quieres reemplazarla.' : ''))}${prev('despues', e.capturaDespues, 'después')}</div></div>
      ${pie(e.id ? 'Guardar cambios' : 'Guardar evidencia', 'ev-cancel')}</form>`;
  }

  function enlazarAntesDespues() {
    const abrir = async e => {
      const html = await formEvid(e);
      abrirForm('#ev-form', html, () => {
        const img = { capturaAntes: e ? e.capturaAntes || '' : '', capturaDespues: e ? e.capturaDespues || '' : '' };
        const imgErr = { capturaAntes: '', capturaDespues: '' };
        const leer = (inputId, key, prevId) => {
          $('#' + inputId).addEventListener('change', ev => {
            const file = ev.target.files[0]; imgErr[key] = '';
            if (!file) return;
            if (!TIPOS_IMG.includes(file.type)) { imgErr[key] = 'La captura debe ser una imagen PNG, JPG o WebP.'; ev.target.value = ''; return; }
            if (file.size > MAX_IMG) { imgErr[key] = 'La captura supera 1 MB.'; ev.target.value = ''; return; }
            const fr = new FileReader();
            fr.onload = () => { img[key] = fr.result; const p = $('#' + prevId); p.src = fr.result; p.hidden = false; };
            fr.readAsDataURL(file);
          });
        };
        leer('ev-antes', 'capturaAntes', 'ev-antes-prev'); leer('ev-despues', 'capturaDespues', 'ev-despues-prev');
        const validar = () => {
          const er = {};
          if (!val('ev-pantalla')) er.pantalla = 'Indica la pantalla.';
          if (!val('ev-problema')) er.problema = 'Describe el problema.';
          if (!val('ev-propuesta')) er.propuesta = 'Describe la propuesta.';
          if (!val('ev-just')) er.justificacion = 'Justifica el cambio.';
          if (imgErr.capturaAntes) er.capturaAntes = imgErr.capturaAntes;
          if (imgErr.capturaDespues) er.capturaDespues = imgErr.capturaDespues;
          return er;
        };
        enlazarForm($('#ev-f'), [['ev-pantalla', 'pantalla'], ['ev-problema', 'problema'], ['ev-propuesta', 'propuesta'], ['ev-just', 'justificacion'], ['ev-antes', 'capturaAntes'], ['ev-despues', 'capturaDespues']], validar, async () => {
          const body = { pantalla: val('ev-pantalla'), hallazgoId: val('ev-hall'), problema: val('ev-problema'), propuesta: val('ev-propuesta'), justificacion: val('ev-just'), capturaAntes: img.capturaAntes, capturaDespues: img.capturaDespues };
          const r = await api(e ? '/api/evidencias/' + e.id : '/api/evidencias', e ? 'PUT' : 'POST', body);
          if (r.ok) { aviso = e ? 'Evidencia ' + e.id + ' actualizada.' : 'Evidencia ' + r.data.id + ' guardada.'; recargar(); }
          return r;
        });
      }, 'ev-cancel', '#ev-nuevo');
    };
    $('#ev-nuevo').onclick = () => abrir(null);
    $('#ev-list').onclick = async ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.edit) abrir(cache.evidencias.find(x => x.id === b.dataset.edit));
      if (b.dataset.del) {
        if (!confirm(`¿Eliminar la evidencia ${b.dataset.del}? Esta acción no se puede deshacer.`)) return;
        const r = await api('/api/evidencias/' + b.dataset.del, 'DELETE');
        aviso = r.ok ? 'Evidencia eliminada.' : 'No se pudo eliminar la evidencia.'; recargar();
      }
    };
  }

  window.Scrum = { backlog, enlazarBacklog, tablero, enlazarTablero };
})();
