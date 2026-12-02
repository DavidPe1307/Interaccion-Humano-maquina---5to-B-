'use strict';
// Pruebas de interacción y responsive en un navegador real (Chromium con Playwright).
// No forman parte de `npm test` porque necesitan Playwright:
//   npm i -D playwright && npx playwright install chromium
//   node e2e/interaccion.e2e.js            (capturas en evidence/capturas/e2e/)
// Levanta el servidor en una carpeta temporal, carga los datos anonimizados de la revalidación
// (evaluation/resultados.md) por la API y recorre la interfaz como lo haría un usuario.
const { chromium } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const RAIZ = path.join(__dirname, '..');
const CAPTURAS = path.join(RAIZ, 'evidence', 'capturas', 'e2e');
const MODULOS = ['dashboard', 'registrar', 'sus', 'hallazgos', 'ia', 'mejorar', 'backlog', 'tablero'];
const FINAL = [ // P, tarea, tiempo, resultado, errores, satisfacción (revalidación 01/12/2026)
  ['P-04', 'T1', 70, 'Éxito', 0, 5], ['P-04', 'T2', 35, 'Éxito', 0, 5], ['P-04', 'T3', 25, 'Éxito', 0, 5],
  ['P-05', 'T1', 88, 'Éxito', 1, 4], ['P-05', 'T2', 48, 'Éxito', 1, 4], ['P-05', 'T3', 30, 'Éxito', 0, 5],
  ['P-06', 'T1', 52, 'Éxito', 0, 5], ['P-06', 'T2', 28, 'Éxito', 0, 5], ['P-06', 'T3', 20, 'Éxito', 0, 5],
  ['P-07', 'T1', 135, 'Éxito', 2, 3], ['P-07', 'T2', 150, 'Fracaso', 2, 2], ['P-07', 'T3', 44, 'Éxito', 1, 4],
  ['P-08', 'T1', 76, 'Éxito', 0, 4], ['P-08', 'T2', 42, 'Éxito', 1, 4], ['P-08', 'T3', 27, 'Éxito', 0, 5]];
const SUS = { 'P-01': [4, 2, 4, 2, 3, 2, 4, 2, 4, 2], 'P-02': [3, 2, 4, 2, 3, 3, 4, 3, 3, 2], 'P-03': [3, 3, 2, 4, 3, 3, 3, 3, 2, 3],
  'P-04': [5, 2, 4, 1, 4, 2, 5, 2, 4, 2], 'P-05': [4, 2, 4, 2, 4, 2, 4, 1, 4, 2], 'P-06': [5, 1, 5, 1, 5, 2, 5, 1, 5, 1],
  'P-07': [4, 2, 3, 3, 4, 2, 4, 2, 3, 3], 'P-08': [4, 1, 4, 2, 5, 1, 4, 2, 4, 1] };
const TAREA = { T1: 'Generar el Sprint Backlog con 3 observaciones', T2: 'Editar el título y un criterio de la primera historia', T3: 'Exportar en Markdown y PDF' };

