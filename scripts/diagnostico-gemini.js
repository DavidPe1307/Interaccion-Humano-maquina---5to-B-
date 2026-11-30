'use strict';
/* Diagnóstico de Gemini: lista los modelos disponibles para tu clave y mide cuánto tarda cada uno.
 * Uso:   node scripts/diagnostico-gemini.js            (prueba los modelos de GEMINI_MODEL y los "flash" que encuentre)
 *        node scripts/diagnostico-gemini.js modelo-a modelo-b   (prueba solo esos)
 * Lee GEMINI_API_KEY del archivo .env. NUNCA imprime la clave.
 */
const fs = require('fs'), path = require('path');
try {
  fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  });
} catch { console.log('No se encontró .env junto a server.js.'); }

const IA = require('../ia');
const cfg = IA.leerConfig();
const BASE = cfg.base;
if (!cfg.apiKey) { console.error('Falta GEMINI_API_KEY en .env.'); process.exit(1); }
const ocultar = t => IA.sinClave(t, cfg);

async function pedir(url, init = {}, ms = 60000) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms), t0 = Date.now();
  try {
    const r = await fetch(url, { ...init, signal: ctl.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': cfg.apiKey } });
    const cuerpo = await r.json().catch(() => ({}));
    return { r, cuerpo, ms: Date.now() - t0 };
  } catch (e) { return { error: e.name === 'AbortError' ? `sin respuesta en ${ms / 1000} s` : ocultar(e.cause && e.cause.code || e.message), ms: Date.now() - t0 }; }
  finally { clearTimeout(t); }
}

(async () => {
  console.log('Consultando la lista de modelos…');
  const lista = await pedir(`${BASE}/models?pageSize=200`);
  let candidatos = process.argv.slice(2);
  if (lista.error) { console.error('No se pudo listar modelos:', lista.error); }
  else if (!lista.r.ok) { console.error(`La lista respondió HTTP ${lista.r.status}: ${ocultar(lista.cuerpo.error && lista.cuerpo.error.message)}`); }
  else {
    const nombres = (lista.cuerpo.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
    console.log(`Modelos con generateContent (${nombres.length}):\n  ` + nombres.join('\n  '));
    if (!candidatos.length) {
      const flash = await IA.descubrirModelos(cfg);
      candidatos = [...new Set([...cfg.modelos, ...flash.slice(0, 4)])];
    }
  }
  if (!candidatos.length) candidatos = cfg.modelos;

  const cuerpo = (sinPensar) => JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: 'Responde solo con este JSON: {"ok":true}' }] }],
    generationConfig: { temperature: 0, responseMimeType: 'application/json', maxOutputTokens: 200, ...(sinPensar ? { thinkingConfig: { thinkingBudget: 0 } } : {}) }
  });
  console.log('\nPrueba de velocidad (una petición corta por modelo):');
  for (const m of candidatos) {
    for (const sinPensar of [true, false]) {
      const x = await pedir(`${BASE}/models/${encodeURIComponent(m)}:generateContent`, { method: 'POST', body: cuerpo(sinPensar) });
      const etiqueta = sinPensar ? 'sin thinking' : 'con thinking';
      if (x.error) { console.log(`  ${m} [${etiqueta}]: ERROR ${x.error} (${x.ms} ms)`); continue; }
      if (x.r.ok) { console.log(`  ${m} [${etiqueta}]: OK en ${x.ms} ms`); break; }
      console.log(`  ${m} [${etiqueta}]: HTTP ${x.r.status} · ${ocultar(x.cuerpo.error && x.cuerpo.error.message).slice(0, 160)} (${x.ms} ms)`);
      if (x.r.status !== 400) break;
    }
  }
  console.log('\nPon en GEMINI_MODEL los modelos que dieron OK, el más rápido primero.');
})();
