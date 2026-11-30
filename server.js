const http = require('http'), fs = require('fs'), path = require('path');

// Lee .env sin dependencias (no pisa variables que ya existan en el entorno).
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  });
} catch { /* sin .env: se usa el respaldo por reglas */ }

const IA = require('./ia');
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const F = n => path.join(DATA_DIR, n + '.json');
const EVAL_FILE = F('evaluaciones'), HALL_FILE = F('hallazgos'), BACK_FILE = F('backlog'),
  SPRINT_FILE = F('sprints'), TAREA_FILE = F('tareas'), RETRO_FILE = F('retros'), EVID_FILE = F('evidencias');

const EQUIPO = ['David Pérez', 'Martin Palacios', 'Sheyla Pacha'];
const ESTADOS = ['Pendiente', 'En progreso', 'En revisión', 'Terminado'];
const PRIORIDADES = ['Alta', 'Media', 'Baja'];

/* ── Persistencia genérica ───────────────────────────────────── */
const leerJSON = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return []; } };
const guardarJSON = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(d, null, 2)); };

/* ── Utilidades de validación ────────────────────────────────── */
const esObjeto = b => b && typeof b === 'object' && !Array.isArray(b);
const txt = (b, k) => String(b[k] ?? '').trim();
const entero = (v, min, max) => v !== '' && v != null && Number.isInteger(Number(v)) && Number(v) >= min && Number(v) <= max;
const fechaValida = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const hoy = () => new Date().toISOString().slice(0, 10);

/* ── Evaluaciones ────────────────────────────────────────────── */
function validarEval(b) {
  const e = {}, t = k => String(b[k] ?? '').trim();
  if (!t('nombre')) e.nombre = 'El nombre de la prueba es obligatorio.';
  if (!t('participante')) e.participante = 'El código del participante es obligatorio.';
  if (!t('tarea')) e.tarea = 'Describe la tarea asignada.';
  const s = Number(b.tiempo);
  if (!Number.isInteger(s) || s < 1 || s > 7200) e.tiempo = 'Escribe los segundos (de 1 a 7200).';
  const er = b.errores === '' || b.errores == null ? 0 : Number(b.errores);
  if (!Number.isInteger(er) || er < 0) e.errores = 'Escribe un número entero (0 o más).';
  if (!['Éxito', 'Parcial', 'Fracaso'].includes(b.resultado)) e.resultado = 'Selecciona un resultado.';
  const q = Number(b.satisfaccion);
  if (!Number.isInteger(q) || q < 1 || q > 5) e.satisfaccion = 'Elige una satisfacción de 1 a 5.';
  if (b.version !== undefined && !['inicial', 'final'].includes(b.version)) e.version = 'La versión debe ser "inicial" o "final".';
  return e;
}
const limpiarEval = b => ({
  nombre: String(b.nombre).trim(), participante: String(b.participante).trim(), tarea: String(b.tarea).trim(),
  tiempo: Number(b.tiempo), errores: b.errores === '' || b.errores == null ? 0 : Number(b.errores), resultado: b.resultado,
  satisfaccion: Number(b.satisfaccion), notas: String(b.notas ?? '').trim(),
  version: ['inicial', 'final'].includes(b.version) ? b.version : 'inicial'
});

/* ── Hallazgos ───────────────────────────────────────────────── */
const HEURISTICAS = IA.HEURISTICAS;
function validarHallazgo(b) {
  const e = {}, t = k => String(b[k] ?? '').trim();
  if (!t('categoria')) e.categoria = 'La categoría es obligatoria.';
  if (!HEURISTICAS.includes(b.heuristica)) e.heuristica = 'Selecciona una heurística de Nielsen válida.';
  const sev = Number(b.severidad);
  if (!Number.isInteger(sev) || sev < 0 || sev > 4) e.severidad = 'La severidad debe ser un entero de 0 a 4.';
  if (!t('descripcion')) e.descripcion = 'La descripción es obligatoria.';
  if (!t('recomendacion')) e.recomendacion = 'La recomendación es obligatoria.';
  if (b.evaluacionId !== undefined && b.evaluacionId !== '' && !/^E\d+$/.test(String(b.evaluacionId))) {
    e.evaluacionId = 'El ID de evaluación debe tener formato E001, E002, etc.';
  }
  return e;
}
const limpiarHallazgo = b => ({
  evaluacionId: b.evaluacionId ? String(b.evaluacionId).trim() : '',
  categoria: String(b.categoria).trim(), heuristica: b.heuristica, severidad: Number(b.severidad),
  descripcion: String(b.descripcion).trim(), recomendacion: String(b.recomendacion).trim(),
  fecha: b.fecha || hoy()
});
function resumenHallazgos() {
  const lista = leerJSON(HALL_FILE), porCategoria = {}, porSeveridad = {};
  lista.forEach(h => {
    porCategoria[h.categoria] = (porCategoria[h.categoria] || 0) + 1;
    const clave = 'Severidad ' + h.severidad;
    porSeveridad[clave] = (porSeveridad[clave] || 0) + 1;
  });
  const ordenar = o => Object.entries(o).sort((a, b) => b[1] - a[1]).reduce((r, [k, v]) => { r[k] = v; return r; }, {});
  return { total: lista.length, porCategoria: ordenar(porCategoria), porSeveridad: ordenar(porSeveridad) };
}

