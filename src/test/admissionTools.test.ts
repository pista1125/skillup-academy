import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { mathTopics } from '@/data/mathTopics';
import { getGradeSubsections } from '@/components/math/views/gradeSectionsConfig';
import { allSubtopicInfos, subtopicInfo } from '@/components/math/admission/subtopicIndex';
import { ADMISSION_GRADE_LINKS, admissionGradeLinks } from '@/components/math/admission/gradeLinks';
import { ADMISSION_FORMULAS } from '@/components/math/admission/tools/formulas';
import { searchAdmissionFormulas } from '@/components/math/admission/tools/AdmissionFormulas';
import { admissionPoints, gradeRatio, mathNeeded, WEIGHT_PRESETS } from '@/components/math/admission/tools/points';
import { ALL_EXAM_TYPES, isForLevel } from '@/components/math/admission/types';

describe('„Hol tanultad?” linkek', () => {
  // Ha elbukik: npx vite-node scratch/felv-map/links-dump.ts && node scratch/felv-map/build-links.mjs
  it('létező altémákra és leckékre mutatnak, a lecke mai címével', () => {
    for (const [sub, list] of Object.entries(ADMISSION_GRADE_LINKS)) {
      expect(subtopicInfo(sub), `ismeretlen altéma: ${sub}`).toBeTruthy();
      expect(new Set(list.map((l) => l.sectionId)).size, sub).toBe(list.length);
      for (const l of list) {
        const topic = getGradeSubsections(l.grade, mathTopics).find((t) => t.id === l.topicId);
        const sec = topic?.subsections?.find((s) => s.id === l.sectionId);
        expect(sec, `ismeretlen lecke: ${l.grade}. osztály ${l.sectionId}`).toBeTruthy();
        expect(sec!.label.replace(/^\d+\.\s*/, '')).toBe(l.title);
      }
    }
  });
  it('minden altémának minden szinten van linkje, és nem mutat magasabb évfolyamra', () => {
    const max = { '8-osztaly': 4, '6-osztaly': 6, '9-osztaly': 8 };
    for (const { sub } of allSubtopicInfos())
      for (const level of ALL_EXAM_TYPES.filter((l) => isForLevel(sub.levels, l))) {
        const links = admissionGradeLinks(sub.id, level);
        // hatványokról a 6. osztály végéig nincs külön lecke
        if (!(sub.id === 'a-num-hatvanyok' && level === '6-osztaly')) expect(links.length, `${sub.id} ${level}`).toBeGreaterThan(0);
        for (const l of links) expect(l.grade).toBeLessThanOrEqual(max[level]);
      }
  });
});

describe('Képlettár', () => {
  it('egyedi azonosítók, létező altéma a megadott szinteken, hibátlan képletek', () => {
    expect(new Set(ADMISSION_FORMULAS.map((f) => f.id)).size).toBe(ADMISSION_FORMULAS.length);
    for (const f of ADMISSION_FORMULAS) {
      const sub = subtopicInfo(f.subtopic)?.sub;
      expect(sub, f.id).toBeTruthy();
      expect(f.levels.length, f.id).toBeGreaterThan(0);
      for (const l of f.levels) expect(isForLevel(sub!.levels, l), `${f.id}: ${l}`).toBe(true);
      for (const text of [f.name, f.rule, f.example]) {
        expect(text.split('$').length % 2, `${f.id}: páratlan $`).toBe(1);
        expect(text, `${f.id}: számozott listának látszana`).not.toMatch(/^\d+[.)]\s/);
        text.split('$').forEach((part, i) => {
          if (i % 2) expect(() => katex.renderToString(part, { throwOnError: true, strict: 'error' }), `${f.id}: ${part}`).not.toThrow();
          else expect(part, `${f.id}: képletjel a $ jelen kívül`).not.toMatch(/\\/);
        });
      }
    }
  });
  it('minden szint minden látható témaköréhez van képlet, névismétlődés nélkül', () => {
    for (const level of ALL_EXAM_TYPES) {
      const mine = ADMISSION_FORMULAS.filter((f) => f.levels.includes(level));
      expect(new Set(mine.map((f) => f.name)).size, level).toBe(mine.length);
      const topics = new Set(allSubtopicInfos().filter((i) => isForLevel(i.sub.levels, level)).map((i) => i.topicNo));
      for (const no of topics) expect(mine.some((f) => subtopicInfo(f.subtopic)!.topicNo === no), `${level}: ${no}. témakör`).toBe(true);
    }
  });
  it('ékezet nélkül is keres', () => {
    expect(searchAdmissionFormulas(ADMISSION_FORMULAS, 'KERULET').length).toBeGreaterThan(1);
    expect(searchAdmissionFormulas(ADMISSION_FORMULAS, 'pitagorasz tetel').some((f) => f.id === 'af-pitagorasz')).toBe(true);
    expect(searchAdmissionFormulas(ADMISSION_FORMULAS, 'zzzqqq')).toHaveLength(0);
  });
});

describe('Felvételipont-kalkulátor', () => {
  const equal = { hungarian: 50, math: 50, grades: 50, oral: 0 };
  const ratios = { hungarian: 0.8, math: 0.6, grades: gradeRatio([4, 5, 4, 5]), oral: 0 };
  it('súlyoz és összead', () => {
    const r = admissionPoints(ratios, equal);
    expect(r.total).toBeCloseTo(40 + 30 + 45);
    expect(r.max).toBe(150);
    expect(admissionPoints(ratios, { ...equal, math: 100 }).total).toBeCloseTo(40 + 60 + 45);
  });
  it('jelzi, ha az írásbeli a pontok felénél kevesebbet ér', () => {
    expect(admissionPoints(ratios, { hungarian: 50, math: 50, grades: 101, oral: 0 }).writtenTooLow).toBe(true);
    expect(admissionPoints(ratios, { hungarian: 0, math: 0, grades: 100, oral: 0 }).writtenTooLow).toBe(false);
    for (const p of WEIGHT_PRESETS) expect(admissionPoints(ratios, p.weights).writtenTooLow, p.id).toBe(false);
  });
  it('kiszámolja a célhoz szükséges matekpontot', () => {
    expect(mathNeeded(115, ratios, equal)).toBe(30);
    expect(mathNeeded(115.5, ratios, equal)).toBe(31);
    expect(mathNeeded(80, ratios, equal)).toBe('done');
    expect(mathNeeded(140, ratios, equal)).toBe('impossible');
    expect(mathNeeded(140, ratios, { ...equal, math: 0 })).toBeNull();
    expect(mathNeeded(145, ratios, { ...equal, math: 100 })).toBe(30);
  });
  it('üres adatoknál sem ad hibás számot', () => {
    expect(gradeRatio([])).toBe(0);
    expect(admissionPoints(ratios, { hungarian: 0, math: 0, grades: 0, oral: 0 })).toMatchObject({ total: 0, max: 0, writtenShare: 0 });
  });
});
