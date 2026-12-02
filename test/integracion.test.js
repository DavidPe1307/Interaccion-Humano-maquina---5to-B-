'use strict';
// Pruebas de integración: levantan el servidor real (server.js) en una carpeta temporal,
// con su propia base de datos, y prueban la API completa por HTTP.
// Gemini se reemplaza por un servidor falso local (variable GEMINI_BASE): no se usa internet ni claves reales.
// Ejecutar: npm test   (o: node --test test/integracion.test.js)
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const RAIZ = path.join(__dirname, '..');
const ARCHIVOS = ['server.js', 'seed.js', 'mejorar.js', 'ia.js', 'public'];
let puertoLibre = 41000 + Math.floor(Math.random() * 2000);

// Copia la app a una carpeta temporal para no tocar data/db.json del proyecto.
async function levantar(env = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utd-'));
  for (const a of ARCHIVOS) if (fs.existsSync(path.join(RAIZ, a))) fs.cpSync(path.join(RAIZ, a), path.join(dir, a), { recursive: true });
  const port = puertoLibre++;
  const limpio = { ...process.env }; delete limpio.GEMINI_API_KEY; delete limpio.GEMINI_MODEL; delete limpio.GEMINI_BASE;
  const proc = spawn(process.execPath, ['server.js'], { cwd: dir, env: { ...limpio, PORT: String(port), ...env }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(base + '/api/datos'); if (r.ok) break; } catch { await new Promise(r => setTimeout(r, 100)); }
  }
  return { base, dir, cerrar: () => { proc.kill(); fs.rmSync(dir, { recursive: true, force: true }); } };
}
const api = (base, ruta, metodo = 'GET', cuerpo) => fetch(base + ruta, { method: metodo, headers: { 'Content-Type': 'application/json' }, body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo) });

