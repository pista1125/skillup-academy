#!/usr/bin/env node
// Az OH központi felvételi matematika-feladatsorainak tükrözése Firebase Storage-ba (felveteli/oh/{év}/…).
//
// Használat: node scripts/admission/mirror-oh-exams.mjs <mappa> [--dry-run]
//   <mappa>: a böngészőből letöltött OH ZIP-ek kicsomagolt tartalma (alkönyvtárakkal együtt bejárja).
//   Csak a {M4|M6|M8}_{2020–2026}_{1|2}_{fl|ut}.pdf fájlokat veszi.
//
// Frissíti: src/components/math/admission/archive/ohMirror.json (mely fájlok vannak fent).
// A feladatonkénti pontszámokat (tasks) külön lépés tölti ki az útmutatókból – a meglévőket megtartja.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const FIRST = 2020;
const LAST = 2026;
const BUCKET = 'diakzona.firebasestorage.app';
const CLIENT_ID = '563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com';
const CLIENT_SECRET = 'j9iVZfS8kkCEFUPaAeJV0sAi';
const MANIFEST = 'src/components/math/admission/archive/ohMirror.json';

const [root, ...flags] = process.argv.slice(2);
const dry = flags.includes('--dry-run');
if (!root) throw new Error('Használat: node scripts/admission/mirror-oh-exams.mjs <mappa> [--dry-run]');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const RX = /^(M[468])_(\d{4})_([123])_(fl|ut)\.pdf$/i;

const found = new Map();
for (const f of walk(root)) {
  const m = path.basename(f).match(RX);
  if (!m) continue;
  const [, code, year, round, type] = m;
  if (+year < FIRST || +year > LAST) continue;
  const buf = fs.readFileSync(f);
  if (buf.subarray(0, 5).toString() !== '%PDF-') {
    console.warn(`! nem PDF, kihagyva: ${f}`);
    continue;
  }
  found.set(`${code.toUpperCase()}_${year}_${round}_${type.toLowerCase()}`, { file: f, buf, code: code.toUpperCase(), year, round, type: type.toLowerCase() });
}
console.log(`${found.size} PDF (${FIRST}–${LAST}) a(z) ${root} mappában.`);

let token = null;
if (!dry) {
  const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config/configstore/firebase-tools.json'), 'utf8'));
  const tr = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: cfg.tokens.refresh_token, client_id: CLIENT_ID, client_secret: CLIENT_SECRET }),
  });
  if (!tr.ok) throw new Error(`Token frissítés sikertelen: ${tr.status}`);
  token = (await tr.json()).access_token;
}

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
for (const [k, f] of [...found.entries()].sort()) {
  const dest = `felveteli/oh/${f.year}/${k}.pdf`;
  if (!dry) {
    const url = `https://storage.googleapis.com/upload/storage/v1/b/${BUCKET}/o?uploadType=media&name=${encodeURIComponent(dest)}`;
    const r = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/pdf' }, body: f.buf });
    if (!r.ok) throw new Error(`${dest}: ${r.status} ${(await r.text()).slice(0, 300)}`);
    await fetch(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/o/${encodeURIComponent(dest)}`, {
      method: 'PATCH',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ cacheControl: 'public, max-age=604800', contentDisposition: `inline; filename="${k}.pdf"` }),
    });
  }
  const ek = `${f.code}_${f.year}_${f.round}`;
  manifest[ek] = { ...manifest[ek], [f.type]: true };
  console.log(`${dry ? '(próba) ' : '✓ '}${dest}  ${(f.buf.length / 1024).toFixed(0)} KB`);
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
if (!dry) fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
const missing = [];
for (const c of ['M4', 'M6', 'M8'])
  for (let y = FIRST; y <= LAST; y++)
    for (const r of y === 2021 || y === 2022 ? [1, 2, 3] : [1, 2])
      for (const t of ['fl', 'ut']) if (!sorted[`${c}_${y}_${r}`]?.[t]) missing.push(`${c}_${y}_${r}_${t}`);
console.log(missing.length ? `Hiányzik (${missing.length}): ${missing.join(' ')}` : 'Mind a 96 fájl megvan.');
