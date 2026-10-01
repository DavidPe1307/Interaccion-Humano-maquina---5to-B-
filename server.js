const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, 'data', 'evaluaciones.json');

const leer = () => { try { return JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch { return []; } };
const guardar = l => { fs.mkdirSync(path.dirname(DATA), { recursive: true }); fs.writeFileSync(DATA, JSON.stringify(l, null, 2)); };

// Misma validación que el formulario: el servidor nunca confía solo en el navegador
function validar(b) {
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
  return e;
}

http.createServer((req, res) => {
  const enviar = (code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
  const json = (code, obj) => enviar(code, 'application/json; charset=utf-8', JSON.stringify(obj));

  if (req.method === 'GET' && req.url === '/')
    return enviar(200, 'text/html; charset=utf-8', fs.readFileSync(path.join(__dirname, 'public', 'index.html')));
  if (req.method === 'GET' && req.url === '/api/evaluaciones') return json(200, leer());

  if (req.method === 'POST' && req.url === '/api/evaluaciones') {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 1e5) req.destroy(); });
    req.on('end', () => {
      let b; try { b = JSON.parse(raw); } catch { return json(400, { errores: { general: 'Solicitud inválida.' } }); }
      const errores = validar(b);
      if (Object.keys(errores).length) return json(400, { errores });
      const lista = leer();
      const ev = { id: 'E' + String(lista.length + 1).padStart(3, '0'), nombre: String(b.nombre).trim(), participante: String(b.participante).trim(),
        tarea: String(b.tarea).trim(), tiempo: Number(b.tiempo), errores: b.errores === '' || b.errores == null ? 0 : Number(b.errores),
        resultado: b.resultado, satisfaccion: Number(b.satisfaccion), notas: String(b.notas ?? '').trim(), fecha: new Date().toISOString().slice(0, 10) };
      lista.push(ev); guardar(lista); json(201, ev);
    });
    return;
  }
  enviar(404, 'text/plain; charset=utf-8', 'No encontrado');
}).listen(PORT, () => console.log(`Usability Test Dashboard en http://localhost:${PORT}`));