// Servidor que imita la API de Gemini. modo: 'ok' | 'error500' | 'modelo404' | 'json-malo'
function geminiFalso(modo) {
  const llamadas = [];
  const respuesta = {
    resumen: 'La tarea T1 es la más crítica. Hay problemas de contraste. Se prioriza la guía de redacción.',
    historias: [
      { hallazgo: 'P-01', titulo: 'Contraste del botón', historia: 'Como usuario quiero leer el botón para generar historias.', prioridad: 'Alta', sp: 2, tareas: ['Oscurecer el fondo'], criterios: ['Contraste ≥ 4,5:1'] },
      { hallazgo: 'P-08', titulo: 'Guía de redacción', historia: 'Como usuario quiero un ejemplo para escribir observaciones.', prioridad: 'Urgente', sp: 4, tareas: 'Agregar ayuda', criterios: ['Ayuda visible'] }
    ]
  };
  const srv = http.createServer((req, res) => {
    llamadas.push({ url: req.url, clave: req.headers['x-goog-api-key'] });
    const enviar = (c, o) => { res.writeHead(c, { 'Content-Type': 'application/json' }); res.end(typeof o === 'string' ? o : JSON.stringify(o)); };
    if (req.url.startsWith('/models?')) return enviar(200, { models: [{ name: 'models/gemini-9.9-flash', supportedGenerationMethods: ['generateContent'] }] });
    if (modo === 'error500') return enviar(500, { error: { message: 'Fallo interno simulado' } });
    if (modo === 'modelo404' && req.url.includes('modelo-inexistente')) return enviar(404, { error: { message: 'Modelo no encontrado' } });
    if (modo === 'json-malo') return enviar(200, { candidates: [{ content: { parts: [{ text: 'esto no es JSON' }] } }] });
    enviar(200, { candidates: [{ content: { parts: [{ text: JSON.stringify(respuesta) }] } }] });
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}`, llamadas, cerrar: () => srv.close() })));
}

const EV = (p, t, extra = {}) => ({ nombre: 'Revalidación versión 2.0', participante: p, codigoTarea: t, tarea: 'Tarea de prueba', tiempo: 60, errores: 0, resultado: 'Éxito', satisfaccion: 5, fase: 'final', ...extra });

test('IT-01 · el servidor entrega la interfaz con etiquetas y navegación accesible', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await fetch(s.base + '/'); const html = await r.text();
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.match(html, /<html lang="es"/);
  assert.match(html, /Saltar al contenido/);
  assert.match(html, /Generar Sprint Backlog con IA/);
});

test('IT-02 · carga la línea base real del diagnóstico (9 registros iniciales y 9 hallazgos)', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const d = await (await api(s.base, '/api/datos')).json();
  assert.equal(d.evaluaciones.length, 9);
  assert.ok(d.evaluaciones.every(e => e.fase === 'inicial' && e.origen === 'diagnostico'));
  assert.deepEqual(d.hallazgos.map(h => h.id), ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07', 'P-08', 'P-09']);
  assert.ok(d.heuristicas.H1);
});

test('IT-03 · registra una evaluación válida y la persiste en la base de datos', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/evaluaciones', 'POST', EV('P-04', 't1', { tiempo: 70 }));
  assert.equal(r.status, 201);
  const e = await r.json();
  assert.equal(e.codigoTarea, 'T1');
  assert.equal(e.fase, 'final');
  const d = await (await api(s.base, '/api/datos')).json();
  assert.equal(d.evaluaciones.length, 10);
  const guardado = JSON.parse(fs.readFileSync(path.join(s.dir, 'data', 'db.json'), 'utf8'));
  assert.equal(guardado.evaluaciones.at(-1).participante, 'P-04');
});

test('IT-04 · rechaza datos inválidos con un mensaje por campo (H9 y prevención de errores)', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/evaluaciones', 'POST', { nombre: '', participante: '', codigoTarea: 'X', tarea: '', tiempo: 0, errores: -1, resultado: 'Otro', satisfaccion: 9 });
  assert.equal(r.status, 400);
  const { errores } = await r.json();
  for (const campo of ['nombre', 'participante', 'codigoTarea', 'tarea', 'tiempo', 'errores', 'resultado', 'satisfaccion']) assert.ok(errores[campo], 'falta error de ' + campo);
  const d = await (await api(s.base, '/api/datos')).json();
  assert.equal(d.evaluaciones.length, 9, 'no debe guardar registros inválidos');
});

test('IT-05 · calcula el SUS con la fórmula oficial y valida las 10 respuestas', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/sus', 'POST', { participante: 'P-04', fase: 'final', respuestas: [5, 2, 4, 1, 4, 2, 5, 2, 4, 2] });
  assert.equal(r.status, 201);
  assert.equal((await r.json()).puntaje, 82.5);
  const r2 = await api(s.base, '/api/sus', 'POST', { participante: 'P-06', fase: 'final', respuestas: [5, 1, 5, 1, 5, 2, 5, 1, 5, 1] });
  assert.equal((await r2.json()).puntaje, 97.5);
  const mal = await api(s.base, '/api/sus', 'POST', { participante: 'P-05', respuestas: [4, 2, 4] });
  assert.equal(mal.status, 400);
});

test('IT-06 · actualiza la trazabilidad de un hallazgo y responde 404 si no existe', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/hallazgos/P-08', 'PATCH', { estado: 'Validado', mejora: 'Ayuda permanente con ejemplo', validacion: 'T1 100 %' });
  const h = await r.json();
  assert.equal(h.estado, 'Validado');
  assert.equal(h.validacion, 'T1 100 %');
  assert.equal((await api(s.base, '/api/hallazgos/P-99', 'PATCH', { estado: 'Validado' })).status, 404);
  const nuevo = await api(s.base, '/api/hallazgos', 'POST', { titulo: 'Criterios ocultos', heuristica: 'H6', severidad: 3, tarea: 't2' });
  assert.equal(nuevo.status, 201);
  assert.equal((await nuevo.json()).id, 'P-10');
});

test('IT-07 · sin clave de Gemini, el asistente usa el respaldo por reglas y lo informa', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', { observaciones: 'El filtro no se encuentra\nLa página tarda mucho en cargar' })).json();
  assert.equal(o.fuente, 'reglas');
  assert.match(o.aviso, /GEMINI_API_KEY/);
  assert.equal(o.backlog.length, 11, '9 hallazgos + 2 observaciones');
  assert.equal(o.backlog[0].prioridad, 'Alta');
  assert.ok(o.backlog.every(h => /^HU-\d{2}$/.test(h.id) && h.criterios.length && h.tareas.length));
  assert.ok(o.clasificacion.severidad);
  const d = await (await api(s.base, '/api/datos')).json();
  assert.equal(d.backlog.length, 11, 'el borrador queda guardado');
});

test('IT-08 · con Gemini responde el modelo y la respuesta se valida antes de guardarse', async t => {
  const g = await geminiFalso('ok'); const s = await levantar({ GEMINI_API_KEY: 'CLAVE-DE-PRUEBA', GEMINI_MODEL: 'gemini-3.1-flash-lite', GEMINI_BASE: g.url });
  t.after(() => { s.cerrar(); g.cerrar(); });
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', {})).json();
  assert.equal(o.fuente, 'gemini');
  assert.match(o.resumen, /T1/);
  assert.equal(o.backlog.length, 2);
  const h = o.backlog.find(x => x.hallazgo === 'P-08');
  assert.equal(h.prioridad, 'Media', 'una prioridad inválida se corrige');
  assert.equal(h.sp, 3, 'Story Points fuera de 1-2-3-5-8 se corrigen');
  assert.deepEqual(h.tareas, ['Agregar ayuda'], 'un texto suelto se convierte en lista');
  assert.ok(g.llamadas[0].url.includes('gemini-3.1-flash-lite'));
  assert.equal(g.llamadas[0].clave, 'CLAVE-DE-PRUEBA', 'la clave viaja en la cabecera, no en la URL');
  assert.ok(!g.llamadas[0].url.includes('CLAVE'));
});

test('IT-09 · si Gemini falla (HTTP 500) se usa el respaldo por reglas con el motivo', async t => {
  const g = await geminiFalso('error500'); const s = await levantar({ GEMINI_API_KEY: 'CLAVE-DE-PRUEBA', GEMINI_BASE: g.url });
  t.after(() => { s.cerrar(); g.cerrar(); });
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', {})).json();
  assert.equal(o.fuente, 'reglas');
  assert.match(o.aviso, /Gemini HTTP 500/);
  assert.equal(o.backlog.length, 9);
});

test('IT-10 · si Gemini devuelve un JSON inválido también se usa el respaldo', async t => {
  const g = await geminiFalso('json-malo'); const s = await levantar({ GEMINI_API_KEY: 'CLAVE-DE-PRUEBA', GEMINI_BASE: g.url });
  t.after(() => { s.cerrar(); g.cerrar(); });
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', {})).json();
  assert.equal(o.fuente, 'reglas');
  assert.match(o.aviso, /Gemini no respondió/);
});

test('IT-11 · si el modelo configurado no existe (404) se elige el modelo flash disponible', async t => {
  const g = await geminiFalso('modelo404'); const s = await levantar({ GEMINI_API_KEY: 'CLAVE-DE-PRUEBA', GEMINI_MODEL: 'modelo-inexistente', GEMINI_BASE: g.url });
  t.after(() => { s.cerrar(); g.cerrar(); });
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', {})).json();
  assert.equal(o.fuente, 'gemini');
  assert.ok(g.llamadas.some(l => l.url.includes('gemini-9.9-flash')));
});

test('IT-12 · guarda las ediciones del backlog y normaliza los valores', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/backlog', 'PUT', [{ id: 'HU-01', titulo: 'Título editado', prioridad: 'Crítica', sp: 99, criterios: ['Nuevo criterio'], estado: 'En curso', responsable: 'Sheyla Pacha' }]);
  const b = await r.json();
  assert.equal(b[0].titulo, 'Título editado');
  assert.equal(b[0].prioridad, 'Media');
  assert.equal(b[0].sp, 21);
  assert.equal(b[0].estado, 'En curso');
  assert.equal((await api(s.base, '/api/backlog', 'PUT', { no: 'lista' })).status, 400);
});

test('IT-13 · exporta el Sprint Backlog como PDF válido', async t => {
  const s = await levantar(); t.after(s.cerrar);
  const r = await api(s.base, '/api/pdf', 'POST', { md: '# Sprint Backlog\n\n## HU-01 - Contraste\n\n**Prioridad:** Alta · Criterio “≥ 4,5:1”' });
  const buf = Buffer.from(await r.arrayBuffer());
  assert.equal(r.headers.get('content-type'), 'application/pdf');
  assert.match(r.headers.get('content-disposition'), /sprint-backlog\.pdf/);
  assert.equal(buf.subarray(0, 8).toString(), '%PDF-1.4');
  assert.match(buf.toString('latin1'), /%%EOF$/);
});

test('IT-14 · flujo completo: registrar fase final → analizar con IA → editar → exportar', async t => {
  const s = await levantar(); t.after(s.cerrar);
  for (const [p, res] of [['P-04', 'Éxito'], ['P-05', 'Fracaso'], ['P-06', 'Fracaso']]) {
    assert.equal((await api(s.base, '/api/evaluaciones', 'POST', EV(p, 'T2', { resultado: res, satisfaccion: 3 }))).status, 201);
  }
  const o = await (await api(s.base, '/api/ia/analizar', 'POST', { observaciones: 'No encuentro los criterios' })).json();
  assert.match(o.resumen, /Se analizaron 3 registros/, 'con 3 o más registros finales se analiza la fase final');
  assert.match(o.resumen, /T2/, 'T2 tiene éxito menor al 70 % y se marca');
  const b = o.backlog; b[0].titulo = 'Editado por el equipo';
  await api(s.base, '/api/backlog', 'PUT', b);
  const d = await (await api(s.base, '/api/datos')).json();
  assert.equal(d.backlog[0].titulo, 'Editado por el equipo');
  const md = d.backlog.map(h => `## ${h.id} - ${h.titulo}`).join('\n');
  const pdf = await api(s.base, '/api/pdf', 'POST', { md });
  assert.equal(pdf.status, 200);
});

test('IT-15 · rutas inexistentes y JSON mal formado no rompen el servidor', async t => {
  const s = await levantar(); t.after(s.cerrar);
  assert.equal((await fetch(s.base + '/no-existe')).status, 404);
  const r = await fetch(s.base + '/api/evaluaciones', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{malo' });
  assert.equal(r.status, 400);
  assert.equal((await fetch(s.base + '/api/datos')).status, 200, 'el servidor sigue respondiendo');
});
