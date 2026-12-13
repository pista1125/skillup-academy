// A tasks/<cella>/*.js feladatfájlokból évfolyamonként egy-egy lapos feladatlistát generál:
//   consolidated_tasks_g4.ts, consolidated_tasks_g6.ts, consolidated_tasks_g8.ts
// Futtatás (a repó gyökeréből): node src/components/math/competency-matrix/consolidate_local.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, GRADES, loadSlots, flattenLevel } from './tools/taskFiles.mjs';
import { serialize } from './tools/serialize.mjs';

const slots = await loadSlots();

for (const grade of GRADES) {
  const tasks = slots.map((s) => flattenLevel(s.obj, grade)).filter(Boolean);
  const body = tasks.map((t) => serialize(t)).join(',\n');
  const content =
    `// GENERÁLT FÁJL — ne szerkeszd kézzel! Forrás: tasks/<cella>/*.js (levels[${grade}]).\n` +
    `// Újragenerálás: node src/components/math/competency-matrix/consolidate_local.mjs\n` +
    `export const COMPETENCY_TASKS: any[] = [\n${body}${tasks.length ? '\n' : ''}];\n`;
  const target = path.join(ROOT, `consolidated_tasks_g${grade}.ts`);
  fs.writeFileSync(target, content, 'utf8');
  console.log(`${grade}. évfolyam: ${tasks.length} feladat → ${path.basename(target)}`);
}
