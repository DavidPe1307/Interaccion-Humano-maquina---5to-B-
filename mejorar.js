/* Módulo "Interfaz mejorada": recibe CUALQUIER HTML, lo audita (Nielsen, Hick, Fitts, Gestalt, WCAG),
   aplica mejoras automáticas por reglas y, si hay GEMINI_API_KEY, pide a Gemini una versión rediseñada.
   Sin dependencias externas. Las reglas funcionan sin internet ni clave. */

const MAX_HTML = 300000;

// ---------- utilidades de HTML (sin parser externo) ----------
const quitarComentarios = h => h.replace(/<!--[\s\S]*?-->/g, '');
const quitarScripts = h => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
const textoPlano = h => quitarScripts(quitarComentarios(h)).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
function attrs(tag) {
  const o = {}; const re = /([^\s=\/>"'<]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g; let m;
  const cuerpo = tag.replace(/^<\s*[\w:-]+/, '').replace(/\/?>$/, '');
  while ((m = re.exec(cuerpo))) o[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return o;
}
const etiquetas = (h, n) => [...quitarComentarios(h).matchAll(new RegExp(`<${n}\\b[^>]*>`, 'gi'))].map(m => ({ tag: m[0], a: attrs(m[0]), i: m.index }));
const bloques = (h, n) => [...quitarComentarios(h).matchAll(new RegExp(`<${n}\\b([^>]*)>([\\s\\S]*?)<\\/${n}>`, 'gi'))].map(m => ({ tag: `<${n}${m[1]}>`, a: attrs(`<${n}${m[1]}>`), inner: m[2], i: m.index }));
const corto = (s, n = 110) => String(s).replace(/\s+/g, ' ').trim().slice(0, n);

// ---------- color y contraste (WCAG) ----------
const NOMBRES = { white: '#ffffff', black: '#000000', gray: '#808080', grey: '#808080', silver: '#c0c0c0', red: '#ff0000', blue: '#0000ff', green: '#008000', lime: '#00ff00', yellow: '#ffff00', orange: '#ffa500', navy: '#000080', teal: '#008080', purple: '#800080', maroon: '#800000', aqua: '#00ffff', fuchsia: '#ff00ff', lightgray: '#d3d3d3', lightgrey: '#d3d3d3', darkgray: '#a9a9a9', darkgrey: '#a9a9a9', dimgray: '#696969', whitesmoke: '#f5f5f5', lightblue: '#add8e6', lightgreen: '#90ee90', pink: '#ffc0cb', gold: '#ffd700', coral: '#ff7f50', tomato: '#ff6347', crimson: '#dc143c', skyblue: '#87ceeb', dodgerblue: '#1e90ff', steelblue: '#4682b4', royalblue: '#4169e1', cornflowerblue: '#6495ed', mediumpurple: '#9370db' };
function rgb(c) {
  c = String(c || '').trim().toLowerCase().replace(/\s*!important/, ''); if (NOMBRES[c]) c = NOMBRES[c];
  let m = c.match(/^#([\da-f]{3})$/); if (m) return [...m[1]].map(x => parseInt(x + x, 16));
  m = c.match(/^#([\da-f]{6})([\da-f]{2})?$/); if (m) return [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16));
  m = c.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/); if (m) return [+m[1], +m[2], +m[3]].map(v => Math.min(255, v));
  return null;
}
const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const hex = ([r, g, b]) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
function corregirColor(fg, bg, min = 4.5) {
  const hacia = lum(bg) > .5 ? [0, 0, 0] : [255, 255, 255];
  for (let t = 0; t <= 1.001; t += .04) { const c = fg.map((v, i) => v + (hacia[i] - v) * t); if (ratio(c, bg) >= min) return c; }
  return hacia;
}

// ---------- CSS ----------
const estilos = h => bloques(h, 'style').map(b => b.inner).join('\n');
function reglasCSS(css) {
  const out = []; const re = /([^{}@;]+)\{([^{}]*)\}/g; let m;
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  while ((m = re.exec(css))) out.push({ sel: m[1].trim(), decl: m[2], todo: m[0] });
  return out;
}
const prop = (decl, p) => { const m = decl.match(new RegExp(`(?:^|;)\\s*${p}\\s*:\\s*([^;]+)`, 'i')); return m ? m[1].trim() : null; };
const fondoDe = decl => prop(decl, 'background-color') || (() => { const b = prop(decl, 'background'); const m = b && b.match(/(#[\da-f]{3,8}\b|rgba?\([^)]*\)|\b[a-z]+\b)/i); return m && rgb(m[1]) ? m[1] : null; })();

// ---------- idioma ----------
function idioma(h) {
  const t = ' ' + textoPlano(h).toLowerCase() + ' ';
  const es = (t.match(/ (el|la|los|las|de|que|y|en|para|con|por|una|un|del|se|es|su) /g) || []).length;
  const en = (t.match(/ (the|and|of|to|in|for|with|is|are|you|your|on|this) /g) || []).length;
  return en > es * 1.3 ? 'en' : 'es';
}

// ---------- AUDITORÍA ----------
function auditar(html) {
  html = String(html || ''); const F = []; const sin = quitarComentarios(html);
  const add = (regla, titulo, heuristica, principio, severidad, evidencia, recomendacion, auto) => F.push({ regla, titulo, heuristica, principio, severidad, evidencia, recomendacion, auto: !!auto });
  const css = estilos(html), rules = reglasCSS(css), inl = etiquetas(sin, '[a-z0-9]+').filter(t => t.a.style);
  const body = (sin.match(/<body\b[^>]*>([\s\S]*)<\/body>/i) || [0, sin])[1];

  // Estructura básica y responsive
  const htmlTag = etiquetas(sin, 'html')[0];
  if (!htmlTag || !htmlTag.a.lang) add('lang', 'La página no declara el idioma', 'H2', 'WCAG 3.1.1 · Lenguaje del usuario', 2, htmlTag ? corto(htmlTag.tag) : 'No hay <html>', 'Agregar lang="es" (o el idioma real) en <html> para lectores de pantalla y traductores.', true);
  if (!/<title\b[^>]*>\s*\S/i.test(sin)) add('title', 'Falta el título de la página (<title>)', 'H1', 'WCAG 2.4.2 · Visibilidad del estado', 2, 'Sin <title>', 'Añadir un título único y descriptivo para saber dónde estás (pestaña, historial, lector de pantalla).', true);
  const vp = etiquetas(sin, 'meta').find(m => (m.a.name || '').toLowerCase() === 'viewport');
  if (!vp) add('viewport', 'No es adaptable a móvil: falta meta viewport', 'H4', 'Responsive · WCAG 1.4.10', 4, 'Sin <meta name="viewport">', 'Agregar <meta name="viewport" content="width=device-width, initial-scale=1">.', true);
  else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp.a.content || '')) add('zoom', 'Se bloquea el zoom del usuario', 'H3', 'WCAG 1.4.4 · Control y libertad', 3, corto(vp.tag), 'Quitar user-scalable=no y maximum-scale=1: personas con baja visión necesitan ampliar.', true);
  const anchos = rules.filter(r => /(^|;)\s*(min-)?width\s*:\s*(\d{3,4})px/i.test(r.decl) && +(prop(r.decl, 'width') || prop(r.decl, 'min-width') || '0').replace(/\D/g, '') >= 600 && !/^(html|body)$/i.test(r.sel));
  if (anchos.length) add('anchos-fijos', 'Anchos fijos en píxeles rompen la vista en móvil', 'H4', 'Responsive · Gestalt (continuidad)', 3, `${anchos.length} regla(s), p. ej. ${corto(anchos[0].sel)} { ${corto(anchos[0].decl, 50)} }`, 'Usar width:100% con max-width, unidades relativas (%, rem) o grid/flex.', true);
  if (!/@media[^{]*(width|height|orientation)/i.test(css) && !/<link[^>]+stylesheet/i.test(sin)) add('media', 'No hay media queries: el diseño no se adapta', 'H4', 'Responsive', 2, 'Sin @media en el CSS', 'Agregar puntos de quiebre (≈ 600 y 900 px) o usar layouts fluidos (flex-wrap, grid auto-fit).', false);

  // Semántica y navegación
  const h1 = etiquetas(sin, 'h1').length;
  if (!h1) add('h1', 'No hay un encabezado principal (h1)', 'H1', 'Gestalt (jerarquía) · WCAG 1.3.1', 2, 'Sin <h1>', 'Añadir un único <h1> que nombre la pantalla.', false);
  else if (h1 > 1) add('h1-multi', `Hay ${h1} encabezados h1`, 'H4', 'WCAG 1.3.1 · Consistencia', 1, `${h1} × <h1>`, 'Dejar un solo h1 por pantalla y usar h2/h3 para el resto.', false);
  const niveles = etiquetas(sin, 'h[1-6]').map(t => +t.tag[2]); let salto = null;
  for (let i = 1; i < niveles.length; i++) if (niveles[i] - niveles[i - 1] > 1) { salto = `h${niveles[i - 1]} → h${niveles[i]}`; break; }
  if (salto) add('h-salto', 'Se saltan niveles de encabezado', 'H4', 'WCAG 1.3.1 · Gestalt (jerarquía)', 1, salto, 'Mantener el orden h1 → h2 → h3 sin saltos.', false);
  if (!/<(main|nav|header|footer)\b/i.test(body)) add('landmarks', 'No hay regiones semánticas (main, nav, header, footer)', 'H4', 'WCAG 1.3.1 / 2.4.1', 2, 'Solo <div>/<span>', 'Usar <header>, <nav>, <main> y <footer> para orientar a teclado y lectores de pantalla.', false);
  const divClick = etiquetas(sin, '(div|span|li|td|p|img)').filter(t => t.a.onclick != null && t.a.role == null);
  if (divClick.length) add('div-click', 'Elementos clicables que no son botones ni enlaces', 'H7', 'WCAG 2.1.1 · Flexibilidad y eficiencia', 3, `${divClick.length} × ${corto(divClick[0].tag, 80)}`, 'Usar <button> o <a>. Si no es posible: role="button", tabindex="0" y manejar Enter/Espacio.', true);
  const mala = etiquetas(sin, '(a)').length ? bloques(sin, 'a').filter(a => /^\s*(aqu[ií]|click aqu[ií]|clic aqu[ií]|haz clic aqu[ií]|here|click here|m[aá]s|leer m[aá]s|read more)\s*\.?\s*$/i.test(textoPlano(a.inner))) : [];
  if (mala.length) add('enlace-vago', 'Enlaces con texto vago («aquí», «leer más»)', 'H2', 'WCAG 2.4.4 · Lenguaje del usuario', 2, `${mala.length} enlace(s): «${corto(textoPlano(mala[0].inner), 30)}»`, 'Escribir el destino en el texto del enlace: «Descargar el informe 2025».', false);
  const obs = etiquetas(sin, '(center|font|marquee|blink|big|strike)');
  if (obs.length) add('obsoleto', 'Etiquetas HTML obsoletas', 'H4', 'Estándares · Consistencia', 1, [...new Set(obs.map(o => o.tag.match(/<(\w+)/)[1]))].join(', '), 'Reemplazar por CSS (text-align, font-size, color).', false);

  // Imágenes y etiquetas de formulario
  const imgs = etiquetas(sin, 'img'), sinAlt = imgs.filter(i => i.a.alt == null);
  if (sinAlt.length) add('alt', 'Imágenes sin texto alternativo', 'H2', 'WCAG 1.1.1 · Lenguaje del usuario', 3, `${sinAlt.length} de ${imgs.length}: ${corto(sinAlt[0].tag, 80)}`, 'Agregar alt descriptivo (o alt="" si es decorativa).', true);
  const labels = etiquetas(sin, 'label'), paraIds = new Set(labels.map(l => l.a.for).filter(Boolean));
  const campos = etiquetas(sin, '(input|select|textarea)').filter(c => !/^(hidden|submit|button|reset|image)$/i.test(c.a.type || ''));
  const dentro = bloques(sin, 'label').map(l => l.inner);
  const sinEt = campos.filter(c => !(c.a.id && paraIds.has(c.a.id)) && !c.a['aria-label'] && !c.a['aria-labelledby'] && !c.a.title && !dentro.some(x => x.includes(c.tag)));
  if (sinEt.length) {
    const soloPh = sinEt.filter(c => c.a.placeholder).length;
    add('label', 'Campos de formulario sin etiqueta visible', 'H6', 'WCAG 3.3.2 · Reconocer antes que recordar', 3, `${sinEt.length} de ${campos.length} campos${soloPh ? ` (${soloPh} usan solo placeholder)` : ''}: ${corto(sinEt[0].tag, 80)}`, 'Poner <label for> visible sobre cada campo; el placeholder desaparece al escribir y no reemplaza la etiqueta.', true);
  }
  const tipos = campos.filter(c => (!c.a.type || c.a.type === 'text') && /e-?mail|correo|tel[eé]?f|celular|phone|m[oó]vil/i.test([c.a.name, c.a.id, c.a.placeholder].join(' ')));
  if (tipos.length) add('tipo-input', 'Campos que deberían tener un tipo específico (email, tel)', 'H5', 'Prevención de errores · Fitts (teclado adecuado)', 2, `${tipos.length} campo(s): ${corto(tipos[0].tag, 80)}`, 'Usar type="email" o type="tel" y autocomplete: valida y abre el teclado correcto en móvil.', true);
  const forms = bloques(sin, 'form');
  const sinEnviar = forms.filter(f => !/type\s*=\s*["']?submit|<button(?![^>]*type\s*=\s*["']?(button|reset))/i.test(f.inner));
  if (sinEnviar.length) add('submit', 'Formulario sin botón de envío claro', 'H3', 'Control y libertad', 2, `${sinEnviar.length} formulario(s)`, 'Agregar <button type="submit"> con un verbo claro («Guardar», «Enviar»).', false);
  const sinTexto = bloques(sin, 'button').filter(b => !textoPlano(b.inner) && !b.a['aria-label'] && !b.a.title && !/<img[^>]+alt=["'][^"']+/i.test(b.inner));
  if (sinTexto.length) add('btn-vacio', 'Botones sin nombre accesible (solo icono)', 'H2', 'WCAG 4.1.2 · Reconocer antes que recordar', 3, `${sinTexto.length} botón(es): ${corto(sinTexto[0].tag, 60)}`, 'Agregar texto visible o aria-label.', false);
  const th = etiquetas(sin, 'table').length && !/<th\b/i.test(sin);
  if (th) add('tabla', 'Tablas sin encabezados (th)', 'H6', 'WCAG 1.3.1 · Gestalt (proximidad)', 2, 'Hay <table> sin <th>', 'Marcar la fila de títulos con <th scope="col">.', false);

  // CSS: contraste, tamaño, foco, objetivos táctiles
  const bgBody = (() => { const r = rules.find(x => /(^|,)\s*(body|html|:root)\s*($|,)/i.test(x.sel) && fondoDe(x.decl)); return r ? fondoDe(r.decl) : '#ffffff'; })();
  const bajos = [];
  const evaluar = (decl, nombre) => { const c = prop(decl, 'color'); if (!c) return; const fg = rgb(c), bgs = fondoDe(decl) || bgBody, bg = rgb(bgs); if (!fg || !bg) return; const r = ratio(fg, bg); if (r < 4.5) bajos.push({ nombre, r, c, bg: bgs }); };
  rules.forEach(r => evaluar(r.decl, r.sel)); inl.forEach(t => evaluar(t.a.style, corto(t.tag, 40)));
  if (bajos.length) { bajos.sort((a, b) => a.r - b.r); const w = bajos[0]; add('contraste', 'Contraste de color insuficiente', 'H8', 'WCAG 1.4.3 · Diseño minimalista y contraste', w.r < 3 ? 4 : 3, `${bajos.length} caso(s). El peor: «${corto(w.nombre, 40)}» ${w.c} sobre ${w.bg} = ${w.r.toFixed(2)}:1 (mínimo 4,5:1)`, 'Oscurecer el texto o el fondo hasta superar 4,5:1 (3:1 en texto grande).', true); }
  const peques = [...rules.map(r => prop(r.decl, 'font-size')), ...inl.map(t => prop(t.a.style, 'font-size'))].filter(v => v && /^\d+(\.\d+)?px/.test(v) && parseFloat(v) < 14);
  if (peques.length) add('fuente', 'Texto demasiado pequeño', 'H8', 'WCAG 1.4.4 · Legibilidad', 2, `${peques.length} regla(s), p. ej. font-size:${peques[0]}`, 'Usar 16 px (1rem) para cuerpo y nunca menos de 14 px.', true);
  const sinFoco = rules.filter(r => /outline\s*:\s*(none|0)\b/i.test(r.decl) && !/box-shadow\s*:\s*(?!none)/i.test(r.decl));
  if (sinFoco.length) add('foco', 'Se elimina el indicador de foco del teclado', 'H1', 'WCAG 2.4.7 · Visibilidad del estado', 3, `${sinFoco.length} regla(s): ${corto(sinFoco[0].sel, 50)} { outline:none }`, 'Mantener un foco visible (outline de 2-3 px con buen contraste, :focus-visible).', true);
  const chicos = rules.filter(r => /(^|[\s,.#>])(button|btn|input|select|a|nav a|\.link|\.menu[\w-]*)(\b|$)/i.test(r.sel) && (() => { const h = prop(r.decl, 'height'); return h && /^\d+px$/.test(h) && parseInt(h) < 40; })());
  const padChico = rules.filter(r => /button|btn/i.test(r.sel) && /padding\s*:\s*(\d+)px(\s+(\d+)px)?\s*;?$/i.test(r.decl.trim()) && parseInt((prop(r.decl, 'padding') || '').match(/\d+/)) < 8);
  if (chicos.length || padChico.length) add('objetivo', 'Objetivos táctiles menores a 44 px', 'H7', 'Ley de Fitts · WCAG 2.5.8', 3, `${chicos.length + padChico.length} regla(s), p. ej. ${corto((chicos[0] || padChico[0]).sel, 40)}`, 'Dar a botones, enlaces y campos al menos 44×44 px con espacio entre ellos.', true);
  const fam = new Set([...rules.map(r => prop(r.decl, 'font-family')), ...inl.map(t => prop(t.a.style, 'font-family'))].filter(Boolean).map(s => s.toLowerCase().split(',')[0].replace(/["']/g, '').trim()));
  if (fam.size > 3) add('fuentes-mix', `Se mezclan ${fam.size} familias tipográficas`, 'H4', 'Gestalt (similitud) · Consistencia', 1, [...fam].join(', '), 'Limitar a 1-2 familias y una escala de tamaños coherente.', false);

  // Hick / carga cognitiva
  const navs = bloques(sin, 'nav').concat(bloques(sin, 'ul').filter(u => /menu|nav/i.test(u.a.class || '')));
  const masNav = navs.map(n => (n.inner.match(/<a\b/gi) || []).length).sort((a, b) => b - a)[0] || 0;
  if (masNav > 7) add('hick-menu', `Menú con ${masNav} opciones a la vez`, 'H8', 'Ley de Hick · Diseño minimalista', 2, `${masNav} enlaces en un mismo menú`, 'Agrupar en 3-5 categorías o usar submenús para reducir el tiempo de decisión.', false);
  const largos = bloques(sin, 'select').filter(s => (s.inner.match(/<option/gi) || []).length > 12);
  if (largos.length) add('hick-select', 'Listas desplegables con más de 12 opciones', 'H6', 'Ley de Hick · Reconocer antes que recordar', 2, `${largos.length} select`, 'Agrupar con <optgroup>, agregar búsqueda o dividir en pasos.', false);
  const botonesAccion = (body.match(/<button\b|type\s*=\s*["']?submit/gi) || []).length;
  if (botonesAccion > 8) add('hick-botones', `${botonesAccion} botones compiten por la atención`, 'H8', 'Ley de Hick · Jerarquía visual', 2, `${botonesAccion} botones`, 'Una acción primaria por pantalla; el resto como secundarias.', false);

  const w = { 4: 15, 3: 8, 2: 4, 1: 1.5, 0: 0 };
  const puntaje = Math.max(0, Math.round(100 - F.reduce((a, f) => a + w[f.severidad], 0)));
  F.sort((a, b) => b.severidad - a.severidad); F.forEach((f, i) => f.id = 'A-' + String(i + 1).padStart(2, '0'));
  const bytes = Buffer.byteLength(html);
  return { puntaje, total: F.length, porSeveridad: [4, 3, 2, 1].map(s => F.filter(f => f.severidad === s).length), automaticas: F.filter(f => f.auto).length, hallazgos: F, bytes,
    resumen: F.length ? `Se encontraron ${F.length} problemas (${F.filter(f => f.severidad >= 3).length} graves). Puntaje de usabilidad/accesibilidad estimado: ${puntaje}/100. ${F.filter(f => f.auto).length} se pueden corregir automáticamente.` : 'No se detectaron problemas con estas reglas. Aun así, valida con usuarios reales.' };
}

// ---------- MEJORAS AUTOMÁTICAS (por reglas) ----------
function mejorarPorReglas(html) {
  html = String(html || ''); const cambios = []; let h = html; const nota = t => cambios.push(t);
  // Si es un fragmento, lo envolvemos en un documento completo
  if (!/<html\b/i.test(h)) { h = `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n</head>\n<body>\n${h.replace(/<!DOCTYPE[^>]*>/i, '')}\n</body>\n</html>`; nota('Se envolvió el fragmento en un documento HTML completo.'); }
  if (!/<head\b/i.test(h)) h = h.replace(/<html\b[^>]*>/i, m => m + '\n<head>\n<meta charset="utf-8">\n</head>');
  if (!/<body\b/i.test(h)) h = h.replace(/<\/head>/i, '</head>\n<body>') + '\n</body>';
  if (!/<!DOCTYPE/i.test(h)) h = '<!DOCTYPE html>\n' + h;
  if (!/<meta[^>]+charset/i.test(h)) h = h.replace(/<head\b[^>]*>/i, m => m + '\n<meta charset="utf-8">');

  const ht = h.match(/<html\b[^>]*>/i)[0];
  if (!/\blang\s*=/i.test(ht)) { const l = idioma(h); h = h.replace(ht, ht.replace(/<html/i, `<html lang="${l}"`)); nota(`Se declaró el idioma (lang="${l}").`); }
  if (!/<title\b[^>]*>\s*\S/i.test(h)) {
    const t = (h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]; const tit = corto(textoPlano(t || '') || 'Página', 60);
    h = /<title\b/i.test(h) ? h.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${tit}</title>`) : h.replace(/<\/head>/i, `<title>${tit}</title>\n</head>`); nota('Se agregó un <title> descriptivo.');
  }
  const vp = h.match(/<meta[^>]+name\s*=\s*["']viewport["'][^>]*>/i);
  if (!vp) { h = h.replace(/<\/head>/i, '<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>'); nota('Se agregó meta viewport (adaptable a móvil).'); }
  else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp[0])) { h = h.replace(vp[0], vp[0].replace(/,?\s*(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*[\d.]+)/gi, '')); nota('Se permitió el zoom del usuario.'); }

  // Imágenes sin alt
  let nAlt = 0; h = h.replace(/<img\b(?![^>]*\balt\s*=)([^>]*)>/gi, (m, r) => { nAlt++; const src = (r.match(/src\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || ''; const nom = decodeURIComponent(src.split('/').pop().split('?')[0].replace(/\.[a-z0-9]+$/i, '')).replace(/[-_]+/g, ' ').trim(); return `<img alt="${nom.replace(/"/g, '')}"${r}>`; });
  if (nAlt) nota(`Se agregó alt a ${nAlt} imagen(es) a partir del nombre del archivo. Revisa que describan la imagen.`);

  // Campos: aria-label, tipo, autocomplete
  const lab = etiquetas(h, 'label'), paraIds = new Set(lab.map(l => l.a.for).filter(Boolean)), dentro = bloques(h, 'label').map(l => l.inner);
  let nLab = 0, nTipo = 0;
  h = h.replace(/<(input|select|textarea)\b[^>]*>/gi, tag => {
    const a = attrs(tag); if (/^(hidden|submit|button|reset|image)$/i.test(a.type || '')) return tag; let t = tag;
    const gen = [a.name, a.id, a.placeholder].join(' ');
    if (/^(input)$/i.test(tag.match(/<(\w+)/)[1]) && (!a.type || a.type === 'text')) {
      if (/e-?mail|correo/i.test(gen)) { t = t.replace(/\btype\s*=\s*["']?text["']?/i, '').replace(/<input/i, '<input type="email" autocomplete="email"'); nTipo++; }
      else if (/tel[eé]?f|celular|phone|m[oó]vil/i.test(gen)) { t = t.replace(/\btype\s*=\s*["']?text["']?/i, '').replace(/<input/i, '<input type="tel" inputmode="tel" autocomplete="tel"'); nTipo++; }
    }
    const tieneEt = (a.id && paraIds.has(a.id)) || a['aria-label'] || a['aria-labelledby'] || a.title || dentro.some(x => x.includes(tag));
    if (!tieneEt) { const nom = a.placeholder || (a.name || a.id || '').replace(/[-_]+/g, ' ') || 'Campo'; t = t.replace(/<(\w+)/, `<$1 aria-label="${nom.replace(/"/g, '').replace(/^./, c => c.toUpperCase())}"`); nLab++; }
    return t;
  });
  if (nLab) nota(`Se asignó nombre accesible (aria-label) a ${nLab} campo(s) sin etiqueta. Lo ideal es agregar un <label> visible.`);
  if (nTipo) nota(`Se corrigió el tipo de ${nTipo} campo(s) (email/tel) para validar y mostrar el teclado correcto.`);

  // Elementos clicables que no son botones
  let nDiv = 0; h = h.replace(/<(div|span|li|td|p)\b(?![^>]*\brole\s*=)([^>]*\bonclick\s*=[^>]*)>/gi, (m, n, r) => { nDiv++; return `<${n} role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"${r}>`; });
  if (nDiv) nota(`Se hicieron accesibles por teclado ${nDiv} elemento(s) clicables (role="button", tabindex, Enter/Espacio).`);

  // CSS existente: contraste, fuentes, foco, anchos
  let nCon = 0, nFuente = 0, nFoco = 0, nAncho = 0, nObj = 0;
  const bgBody = (() => { const r = reglasCSS(estilos(h)).find(x => /(^|,)\s*(body|html|:root)\s*($|,)/i.test(x.sel) && fondoDe(x.decl)); return r ? fondoDe(r.decl) : '#ffffff'; })();
  const arreglarDecl = decl => {
    let d = decl; const c = prop(d, 'color'), fg = rgb(c), bgs = fondoDe(d) || bgBody, bg = rgb(bgs);
    if (fg && bg && ratio(fg, bg) < 4.5) {
      const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), nf = corregirColor(fg, bg);
      if (ratio(nf, bg) >= 4.5) d = d.replace(new RegExp(`((?:^|;)\\s*color\\s*:\\s*)${esc(c)}`, 'i'), `$1${hex(nf)}`);
      else if (fondoDe(d)) { const nb = corregirColor(bg, fg); d = d.replace(esc(fondoDe(d)), hex(nb)); }   // el texto no puede mejorar: se oscurece el fondo
      else d = d.replace(new RegExp(`((?:^|;)\\s*color\\s*:\\s*)${esc(c)}`, 'i'), `$1${hex(nf)}`);
      nCon++;
    }
    d = d.replace(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi, (m, n) => +n < 14 ? (nFuente++, 'font-size:14px') : m);
    return d;
  };
  h = h.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi, (m, a, css) => {
    css = css.replace(/([^{}@;]+)\{([^{}]*)\}/g, (r, sel, decl) => {
      let d = arreglarDecl(decl);
      if (/(^|[\s,.#>])(button|btn|input|select|a|nav a|\.link|\.menu[\w-]*)(\b|$)/i.test(sel)) {
        d = d.replace(/(^|;)(\s*)height\s*:\s*(\d+)px/i, (mm, p, w, n) => +n < 40 ? (nObj++, `${p}${w}min-height:44px`) : mm);
        if (/button|btn/i.test(sel)) d = d.replace(/(^|;)(\s*)padding\s*:\s*(\d+)px(\s+\d+px)?\s*(?=;|$)/i, (mm, p, w, n) => +n < 8 ? (nObj++, `${p}${w}padding:10px 16px`) : mm);
      }
      if (/outline\s*:\s*(none|0)\b/i.test(d) && !/box-shadow\s*:\s*(?!none)/i.test(d)) { d = d.replace(/outline\s*:\s*(none|0)\b[^;]*;?/gi, ''); nFoco++; }
      d = d.replace(/(^|;)\s*width\s*:\s*(\d{3,4})px/i, (mm, p, n) => +n >= 600 && !/^(html|body)$/i.test(sel.trim()) ? (nAncho++, `${p}width:100%;max-width:${n}px`) : mm);
      return `${sel}{${d}}`;
    });
    return `<style${a}>${css}</style>`;
  });
  h = h.replace(/\bstyle\s*=\s*"([^"]*)"/gi, (m, s) => `style="${arreglarDecl(s)}"`);
  if (nCon) nota(`Se corrigió el contraste de ${nCon} regla(s) hasta cumplir 4,5:1 (WCAG AA).`);
  if (nFuente) nota(`Se subió a 14 px el texto de ${nFuente} regla(s) con fuente menor.`);
  if (nFoco) nota(`Se restauró el indicador de foco en ${nFoco} regla(s).`);
  if (nObj) nota(`Se agrandaron a 44 px los objetivos táctiles de ${nObj} regla(s) (Ley de Fitts).`);
  if (nAncho) nota(`Se hicieron fluidos ${nAncho} ancho(s) fijos (width:100% + max-width).`);

  // Hoja de mejoras base (baja especificidad con :where: no pisa el diseño existente)
  if (/<main\b/i.test(h) && !/<a[^>]+ux-skip/i.test(h)) { h = h.replace(/<main\b([^>]*)>/i, (m, r) => /\bid\s*=/.test(r) ? m : `<main id="ux-main"${r}>`); const id = (h.match(/<main\b[^>]*\bid\s*=\s*["']([^"']+)/i) || [0, 'ux-main'])[1]; h = h.replace(/<body\b[^>]*>/i, m => `${m}\n<a class="ux-skip" href="#${id}">Saltar al contenido</a>`); nota('Se añadió el enlace «Saltar al contenido».'); }
  const base = `/* Mejoras de usabilidad y accesibilidad (añadidas automáticamente; :where() no pisa tu diseño) */
:where(html){-webkit-text-size-adjust:100%}
:where(body){line-height:1.5;font-size:max(1rem,16px)}
:where(img,video,canvas,svg,iframe){max-width:100%;height:auto}
:where(table){max-width:100%}
:where(button,[role=button],input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea,summary){min-height:44px}
:where(button,[role=button],input[type=submit],input[type=button]){min-width:44px;cursor:pointer}
:where(nav a,a.btn,a[class*=btn],a[class*=button],a[role=button]){display:inline-flex;align-items:center;min-height:44px}
:where(input,select,textarea){max-width:100%;font-size:max(1rem,16px)}
:focus-visible{outline:3px solid #1d4ed8!important;outline-offset:2px!important}
.ux-skip{position:absolute;left:-999px;top:0;background:#fff;color:#000;padding:12px 16px;z-index:9999}.ux-skip:focus{left:8px;top:8px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
  h = h.replace(/<\/head>/i, `<style id="ux-mejoras">\n${base}</style>\n</head>`); nota('Se inyectó una hoja base: objetivos táctiles de 44 px, foco visible, imágenes fluidas, texto de 16 px y respeto a «reducir movimiento».');
  return { html: h, cambios };
}

// ---------- GEMINI (rediseño completo) con reintentos ----------
const esperar = ms => new Promise(r => setTimeout(r, ms));
function promptIA(html, hallazgos, contexto) {
  const lista = hallazgos.slice(0, 25).map(f => `- [${f.id}] (${f.heuristica}, sev ${f.severidad}) ${f.titulo}. Recomendación: ${f.recomendacion}`).join('\n');
  return `Eres diseñador UX/UI senior y experto en accesibilidad (WCAG 2.2 AA). Recibes el HTML de una pantalla y una lista de problemas detectados. Devuelve UNA versión mejorada COMPLETA del mismo HTML, lista para abrirse en el navegador.
REGLAS OBLIGATORIAS:
- Conserva el contenido, los textos, la intención y la funcionalidad (ids, names, formularios, scripts y enlaces existentes). No inventes secciones nuevas.
- Aplica: heurísticas de Nielsen, Ley de Hick (menos opciones simultáneas, una acción primaria), Ley de Fitts (objetivos ≥ 44 px, acciones principales a mano), principios Gestalt (proximidad, similitud, jerarquía), contraste ≥ 4,5:1, foco visible, etiquetas visibles en formularios, HTML semántico (header, nav, main, footer, h1 único) y diseño responsive (mobile-first, meta viewport, sin anchos fijos).
- Todo el CSS y JS dentro del mismo archivo (sin librerías externas ni CDNs). Paleta coherente y sobria. Soporta prefers-color-scheme.
- Resuelve los problemas de la lista.
- Responde SOLO con el código HTML completo (desde <!DOCTYPE html> hasta </html>), sin explicaciones ni bloques markdown.
${contexto ? `\nCONTEXTO DE LA EVALUACIÓN (hallazgos reales de usuarios):\n${String(contexto).slice(0, 3000)}\n` : ''}
PROBLEMAS DETECTADOS:
${lista || '- (ninguno automático: mejora igualmente la jerarquía y la usabilidad)'}

HTML ORIGINAL:
${html}`;
}
async function geminiRediseno(html, hallazgos, contexto, opts = {}) {
  const key = process.env.GEMINI_API_KEY; if (!key) return { ok: false, motivo: 'sin-clave', aviso: 'No hay GEMINI_API_KEY: se muestran las mejoras por reglas.' };
  const base = process.env.GEMINI_BASE || 'https://generativelanguage.googleapis.com/v1beta';
  const modelos = [...new Set([process.env.GEMINI_MODEL || 'gemini-2.5-flash', 'gemini-2.5-flash', 'gemini-flash-latest'])];
  const prompt = promptIA(html, hallazgos, contexto), intentos = opts.intentos || 3, fin = Date.now() + (opts.total || 110000); let ultimo = '';
  for (const model of modelos) {
    for (let i = 0; i < intentos; i++) {
      if (Date.now() > fin) break;
      try {
        const r = await fetch(`${base}/models/${model}:generateContent`, { method: 'POST', signal: AbortSignal.timeout(Math.max(5000, Math.min(opts.timeout || 90000, fin - Date.now()))), headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 32768 } }) });
        if (r.status === 404) { ultimo = `modelo ${model} no disponible`; break; }
        if ([429, 500, 502, 503, 504].includes(r.status)) { ultimo = `Gemini HTTP ${r.status}`; await esperar((opts.espera ?? 1500) * (i + 1)); continue; }
        if (!r.ok) { let d = ''; try { d = (await r.json()).error.message.slice(0, 120); } catch {} return { ok: false, motivo: 'http-' + r.status, aviso: `Gemini respondió ${r.status}${d ? ': ' + d : ''}. Se muestran las mejoras por reglas.` }; }
        let t = ((await r.json()).candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
        t = t.replace(/^\s*```(?:html)?\s*/i, '').replace(/\s*```\s*$/, '').trim();
        const ini = t.search(/<!DOCTYPE|<html/i); if (ini > 0) t = t.slice(ini);
        if (!/<\/html>/i.test(t) || t.length < 200) { ultimo = 'respuesta incompleta'; await esperar(500); continue; }
        return { ok: true, html: t, modelo: model, intentos: i + 1 };
      } catch (e) { ultimo = e.name === 'TimeoutError' ? 'tiempo de espera agotado' : String(e.message || e).slice(0, 80); await esperar((opts.espera ?? 1500) * (i + 1)); }
    }
  }
  return { ok: false, motivo: 'fallo', aviso: `Gemini no respondió (${ultimo}) tras varios intentos. Se muestran las mejoras por reglas; puedes reintentar.` };
}

const normalizar = h => { h = String(h || ''); if (!h.trim()) return { error: 'Pega el código HTML a analizar.' }; if (h.length > MAX_HTML) return { error: `El HTML es muy largo (máx. ${MAX_HTML.toLocaleString('es')} caracteres). Analiza una pantalla a la vez.` }; if (!/<[a-z][\s\S]*>/i.test(h)) return { error: 'Eso no parece HTML. Pega el código fuente de la página.' }; return { html: h }; };

module.exports = { auditar, mejorarPorReglas, geminiRediseno, normalizar, ratio, rgb };
