'use strict';
/* Carga los Sprints 1-4 y sus tareas (tomados del Excel de planificación) usando la API del servidor,
 * así se aplican las mismas validaciones que en la interfaz.
 * Uso:  1) node server.js        (en otra terminal)
 *       2) node scripts/cargar-excel.js [http://localhost:3000]
 * Es seguro repetirlo: si el Sprint o la tarea ya existe, la omite.
 */
const datos = require('./datos-excel.json');
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');

async function api(ruta, metodo = 'GET', cuerpo) {
  const r = await fetch(BASE + ruta, { method: metodo, headers: { 'Content-Type': 'application/json' }, body: cuerpo ? JSON.stringify(cuerpo) : undefined });
  return { status: r.status, data: await r.json().catch(() => ({})) };
}

(async () => {
  try { await api('/api/equipo'); } catch { console.error(`No se pudo conectar con ${BASE}. ¿Está corriendo "node server.js"?`); process.exit(1); }
  let errores = 0;
  const sprints = (await api('/api/sprints')).data, tareas = (await api('/api/tareas')).data;
  for (const s of datos.sprints) {
    if (sprints.some(x => x.numero === s.numero)) { console.log(`Sprint ${s.numero}: ya existía, se omite`); continue; }
    const r = await api('/api/sprints', 'POST', s);
    if (r.status === 201) console.log(`Sprint ${s.numero}: creado (${r.data.id})`); else { errores++; console.error(`Sprint ${s.numero}: ERROR`, JSON.stringify(r.data.errores)); }
  }
  let nuevas = 0, omitidas = 0;
  for (const t of datos.tareas) {
    if (tareas.some(x => x.sprint === t.sprint && x.titulo === t.titulo)) { omitidas++; continue; }
    const r = await api('/api/tareas', 'POST', t);
    if (r.status === 201) nuevas++; else { errores++; console.error(`Tarea "${t.titulo.slice(0, 50)}…": ERROR`, JSON.stringify(r.data.errores)); }
  }
  console.log(`Tareas: ${nuevas} creadas, ${omitidas} ya existían.`);
  process.exit(errores ? 1 : 0);
})();