const resultados = [];
async function caso(nombre, fn) {
  try { await fn(); resultados.push(['✔', nombre]); } catch (e) { resultados.push(['✖', nombre + ' → ' + e.message.split('\n')[0]]); }
}

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utd-e2e-'));
  for (const a of ['server.js', 'seed.js', 'mejorar.js', 'ia.js', 'public']) fs.cpSync(path.join(RAIZ, a), path.join(dir, a), { recursive: true });
  const env = { ...process.env, PORT: '43123' }; delete env.GEMINI_API_KEY;
  const srv = spawn(process.execPath, ['server.js'], { cwd: dir, env, stdio: 'ignore' });
  const B = 'http://127.0.0.1:43123/';
  for (let i = 0; i < 50; i++) { try { if ((await fetch(B + 'api/datos')).ok) break; } catch { await new Promise(r => setTimeout(r, 100)); } }
  const post = (ruta, o) => fetch(B + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) });
  for (const [p, t, s, r, e, q] of FINAL) await post('api/evaluaciones', { nombre: 'Revalidación versión 2.0', participante: p, codigoTarea: t, tarea: TAREA[t], tiempo: s, errores: e, resultado: r, satisfaccion: q, fase: 'final' });
  for (const [p, r] of Object.entries(SUS)) await post('api/sus', { participante: p, fase: ['P-01', 'P-02', 'P-03'].includes(p) ? 'inicial' : 'final', respuestas: r });
  fs.mkdirSync(CAPTURAS, { recursive: true });

  const br = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctx = await br.newContext({ viewport: { width: 1366, height: 860 }, acceptDownloads: true, locale: 'es-EC' });
  const pg = await ctx.newPage(); const errores = []; pg.on('pageerror', e => errores.push(e.message));
  const ir = async r => { await pg.goto(B + '#' + r); await pg.waitForTimeout(400); };

  await caso('E2E-01 · los 8 módulos abren desde el menú con su título y sin errores de JavaScript', async () => {
    for (const m of MODULOS) { await ir(m); assert.ok(await pg.locator('main h2').first().isVisible(), m); }
    assert.equal(errores.length, 0, errores.join('; '));
  });
  await caso('E2E-02 · Dashboard: el filtro de fase cambia las métricas (inicial 89 % → final 93 %)', async () => {
    await ir('dashboard');
    await pg.selectOption('#f-fase', 'inicial'); await pg.waitForTimeout(300);
    assert.match(await pg.textContent('.cards'), /89%/);
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_dashboard_inicial.png'), fullPage: false });
    await pg.selectOption('#f-fase', 'final'); await pg.waitForTimeout(300);
    assert.match(await pg.textContent('.cards'), /93%/);
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_dashboard_final.png'), fullPage: false });
    await pg.selectOption('#f-fase', ''); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_dashboard_todas.png'), fullPage: true });
  });
  await caso('E2E-03 · SUS: muestra el promedio inicial (59,2) y final (81,5)', async () => {
    await ir('sus'); const t = await pg.textContent('main');
    assert.match(t, /59[.,]2/); assert.match(t, /81[.,]5/);
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_sus.png'), fullPage: true });
  });
  await caso('E2E-04 · Registrar: Guardar deshabilitado hasta completar, error bajo el campo y registro guardado', async () => {
    await ir('registrar');
    assert.ok(await pg.locator('#save').isDisabled());
    await pg.fill('#tiempo', '99999'); await pg.locator('#tiempo').blur();
    assert.match(await pg.textContent('#tiempo-e'), /1 a 7200/);
    await pg.fill('#nombre', 'Prueba E2E'); await pg.fill('#participante', 'P-99'); await pg.click('[data-act="chip"][data-v="T2"]');
    await pg.fill('#tarea', 'Editar una historia'); await pg.fill('#tiempo', '40');
    await pg.check('input[name=resultado][value="Éxito"]', { force: true }); await pg.check('input[name=satisfaccion][value="4"]', { force: true });
    assert.ok(await pg.locator('#save').isEnabled());
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_registrar.png') });
    await pg.click('#save'); await pg.waitForTimeout(600);
    const d = await (await fetch(B + 'api/datos')).json();
    assert.ok(d.evaluaciones.some(e => e.participante === 'P-99'));
  });
  await caso('E2E-05 · Asistente IA: genera el borrador y los criterios se ven sin abrir nada (F-01)', async () => {
    await ir('ia'); await pg.fill('#obs', 'El filtro no se encuentra\nLa página tarda mucho en cargar');
    await pg.click('[data-act="gen"]'); await pg.waitForSelector('#c-0', { timeout: 8000 });
    assert.ok(await pg.locator('#c-0').isVisible());
    assert.ok(!(await pg.locator('#ta-0').isVisible()), 'las tareas técnicas siguen plegadas');
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_asistente_ia.png'), fullPage: false });
  });
  await caso('E2E-06 · se guarda mientras se escribe con estado en la tarjeta (F-02)', async () => {
    await pg.click('#t-0'); await pg.keyboard.press('End'); await pg.keyboard.type(' (revisado)');
    assert.match(await pg.textContent('#g-0'), /Guardando/);
    await pg.waitForTimeout(1200); assert.match(await pg.textContent('#g-0'), /Guardado/);
    const d = await (await fetch(B + 'api/datos')).json(); assert.match(d.backlog[0].titulo, /\(revisado\)$/);
  });
  await caso('E2E-07 · «Agregar criterio» no deja texto de relleno (F-03)', async () => {
    const antes = (await (await fetch(B + 'api/datos')).json()).backlog[0].criterios.length;
    await pg.click('[data-act="add-c"][data-i="0"]');
    assert.equal(await pg.evaluate(() => document.activeElement.id), 'c-0');
    await pg.click('#h-0'); await pg.waitForTimeout(1200);
    const d = await (await fetch(B + 'api/datos')).json();
    assert.equal(d.backlog[0].criterios.length, antes); assert.ok(!d.backlog[0].criterios.some(c => /descríbelo/.test(c)));
  });
  await caso('E2E-08 · exporta Markdown y PDF con ayuda visible del formato (F-04)', async () => {
    assert.ok(await pg.getByText('archivo de texto con formato').isVisible());
    const [md] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-act="exp-md"]')]);
    const txt = fs.readFileSync(await md.path(), 'utf8'); assert.match(txt, /^# Sprint Backlog/); assert.match(txt, /\(revisado\)/);
    const [pdf] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-act="exp-pdf"]')]);
    assert.equal(fs.readFileSync(await pdf.path()).subarray(0, 5).toString(), '%PDF-');
  });
  await caso('E2E-09 · descartar una historia y deshacer', async () => {
    const n = (await (await fetch(B + 'api/datos')).json()).backlog.length;
    await pg.click('[data-act="del-hu"][data-i="0"]'); await pg.waitForTimeout(400);
    assert.equal((await (await fetch(B + 'api/datos')).json()).backlog.length, n - 1);
    await pg.click('[data-act="undo"]'); await pg.waitForTimeout(400);
    assert.equal((await (await fetch(B + 'api/datos')).json()).backlog.length, n);
  });
  await caso('E2E-10 · Tablero SCRUM: mover una historia a «En curso» y asignar responsable', async () => {
    await ir('tablero'); await pg.click('[data-act="mv"][data-i="0"]'); await pg.waitForTimeout(400);
    await pg.selectOption('#r-0', 'Sheyla Pacha'); await pg.waitForTimeout(400);
    const h = (await (await fetch(B + 'api/datos')).json()).backlog[0];
    assert.equal(h.estado, 'En curso'); assert.equal(h.responsable, 'Sheyla Pacha');
    await pg.screenshot({ path: path.join(CAPTURAS, 'e2e_tablero.png'), fullPage: false });
  });
  await caso('E2E-11 · teclado: «Saltar al contenido» es el primer elemento enfocable, al cambiar de módulo el foco va al contenido y el foco es visible', async () => {
    await ir('dashboard');
    const primero = await pg.evaluate(() => [...document.querySelectorAll('a[href], button, input, select, textarea')].find(e => e.offsetParent !== null || e.classList.contains('skip')).textContent.trim());
    assert.match(primero, /Saltar al contenido/);
    assert.equal(await pg.evaluate(() => document.activeElement.id), 'main', 'tras navegar, el foco queda en el contenido principal');
    await pg.keyboard.press('Tab');
    const f = await pg.evaluate(() => { const s = getComputedStyle(document.activeElement); return { o: s.outlineStyle, w: parseFloat(s.outlineWidth) }; });
    assert.ok(f.o !== 'none' && f.w >= 2, 'contorno de foco visible');
  });
  await caso('E2E-12 · responsive 390 px: sin desplazamiento horizontal y con barra inferior en los 8 módulos', async () => {
    const m = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const mp = await m.newPage();
    for (const r of MODULOS) { await mp.goto(B + '#' + r); await mp.waitForTimeout(350);
      const w = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); assert.ok(w <= 1, `${r}: ${w}px de desborde`);
      if (['dashboard', 'registrar', 'ia', 'tablero'].includes(r)) await mp.screenshot({ path: path.join(CAPTURAS, `e2e_movil_${r}.png`) }); }
    await m.close();
  });
  await caso('E2E-13 · tamaño de objetivos: botones y enlaces del menú miden al menos 44 px de alto', async () => {
    await ir('ia'); const bajos = await pg.evaluate(() => [...document.querySelectorAll('nav a, main button.p, main button.s:not(.mini)')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).map(e => e.textContent.trim()));
    assert.deepEqual(bajos, []);
  });

  await br.close(); srv.kill(); fs.rmSync(dir, { recursive: true, force: true });
  const ok = resultados.filter(r => r[0] === '✔').length;
  console.log(resultados.map(r => r.join(' ')).join('\n') + `\n\n${ok} de ${resultados.length} pruebas de interacción aprobadas`);
  process.exit(ok === resultados.length ? 0 : 1);
})();
