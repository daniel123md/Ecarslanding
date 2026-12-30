/* E-Cars Bolivia · servidor del sitio y del panel. Sin dependencias: solo Node.js 22.13 o superior. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const B = require('./base');

const PUERTO = Number(process.env.PORT) || 3000;
const PROXY = process.env.PROXY === '1';               // 1 si hay un proxy con HTTPS delante (casi siempre en un hosting)
const URL_SITIO = (process.env.URL_SITIO || '').replace(/\/+$/, ''); // ej. https://www.midominio.com
const SITIO = path.join(__dirname, 'sitio');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const miles = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

function enviar(req, res, estado, tipo, cuerpo, extra = {}) {
  let b = Buffer.isBuffer(cuerpo) ? cuerpo : Buffer.from(cuerpo);
  const h = { 'Content-Type': tipo, 'Cache-Control': 'no-cache', ...extra };
  if (/text|json|javascript/.test(tipo) && b.length > 1000 && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { b = zlib.gzipSync(b); h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  h['Content-Length'] = b.length;
  res.writeHead(estado, h);
  res.end(req.method === 'HEAD' ? undefined : b);
}
const json = (req, res, estado, o, extra) => enviar(req, res, estado, 'application/json; charset=utf-8', JSON.stringify(o), { 'Cache-Control': 'no-store', ...extra });
const ir = (res, a) => { res.writeHead(303, { Location: a, 'Cache-Control': 'no-store' }); res.end(); };

/* Archivos fijos, con soporte de rangos para que los videos funcionen en iPhone */
function archivo(req, res, raiz, rel, cache) {
  const f = path.join(raiz, rel);
  if (!f.startsWith(raiz + path.sep) || rel.split(/[\\/]/).some(p => p.startsWith('.'))) return noHay(req, res);
  fs.stat(f, (e, st) => {
    const tipo = MIME[path.extname(f).toLowerCase()];
    if (e || !st.isFile() || !tipo) return noHay(req, res);
    const etag = '"' + st.size.toString(36) + '-' + Math.floor(st.mtimeMs).toString(36) + '"', h = { ETag: etag, 'Cache-Control': cache };
    if (req.headers['if-none-match'] === etag) { res.writeHead(304, h); return res.end(); }
    if (/^text/.test(tipo)) return fs.readFile(f, (x, b) => x ? noHay(req, res) : enviar(req, res, 200, tipo, b, h));
    let i = 0, j = st.size - 1, estado = 200;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      if (m[1]) { i = +m[1]; if (m[2]) j = Math.min(j, +m[2]); } else i = Math.max(0, st.size - +m[2]);
      if (i > j) { res.writeHead(416, { 'Content-Range': 'bytes */' + st.size }); return res.end(); }
      estado = 206; h['Content-Range'] = `bytes ${i}-${j}/${st.size}`;
    }
    res.writeHead(estado, { ...h, 'Content-Type': tipo, 'Accept-Ranges': 'bytes', 'Content-Length': j - i + 1 });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(f, { start: i, end: j }).on('error', () => res.destroy()).pipe(res);
  });
}
const noHay = (req, res) => enviar(req, res, 404, MIME['.html'], '<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>No encontrado</title><body style="font:18px system-ui;padding:40px"><h1>Esta página no existe</h1><p><a href="/">Volver al inicio</a></p>');

/* ---------- sitio público: siempre sale de la base ---------- */
function catalogoJs() {
  const V = B.autos().filter(a => a.visible);
  const lista = V.map(({ orden, visible, masPedido, fotoId, ...a }) => fotoId ? { ...a, foto: '/fotos/' + fotoId } : a);
  return 'window.AUTOS = ' + JSON.stringify(lista) + ';\nwindow.TIPOS = ' + JSON.stringify(B.tipos()) + ';\nwindow.DESTACADOS = ' + JSON.stringify(V.filter(a => a.masPedido).map(a => a.id)) + ';\n';
}
function pagina(req, res, nombre) {
  const V = B.autos().filter(a => a.visible);
  const og = URL_SITIO ? `<meta property="og:url" content="${esc(URL_SITIO + (nombre === 'index.html' ? '/' : '/' + nombre))}">\n<meta property="og:image" content="${esc(URL_SITIO)}/assets/portada.webp">\n` : '';
  const datos = { TOTAL: V.length, DESDE: V.length ? miles(Math.min(...V.map(a => a.precio))) : '', OG: og };
  enviar(req, res, 200, MIME['.html'], fs.readFileSync(path.join(SITIO, nombre), 'utf8').replace(/\{\{(TOTAL|DESDE|OG)\}\}/g, (_, k) => datos[k]));
}

