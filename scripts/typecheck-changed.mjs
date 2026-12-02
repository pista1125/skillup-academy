#!/usr/bin/env node
/**
 * Kímélő típusellenőrzés: a teljes projekt-tsc elviszi a gép memóriáját, ezért ez
 * csak a módosított (vagy a megadott) .ts/.tsx fájlokat ellenőrzi – a tsc csak azt
 * tölti be, amit ezek importálnak. A Node-folyamat memóriája korlátozva van.
 *
 *   npm run typecheck                       → git szerint módosított/új fájlok
 *   npm run typecheck -- src/components/x   → megadott fájlok/mappák
 *
 * Memóriakorlát: TYPECHECK_MEM (MB, alap: 3072).
 */
import { execSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const root = resolve(import.meta.dirname, '..');
const isTs = (f) => /\.(ts|tsx)$/.test(f) && !f.endsWith('.d.ts');

function walk(p, out) {
  if (statSync(p).isDirectory()) for (const e of readdirSync(p)) walk(join(p, e), out);
  else if (isTs(p)) out.push(p);
}

let files = [];
const args = process.argv.slice(2);
if (args.length) {
  for (const a of args) walk(resolve(root, a), files);
} else {
  const git = (cmd) => execSync(cmd, { cwd: root, encoding: 'utf8' }).split('\n').map((s) => s.trim()).filter(Boolean);
  const changed = new Set([
    ...git('git diff --name-only HEAD'),
    ...git('git ls-files --others --exclude-standard'),
  ]);
  files = [...changed].filter((f) => f.startsWith('src/') && isTs(f) && existsSync(join(root, f))).map((f) => join(root, f));
}

if (!files.length) {
  console.log('Nincs ellenőrizendő .ts/.tsx fájl.');
  process.exit(0);
}

const tmpDir = join(root, 'node_modules', '.cache', 'typecheck');
mkdirSync(tmpDir, { recursive: true });
const cfgPath = join(tmpDir, 'tsconfig.json');
writeFileSync(cfgPath, JSON.stringify({
  extends: join(root, 'tsconfig.app.json'),
  compilerOptions: { noEmit: true, incremental: false, baseUrl: root, paths: { '@/*': ['./src/*'] } },
  files: [join(root, 'src', 'vite-env.d.ts'), ...files],
  include: [],
}, null, 2));

console.log(`Típusellenőrzés ${files.length} fájlra (+ importjaik)…`);
const tscBin = createRequire(import.meta.url).resolve('typescript/bin/tsc');
const mem = Number(process.env.TYPECHECK_MEM) || 3072;
const r = spawnSync(process.execPath, [`--max-old-space-size=${mem}`, tscBin, '-p', cfgPath, '--pretty'], { cwd: root, stdio: 'inherit' });
if (r.status === 0) console.log('OK – nincs típushiba.');
process.exit(r.status ?? 1);