/* ── Product Backlog (HU-07) ─────────────────────────────────── */
function validarHU(b) {
  const e = {};
  if (!txt(b, 'como')) e.como = 'Indica el rol ("Como…").';
  if (!txt(b, 'quiero')) e.quiero = 'Indica la acción ("Quiero…").';
  if (!txt(b, 'para')) e.para = 'Indica el beneficio ("Para…").';
  if (!PRIORIDADES.includes(b.prioridad)) e.prioridad = 'Selecciona Alta, Media o Baja.';
  if (!entero(b.businessValue, 1, 10)) e.businessValue = 'El Business Value es un entero de 1 a 10.';
  if (!entero(b.storyPoints, 1, 21)) e.storyPoints = 'Los Story Points son un entero de 1 a 21.';
  if (b.criterios !== undefined) {
    const c = b.criterios;
    if (!Array.isArray(c) || c.length > 10) e.criterios = 'Los criterios deben ser una lista de hasta 10.';
    else if (!c.every(x => esObjeto(x) && ['dado', 'cuando', 'entonces'].every(k => typeof x[k] === 'string' && x[k].trim() && x[k].length <= 300)))
      e.criterios = 'Cada criterio necesita Dado, Cuando y Entonces (máx. 300 caracteres).';
  }
  return e;
}
const cociente = (bv, sp) => Math.round((bv / sp) * 100) / 100;
const limpiarHU = b => ({
  como: txt(b, 'como'), quiero: txt(b, 'quiero'), para: txt(b, 'para'), prioridad: b.prioridad,
  businessValue: Number(b.businessValue), storyPoints: Number(b.storyPoints),
  cociente: cociente(Number(b.businessValue), Number(b.storyPoints)),
  // Solo se toca "criterios" si llega en la petición (así editar una historia no los borra).
  ...(b.criterios !== undefined ? { criterios: b.criterios.map(c => ({ dado: c.dado.trim(), cuando: c.cuando.trim(), entonces: c.entonces.trim() })) } : {})
});
const ordenarBacklog = l => [...l].sort((a, b) => b.cociente - a.cociente || b.businessValue - a.businessValue || a.id.localeCompare(b.id));

const SEMILLA_BACKLOG = [
  ['evaluador', 'registrar una prueba de usabilidad con tareas, tiempos y observaciones', 'analizar el desempeño de una interfaz', 'Alta', 9, 3],
  ['usuario del dashboard', 'visualizar los problemas más frecuentes', 'identificar rápidamente las principales oportunidades de mejora', 'Alta', 8, 3],
  ['docente', 'comparar el antes y el después del aplicativo', 'verificar si el rediseño mejoró la experiencia', 'Alta', 7, 3],
  ['equipo UX', 'que la IA resuma las observaciones textuales', 'acelerar la interpretación de hallazgos', 'Alta', 9, 2],
  ['equipo de proyecto', 'que la IA sugiera historias de usuario con criterios de aceptación a partir de cada hallazgo', 'priorizar mejoras en el backlog', 'Alta', 8, 3],
  ['investigador', 'exportar los borradores generados por la IA a Markdown y PDF', 'integrarlos en GitHub Issues', 'Media', 5, 2],
  ['líder del equipo', 'registrar historias de usuario en un Product Backlog', 'planificar el proyecto por sprints', 'Alta', 9, 2],
  ['integrante del equipo', 'visualizar mis tareas en un tablero', 'saber qué debo hacer y en qué estado se encuentran', 'Alta', 8, 2],
  ['equipo', 'registrar retrospectivas al cierre de cada sprint', 'mejorar el siguiente sprint', 'Media', 5, 2],
  ['usuario final', 'un formulario más claro y con validación', 'evitar errores al registrar resultados', 'Alta', 7, 2],
  ['usuario nuevo', 'navegar por el dashboard sin confusión', 'aprender el sistema rápidamente', 'Alta', 6, 3],
  ['líder del equipo', 'seleccionar historias por sprint y registrar su review', 'planificar cada sprint y evidenciar lo entregado', 'Media', 6, 3]
];
function sembrarBacklog() {
  if (fs.existsSync(BACK_FILE)) return;
  guardarJSON(BACK_FILE, SEMILLA_BACKLOG.map(([como, quiero, para, prioridad, bv, sp], i) => ({
    id: 'HU-' + String(i + 1).padStart(2, '0'), como, quiero, para, prioridad,
    businessValue: bv, storyPoints: sp, cociente: cociente(bv, sp)
  })));
}