/* ---------- sesión ---------- */
const ficha = req => (/(?:^|;\s*)sesion=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '') || [])[1];
const galleta = (t, seg) => `sesion=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seg}${PROXY ? '; Secure' : ''}`;
/* Freno a quien prueba contraseñas: 10 intentos fallidos cada 15 minutos por dirección */
const fallos = new Map();
setInterval(() => { for (const [k, v] of fallos) if (v.hasta < Date.now()) fallos.delete(k); }, 60000).unref();
const direccion = req => (PROXY && (req.headers['x-forwarded-for'] || '').split(',').pop().trim()) || req.socket.remoteAddress;

function leer(req, max) {
  return new Promise((ok, no) => {
    const p = []; let n = 0;
    req.on('data', c => { n += c.length; if (n > max) { no(new B.Invalido('El archivo o los datos son demasiado grandes.')); req.removeAllListeners('data'); req.resume(); } else p.push(c); });
    req.on('end', () => ok(Buffer.concat(p))); req.on('error', no); req.on('aborted', () => no(new Error('cortado')));
  });
}
const leerJson = async (req, max) => { try { return JSON.parse((await leer(req, max)).toString('utf8')); } catch (e) { if (e instanceof B.Invalido) throw e; throw new B.Invalido('Los datos no son válidos.'); } };

const CSP_PANEL = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

