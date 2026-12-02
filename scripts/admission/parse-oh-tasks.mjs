#!/usr/bin/env node
// Feladatonkénti maximális pontszámok kinyerése az OH javítási útmutatókból (poppler pdftotext -bbox kell).
// Használat: node scripts/admission/parse-oh-tasks.mjs <mappa> [--write] [--only KULCS]
//
// Koordináta alapú: a bal margón a feladatszám („3.”) és a tételcímkék („a)”), a jobb oszlopban a „N pont”.
// Minden tételhez (feladatonként az első előfordulás) az azonos sorban álló – vagy ha ott nincs, a közvetlenül
// alatta lévő – pontszám tartozik. A részpont-bontások és a „másik megoldási mód” sorai nem kapnak címkét, így kimaradnak.
// Csak a pontosan 50-re kijövő eredmény kerül az ohMirror.json-ba (--write); a többit kézzel kell ellenőrizni.
// A feladatlap borítójáról a vizsga dátumát is kiolvassa.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const MANIFEST = 'src/components/math/admission/archive/ohMirror.json';
const args = process.argv.slice(2);
const root = args[0];
const write = args.includes('--write');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;

const POPPLER = process.env.PDFTOTEXT ?? path.join(os.homedir(), 'AppData/Local/Microsoft/WinGet/Packages/oschwartz10612.Poppler_Microsoft.Winget.Source_8wekyb3d8bbwe/poppler-25.07.0/Library/bin/pdftotext.exe');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const run = (a) => execFileSync(POPPLER, a, { encoding: 'utf8', maxBuffer: 1 << 26 });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');

// Kézzel ellenőrzött kivételek (az elemző itt téved; a PDF alapján javítva).
const OVERRIDES = {
  M4_2021_1: [5, 4, 6, 5, 6, 5, 6, 4, 5, 4], // 9. c) címkéje nem a bal oszlopban van (2 pont)
  M4_2026_2: [4, 6, 5, 6, 4, 5, 4, 6, 5, 5], // 7. a–d) mind 1 pont; egy szövegközi „1 pont” megtévesztette
};

const DATE_RX = /(20\d\d)\.\s+(január|február|március|április|május|június|július|augusztus|szeptember|október|november|december)\s+(\d{1,2})\./;

/** Szavak oldalanként, egyetlen függőleges tengelyre fűzve (oldal × 10000 + y). */
function words(file) {
  const xml = run(['-bbox', '-enc', 'UTF-8', file, '-']);
  const out = [];
  let page = -1;
  for (const line of xml.split('\n')) {
    if (line.includes('<page ')) page++;
    const m = line.match(/xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*)<\/word>/);
    if (m) out.push({ x: +m[1], y: page * 10000 + +m[2], x2: +m[3], t: decode(m[5]) });
  }
  // A tartalomfolyam sorrendje nem mindig fentről lefelé halad: sorokba (±2 pt) rendezzük, azon belül balról jobbra.
  out.sort((a, b) => a.y - b.y);
  const lines = [];
  for (const w of out) {
    const l = lines[lines.length - 1];
    if (l && w.y - l[0].y < 2) l.push(w);
    else lines.push([w]);
  }
  return lines.flatMap((l) => l.sort((a, b) => a.x - b.x));
}