/* ── Sprints (HU-12) ─────────────────────────────────────────── */
function validarSprint(b, lista, id) {
  const e = {};
  if (!entero(b.numero, 1, 6)) e.numero = 'El número de sprint es un entero de 1 a 6.';
  else if (lista.some(s => s.numero === Number(b.numero) && s.id !== id)) e.numero = 'Ya existe el Sprint ' + Number(b.numero) + '.';
  if (!txt(b, 'objetivo')) e.objetivo = 'Escribe el objetivo del sprint.';
  if (!fechaValida(txt(b, 'fechaInicio'))) e.fechaInicio = 'Indica una fecha de inicio válida.';
  if (!fechaValida(txt(b, 'fechaFin'))) e.fechaFin = 'Indica una fecha de fin válida.';
  else if (!e.fechaInicio && txt(b, 'fechaFin') < txt(b, 'fechaInicio')) e.fechaFin = 'La fecha de fin no puede ser anterior al inicio.';
  if (!Array.isArray(b.responsables) || !b.responsables.length || !b.responsables.every(r => EQUIPO.includes(r)))
    e.responsables = 'Selecciona al menos un responsable del equipo.';
  if (!Array.isArray(b.historias) || !b.historias.every(h => /^HU-\d+$/.test(h))) e.historias = 'Las historias no son válidas.';
  else {
    const ids = leerJSON(BACK_FILE).map(h => h.id), falta = b.historias.find(h => !ids.includes(h));
    if (falta) e.historias = 'La historia ' + falta + ' no existe en el backlog.';
  }
  if (b.reviewNotas != null && String(b.reviewNotas).length > 2000) e.reviewNotas = 'Máximo 2000 caracteres.';
  return e;
}
const limpiarSprint = b => ({
  numero: Number(b.numero), objetivo: txt(b, 'objetivo'), fechaInicio: txt(b, 'fechaInicio'), fechaFin: txt(b, 'fechaFin'),
  responsables: [...new Set(b.responsables)], historias: [...new Set(b.historias)], reviewNotas: txt(b, 'reviewNotas')
});
const ordenarSprints = l => [...l].sort((a, b) => a.numero - b.numero);

function reviewSprint(id) {
  const s = leerJSON(SPRINT_FILE).find(x => x.id === id);
  if (!s) return null;
  const tareas = leerJSON(TAREA_FILE).filter(t => t.sprint === s.numero);
  const back = leerJSON(BACK_FILE);
  const terminadas = tareas.filter(t => t.estado === 'Terminado'), pendientes = tareas.filter(t => t.estado !== 'Terminado');
  const suma = (l, k) => Math.round(l.reduce((a, t) => a + (Number(t[k]) || 0), 0) * 10) / 10;
  return {
    sprint: s, historias: s.historias.map(h => back.find(x => x.id === h)).filter(Boolean),
    terminadas, pendientes,
    resumen: {
      totalTareas: tareas.length, porcentajeTerminado: tareas.length ? Math.round(100 * terminadas.length / tareas.length) : 0,
      horasEstimadas: suma(tareas, 'horasEstimadas'), horasReales: suma(tareas, 'horasReales')
    }
  };
}

