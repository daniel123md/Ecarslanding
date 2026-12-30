/* Crea una cuenta del panel o cambia su contraseña: npm run usuario */
const readline = require('node:readline');
const B = require('./base');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let oculto = false;
const escribe = rl._writeToOutput;
if (escribe) rl._writeToOutput = function (s) { if (!oculto) escribe.call(rl, s); };
const lineas = rl[Symbol.asyncIterator]();
async function pedir(t, tapar) { process.stdout.write(t); oculto = tapar; const { value } = await lineas.next(); oculto = false; if (tapar) process.stdout.write('\n'); return value || ''; }
(async () => {
  const u = await pedir('Usuario: ');
  const c = await pedir('Contraseña (mínimo 10 caracteres, no se ve al escribir): ', true);
  if (c !== await pedir('Repite la contraseña: ', true)) throw new Error('Las contraseñas no coinciden.');
  await B.crearUsuario(u, c);
  console.log('Listo. Ya puedes entrar al panel con el usuario ' + u.trim() + '.');
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
