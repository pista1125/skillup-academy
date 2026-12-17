import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { ADMISSION_FIXIT_ITEMS, AdmissionFixIt } from '@/components/math/admission/fixit/AdmissionFixIt';
import { fixIt010311 } from '@/components/math/admission/fixit/items/01-03-11';
import { fixIt0204 } from '@/components/math/admission/fixit/items/02-04';
import { fixIt050610 } from '@/components/math/admission/fixit/items/05-06-10';
import { fixIt070809 } from '@/components/math/admission/fixit/items/07-08-09';
import { admissionTopics } from '@/components/math/admission/registry';
import { isForLevel } from '@/components/math/admission/types';
import { ALL_EXAM_TYPES } from '@/components/math/admission/types';

const BLOCKS = [
  { name: '01-03-11', topics: [1, 3, 11], items: fixIt010311 },
  { name: '02-04', topics: [2, 4], items: fixIt0204 },
  { name: '05-06-10', topics: [5, 6, 10], items: fixIt050610 },
  { name: '07-08-09', topics: [7, 8, 9], items: fixIt070809 },
];

const html = (md: string) => renderToStaticMarkup(createElement(InlineMarkdown, null, md));

// Egy blokk: npx vitest run src/test/admissionFixIt.test.ts -t "01-03-11"
describe.each(BLOCKS)('„Javítsd ki!” $name', ({ topics, items }) => {
  const subs = topics.flatMap((n) => admissionTopics[n - 1].subtopics);

  it('minden altémához 2 feladat, és együtt az altéma minden szintjét lefedik', () => {
    const errs: string[] = [];
    for (const s of subs) {
      const mine = items.filter((i) => i.subtopic === s.id);
      if (mine.length !== 2) errs.push(`${s.id}: ${mine.length} feladat (2 kell)`);
      for (const l of ALL_EXAM_TYPES) {
        const visible = isForLevel(s.levels, l);
        const has = mine.some((i) => i.levels.includes(l));
        if (visible && !has) errs.push(`${s.id}: nincs feladat ${l} szinten`);
        if (!visible && has) errs.push(`${s.id}: ${l} szinten nem látható az altéma`);
      }
    }
    for (const i of items) if (!subs.some((s) => s.id === i.subtopic)) errs.push(`${i.id}: idegen altéma (${i.subtopic})`);
    expect(errs).toEqual([]);
  });

  it('a feladatok szerkezete ép, a képletek és az ábrák megjelennek', () => {
    const errs: string[] = [];
    for (const i of items) {
      if (!/^afx-.+-[12]$/.test(i.id)) errs.push(`${i.id}: azonosító (afx-…-1|2)`);
      if (!i.levels.length) errs.push(`${i.id}: levels`);
      if (i.steps.length < 3 || i.steps.length > 6) errs.push(`${i.id}: 3–6 lépés kell`);
      if (!Number.isInteger(i.wrongStep) || i.wrongStep < 0 || i.wrongStep >= i.steps.length) errs.push(`${i.id}: wrongStep`);
      if (i.options.length !== 3 || new Set(i.options).size !== 3) errs.push(`${i.id}: 3 különböző javítás kell`);
      if (![0, 1, 2].includes(i.correctOption)) errs.push(`${i.id}: correctOption`);
      if (i.options.includes(i.steps[i.wrongStep])) errs.push(`${i.id}: egy javítás azonos a hibás lépéssel`);
      if (i.title.length > 45) errs.push(`${i.id}: hosszú cím`);
      for (const t of [i.title, i.errorType, i.problem, i.explanation, ...i.steps, ...i.options]) {
        if (!t.trim()) errs.push(`${i.id}: üres szöveg`);
        // eslint-disable-next-line no-control-regex
        if (/[\u0000-\u0009\u000b-\u001f]/.test(t)) errs.push(`${i.id}: vezérlőkarakter (szimpla backslash?)`);
        if ((t.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2) errs.push(`${i.id}: páratlan $`);
        if (html(t).includes('katex-error')) errs.push(`${i.id}: KaTeX-hiba: ${t}`);
      }
      if (i.figure && !renderToStaticMarkup(i.figure as never).includes('<svg')) errs.push(`${i.id}: az ábra nem SVG`);
    }
    expect(errs).toEqual([]);
  });
});

it('az azonosítók egyediek, és a gyakorló minden szinten megjelenik', () => {
  expect(new Set(ADMISSION_FIXIT_ITEMS.map((i) => i.id)).size).toBe(ADMISSION_FIXIT_ITEMS.length);
  for (const level of ALL_EXAM_TYPES)
    expect(renderToStaticMarkup(createElement(AdmissionFixIt, { level, onOpenSubtopic: () => {} }))).toContain('Melyik lépés hibás?');
});
