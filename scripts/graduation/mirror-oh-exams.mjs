#!/usr/bin/env node
// Az OH matematika-érettségi feladatsorainak tükrözése Firebase Storage-ba (erettsegi/oh/{év}/…).
//
// Használat: node scripts/graduation/mirror-oh-exams.mjs <mappa> [--dry-run]
//   <mappa>: a letöltött PDF-ek (alkönyvtárakkal együtt bejárja).
//   Csak a {k|e}_mat_{éé}{maj|okt}_{fl|ut}.pdf fájlokat veszi, 2020–2026 között.
//
// Frissíti: src/components/math/graduation/archive/ohMirror.json
//   kulcs: "{év}_{maj|okt}_{kozep|emelt}" → { fl: true, ut: true }
// A feladatonkénti pontszámokat (tasks) külön lépés tölti ki az útmutatókból – a meglévőket megtartja.
// A feltöltés a gépen tárolt firebase-tools bejelentkezéssel megy (titok nincs a repóban).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const FIRST = 2020;
const LAST = 2026;
const BUCKET = 'diakzona.firebasestorage.app';
// a firebase-tools nyilvános OAuth kliense (a CLI forráskódjában szerepel)
const CLIENT_ID = '563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com';
const CLIENT_SECRET = 'j9iVZfS8kkCEFUPaAeJV0sAi';
const MANIFEST = 'src/components/math/graduation/archive/ohMirror.json';

const [root, ...flags] = process.argv.slice(2);
const dry = flags.includes('--dry-run');
if (!root) throw new Error('Használat: node scripts/graduation/mirror-oh-exams.mjs <mappa> [--dry-run]');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const RX = /^([ke])_mat_(\d{2})(maj|okt)_(fl|ut)\.pdf$/i;

const found = [];
for (const f of walk(root)) {
  const m = path.basename(f).match(RX);
  if (!m) continue;
  const [, lv, yy, sess, type] = m.map((x) => x.toLowerCase());
  const year = 2000 + +yy;
  if (year < FIRST || year > LAST) continue;
  const buf = fs.readFileSync(f);
  if (buf.subarray(0, 5).toString() !== '%PDF-') {
    console.warn(`! nem PDF, kihagyva: ${f}`);
    continue;
  }
  found.push({ name: path.basename(f).toLowerCase(), buf, year, sess, level: lv === 'k' ? 'kozep' : 'emelt', type });
}
found.sort((a, b) => a.name.localeCompare(b.name));
console.log(`${found.length} PDF (${FIRST}–${LAST}) a(z) ${root} mappában.`);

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
for (const f of found) {
  const dest = `erettsegi/oh/${f.year}/${f.name}`;
  if (!dry) {
    const url = `https://storage.googleapis.com/upload/storage/v1/b/${BUCKET}/o?uploadType=media&name=${encodeURIComponent(dest)}`;
    const r = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/pdf' }, body: f.buf });
    if (!r.ok) throw new Error(`${dest}: ${r.status} ${(await r.text()).slice(0, 300)}`);
    const p = await fetch(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/o/${encodeURIComponent(dest)}`, {
      method: 'PATCH',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ cacheControl: 'public, max-age=604800', contentDisposition: `inline; filename="${f.name}"` }),
    });
    if (!p.ok) console.warn(`! metaadat nem állítható: ${dest} ${p.status}`);
  }
  const key = `${f.year}_${f.sess}_${f.level}`;
  manifest[key] = { ...manifest[key], [f.type]: true };
  console.log(`${dry ? '(próba) ' : '✓ '}${dest}  ${(f.buf.length / 1024).toFixed(0)} KB`);
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
if (!dry) {
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
}
const missing = [];
for (let y = FIRST; y <= LAST; y++)
  for (const s of ['maj', 'okt'])
    for (const l of ['kozep', 'emelt'])
      for (const t of ['fl', 'ut']) if (!sorted[`${y}_${s}_${l}`]?.[t]) missing.push(`${y}_${s}_${l}_${t}`);
console.log(missing.length ? `Hiányzik (${missing.length}): ${missing.join(' ')}` : 'Mind az 56 fájl megvan.');