function parseTasks(file) {
  const ws = words(file);
  // jobb oszlop: „N pont”
  const points = [];
  ws.forEach((w, i) => {
    if (w.x <= 300) return;
    const glued = w.t.match(/^(\d+)pont$/); // „1pont”
    if (glued) return points.push({ y: w.y, x: w.x, n: +glued[1] });
    if (w.t === 'pont') {
      const prev = ws[i - 1];
      if (prev && /^\d+$/.test(prev.t) && Math.abs(prev.y - w.y) < 3) points.push({ y: w.y, x: w.x, n: +prev.t });
    }
  });
  // bal oldal: feladatszámok és tételcímkék
  const anchors = [];
  let cur = 0;
  for (const w of ws) {
    if (w.x < 70 && /^\d{1,2}\.$/.test(w.t) && +w.t.slice(0, -1) === cur + 1) {
      cur++;
      anchors.push({ kind: 'task', task: cur, y: w.y, x: w.x });
    } else if (cur && w.x < 140 && /^[a-h]\)$/.test(w.t)) {
      anchors.push({ kind: 'item', task: cur, key: w.t[0], y: w.y });
    } else if (cur && w.x > 55 && w.x < 85 && /^[a-h]$/.test(w.t) && points.some((p) => Math.abs(p.y - w.y) < 3)) {
      // elírt címke zárójel nélkül („d     Dezső: 19 … 1 pont”)
      anchors.push({ kind: 'item', task: cur, key: w.t, y: w.y });
    }
  }
  const tasks = Array(cur).fill(0);
  const seen = tasks.map(() => new Set());
  const used = new Set();
  anchors.forEach((a, i) => {
    const nextY = anchors[i + 1]?.y ?? Infinity;
    const key = a.kind === 'item' ? a.key : '_';
    if (seen[a.task - 1].has(key)) return;
    if (a.kind === 'task') {
      // betű nélküli feladat: csak ha nincs azonos sorban tételcímke
      if (anchors[i + 1]?.kind === 'item' && Math.abs(anchors[i + 1].y - a.y) < 3) return;
      if (anchors.some((b) => b.kind === 'item' && b.task === a.task)) return;
    }
    // azonos sorban több pontoszlop is lehet (részpont | összpont): a jobb szélső számít
    const same = points.filter((p) => !used.has(p) && Math.abs(p.y - a.y) < 3).sort((p, q) => q.x - p.x)[0];
    const below = points.find((p) => !used.has(p) && p.y > a.y && p.y < Math.min(nextY - 1, a.y + 30));
    const p = same ?? below;
    if (!p) return;
    used.add(p);
    seen[a.task - 1].add(key);
    tasks[a.task - 1] += p.n;
    let extra = 0;
    if (p.n === 1) {
      // Több egypontos válaszsor ugyanahhoz a tételhez („minden helyesen beírt szám 1 pontot ér”):
      // közvetlenül egymás alatti sorok. (Nagyobb pontú tétel alatti sorok részpont-bontások – azokat nem.)
      let last = p.y;
      for (const q of points) {
        if (used.has(q) || q.y <= last || q.y >= nextY - 1) continue;
        if (q.y - last > 16 || q.n !== 1) break;
        used.add(q);
        extra++;
        last = q.y;
      }
      tasks[a.task - 1] += extra;
    }
    if (process.env.DEBUG) console.log(`  ${a.task}${key}=${p.n + extra}${same ? '' : ' (alatta)'}`);
  });
  return tasks;
}

const files = walk(root).filter((f) => /^M[468]_20(2[0-6])_[123]_ut\.pdf$/i.test(path.basename(f)) && (!only || path.basename(f).startsWith(only)));
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const bad = [];
for (const f of files.sort()) {
  const key = path.basename(f).replace(/_ut\.pdf$/i, '');
  const tasks = OVERRIDES[key] ?? parseTasks(f);
  const sum = tasks.reduce((a, b) => a + b, 0);
  const flFile = f.replace(/_ut\.pdf$/i, '_fl.pdf');
  const dm = fs.existsSync(flFile) ? run(['-enc', 'UTF-8', '-l', '1', flFile, '-']).match(DATE_RX) : null;
  const date = dm ? `${dm[1]}. ${dm[2]} ${dm[3]}.` : undefined;
  const ok = sum === 50 && tasks.length === 10 && tasks.every((x) => x > 0);
  console.log(`${ok ? '✓' : '✗'} ${key}  [${tasks.join(',')}] = ${sum}  ${date ?? ''}`);
  if (!ok) bad.push(key);
  if (write) manifest[key] = { ...manifest[key], ...(ok ? { tasks } : {}), ...(date ? { date } : {}) };
}
if (write) fs.writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
console.log(bad.length ? `Kézi ellenőrzés kell (${bad.length}): ${bad.join(' ')}` : 'Mind rendben.');