/* ── Tareas / tablero (HU-08) ────────────────────────────────── */
function validarTarea(b) {
  const e = {};
  if (!entero(b.sprint, 1, 6)) e.sprint = 'El sprint es un entero de 1 a 6.';
  if (!txt(b, 'titulo')) e.titulo = 'Escribe el título de la tarea.';
  else if (txt(b, 'titulo').length > 200) e.titulo = 'Máximo 200 caracteres.';
  if (b.historiaId != null && b.historiaId !== '' && !/^HU-\d+$/.test(b.historiaId)) e.historiaId = 'La historia no es válida.';
  if (!EQUIPO.includes(b.responsable)) e.responsable = 'Selecciona un integrante del equipo.';
  if (!ESTADOS.includes(b.estado)) e.estado = 'Selecciona un estado válido.';
  const he = Number(b.horasEstimadas);
  if (b.horasEstimadas === '' || b.horasEstimadas == null || !Number.isFinite(he) || he < 0 || he > 200) e.horasEstimadas = 'Horas estimadas: un número de 0 a 200.';
  const hr = b.horasReales === '' || b.horasReales == null ? 0 : Number(b.horasReales);
  if (!Number.isFinite(hr) || hr < 0 || hr > 200) e.horasReales = 'Horas reales: un número de 0 a 200.';
  return e;
}
const limpiarTarea = b => ({
  sprint: Number(b.sprint), historiaId: b.historiaId || '', titulo: txt(b, 'titulo'), responsable: b.responsable, estado: b.estado,
  horasEstimadas: Number(b.horasEstimadas), horasReales: b.horasReales === '' || b.horasReales == null ? 0 : Number(b.horasReales)
});

/* ── Retrospectivas (HU-09) ──────────────────────────────────── */
function validarRetro(b) {
  const e = {};
  if (!entero(b.sprint, 1, 6)) e.sprint = 'El sprint es un entero de 1 a 6.';
  [['bien', 'Cuenta qué salió bien.'], ['mejorar', 'Indica qué se puede mejorar.'], ['acuerdos', 'Escribe al menos un acuerdo.']].forEach(([k, m]) => {
    if (!txt(b, k)) e[k] = m; else if (txt(b, k).length > 2000) e[k] = 'Máximo 2000 caracteres.';
  });
  if (b.fecha != null && b.fecha !== '' && !fechaValida(String(b.fecha))) e.fecha = 'La fecha no es válida.';
  return e;
}
const limpiarRetro = b => ({ sprint: Number(b.sprint), bien: txt(b, 'bien'), mejorar: txt(b, 'mejorar'), acuerdos: txt(b, 'acuerdos'), fecha: b.fecha || hoy() });

