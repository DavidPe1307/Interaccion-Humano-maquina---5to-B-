const http = require('http'), fs = require('fs'), path = require('path');
const { seed } = require('./seed');
const MJ = require('./mejorar');
const PORT = process.env.PORT || 3000, DIR = path.join(__dirname, 'data'), DB = path.join(DIR, 'db.json');
const HN = { H1: 'Visibilidad del estado', H2: 'Lenguaje del usuario', H3: 'Control y libertad', H4: 'Consistencia', H5: 'Prevención de errores', H6: 'Reconocer antes que recordar', H7: 'Flexibilidad y eficiencia', H8: 'Diseño minimalista y contraste', H9: 'Recuperarse de errores', H10: 'Ayuda y documentación', SC: 'Sin clasificar' };

const leer = () => { try { return JSON.parse(fs.readFileSync(DB, 'utf8')); } catch { return seed(); } };
const guardar = d => { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(DB, JSON.stringify(d, null, 2)); };
if (!fs.existsSync(DB)) guardar(seed());

const txt = (b, k) => String(b[k] ?? '').trim();
function validar(b) {
  const e = {};
  if (!txt(b, 'nombre')) e.nombre = 'El nombre de la prueba es obligatorio.';
  if (!txt(b, 'participante')) e.participante = 'El código del participante es obligatorio.';
  if (!/^T\d{1,2}$/i.test(txt(b, 'codigoTarea'))) e.codigoTarea = 'Escribe el código de la tarea (ej. T1).';
  if (!txt(b, 'tarea')) e.tarea = 'Describe la tarea asignada.';
  const s = Number(b.tiempo); if (!Number.isInteger(s) || s < 1 || s > 7200) e.tiempo = 'Escribe los segundos (de 1 a 7200).';
  const er = b.errores === '' || b.errores == null ? 0 : Number(b.errores); if (!Number.isInteger(er) || er < 0) e.errores = 'Escribe un número entero (0 o más).';
  if (!['Éxito', 'Parcial', 'Fracaso'].includes(b.resultado)) e.resultado = 'Selecciona un resultado.';
  const q = Number(b.satisfaccion); if (!Number.isInteger(q) || q < 1 || q > 5) e.satisfaccion = 'Elige una satisfacción de 1 a 5.';
  return e;
}
const sig = (lista, p, w = 2) => p + String(lista.reduce((m, x) => Math.max(m, parseInt(String(x.id).replace(/\D/g, '')) || 0), 0) + 1).padStart(w, '0');

// ---------- Métricas y SUS ----------
const met = ev => ev.length ? { n: ev.length, exito: Math.round(100 * ev.filter(e => e.resultado === 'Éxito').length / ev.length),
  tiempo: Math.round(ev.reduce((a, e) => a + e.tiempo, 0) / ev.length), errores: +(ev.reduce((a, e) => a + e.errores, 0) / ev.length).toFixed(1),
  sat: +(ev.reduce((a, e) => a + e.satisfaccion, 0) / ev.length).toFixed(1) } : null;
