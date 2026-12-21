// ── Saneado de entrada ─────────────────────────────────────────
// Los datos de los equipos llegan del agente (autenticado con un API_TOKEN
// que se distribuye en /agente.sh) o de una importación TSV, y el dashboard
// los pinta con innerHTML. Para que ningún valor pueda inyectar HTML/JS se
// eliminan en la entrada los caracteres que permiten romper el marcado o un
// atributo onclick='…'. Ningún dato de hardware legítimo los contiene.
const UNSAFE = /[<>"'`\\\u0000-\u001f\u007f]/g;

const cleanText = (v, max = 512) =>
  v == null ? null : String(v).replace(UNSAFE, '').trim().slice(0, max);

// CID (migasfree-cid) y nombres de usuario: juego de caracteres cerrado
const SAFE_ID = /^[A-Za-z0-9._:@-]+$/;
const isSafeId = v => typeof v === 'string' && SAFE_ID.test(v);

// ── Número de serie ───────────────────────────────────────────
// El agente envía "N/A" cuando todos los campos DMI son placeholder. Antes se
// quitaba todo lo que iba tras "/" (formato DMI /SERIAL/ruta/) y "N/A" quedaba
// como "N". Aquí se reconocen primero los placeholders y se unifican en "N/A".
const SERIAL_PLACEHOLDER = /^(|n|n\/a|none|unknown|not specified|default string|to be filled by o\.e\.m\.|system serial number|base ?board serial number|chassis serial number|0+|123456789|1234567890)$/i;
const normSerial = v => {
  let s = String(v ?? '').trim();
  if (SERIAL_PLACEHOLDER.test(s)) return 'N/A';
  s = s.replace(/^\/+/, '').replace(/\/.*$/, '').trim();
  return SERIAL_PLACEHOLDER.test(s) ? 'N/A' : s;
};

module.exports = { cleanText, isSafeId, normSerial, UNSAFE };
