/* ── Asistente de IA (HU-04, HU-05, HU-06) ────────────────────── */
/* Se muestra arriba del módulo Observaciones. Usa $, esc, tooltip, SEVERIDADES y HEURISTICAS de app.js
   (se llaman al ejecutar, no al cargar este archivo). El estado se conserva al cambiar de módulo. */
(() => {
  'use strict';

  const MAX_LINEAS = 20, MAX_CHARS = 500;
  const SP_OPCIONES = [1, 2, 3, 5, 8, 13];
  const BV_POR_SEV = { 0: 2, 1: 3, 2: 6, 3: 8, 4: 10 };
  const prioDeSev = s => (s >= 3 ? 'Alta' : s === 2 ? 'Media' : 'Baja');
  const JSPDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

  const EST = { texto: '', items: [], resumen: '', fuente: '', modelo: '', aviso: '' };
  let tocado = false, ocupado = false;

  const lineasDe = t => t.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  // Recorta en el último espacio (no a mitad de palabra) y agrega "…".
  const recorta = (s, n) => {
    if (s.length <= n) return s;
    const c = s.slice(0, n - 1), i = c.lastIndexOf(' ');
    return (i > n * 0.5 ? c.slice(0, i) : c).trimEnd() + '…';
  };
  const hoyISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const sevLabel = s => SEVERIDADES[s].label;

  function validar(texto) {
    const l = lineasDe(texto);
    if (!l.length) return 'Escribe al menos una observación (una por línea).';
    if (l.length > MAX_LINEAS) return `Máximo ${MAX_LINEAS} observaciones por análisis (escribiste ${l.length}).`;
    const larga = l.findIndex(x => x.length > MAX_CHARS);
    if (larga >= 0) return `La observación ${larga + 1} supera ${MAX_CHARS} caracteres (tiene ${l[larga].length}).`;
    return '';
  }

  /* ── HTML ──────────────────────────────────────────────────── */
  function html() {
    return `<section class="ia-box" aria-labelledby="ia-t">
      <h3 id="ia-t">Asistente de IA: de observaciones a historias de usuario</h3>
      <p class="sub">Pega las observaciones de tus pruebas y genera historias con criterios de aceptación. Usa la IA gratuita de Gemini y, si no está disponible, un análisis por reglas.</p>
      <p class="help"><strong>Privacidad:</strong> en el plan gratuito Google puede usar lo que envíes para mejorar sus modelos. No escribas nombres ni datos personales de los participantes.</p>
      <form id="ia-f" novalidate>
        <div class="fld">
          <label for="ia-obs">Observaciones</label>
          <textarea id="ia-obs" rows="6" aria-describedby="ia-obs-h ia-obs-e" placeholder="Ejemplo:&#10;El botón Guardar casi no se ve&#10;El mensaje de error no explica qué corregir"></textarea>
          <div class="help" id="ia-obs-h">Escribe una observación por línea (máximo ${MAX_LINEAS} líneas de ${MAX_CHARS} caracteres). <span id="ia-cont">0 / ${MAX_LINEAS} líneas</span></div>
          <div class="err" id="ia-obs-e" aria-live="polite"></div>
        </div>
        <div class="row">
          <button type="submit" class="p" id="ia-gen">Generar historias</button>
          <button type="button" class="btn" id="ia-limpiar">Limpiar</button>
          <span class="help" id="ia-modo"></span>
        </div>
      </form>
      <div id="ia-estado" role="status" aria-live="polite"></div>
      <div id="ia-res"></div>
    </section>`;
  }

  const fld = (id, label, control, help) =>
    `<div class="fld"><label for="${id}">${label}</label>${control}<div class="help" id="${id}-h">${help || ''}</div><div class="err" id="${id}-e" aria-live="polite"></div></div>`;

  function critHTML(i) {
    const it = EST.items[i];
    return it.criterios.map((c, k) => `<fieldset class="crit"><legend>Criterio ${k + 1}</legend>
      <div class="crit-row">
        <div class="fld"><label for="ia-${i}-c${k}-dado">Dado</label><input id="ia-${i}-c${k}-dado" data-i="${i}" data-c="${k}" data-k="dado" value="${esc(c.dado)}"></div>
        <div class="fld"><label for="ia-${i}-c${k}-cuando">Cuando</label><input id="ia-${i}-c${k}-cuando" data-i="${i}" data-c="${k}" data-k="cuando" value="${esc(c.cuando)}"></div>
        <div class="fld"><label for="ia-${i}-c${k}-entonces">Entonces</label><input id="ia-${i}-c${k}-entonces" data-i="${i}" data-c="${k}" data-k="entonces" value="${esc(c.entonces)}"></div>
      </div>
      <button type="button" class="sm del" data-act="del-crit" data-i="${i}" data-c="${k}" aria-label="Quitar criterio ${k + 1} de la historia ${i + 1}">Quitar criterio</button></fieldset>`).join('') ||
      '<p class="help">Esta historia no tiene criterios de aceptación. Agrega al menos uno.</p>';
  }

  function tarjeta(it, i) {
    const sevOpts = SEVERIDADES.map(s => `<option value="${s.n}"${it.severidad === s.n ? ' selected' : ''}>${s.n} — ${esc(s.label)}</option>`).join('');
    const heuOpts = HEURISTICAS.map((h, n) => `<option value="${esc(h)}"${it.heuristica === h ? ' selected' : ''}>${n + 1}. ${esc(h)}</option>`).join('');
    const spOpts = SP_OPCIONES.map(n => `<option value="${n}"${it.sp === n ? ' selected' : ''}>${n}</option>`).join('');
    const listo = !!it.agregada;
    return `<article class="scard ia-card" aria-labelledby="ia-${i}-t">
      <h4 id="ia-${i}-t">Historia ${i + 1} <span id="ia-${i}-badge">${badgeSev(it.severidad)}</span></h4>
      <p class="help">Observación original: «${esc(it.observacion)}»</p>
      <div class="cols"><div>
        ${fld(`ia-${i}-como`, 'Como (rol)', `<input id="ia-${i}-como" data-i="${i}" data-f="como" value="${esc(it.como)}" aria-describedby="ia-${i}-como-h ia-${i}-como-e">`, 'Quién necesita la función.')}
        ${fld(`ia-${i}-quiero`, 'Quiero (acción)', `<textarea id="ia-${i}-quiero" rows="2" data-i="${i}" data-f="quiero" aria-describedby="ia-${i}-quiero-h ia-${i}-quiero-e">${esc(it.quiero)}</textarea>`, 'Qué quiere hacer el usuario.')}
        ${fld(`ia-${i}-para`, 'Para (beneficio)', `<textarea id="ia-${i}-para" rows="2" data-i="${i}" data-f="para" aria-describedby="ia-${i}-para-h ia-${i}-para-e">${esc(it.para)}</textarea>`, 'El valor que obtiene.')}
      </div><div>
        ${fld(`ia-${i}-sev`, `Severidad ${tooltip('Escala de Nielsen: 0 no es un problema, 1 cosmético, 2 menor, 3 mayor, 4 catastrófico. Define la prioridad y el valor de negocio al agregar al backlog.')}`, `<select id="ia-${i}-sev" data-i="${i}" data-f="severidad" aria-describedby="ia-${i}-sev-h ia-${i}-sev-e">${sevOpts}</select>`, '')}
        ${fld(`ia-${i}-heu`, 'Heurística de Nielsen', `<select id="ia-${i}-heu" data-i="${i}" data-f="heuristica" aria-describedby="ia-${i}-heu-h ia-${i}-heu-e">${heuOpts}</select>`, '')}
        ${fld(`ia-${i}-sp`, 'Story Points', `<select id="ia-${i}-sp" data-i="${i}" data-f="sp" aria-describedby="ia-${i}-sp-h ia-${i}-sp-e">${spOpts}</select>`, 'Esfuerzo estimado para el backlog.')}
      </div></div>
      <h5>Criterios de aceptación</h5>
      <div id="ia-${i}-crits">${critHTML(i)}</div>
      <div class="err" id="ia-${i}-criterios-e" aria-live="polite"></div>
      <div class="row">
        <button type="button" class="btn sm" data-act="add-crit" data-i="${i}">+ Agregar criterio</button>
        <button type="button" class="p" data-act="backlog" data-i="${i}" id="ia-${i}-bl"${listo ? ' disabled' : ''}>${listo ? 'Agregada como ' + esc(it.agregada) : 'Agregar al Product Backlog'}</button>
        <span class="help" id="ia-${i}-st" role="status">${listo ? `Agregada al Product Backlog como ${esc(it.agregada)}.` : ''}</span>
      </div></article>`;
  }

  function pintarResultado() {
    const n = EST.items.length, gem = EST.fuente === 'gemini';
    $('#ia-res').innerHTML = `<h4 id="ia-rt" tabindex="-1">Resultado: ${n} historia${n === 1 ? '' : 's'}
        <span class="badge ${gem ? 'b-ia' : 'b-reglas'}">${gem ? 'Generado con Gemini (gratuito)' : 'Generado por reglas (sin IA)'}</span></h4>
      ${EST.aviso ? `<p class="aviso">${esc(EST.aviso)}</p>` : ''}
      <p><strong>Resumen:</strong> ${esc(EST.resumen)}</p>
      <p class="help"><strong>Escala de severidad (Nielsen):</strong> ${SEVERIDADES.map(s => `${s.n} ${esc(s.label)}`).join(' · ')}. Todos los campos de las tarjetas son editables: revísalos antes de agregar al backlog.</p>
      <div class="row no-print">
        <button type="button" class="btn" id="ia-md">Exportar Markdown (.md)</button>
        <button type="button" class="btn" id="ia-pdf">Exportar PDF</button>
        <span class="help" id="ia-exp" role="status"></span>
      </div>
      <div id="ia-cards">${EST.items.map(tarjeta).join('')}</div>`;
  }

  /* ── Exportaciones ─────────────────────────────────────────── */
  function markdown() {
    const fuente = EST.fuente === 'gemini' ? `Gemini (${EST.modelo || 'modelo gratuito'})` : 'reglas (sin IA)';
    let t = `# Historias de usuario generadas con IA\n\n_Fecha: ${hoyISO()} · Fuente: ${fuente}_\n\n## Resumen\n\n${EST.resumen}\n\n`;
    EST.items.forEach((it, i) => {
      const crit = it.criterios.filter(c => c.dado.trim() && c.cuando.trim() && c.entonces.trim());
      t += `---\n\n## [HU-IA-${String(i + 1).padStart(2, '0')}] ${recorta(it.quiero, 70)}\n\n` +
        `**Historia:** Como ${it.como}, quiero ${it.quiero}, para ${it.para}.\n\n` +
        `**Severidad:** ${it.severidad} (${sevLabel(it.severidad)}) · **Heurística de Nielsen:** ${it.heuristica}\n\n` +
        `**Observación original:**\n> ${it.observacion}\n\n### Criterios de aceptación\n\n` +
        (crit.length ? crit.map(c => `- [ ] **Dado** ${c.dado}, **cuando** ${c.cuando}, **entonces** ${c.entonces}.`).join('\n') : '- [ ] (sin criterios definidos)') +
        `\n\n**Etiquetas sugeridas:** \`usabilidad\`, \`severidad-${it.severidad}\`\n\n`;
    });
    return t;
  }

  function descargar(nombre, blob) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const pdfTxt = s => String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D«»]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/[^\u0020-\u00FF\n]/g, '?');

  async function cargarJsPDF() {
    if (window.jspdf && window.jspdf.jsPDF) return window.jspdf.jsPDF;
    await new Promise((ok, ko) => {
      const s = document.createElement('script'); s.src = JSPDF_URL; s.onload = ok; s.onerror = () => ko(new Error('carga')); document.head.appendChild(s);
    });
    return window.jspdf.jsPDF;
  }

  async function exportarPDF() {
    const msg = $('#ia-exp'), nombre = `historias-ia-${hoyISO()}.pdf`;
    msg.textContent = 'Preparando PDF…';
    try {
      const JsPDF = await cargarJsPDF(), doc = new JsPDF({ unit: 'mm', format: 'a4' });
      const M = 15, ANCHO = 180, LIM = 282; let y = M;
      const w = (txt, { size = 10, bold = false, gap = 1.5 } = {}) => {
        doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size);
        const paso = size * 0.45;
        doc.splitTextToSize(pdfTxt(txt), ANCHO).forEach(l => { if (y + paso > LIM) { doc.addPage(); y = M; } doc.text(l, M, y); y += paso; });
        y += gap;
      };
      w('Historias de usuario generadas con IA', { size: 16, bold: true, gap: 2 });
      w(`Fecha: ${hoyISO()} · Fuente: ${EST.fuente === 'gemini' ? `Gemini (${EST.modelo || 'modelo gratuito'})` : 'reglas (sin IA)'}`, { size: 9, gap: 3 });
      w('Resumen', { size: 12, bold: true }); w(EST.resumen, { gap: 4 });
      EST.items.forEach((it, i) => {
        w(`HU-IA-${String(i + 1).padStart(2, '0')}: ${recorta(it.quiero, 90)}`, { size: 12, bold: true });
        w(`Como ${it.como}, quiero ${it.quiero}, para ${it.para}.`);
        w(`Severidad: ${it.severidad} (${sevLabel(it.severidad)}) · Heurística: ${it.heuristica}`, { size: 9 });
        w(`Observación original: ${it.observacion}`, { size: 9 });
        w('Criterios de aceptación:', { bold: true, gap: 0.5 });
        const crit = it.criterios.filter(c => c.dado.trim() && c.cuando.trim() && c.entonces.trim());
        (crit.length ? crit : [{ dado: '-', cuando: '-', entonces: 'sin criterios definidos' }]).forEach(c => w(`- Dado ${c.dado}, cuando ${c.cuando}, entonces ${c.entonces}.`, { gap: 0.8 }));
        y += 4;
      });
      doc.save(nombre);
      msg.textContent = `Se descargó ${nombre}.`;
    } catch {
      msg.textContent = '✕ No se pudo generar el PDF (¿sin internet?). Usa "Exportar Markdown" o imprime esta página.';
    }
  }

  /* ── Acciones ──────────────────────────────────────────────── */
  async function agregarAlBacklog(i) {
    const it = EST.items[i], errs = {};
    if (!it.como.trim()) errs.como = 'Indica el rol.';
    if (!it.quiero.trim()) errs.quiero = 'Indica qué quiere hacer el usuario.';
    if (!it.para.trim()) errs.para = 'Indica el beneficio.';
    const crit = it.criterios.filter(c => c.dado.trim() || c.cuando.trim() || c.entonces.trim());
    if (crit.some(c => !(c.dado.trim() && c.cuando.trim() && c.entonces.trim()))) errs.criterios = 'Completa Dado, Cuando y Entonces en cada criterio, o quita el que esté incompleto.';
    ['como', 'quiero', 'para', 'criterios'].forEach(k => { const e = $(`#ia-${i}-${k}-e`); if (e) e.textContent = errs[k] ? '✕ ' + errs[k] : ''; });
    ['como', 'quiero', 'para'].forEach(k => { const el = $(`#ia-${i}-${k}`); if (el) el.toggleAttribute('aria-invalid', !!errs[k]); });
    const st = $(`#ia-${i}-st`), btn = $(`#ia-${i}-bl`);
    const primero = Object.keys(errs)[0];
    if (primero) { st.textContent = 'Revisa los campos marcados.'; const el = $(`#ia-${i}-${primero}`) || $(`#ia-${i}-crits input`); if (el) el.focus(); return; }
    btn.disabled = true; st.textContent = 'Agregando…';
    const body = { como: it.como.trim(), quiero: it.quiero.trim(), para: it.para.trim(), prioridad: prioDeSev(it.severidad), businessValue: BV_POR_SEV[it.severidad], storyPoints: it.sp,
      criterios: crit.map(c => ({ dado: c.dado.trim(), cuando: c.cuando.trim(), entonces: c.entonces.trim() })) };
    let r, data = null;
    try { r = await fetch('/api/backlog', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); data = await r.json(); } catch { r = null; }
    if (r && r.ok) {
      it.agregada = data.id; btn.textContent = 'Agregada como ' + data.id;
      st.textContent = `Agregada al Product Backlog como ${data.id} (prioridad ${body.prioridad}, valor de negocio ${body.businessValue}). Puedes ajustarla en el módulo Product Backlog.`;
    } else {
      btn.disabled = false;
      const er = data && data.errores; st.textContent = '✕ ' + (er ? Object.values(er)[0] : 'No se pudo conectar con el servidor.');
    }
  }

  async function generar(ev) {
    ev.preventDefault();
    if (ocupado) return;
    tocado = true;
    const msg = validar(EST.texto), err = $('#ia-obs-e'), ta = $('#ia-obs');
    err.textContent = msg ? '✕ ' + msg : ''; ta.toggleAttribute('aria-invalid', !!msg);
    if (msg) { ta.focus(); return; }
    ocupado = true;
    const btn = $('#ia-gen'), estado = $('#ia-estado');
    btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    estado.innerHTML = '<span class="loader"></span> Analizando las observaciones con IA… puede tardar hasta un minuto.';
    $('#ia-res').innerHTML = '';
    let r = null, data = null;
    try { r = await fetch('/api/analisis', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ observaciones: EST.texto }) }); data = await r.json(); } catch { r = null; }
    ocupado = false; btn.disabled = false; btn.removeAttribute('aria-busy');
    if (!r || !r.ok) {
      estado.textContent = '';
      const m = !r ? 'No se pudo conectar con el servidor. Revisa que esté en ejecución e inténtalo de nuevo.' : (data && data.errores && data.errores.observaciones) || 'No se pudo analizar. Inténtalo de nuevo.';
      err.textContent = '✕ ' + m; ta.setAttribute('aria-invalid', 'true'); ta.focus();
      return;
    }
    EST.items = data.historias.map(h => ({ ...h, sp: 3, agregada: '' }));
    EST.resumen = data.resumen; EST.fuente = data.fuente; EST.modelo = data.modelo || ''; EST.aviso = data.aviso || '';
    estado.textContent = `Listo: ${EST.items.length} historia${EST.items.length === 1 ? '' : 's'} generada${EST.items.length === 1 ? '' : 's'}.`;
    pintarResultado();
    $('#ia-rt').focus();
  }

  /* ── Enlace con la página ──────────────────────────────────── */
  function enlazar() {
    const ta = $('#ia-obs'), cont = $('#ia-cont');
    const contar = () => {
      const n = lineasDe(ta.value).length;
      cont.textContent = `${n} / ${MAX_LINEAS} líneas`; cont.classList.toggle('err', n > MAX_LINEAS);
    };
    ta.value = EST.texto; contar();
    ta.addEventListener('input', () => {
      EST.texto = ta.value; contar();
      if (tocado) { const m = validar(ta.value); $('#ia-obs-e').textContent = m ? '✕ ' + m : ''; ta.toggleAttribute('aria-invalid', !!m); }
    });
    $('#ia-f').onsubmit = generar;
    $('#ia-limpiar').onclick = () => {
      EST.texto = ''; EST.items = []; ta.value = ''; tocado = false; contar();
      $('#ia-obs-e').textContent = ''; ta.removeAttribute('aria-invalid'); $('#ia-estado').textContent = ''; $('#ia-res').innerHTML = ''; ta.focus();
    };
    fetch('/api/ia/estado').then(r => r.json()).then(e => {
      $('#ia-modo').textContent = e.gemini ? 'Modo: Gemini (gratuito) con respaldo por reglas.' : 'Modo: reglas (sin clave de Gemini en .env).';
    }).catch(() => { $('#ia-modo').textContent = ''; });

    const res = $('#ia-res');
    res.addEventListener('input', ev => {
      const t = ev.target, i = Number(t.dataset.i); if (Number.isNaN(i)) return;
      const it = EST.items[i];
      if (t.dataset.c !== undefined) { it.criterios[Number(t.dataset.c)][t.dataset.k] = t.value; return; }
      const f = t.dataset.f; if (!f) return;
      it[f] = f === 'severidad' || f === 'sp' ? Number(t.value) : t.value;
      if (f === 'severidad') $(`#ia-${i}-badge`).innerHTML = badgeSev(it.severidad);
    });
    res.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.id === 'ia-md') {
        const nombre = `historias-ia-${hoyISO()}.md`;
        descargar(nombre, new Blob([markdown()], { type: 'text/markdown;charset=utf-8' })); $('#ia-exp').textContent = `Se descargó ${nombre}.`; return;
      }
      if (b.id === 'ia-pdf') { exportarPDF(); return; }
      const i = Number(b.dataset.i);
      if (b.dataset.act === 'add-crit') {
        EST.items[i].criterios.push({ dado: '', cuando: '', entonces: '' }); $(`#ia-${i}-crits`).innerHTML = critHTML(i);
        const k = EST.items[i].criterios.length - 1; $(`#ia-${i}-c${k}-dado`).focus();
      }
      if (b.dataset.act === 'del-crit') {
        EST.items[i].criterios.splice(Number(b.dataset.c), 1); $(`#ia-${i}-crits`).innerHTML = critHTML(i);
        const add = document.querySelector(`[data-act="add-crit"][data-i="${i}"]`); if (add) add.focus();
      }
      if (b.dataset.act === 'backlog') agregarAlBacklog(i);
    });
    if (EST.items.length) pintarResultado();
  }

  window.Asistente = { html, enlazar };
})();