const susPuntaje = r => r.reduce((a, v, i) => a + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5;

// ---------- IA: clasificación y priorización (reglas) + Gemini opcional ----------
const REGLAS = [[/contraste|color|leer|letra|pequeñ/i, 'H8'], [/carga|tarda|lent|esper|progreso|estado/i, 'H1'], [/deshacer|cancel|volver|descartar|quitar/i, 'H3'],
  [/error|mensaje|valid/i, 'H9'], [/filtro|encuentr|ayuda|instruc|entend|no sé|dud|escond/i, 'H6'], [/jerga|técnic|palabra|formato/i, 'H2']];
const heur = t => (REGLAS.find(([r]) => r.test(t)) || [0, 'SC'])[1];
const sevObs = t => /no (pude|puedo|logr|entend|encuentr)|no se (encuentr|entiend)|fracas|imposible|error|falla/i.test(t) ? 3 : /tarda|lent|confus|dud|escond/i.test(t) ? 2 : 1;
const prio = (h, bajas) => { const sc = h.severidad + (bajas.includes(h.tarea) ? 1 : 0); return h.severidad >= 3 || sc >= 4 ? 'Alta' : sc >= 2 ? 'Media' : 'Baja'; };
const SP = { Alta: 5, Media: 3, Baja: 2 };

function porReglas(hs, bajas) {
  return hs.map(h => {
    const p = prio(h, bajas), rec = h.recomendacion || `Resolver la observación «${h.titulo}»`, tareas = [`Implementar: ${rec}`];
    if (/contraste|color|etiqueta|rol|teclado|foco|aria/i.test(rec + h.titulo)) tareas.push('Verificar con WAVE y navegación por teclado (WCAG 2.2 AA).');
    tareas.push(`Probar la tarea ${h.tarea || 'afectada'} con al menos 3 participantes y registrar el resultado en el dashboard.`);
    return { hallazgo: h.id, titulo: h.titulo.split(/[:.]/)[0].slice(0, 80), historia: h.historia || `Como investigador quiero que se resuelva: ${h.titulo}`, prioridad: p, sp: SP[p], tareas,
      criterios: [`Dado que el usuario está en «${h.pantalla || 'la aplicación'}», cuando usa la función afectada, entonces el problema ${h.id} ya no se reproduce.`,
        `La tarea ${h.tarea || 'afectada'} alcanza al menos 80 % de éxito en la revalidación.`, 'El cambio cumple los criterios de contraste y foco visible de WCAG 2.2 AA.'] };
  });
}
async function gemini(metricas, hs, bajas) {
  const key = process.env.GEMINI_API_KEY; if (!key) return null;
  const GB = process.env.GEMINI_BASE || 'https://generativelanguage.googleapis.com/v1beta';
  const prompt = `Eres analista UX. Con estos datos reales de pruebas de usabilidad, devuelve SOLO JSON {"resumen":"3 frases","historias":[{"hallazgo":"id","titulo":"","historia":"Como...quiero...para...","prioridad":"Alta|Media|Baja","sp":2,"tareas":["tarea técnica"],"criterios":["criterio verificable"]}]}. Una historia por hallazgo, prioriza por severidad y por tareas con éxito bajo (${bajas.join(',') || 'ninguna'}). Español.\nDATOS: ${JSON.stringify({ metricas, hallazgos: hs.map(({ id, titulo, heuristica, severidad, tarea, recomendacion }) => ({ id, titulo, heuristica, severidad, tarea, recomendacion })) })}`;
  const llamar = m => fetch(`${GB}/models/${m}:generateContent`, { method: 'POST', signal: AbortSignal.timeout(25000),
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.3 } }) });
  // Si el modelo no existe (404), se pregunta a Gemini qué modelos flash tiene tu clave y se usa el más nuevo.
  const elegir = async () => {
    const r = await fetch(`${GB}/models?pageSize=200`, { headers: { 'x-goog-api-key': key }, signal: AbortSignal.timeout(10000) }); if (!r.ok) return null;
    const ok = ((await r.json()).models || []).filter(x => (x.supportedGenerationMethods || []).includes('generateContent')).map(x => x.name.replace('models/', ''));
    const ver = n => parseFloat(n.match(/gemini-([\d.]+)-flash$/)[1]);
    return ok.filter(n => /^gemini-[\d.]+-flash$/.test(n)).sort((x, y) => ver(y) - ver(x))[0] || ok.find(n => /flash/.test(n) && !/lite|image|tts|live|exp/.test(n)) || null;
  };
  let model = process.env.GEMINI_MODEL || 'gemini-2.5-flash', r = await llamar(model);
  if (r.status === 404) { const m = await elegir(); if (m && m !== model) { model = m; r = await llamar(m); } }
  if (!r.ok) { let d = ''; try { d = (await r.json()).error.message.slice(0, 140); } catch {} throw new Error('Gemini HTTP ' + r.status + (d ? ': ' + d : '')); }
  const o = JSON.parse((await r.json()).candidates[0].content.parts[0].text);
  if (!Array.isArray(o.historias) || !o.historias.length) throw new Error('Respuesta sin historias');
  o.historias = o.historias.map(x => ({ hallazgo: String(x.hallazgo || ''), titulo: String(x.titulo || 'Historia'), historia: String(x.historia || ''), prioridad: ['Alta', 'Media', 'Baja'].includes(x.prioridad) ? x.prioridad : 'Media',
    sp: [1, 2, 3, 5, 8].includes(x.sp) ? x.sp : 3, tareas: [].concat(x.tareas || []).map(String), criterios: [].concat(x.criterios || []).map(String) }));
  return o;
}
async function analizar(d, observaciones) {
  observaciones.forEach(t => d.hallazgos.push({ id: sig(d.hallazgos, 'O-'), pantalla: 'Observación de sesión', titulo: t, heuristica: heur(t), severidad: sevObs(t), tarea: '', recomendacion: '', historia: '', mejora: '', validacion: '', estado: 'Pendiente', origen: 'observacion' }));
  const final = d.evaluaciones.filter(e => e.fase === 'final'), base = final.length >= 3 ? final : d.evaluaciones, bajas = [];
  [...new Set(base.map(e => e.codigoTarea))].forEach(t => { const m = met(base.filter(e => e.codigoTarea === t)); if (m && m.exito < 70) bajas.push(t); });
  const pend = d.hallazgos.filter(h => h.estado !== 'Validado').sort((a, b) => b.severidad - a.severidad);
  const metricas = { porTarea: Object.fromEntries([...new Set(base.map(e => e.codigoTarea))].map(t => [t, met(base.filter(e => e.codigoTarea === t))])), global: met(base) };
  let fuente = 'reglas', aviso = '', salida = null;
  try { salida = await gemini(metricas, pend, bajas); if (salida) fuente = 'gemini'; else aviso = 'No hay GEMINI_API_KEY: se usó el análisis por reglas.'; }
  catch (e) { aviso = 'Gemini no respondió (' + e.message + '): se usó el análisis por reglas.'; }
  let historias = salida ? salida.historias : porReglas(pend, bajas);
  const orden = { Alta: 0, Media: 1, Baja: 2 }; historias.sort((a, b) => orden[a.prioridad] - orden[b.prioridad] || b.sp - a.sp);
  d.backlog = historias.map((h, i) => ({ ...h, id: 'HU-' + String(i + 1).padStart(2, '0'), estado: 'Por hacer', responsable: '' }));
  const cnt = (f) => pend.reduce((a, h) => (a[f(h)] = (a[f(h)] || 0) + 1, a), {});
  const resumen = salida?.resumen || `Se analizaron ${base.length} registros y ${pend.length} hallazgos pendientes. ${bajas.length ? 'Tareas con éxito menor al 70 %: ' + bajas.join(', ') + '.' : 'Ninguna tarea baja del 70 % de éxito.'} Se priorizó por severidad y desempeño de la tarea.`;
  guardar(d);
  return { fuente, aviso, resumen, clasificacion: { severidad: cnt(h => h.severidad), heuristica: Object.fromEntries(Object.entries(cnt(h => h.heuristica)).map(([k, v]) => [k + ' · ' + HN[k], v])) }, backlog: d.backlog };
}