/* ── Evidencia de mejora (HU-03) ─────────────────────────────── */
const MAX_IMG = 1024 * 1024; // 1 MB por captura (ya decodificada)
const RE_IMG = /^data:image\/(?:png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
function errorImagen(v) {
  if (v == null || v === '') return null;
  const m = typeof v === 'string' && RE_IMG.exec(v);
  if (!m) return 'La captura debe ser una imagen PNG, JPG o WebP.';
  const b64 = m[1], bytes = Math.floor(b64.length * 3 / 4) - (b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0);
  return bytes > MAX_IMG ? 'La captura supera 1 MB.' : null;
}
function validarEvid(b) {
  const e = {};
  ['pantalla', 'problema', 'propuesta', 'justificacion'].forEach(k => { if (!txt(b, k)) e[k] = 'Este campo es obligatorio.'; });
  if (b.hallazgoId != null && b.hallazgoId !== '' && !/^H\d+$/.test(b.hallazgoId)) e.hallazgoId = 'El hallazgo no es válido.';
  const a = errorImagen(b.capturaAntes), d = errorImagen(b.capturaDespues);
  if (a) e.capturaAntes = a;
  if (d) e.capturaDespues = d;
  return e;
}
const limpiarEvid = b => ({
  pantalla: txt(b, 'pantalla'), problema: txt(b, 'problema'), propuesta: txt(b, 'propuesta'), justificacion: txt(b, 'justificacion'),
  hallazgoId: b.hallazgoId || '', capturaAntes: b.capturaAntes || '', capturaDespues: b.capturaDespues || '', fecha: hoy()
});

/* ── Comparativa antes / después (HU-03) ─────────────────────── */
function comparativa() {
  const evs = leerJSON(EVAL_FILE), res = {};
  ['inicial', 'final'].forEach(v => {
    const l = evs.filter(e => (e.version || 'inicial') === v), n = l.length;
    const prom = k => n ? Math.round(l.reduce((a, e) => a + (Number(e[k]) || 0), 0) / n * 10) / 10 : null;
    res[v] = {
      n, tiempoPromedio: prom('tiempo'), erroresPromedio: prom('errores'), satisfaccionPromedio: prom('satisfaccion'),
      porcentajeExito: n ? Math.round(100 * l.filter(e => e.resultado === 'Éxito').length / n) : null
    };
  });
  return res;
}

/* ── Archivos estáticos con protección contra path traversal ─── */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff'
};
function servirEstatico(url, res) {
  const publicDir = path.join(__dirname, 'public');
  let ruta;
  try { ruta = decodeURIComponent(url.split('?')[0]); } catch { return false; }
  if (ruta === '/') ruta = '/index.html';
  const archivo = path.join(publicDir, ruta);
  if (archivo !== publicDir && !archivo.startsWith(publicDir + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Prohibido'); return true;
  }
  try {
    if (!fs.statSync(archivo).isFile()) return false;
    res.writeHead(200, { 'Content-Type': MIME[path.extname(archivo).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(archivo).pipe(res);
    return true;
  } catch { return false; }
}

/* ── Utilidades HTTP ─────────────────────────────────────────── */
const enviar = (res, code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
const json = (res, code, obj) => enviar(res, code, 'application/json; charset=utf-8', JSON.stringify(obj));

function leerBody(req, res, cb) {
  let raw = '', excedido = false;
  req.on('data', c => {
    if (excedido) return;
    raw += c;
    if (raw.length > 5e6) { excedido = true; json(res, 413, { errores: { general: 'El contenido es demasiado grande.' } }); }
  });
  req.on('end', () => {
    if (excedido) return;
    let b; try { b = JSON.parse(raw); } catch { return cb(null); }
    cb(b);
  });
}

/* ── CRUD genérico ───────────────────────────────────────────── */
function crud(req, res, url, c) {
  const m = url.match(c.idRegex);
  if (!m) return false;
  const id = m[1], noEncontrado = () => json(res, 404, { errores: { general: 'No encontrado.' } });

  if (req.method === 'GET' && !id) { const l = leerJSON(c.file); json(res, 200, c.ordenar ? c.ordenar(l) : l); return true; }
  if (req.method === 'GET' && id) {
    const item = leerJSON(c.file).find(e => e.id === id);
    if (!item) noEncontrado(); else json(res, 200, item);
    return true;
  }
  if (req.method === 'DELETE' && id) {
    const l = leerJSON(c.file), n = l.filter(e => e.id !== id);
    if (n.length === l.length) { noEncontrado(); return true; }
    guardarJSON(c.file, n); json(res, 200, { ok: true }); return true;
  }
  if ((req.method === 'POST' && !id) || (req.method === 'PUT' && id)) {
    leerBody(req, res, b => {
      if (!esObjeto(b)) return json(res, 400, { errores: { general: 'Solicitud inválida.' } });
      const lista = leerJSON(c.file), errores = c.validar(b, lista, id);
      if (Object.keys(errores).length) return json(res, 400, { errores });
      if (req.method === 'POST') {
        const num = lista.reduce((a, e) => Math.max(a, parseInt(e.id.slice(c.prefix.length), 10) || 0), 0) + 1;
        const item = { id: c.prefix + String(num).padStart(c.pad || 3, '0'), ...c.limpiar(b) };
        lista.push(item); guardarJSON(c.file, lista); return json(res, 201, item);
      }
      const i = lista.findIndex(e => e.id === id);
      if (i < 0) return noEncontrado();
      lista[i] = { ...lista[i], ...c.limpiar(b) }; guardarJSON(c.file, lista); json(res, 200, lista[i]);
    });
    return true;
  }
  enviar(res, 405, 'text/plain; charset=utf-8', 'Método no permitido');
  return true;
}

const RECURSOS = [
  { file: EVAL_FILE, prefix: 'E', validar: validarEval, limpiar: limpiarEval, idRegex: /^\/api\/evaluaciones(?:\/(E\d+))?$/ },
  { file: HALL_FILE, prefix: 'H', validar: validarHallazgo, limpiar: limpiarHallazgo, idRegex: /^\/api\/hallazgos(?:\/(H\d+))?$/ },
  { file: BACK_FILE, prefix: 'HU-', pad: 2, validar: validarHU, limpiar: limpiarHU, ordenar: ordenarBacklog, idRegex: /^\/api\/backlog(?:\/(HU-\d+))?$/ },
  { file: SPRINT_FILE, prefix: 'S', pad: 2, validar: validarSprint, limpiar: limpiarSprint, ordenar: ordenarSprints, idRegex: /^\/api\/sprints(?:\/(S\d+))?$/ },
  { file: TAREA_FILE, prefix: 'T', validar: validarTarea, limpiar: limpiarTarea, idRegex: /^\/api\/tareas(?:\/(T\d+))?$/ },
  { file: RETRO_FILE, prefix: 'R', validar: validarRetro, limpiar: limpiarRetro, idRegex: /^\/api\/retros(?:\/(R\d+))?$/ },
  { file: EVID_FILE, prefix: 'EV', validar: validarEvid, limpiar: limpiarEvid, idRegex: /^\/api\/evidencias(?:\/(EV\d+))?$/ }
];

/* ── Registro del asistente de IA (sin la clave) ─────────────── */
function logIA(r) {
  const hora = new Date().toLocaleTimeString('es-EC', { hour12: false });
  if (r.fuente === 'gemini') return console.log(`[IA ${hora}] Gemini OK · modelo ${r.modelo} · ${r.ms} ms`);
  const motivo = (r.diagnostico || []).map(i => [i.modelo || '-', i.codigo, i.status ? 'HTTP ' + i.status : '', i.ms != null ? i.ms + ' ms' : '', i.detalle || ''].filter(Boolean).join(' · ')).join('\n          ');
  console.warn(`[IA ${hora}] Se usó el RESPALDO POR REGLAS (${r.ms} ms)\n          ${motivo || 'sin detalle'}`);
}

/* ── Servidor ────────────────────────────────────────────────── */
sembrarBacklog();
http.createServer((req, res) => {
  try {
    const url = req.url.split('?')[0];

    if (req.method === 'GET' && url === '/api/equipo') return json(res, 200, { equipo: EQUIPO, estados: ESTADOS });
    if (req.method === 'GET' && url === '/api/hallazgos/resumen') return json(res, 200, resumenHallazgos());
    if (req.method === 'GET' && url === '/api/comparativa') return json(res, 200, comparativa());
    if (req.method === 'GET' && url === '/api/ia/estado') return json(res, 200, IA.estado());
    if (url === '/api/analisis') {
      if (req.method !== 'POST') return enviar(res, 405, 'text/plain; charset=utf-8', 'Método no permitido');
      return leerBody(req, res, async b => {
        if (!esObjeto(b)) return json(res, 400, { errores: { observaciones: 'Solicitud inválida.' } });
        try {
          const r = await IA.analizar(b.observaciones);
          if (!r.ok) return json(res, 400, { errores: { observaciones: r.error } });
          logIA(r);
          const { diagnostico, ...publico } = r;   // el detalle técnico solo va a la consola, no al navegador
          json(res, 200, publico);
        } catch (err) {
          console.error(err);
          json(res, 500, { errores: { observaciones: 'Error interno al analizar las observaciones.' } });
        }
      });
    }

    const rv = url.match(/^\/api\/sprints\/(S\d+)\/review$/);
    if (rv) {
      if (req.method !== 'GET') return enviar(res, 405, 'text/plain; charset=utf-8', 'Método no permitido');
      const r = reviewSprint(rv[1]);
      return r ? json(res, 200, r) : json(res, 404, { errores: { general: 'No encontrado.' } });
    }

    for (const c of RECURSOS) if (crud(req, res, url, c)) return;

    if (req.method === 'GET' && servirEstatico(url, res)) return;
    enviar(res, 404, 'text/plain; charset=utf-8', 'No encontrado');
  } catch (err) {
    console.error(err);
    if (!res.headersSent) json(res, 500, { errores: { general: 'Error interno del servidor.' } });
  }
}).listen(PORT, () => {
  console.log(`Usability Test Dashboard en http://localhost:${PORT}`);
  const e = IA.estado();
  console.log(e.gemini ? `IA: Gemini activo · modelos: ${e.modelos.join(', ')}` : 'IA: sin GEMINI_API_KEY → análisis por reglas (sin IA)');
});
