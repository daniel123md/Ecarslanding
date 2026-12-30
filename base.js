/* Base de datos: datos/autos.db (catálogo) y datos/usuarios.db (cuentas y sesiones) */
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const DATOS = path.resolve(process.env.DATOS || path.join(__dirname, 'datos'));
const FOTOS = path.join(DATOS, 'fotos');
fs.mkdirSync(FOTOS, { recursive: true });

/* La primera vez se copia el catálogo inicial. Después ese archivo ya no se usa. */
const ARCHIVO = path.join(DATOS, 'autos.db');
if (!fs.existsSync(ARCHIVO)) fs.copyFileSync(path.join(__dirname, 'inicial', 'autos.db'), ARCHIVO);

const db = new DatabaseSync(ARCHIVO);
db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;');
const cuentas = new DatabaseSync(path.join(DATOS, 'usuarios.db'));
cuentas.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY, usuario TEXT NOT NULL UNIQUE COLLATE NOCASE, clave TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sesiones(token TEXT PRIMARY KEY, usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, vence INTEGER NOT NULL);`);
/* temporal=1: contraseña generada por el servidor, que conviene cambiar */
if (!cuentas.prepare('PRAGMA table_info(usuarios)').all().some(c => c.name === 'temporal')) cuentas.exec('ALTER TABLE usuarios ADD COLUMN temporal INTEGER NOT NULL DEFAULT 0');

/* ---------- autos ---------- */
const COL = { marca: 'marca', submarca: 'submarca', modelo: 'modelo', version: 'version', tipo: 'tipo', motor: 'motor', carroceria: 'carroceria', color: 'color', etiqueta: 'etiqueta', familia: 'familia', precio: 'precio_usd', potencia: 'potencia_cv', autonomia: 'autonomia_km', autonomiaNota: 'autonomia_nota', bateria: 'bateria', seguridad: 'seguridad', foto: 'foto', fotoId: 'foto_id' };
const NUM = ['precio', 'potencia', 'autonomia'];

function tipos() {
  const r = {};
  for (const t of db.prepare('SELECT * FROM tipos ORDER BY rowid').all()) r[t.id] = { nombre: t.nombre, corto: t.corto, desc: t.descripcion };
  return r;
}
function autos() {
  const sp = new Map(), de = new Map();
  const suma = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
  for (const s of db.prepare('SELECT * FROM especificaciones ORDER BY auto_id,orden').all()) suma(sp, s.auto_id, [s.dato, s.valor]);
  for (const d of db.prepare('SELECT * FROM destacados ORDER BY auto_id,orden').all()) suma(de, d.auto_id, d.texto);
  return db.prepare('SELECT * FROM autos ORDER BY orden,id').all().map(x => {
    const a = { id: x.id, orden: x.orden };
    for (const k in COL) if (x[COL[k]] !== null || k === 'autonomia') a[k] = x[COL[k]];
    a.seguridad = a.seguridad || '';
    a.specs = sp.get(x.id) || [];
    a.destacados = de.get(x.id) || [];
    a.visible = !!x.visible;
    a.masPedido = !!x.mas_pedido;
    return a;
  });
}

class Invalido extends Error {}
/* Nada entra a la base sin pasar por aquí */
function validar(id, e) {
  const mal = m => { throw new Invalido(m); };
  if (!/^[a-z0-9-]{1,90}$/.test(id)) mal('El identificador del auto no es válido.');
  if (!e || typeof e !== 'object' || Array.isArray(e)) mal('Los datos del auto no son válidos.');
  const texto = (v, max) => { if (typeof v !== 'string') mal('Hay un texto que no es válido.'); v = v.trim(); if (v.length > max) mal('Hay un texto demasiado largo.'); return v; };
  const a = {};
  for (const k in COL) {
    const v = e[k];
    if (v === undefined || v === null || v === '') { a[k] = null; continue; }
    if (NUM.includes(k)) { if (typeof v !== 'number' || !(v > 0) || v > 1e8) mal('Precio, potencia y autonomía deben ser números mayores que cero.'); a[k] = k === 'precio' ? Math.round(v) : v; }
    else a[k] = texto(v, k === 'seguridad' ? 5000 : 300);
  }
  for (const [k, n] of [['marca', 'la marca'], ['modelo', 'el modelo'], ['version', 'la versión'], ['carroceria', 'la carrocería'], ['bateria', 'la batería'], ['precio', 'el precio'], ['potencia', 'la potencia']]) if (!a[k]) mal('Falta ' + n + '.');
  if (!a.autonomia && !a.autonomiaNota) mal('Falta la autonomía.');
  if (!db.prepare('SELECT 1 FROM tipos WHERE id=?').get(a.tipo || '')) mal('El tipo de vehículo no existe.');
  if (!['ev', 'hibrido'].includes(a.motor)) mal('El motor no es válido.');
  if (!/^#[0-9a-f]{6}$/i.test(a.color || '')) mal('El color no es válido.');
  if (a.fotoId && !(/^[a-f0-9]{32}\.jpg$/.test(a.fotoId) && fs.existsSync(path.join(FOTOS, a.fotoId)))) mal('La foto ya no está en el servidor. Súbela otra vez.');
  if (a.foto && !/^\/?assets\/[\w./-]+$/.test(a.foto)) mal('La ruta de la foto no es válida.');
  const lista = v => { if (v === undefined) return []; if (!Array.isArray(v) || v.length > 60) mal('Hay una lista que no es válida.'); return v; };
  a.specs = lista(e.specs).map(s => { if (!Array.isArray(s) || s.length !== 2) mal('La ficha técnica no es válida.'); return [texto(s[0], 200), texto(s[1], 500)]; });
  a.destacados = lista(e.destacados).map(t => texto(t, 300)).filter(Boolean);
  a.orden = Number.isSafeInteger(e.orden) && e.orden > 0 ? e.orden : null;
  a.visible = e.visible === false ? 0 : 1;
  a.masPedido = e.masPedido ? 1 : 0;
  return a;
}
function transaccion(f) { db.exec('BEGIN IMMEDIATE'); try { f(); db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; } }
function guardarAuto(id, entrada) {
  const a = validar(id, entrada), ks = Object.keys(COL), cols = ['orden', 'visible', 'mas_pedido', ...ks.map(k => COL[k])];
  transaccion(() => {
    const orden = a.orden || db.prepare('SELECT COALESCE(MAX(orden),0)+1 n FROM autos').get().n;
    db.prepare(`INSERT INTO autos(id,${cols}) VALUES(?,${cols.map(() => '?')}) ON CONFLICT(id) DO UPDATE SET ${cols.map(c => c + '=excluded.' + c)}`)
      .run(id, orden, a.visible, a.masPedido, ...ks.map(k => a[k]));
    db.prepare('DELETE FROM especificaciones WHERE auto_id=?').run(id);
    db.prepare('DELETE FROM destacados WHERE auto_id=?').run(id);
    a.specs.forEach((s, i) => db.prepare('INSERT INTO especificaciones VALUES(?,?,?,?)').run(id, i + 1, ...s));
    a.destacados.forEach((t, i) => db.prepare('INSERT INTO destacados VALUES(?,?,?)').run(id, i + 1, t));
  });
}
const borrarAuto = id => db.prepare('DELETE FROM autos WHERE id=?').run(id);

/* Copia coherente aunque alguien esté guardando */
function respaldo() {
  const f = path.join(DATOS, 'copia-' + crypto.randomUUID() + '.db');
  try { db.prepare('VACUUM INTO ?').run(f); return fs.readFileSync(f); } finally { fs.rmSync(f, { force: true }); }
}

/* ---------- cuentas ---------- */
const OPC = { N: 32768, r: 8, p: 3, maxmem: 128 * 1024 * 1024 };
const derivar = (clave, sal) => new Promise((ok, no) => crypto.scrypt(clave.normalize('NFKC'), sal, 64, OPC, (e, k) => e ? no(e) : ok(k)));
const FALSA = Buffer.alloc(16).toString('hex') + ':' + Buffer.alloc(64).toString('hex');
async function crearUsuario(usuario, clave, temporal = false) {
  usuario = String(usuario || '').trim();
  if (!/^[\w.@+-]{3,80}$/.test(usuario)) throw new Error('El usuario debe tener entre 3 y 80 letras, números o . _ @ + -');
  if (String(clave || '').length < 10) throw new Error('La contraseña debe tener al menos 10 caracteres.');
  const sal = crypto.randomBytes(16), h = await derivar(clave, sal);
  cuentas.prepare('INSERT INTO usuarios(usuario,clave,temporal) VALUES(?,?,?) ON CONFLICT(usuario) DO UPDATE SET clave=excluded.clave,temporal=excluded.temporal').run(usuario, sal.toString('hex') + ':' + h.toString('hex'), temporal ? 1 : 0);
  cuentas.prepare('DELETE FROM sesiones WHERE usuario_id=(SELECT id FROM usuarios WHERE usuario=?)').run(usuario);
}
/* Usuario por defecto: se crea solo la primera vez, con una contraseña distinta en cada instalación */
async function crearPorDefecto() {
  const L = 'abcdefghjkmnpqrstuvwxyz23456789', grupo = () => Array.from({ length: 4 }, () => L[crypto.randomInt(L.length)]).join('');
  const clave = [grupo(), grupo(), grupo(), grupo()].join('-');
  await crearUsuario('admin', clave, true);
  return clave;
}
async function comprobar(usuario, clave) {
  const u = cuentas.prepare('SELECT * FROM usuarios WHERE usuario=?').get(usuario);
  const [sal, h] = (u ? u.clave : FALSA).split(':').map(x => Buffer.from(x, 'hex'));
  const igual = crypto.timingSafeEqual(await derivar(clave, sal), h);
  return u && igual ? u : null;
}
const DURA = 7 * 24 * 3600 * 1000, huella = t => crypto.createHash('sha256').update(t).digest('hex');
function abrirSesion(id) {
  const t = crypto.randomBytes(32).toString('hex');
  cuentas.prepare('DELETE FROM sesiones WHERE vence<?').run(Date.now());
  cuentas.prepare('INSERT INTO sesiones VALUES(?,?,?)').run(huella(t), id, Date.now() + DURA);
  return t;
}
const sesion = t => t ? cuentas.prepare('SELECT u.id,u.usuario,u.temporal FROM sesiones s JOIN usuarios u ON u.id=s.usuario_id WHERE s.token=? AND s.vence>?').get(huella(t), Date.now()) : null;
const cerrarSesion = t => t && cuentas.prepare('DELETE FROM sesiones WHERE token=?').run(huella(t));
const hayUsuarios = () => cuentas.prepare('SELECT COUNT(*) n FROM usuarios').get().n > 0;

module.exports = { DATOS, FOTOS, DURA, Invalido, tipos, autos, guardarAuto, borrarAuto, respaldo, crearUsuario, crearPorDefecto, comprobar, abrirSesion, sesion, cerrarSesion, hayUsuarios };