async function atender(req, res) {
  const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname), M = req.method, ver = M === 'GET' || M === 'HEAD';
  if (ruta.includes('\0')) return noHay(req, res);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  if (PROXY) res.setHeader('Strict-Transport-Security', 'max-age=15552000');

  /* panel */
  if (ruta === '/panel' || ruta.startsWith('/panel/')) {
    if (!ver) return noHay(req, res);
    res.setHeader('Content-Security-Policy', CSP_PANEL);
    const dentro = B.sesion(ficha(req));
    if (ruta === '/panel') return ir(res, '/panel/');
    if (ruta === '/panel/entrar') return dentro ? ir(res, '/panel/') : archivo(req, res, path.join(__dirname, 'panel'), 'entrar.html', 'no-store');
    if (!dentro) return ir(res, '/panel/entrar');
    if (ruta === '/panel/') return archivo(req, res, path.join(__dirname, 'panel'), 'index.html', 'no-store');
    return archivo(req, res, path.join(__dirname, 'panel'), ruta.slice(7), 'private, no-cache');
  }

  /* API */
  if (ruta.startsWith('/api/')) {
    /* Los formularios de otros sitios no pueden mandar esta cabecera */
    if (!ver && req.headers['x-panel'] !== '1') return json(req, res, 403, { error: 'Solicitud no permitida.' });
    if (ruta === '/api/entrar' && M === 'POST') {
      const ip = direccion(req), f = fallos.get(ip);
      if (f && f.n >= 10 && f.hasta > Date.now()) return json(req, res, 429, { error: 'Demasiados intentos. Espera 15 minutos.' });
      const d = await leerJson(req, 4096);
      if (!d || typeof d.usuario !== 'string' || typeof d.clave !== 'string' || d.clave.length > 500) throw new B.Invalido('Escribe tu usuario y tu contraseña.');
      const g = f && f.hasta > Date.now() ? f : { n: 0, hasta: Date.now() + 9e5 }; g.n++; fallos.set(ip, g);
      const u = await B.comprobar(d.usuario.trim(), d.clave);
      if (!u) return json(req, res, 403, { error: 'Usuario o contraseña incorrectos.' });
      fallos.delete(ip);
      return json(req, res, 200, { ok: true }, { 'Set-Cookie': galleta(B.abrirSesion(u.id), B.DURA / 1000) });
    }
    const yo = B.sesion(ficha(req));
    if (!yo) return json(req, res, 401, { error: 'Tu sesión terminó. Vuelve a entrar.' });
    if (ruta === '/api/salir' && M === 'POST') { B.cerrarSesion(ficha(req)); return json(req, res, 200, { ok: true }, { 'Set-Cookie': galleta('', 0) }); }
    if (ruta === '/api/clave' && M === 'POST') {
      const d = await leerJson(req, 4096);
      if (!d || typeof d.actual !== 'string' || typeof d.nueva !== 'string' || d.actual.length > 500 || d.nueva.length > 500) throw new B.Invalido('Completa los tres campos.');
      if (d.nueva.length < 10) throw new B.Invalido('La contraseña nueva debe tener al menos 10 caracteres.');
      if (d.nueva === d.actual) throw new B.Invalido('La contraseña nueva debe ser distinta de la actual.');
      const ip = direccion(req), f = fallos.get(ip), g = f && f.hasta > Date.now() ? f : { n: 0, hasta: Date.now() + 9e5 };
      if (g.n >= 10) return json(req, res, 429, { error: 'Demasiados intentos. Espera 15 minutos.' });
      g.n++; fallos.set(ip, g);
      if (!await B.comprobar(yo.usuario, d.actual)) return json(req, res, 403, { error: 'La contraseña actual no es correcta.' });
      fallos.delete(ip);
      await B.crearUsuario(yo.usuario, d.nueva); /* cierra las demás sesiones */
      return json(req, res, 200, { ok: true }, { 'Set-Cookie': galleta(B.abrirSesion(yo.id), B.DURA / 1000) });
    }
    if (ruta === '/api/autos' && ver) return json(req, res, 200, { tipos: B.tipos(), autos: B.autos(), usuario: yo.usuario, temporal: !!yo.temporal });
    if (ruta === '/api/autos.db' && ver) return enviar(req, res, 200, 'application/vnd.sqlite3', B.respaldo(), { 'Cache-Control': 'no-store', 'Content-Disposition': `attachment; filename="autos-${new Date().toISOString().slice(0, 10)}.db"` });
    if (ruta === '/api/fotos' && M === 'POST') {
      const b = await leer(req, 8 * 1024 * 1024);
      if (b.length < 100 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) throw new B.Invalido('La foto debe ser una imagen JPG.');
      const id = crypto.randomBytes(16).toString('hex') + '.jpg';
      await fs.promises.writeFile(path.join(B.FOTOS, id), b, { flag: 'wx' });
      return json(req, res, 200, { id });
    }
    const m = /^\/api\/autos\/([a-z0-9-]{1,90})$/.exec(ruta);
    if (m && M === 'PUT') { B.guardarAuto(m[1], await leerJson(req, 256 * 1024)); return json(req, res, 200, { ok: true }); }
    if (m && M === 'DELETE') { B.borrarAuto(m[1]); return json(req, res, 200, { ok: true }); }
    return json(req, res, 404, { error: 'No existe.' });
  }

  /* sitio */
  if (!ver) return noHay(req, res);
  if (ruta === '/') return pagina(req, res, 'index.html');
  if (['/index.html', '/catalogo.html', '/modelo.html'].includes(ruta)) return pagina(req, res, ruta.slice(1));
  if (ruta === '/assets/autos.js') return enviar(req, res, 200, MIME['.js'], catalogoJs());
  if (/^\/fotos\/[a-f0-9]{32}\.jpg$/.test(ruta)) return archivo(req, res, B.FOTOS, ruta.slice(7), 'public, max-age=31536000, immutable');
  if (ruta.startsWith('/assets/')) return archivo(req, res, SITIO, ruta.slice(1), /\.(js|css)$/.test(ruta) ? 'no-cache' : 'public, max-age=86400');
  noHay(req, res);
}

const servidor = http.createServer((req, res) => {
  atender(req, res).catch(e => {
    if (res.headersSent) return res.destroy();
    if (e instanceof URIError || e.code === 'ERR_INVALID_URL') return noHay(req, res);
    if (!(e instanceof B.Invalido)) console.error(e);
    json(req, res, e instanceof B.Invalido ? 400 : 500, { error: e instanceof B.Invalido ? e.message : 'El servidor tuvo un problema. Intenta otra vez.' });
  });
});

(async () => {
  if (!B.hayUsuarios() && process.env.ADMIN_USUARIO && process.env.ADMIN_CLAVE) { await B.crearUsuario(process.env.ADMIN_USUARIO, process.env.ADMIN_CLAVE); console.log('Cuenta del panel creada.'); }
  const clave = B.hayUsuarios() ? null : await B.crearPorDefecto();
  servidor.listen(PUERTO, () => {
    console.log(`Sitio:  http://localhost:${PUERTO}\nPanel:  http://localhost:${PUERTO}/panel/\nDatos:  ${B.DATOS}`);
    if (clave) console.log(`\n  Usuario del panel creado (esto se muestra una sola vez):\n    Usuario:     admin\n    Contraseña:  ${clave}\n  El panel te pedirá cambiarla al entrar. Si la pierdes: npm run usuario\n`);
  });
})().catch(e => { console.error(e.message); process.exit(1); });
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { servidor.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); });
