#!/usr/bin/env node
// Az érettségi javítási útmutatókból a feladatonkénti maximális pontszámok kiolvasása (poppler pdftotext -raw).
//
// Használat: node scripts/graduation/parse-oh-tasks.mjs <pdf-mappa>
//   A <pdf-mappa>-ban a {k|e}_mat_{éé}{maj|okt}_{fl|ut}.pdf fájlok vannak (mirror-oh-exams.mjs bemenete).
//
// Módszer: az útmutatóban minden (rész)feladat fejléce „13. a)” / „14. a) második megoldás” alakú, és a végén
// „Összesen: N pont” áll. Részfeladatonként az első megoldás pontszámát vesszük, feladatonként összeadjuk.
// Ellenőrzés: középszint I. rész (1–12.) = 30, a II. A rész + 2×17 = 70; emelt I. rész (1–4.) = 51, II. rész 5×16.
// Ami nem stimmel, kiírjuk és nem írjuk be – azt kézzel kell az OVERRIDES-ba tenni.
//
// Frissíti: src/components/math/graduation/archive/ohMirror.json (tasks, date mezők).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const MANIFEST = 'src/components/math/graduation/archive/ohMirror.json';
/** Kézi javítások, ha a kiolvasás nem sikerül: kulcs → feladatonkénti pontok. */
const OVERRIDES = {};

const dir = process.argv[2];
if (!dir) throw new Error('Használat: node scripts/graduation/parse-oh-tasks.mjs <pdf-mappa>');

const text = (f, args = []) => execFileSync('pdftotext', ['-raw', '-enc', 'UTF-8', ...args, f, '-'], { encoding: 'utf8', maxBuffer: 64 << 20 });

const HEADER = /^(\d{1,2})\.(?:\s+([a-h])\))?(?:\s+\S+\s+megoldás)?\s*$/;
const TOTAL = /^Összesen:\s*(\d+)\s*pont/;

function parseGuide(file, taskCount) {
  const parts = new Map(); // "13|a" → pont (az első megoldásé)
  let cur = null;
  let maxTask = 0;
  let lastLone = null; // az utolsó önálló „N pont” sor az aktuális részben (ha az „Összesen:” szó kiesett)
  const close = () => {
    if (cur && !parts.has(cur) && lastLone !== null) parts.set(cur, lastLone);
  };
  for (const raw of text(file).split(/\r?\n/)) {
    const line = raw.trim();
    const h = line.match(HEADER);
    if (h) {
      const n = +h[1];
      // Érvényes fejléc: a következő feladat, vagy (részfeladat-betűvel) az aktuális feladat egy része.
      // Így a feladatszövegen belüli „3.”, „14.” jellegű sorok kiesnek.
      const ok = n <= taskCount && (n === maxTask + 1 || (n === maxTask && !!h[2]));
      if (ok) {
        close();
        cur = `${n}|${h[2] ?? ''}`;
        maxTask = n;
        lastLone = null;
      }
      continue;
    }
    const t = line.match(TOTAL);
    if (t && cur && !parts.has(cur)) parts.set(cur, +t[1]);
    const lone = line.match(/^(\d+) pont$/);
    if (lone) lastLone = +lone[1];
  }
  close();
  const tasks = Array.from({ length: taskCount }, () => 0);
  for (const [k, v] of parts) tasks[+k.split('|')[0] - 1] += v;
  return tasks;
}

const sum = (a) => a.reduce((s, x) => s + x, 0);
function valid(level, tasks) {
  if (level === 'kozep') {
    const I = tasks.slice(0, tasks.length - 6);
    const IIA = tasks.slice(-6, -3);
    const IIB = tasks.slice(-3);
    return I.every((x) => x > 0) && sum(I) === 30 && IIB.every((x) => x === 17) && sum(IIA) + 34 === 70;
  }
  return tasks.length === 9 && sum(tasks.slice(0, 4)) === 51 && tasks.slice(4).every((x) => x === 16);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
const MONTH = { maj: 'május', okt: 'október' };
for (const key of Object.keys(manifest).sort()) {
  const [year, sess, level] = key.split('_');
  const base = `${level === 'kozep' ? 'k' : 'e'}_mat_${year.slice(2)}${sess}`;
  const ut = path.join(dir, `${base}_ut.pdf`);
  const fl = path.join(dir, `${base}_fl.pdf`);
  if (!fs.existsSync(ut)) {
    console.warn(`! nincs útmutató: ${key}`);
    continue;
  }
  // Középszinten az I. rész feladatszáma évenként 10–12 lehet: a legnagyobb feladatszám a II. B utolsó feladata.
  let tasks;
  if (level === 'kozep') {
    const all = [...text(ut).matchAll(/^(\d{1,2})\.\s+[a-h]\)/gm)].map((m) => +m[1]);
    const last = Math.max(...all.filter((n) => n <= 18));
    tasks = parseGuide(ut, last);
  } else tasks = parseGuide(ut, 9);
  if (OVERRIDES[key]) tasks = OVERRIDES[key];

  const date = fs.existsSync(fl) ? text(fl, ['-l', '1']).match(new RegExp(`${year}\\. ${MONTH[sess]} \\d{1,2}\\.`))?.[0] : undefined;
  if (!valid(level, tasks)) {
    console.warn(`✗ ${key}: ${tasks.join(' ')} (I. rész: ${sum(tasks.slice(0, level === 'kozep' ? tasks.length - 6 : 4))}) – kézi javítás kell`);
    if (date) manifest[key] = { ...manifest[key], date };
    continue;
  }
  manifest[key] = { ...manifest[key], tasks, ...(date ? { date } : {}) };
  console.log(`✓ ${key}: ${tasks.join(' ')}  ${date ?? '(dátum?)'}`);
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
