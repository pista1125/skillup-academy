// JS-forrás előállítása egy (JSON-szerű) objektumból — a feladatfájlok és a
// generált consolidated_tasks_gN.ts közös formázója.
// Többsoros szöveg template literalként, egysoros szöveg aposztrófok között.

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const NUMKEY = /^(0|[1-9][0-9]*)$/;

function key(k) {
  return IDENT.test(k) || NUMKEY.test(k) ? k : `'${k.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function str(s) {
  if (s.includes('\n')) {
    return '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
  }
  return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '\\r').replace(/\t/g, '\\t') + "'";
}

function isPrimitive(v) {
  return v === null || ['string', 'number', 'boolean'].includes(typeof v);
}

export function serialize(v, indent = 0) {
  const pad = '  '.repeat(indent);
  const padIn = '  '.repeat(indent + 1);
  if (v === null) return 'null';
  if (typeof v === 'string') return str(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]';
    if (v.every((x) => isPrimitive(x) && !(typeof x === 'string' && x.includes('\n')))) {
      const inline = '[' + v.map((x) => serialize(x)).join(', ') + ']';
      if (inline.length + indent * 2 <= 100) return inline;
    }
    return '[\n' + v.map((x) => padIn + serialize(x, indent + 1)).join(',\n') + '\n' + pad + ']';
  }
  if (typeof v === 'object') {
    const entries = Object.entries(v).filter(([, x]) => x !== undefined);
    if (entries.length === 0) return '{}';
    return '{\n' + entries.map(([k, x]) => `${padIn}${key(k)}: ${serialize(x, indent + 1)}`).join(',\n') + '\n' + pad + '}';
  }
  throw new Error(`Nem szerializálható érték: ${typeof v}`);
}

export function moduleSource(obj) {
  return 'export default ' + serialize(obj) + ';\n';
}