// ---------- Exportación ----------
function pdf(md) {
  const lat = s => s.replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/[—–]/g, '-').replace(/≥/g, '>=').replace(/…/g, '...').replace(/[·•]/g, '-').replace(/[^\x00-\xFF]/g, '?');
  const L = [];
  for (const raw of md.split('\n')) {
    let t = lat(raw.replace(/\*\*|`/g, '')), f = 1, s = 10, w = 95;
    if (t.startsWith('## ')) { t = t.slice(3); f = 2; s = 12; w = 80; } else if (t.startsWith('# ')) { t = t.slice(2); f = 2; s = 15; w = 62; }
    if (!t.trim()) { L.push({ t: '', f: 1, s: 10 }); continue; }
    let cur = ''; for (const wd of t.split(' ')) { if ((cur + ' ' + wd).length > w) { L.push({ t: cur, f, s }); cur = '   ' + wd; } else cur = cur ? cur + ' ' + wd : wd; }
    L.push({ t: cur, f, s });
  }
  const pages = []; for (let i = 0; i < L.length; i += 52) pages.push(L.slice(i, i + 52));
  const esc = s => s.replace(/[\\()]/g, '\\$&');
  const objs = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${5 + 2 * i} 0 R`).join(' ')}]>>`,
    '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'];
  pages.forEach((p, i) => {
    const c = 'BT 50 800 Td 15 TL\n' + p.map(l => `/F${l.f} ${l.s} Tf (${esc(l.t)}) Tj T*`).join('\n') + '\nET';
    objs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6 + 2 * i} 0 R>>`, `<</Length ${Buffer.byteLength(c, 'latin1')}>>\nstream\n${c}\nendstream`);
  });
  let out = '%PDF-1.4\n'; const off = [];
  objs.forEach((o, i) => { off.push(Buffer.byteLength(out, 'latin1')); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return Buffer.from(out, 'latin1');
}

// ---------- HTTP ----------
const cuerpo = req => new Promise((ok, no) => { let raw = ''; req.on('data', c => { raw += c; if (raw.length > 1e6) { req.destroy(); no(new Error('grande')); } }); req.on('end', () => { try { ok(raw ? JSON.parse(raw) : {}); } catch { no(new Error('json')); } }); req.on('error', no); });

http.createServer(async (req, res) => {
  const url = req.url.split('?')[0], m = req.method;
  const enviar = (c, t, b, h = {}) => { res.writeHead(c, { 'Content-Type': t, ...h }); res.end(b); };
  const json = (c, o) => enviar(c, 'application/json; charset=utf-8', JSON.stringify(o));
  try {
    if (m === 'GET' && url === '/') return enviar(200, 'text/html; charset=utf-8', fs.readFileSync(path.join(__dirname, 'public', 'index.html')));
    if (m === 'GET' && url === '/api/datos') return json(200, { ...leer(), heuristicas: HN });
    if (url === '/api/evaluaciones' && m === 'POST') {
      const b = await cuerpo(req), errores = validar(b); if (Object.keys(errores).length) return json(400, { errores });
      const d = leer(), ev = { id: sig(d.evaluaciones, 'E', 3), nombre: txt(b, 'nombre'), participante: txt(b, 'participante'), codigoTarea: txt(b, 'codigoTarea').toUpperCase(), tarea: txt(b, 'tarea'),
        tiempo: Number(b.tiempo), errores: b.errores === '' || b.errores == null ? 0 : Number(b.errores), resultado: b.resultado, satisfaccion: Number(b.satisfaccion), notas: txt(b, 'notas'),
        fase: b.fase === 'inicial' ? 'inicial' : 'final', fecha: new Date().toISOString().slice(0, 10), origen: 'registro' };
      d.evaluaciones.push(ev); guardar(d); return json(201, ev);
    }
    if (url === '/api/hallazgos' && m === 'POST') {
      const b = await cuerpo(req), e = {};
      if (!txt(b, 'titulo')) e.titulo = 'Describe el hallazgo.';
      if (!(b.heuristica in HN)) e.heuristica = 'Elige una heurística.';
      const sv = Number(b.severidad); if (!Number.isInteger(sv) || sv < 0 || sv > 4) e.severidad = 'Severidad de 0 a 4.';
      if (Object.keys(e).length) return json(400, { errores: e });
      const d = leer(), h = { id: sig(d.hallazgos.filter(x => x.id.startsWith('P-')), 'P-'), pantalla: txt(b, 'pantalla'), titulo: txt(b, 'titulo'), heuristica: b.heuristica, severidad: sv, tarea: txt(b, 'tarea').toUpperCase(),
        recomendacion: txt(b, 'recomendacion'), historia: '', mejora: '', validacion: '', estado: 'Pendiente', origen: 'registro' };
      d.hallazgos.push(h); guardar(d); return json(201, h);
    }
    let mt;
    if ((mt = url.match(/^\/api\/hallazgos\/([\w-]+)$/)) && m === 'PATCH') {
      const b = await cuerpo(req), d = leer(), h = d.hallazgos.find(x => x.id === mt[1]); if (!h) return json(404, { error: 'No existe' });
      if (['Pendiente', 'En progreso', 'Implementado', 'Validado'].includes(b.estado)) h.estado = b.estado;
      if (b.mejora != null) h.mejora = String(b.mejora).slice(0, 500); if (b.validacion != null) h.validacion = String(b.validacion).slice(0, 500);
      guardar(d); return json(200, h);
    }
    if (url === '/api/ia/analizar' && m === 'POST') {
      const b = await cuerpo(req), obs = String(b.observaciones || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 30);
      return json(200, await analizar(leer(), obs));
    }
    if (url === '/api/backlog' && m === 'PUT') {
      const b = await cuerpo(req), d = leer(); if (!Array.isArray(b)) return json(400, { error: 'Se esperaba una lista' });
      d.backlog = b.slice(0, 200).map(h => ({ id: String(h.id), hallazgo: String(h.hallazgo || ''), titulo: String(h.titulo || '').slice(0, 200), historia: String(h.historia || '').slice(0, 800),
        prioridad: ['Alta', 'Media', 'Baja'].includes(h.prioridad) ? h.prioridad : 'Media', sp: Math.min(21, Math.max(1, parseInt(h.sp) || 1)), tareas: [].concat(h.tareas || []).map(String), criterios: [].concat(h.criterios || []).map(String),
        estado: ['Por hacer', 'En curso', 'Hecho'].includes(h.estado) ? h.estado : 'Por hacer', responsable: String(h.responsable || '') }));
      guardar(d); return json(200, d.backlog);
    }
    if (url === '/api/sus' && m === 'POST') {
      const b = await cuerpo(req), r = b.respuestas;
      if (!txt(b, 'participante') || !Array.isArray(r) || r.length !== 10 || r.some(v => !Number.isInteger(v) || v < 1 || v > 5)) return json(400, { error: 'Completa las 10 preguntas y el código del participante.' });
      const d = leer(), s = { id: sig(d.sus, 'S'), fase: b.fase === 'inicial' ? 'inicial' : 'final', participante: txt(b, 'participante'), respuestas: r, puntaje: susPuntaje(r) };
      d.sus.push(s); guardar(d); return json(201, s);
    }
    if (url === '/api/mejorar/analizar' && m === 'POST') {   // Interfaz mejorada: auditoría + mejoras por reglas (sin IA, sin internet)
      const b = await cuerpo(req), n = MJ.normalizar(b.html); if (n.error) return json(400, { error: n.error });
      const analisis = MJ.auditar(n.html), r = MJ.mejorarPorReglas(n.html), despues = MJ.auditar(r.html);
      return json(200, { analisis, reglas: { html: r.html, cambios: r.cambios, puntaje: despues.puntaje, pendientes: despues.hallazgos } });
    }
    if (url === '/api/mejorar/ia' && m === 'POST') {          // Interfaz mejorada: rediseño con Gemini (reintenta; si falla, queda la versión por reglas)
      const b = await cuerpo(req), n = MJ.normalizar(b.html); if (n.error) return json(400, { error: n.error });
      const r = await MJ.geminiRediseno(n.html, MJ.auditar(n.html).hallazgos, String(b.contexto || ''));
      if (!r.ok) return json(200, { ok: false, aviso: r.aviso, motivo: r.motivo });
      return json(200, { ok: true, html: r.html, modelo: r.modelo, intentos: r.intentos, puntaje: MJ.auditar(r.html).puntaje });
    }
    if (url === '/api/pdf' && m === 'POST') {
      const b = await cuerpo(req); return enviar(200, 'application/pdf', pdf(String(b.md || '').slice(0, 2e5)), { 'Content-Disposition': 'attachment; filename="sprint-backlog.pdf"' });
    }
    enviar(404, 'text/plain; charset=utf-8', 'No encontrado');
  } catch (e) { json(400, { errores: { general: 'Solicitud inválida.' } }); }
}).listen(PORT, () => console.log(`Usability Test Dashboard en http://localhost:${PORT}`));
