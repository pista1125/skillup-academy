import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { graduationTopics } from '@/components/math/graduation/registry';
import { analizisTopic } from '@/components/math/graduation/topics/10-analizis';
import {
  hasContent,
  isEmeltOnly,
  isForGradLevel,
  type GradLessonBlock,
  type PracticeQuestion,
} from '@/components/math/graduation/types';

const ROOT = resolve(__dirname, '../..');
const TOPIC_DIR = resolve(ROOT, 'src/components/math/graduation/topics/10-analizis');

interface SubtopicSpec {
  number: string;
  folder: string;
  id: string;
  title: string;
  shortTitle?: string;
  quizPrefix: string;
  requirementsEmelt: string;
}

const TOPIC10_SPECS: SubtopicSpec[] = [
  {
    number: '10.1',
    folder: '01-hatarertek-folytonossag',
    id: 'e-hatarertek-folytonossag',
    title: 'Függvény határértéke, folytonosság',
    shortTitle: 'Határérték, folytonosság',
    quizPrefix: 'lim-e-',
    requirementsEmelt: 'Függvény határértéke véges helyen és a végtelenben, folytonosság, nevezetes határértékek szemléletesen.',
  },
  {
    number: '10.2',
    folder: '02-derivalas',
    id: 'e-derivalas',
    title: 'A derivált és a deriválási szabályok',
    shortTitle: 'Deriválás',
    quizPrefix: 'drv-e-',
    requirementsEmelt:
      'A differenciahányados és a derivált fogalma, az érintő egyenlete, az alapfüggvények deriváltjai, összeg, szorzat, hányados és összetett függvény deriválása.',
  },
  {
    number: '10.3',
    folder: '03-fuggvenyvizsgalat',
    id: 'e-fuggvenyvizsgalat',
    title: 'Függvényvizsgálat és szélsőérték-feladatok',
    shortTitle: 'Függvényvizsgálat, optimalizálás',
    quizPrefix: 'fvv-e-',
    requirementsEmelt:
      'Monotonitás és szélsőérték a derivált előjeléből, második derivált, konvexitás, inflexió; teljes függvényvizsgálat; gyakorlati szélsőérték-feladatok (doboz, kerítés, költség).',
  },
  {
    number: '10.4',
    folder: '04-integralas',
    id: 'e-integralas',
    title: 'Integrálszámítás',
    quizPrefix: 'int-e-',
    requirementsEmelt:
      'Primitív függvény, határozatlan integrál, a határozott integrál és a Newton–Leibniz-tétel, görbe alatti terület, két görbe közötti terület.',
  },
];

const EXPECTED_FILES = ['index.ts', 'theory.tsx', 'examples.tsx', 'figures.tsx', 'quiz/emelt.tsx', 'quiz/emelt-figures.tsx'];

function collectBlockStrings(blocks: GradLessonBlock[]): { label: string; text: string; inline?: boolean; plain?: boolean }[] {
  const out: { label: string; text: string; inline?: boolean; plain?: boolean }[] = [];
  blocks.forEach((b, idx) => {
    const tag = `block[${idx}](${b.type})`;
    switch (b.type) {
      case 'exam-focus':
        out.push({ label: `${tag}.body`, text: b.body });
        b.typicalTasks?.forEach((t, i) => out.push({ label: `${tag}.typicalTasks[${i}]`, text: t, inline: true }));
        break;
      case 'section':
        out.push({ label: `${tag}.title`, text: b.title, plain: true });
        break;
      case 'text':
        out.push({ label: `${tag}.body`, text: b.body });
        break;
      case 'definition':
        out.push({ label: `${tag}.term`, text: b.term, plain: true });
        out.push({ label: `${tag}.body`, text: b.body });
        break;
      case 'rule':
      case 'tip':
        out.push({ label: `${tag}.title`, text: b.title, plain: true });
        out.push({ label: `${tag}.body`, text: b.body });
        break;
      case 'figure':
        if (b.caption) out.push({ label: `${tag}.caption`, text: b.caption, inline: true });
        break;
      case 'example':
        out.push({ label: `${tag}.title`, text: b.title, plain: true });
        out.push({ label: `${tag}.problem`, text: b.problem });
        b.steps.forEach((s, i) => out.push({ label: `${tag}.steps[${i}]`, text: s.text }));
        out.push({ label: `${tag}.answer`, text: b.answer });
        break;
      case 'exam-task':
        out.push({ label: `${tag}.title`, text: b.title, plain: true });
        out.push({ label: `${tag}.problem`, text: b.problem });
        b.steps.forEach((s, i) => out.push({ label: `${tag}.steps[${i}]`, text: s.text }));
        out.push({ label: `${tag}.answer`, text: b.answer });
        b.scoring?.forEach((sc, i) => out.push({ label: `${tag}.scoring[${i}]`, text: sc }));
        break;
      case 'mistake':
        out.push({ label: `${tag}.title`, text: b.title, plain: true });
        out.push({ label: `${tag}.wrong`, text: b.wrong });
        out.push({ label: `${tag}.why`, text: b.why });
        out.push({ label: `${tag}.right`, text: b.right });
        break;
      case 'check':
        b.questions.forEach((q, i) => {
          out.push({ label: `${tag}.q[${i}].question`, text: q.question });
          q.options.forEach((o, j) => out.push({ label: `${tag}.q[${i}].opt[${j}]`, text: o, inline: true }));
          out.push({ label: `${tag}.q[${i}].feedback`, text: q.feedback });
        });
        break;
      case 'summary':
        b.items.forEach((it, i) => out.push({ label: `${tag}.items[${i}]`, text: it }));
        break;
      case 'link':
        out.push({ label: `${tag}.body`, text: b.body });
        break;
    }
  });
  return out;
}

function collectBlockFigures(blocks: GradLessonBlock[]): { label: string; node: ReactNode }[] {
  const out: { label: string; node: ReactNode }[] = [];
  blocks.forEach((b, idx) => {
    if (b.type === 'figure') {
      out.push({ label: `block[${idx}](figure)`, node: b.figure });
    } else if (b.type === 'example' || b.type === 'exam-task') {
      if (b.figure) out.push({ label: `block[${idx}](${b.type}).figure`, node: b.figure });
      b.steps.forEach((s, i) => {
        if (s.figure) out.push({ label: `block[${idx}](${b.type}).steps[${i}].figure`, node: s.figure });
      });
    }
  });
  return out;
}

function assertValidSvg(node: ReactNode, label: string) {
  expect(isValidElement(node), `${label} is not a valid React element`).toBe(true);
  const html = renderToStaticMarkup(createElement('div', null, node));
  expect(html, `${label} should render an <svg>`).toContain('<svg');
  expect(html, `${label} missing viewBox`).toMatch(/viewBox="[^"]+"/);
  expect(html, `${label} missing role="img"`).toContain('role="img"');
  expect(html, `${label} missing aria-label`).toMatch(/aria-label="[^"]+"/);
  expect(html, `${label} contains NaN`).not.toContain('NaN');
  expect(html, `${label} contains undefined`).not.toContain('undefined');
  const textContent = html.replace(/<[^>]+>/g, ' ');
  expect(textContent, `${label} SVG text contains raw caret (^)`).not.toMatch(/[0-9a-zA-Z)]\^[0-9a-zA-Z({\-+]/);
  expect(textContent, `${label} SVG text contains raw underscore (_)`).not.toMatch(/[a-zA-Z]_[a-zA-Z0-9]/);
}

function assertCleanPlainText(text: string, label: string) {
  const withoutSetDiff = text.replace(/\s\\\s/g, ' ');
  expect(withoutSetDiff, `${label} plain text contains raw '$'`).not.toContain('$');
  expect(withoutSetDiff, `${label} plain text contains raw '^'`).not.toMatch(/[0-9a-zA-Z)]\^[0-9a-zA-Z({\-+]/);
  expect(withoutSetDiff, `${label} plain text contains raw '_'`).not.toMatch(/[a-zA-Z]_[a-zA-Z0-9]/);
  expect(withoutSetDiff, `${label} plain text contains raw LaTeX command`).not.toMatch(/\\[a-zA-Z]+/);
}

function assertValidMarkdown(text: string, label: string, inline = false) {
  const html = renderToStaticMarkup(createElement(inline ? InlineMarkdown : LessonMarkdown, { children: text }));
  expect(html, `${label} produced a KaTeX error: ${text}`).not.toContain('katex-error');
  const stripped = html.replace(/<span class="katex[\s\S]*?<\/span>/g, '');
  expect(stripped, `${label} has stray unrendered '$' in: ${text}`).not.toContain('$');
}

describe('Érettségi – 10. témakör (10. Analízis – csak emelt)', () => {
  it('a témakör regisztrálva van, csak emelt szintű, és mind a 4 altéma tartalommal rendelkezik', () => {
    expect(graduationTopics[9].id).toBe('e-t10-analizis');
    expect(isEmeltOnly(analizisTopic.levels)).toBe(true);
    expect(analizisTopic.subtopics).toHaveLength(4);

    TOPIC10_SPECS.forEach((spec, idx) => {
      const sub = analizisTopic.subtopics[idx];
      expect(sub.id).toBe(spec.id);
      expect(sub.title).toBe(spec.title);
      if (spec.shortTitle !== undefined) expect(sub.shortTitle).toBe(spec.shortTitle);
      expect(sub.requirementsKozep).toBe('');
      expect(sub.requirementsEmelt).toBe(spec.requirementsEmelt);
      expect(isEmeltOnly(sub.levels)).toBe(true);
      expect(hasContent(sub)).toBe(true);

      for (const rel of EXPECTED_FILES) {
        const full = resolve(TOPIC_DIR, spec.folder, rel);
        expect(existsSync(full), `Hiányzó fájl: ${spec.folder}/${rel}`).toBe(true);
      }
    });
  });

  describe.each(TOPIC10_SPECS)('$number $title ($id)', (spec) => {
    const sub = analizisTopic.subtopics.find((s) => s.id === spec.id)!;

    it('Tananyag (theory.tsx): blokkok, emelt szint, ellenőrző kérdések és összefoglaló', () => {
      const lesson = sub.lesson!;
      expect(lesson).toBeDefined();

      const examFocusEmelt = lesson.filter((b) => b.type === 'exam-focus' && isForGradLevel(b.levels, 'emelt'));
      expect(examFocusEmelt.length).toBeGreaterThanOrEqual(1);
      examFocusEmelt.forEach((b) => {
        if (b.type === 'exam-focus') expect(b.typicalTasks?.length ?? 0).toBeGreaterThanOrEqual(4);
      });

      expect(lesson.filter((b) => b.type === 'section').length).toBeGreaterThanOrEqual(8);
      expect(lesson.filter((b) => b.type === 'definition').length).toBeGreaterThanOrEqual(1);
      expect(lesson.filter((b) => b.type === 'rule').length).toBeGreaterThanOrEqual(10);
      expect(lesson.filter((b) => b.type === 'tip').length).toBeGreaterThanOrEqual(6);
      expect(lesson.filter((b) => b.type === 'figure').length).toBeGreaterThanOrEqual(7);

      const checks = lesson.filter((b) => b.type === 'check');
      expect(checks.length).toBeGreaterThanOrEqual(3);
      const totalCheckQs = checks.reduce((sum, b) => sum + (b.type === 'check' ? b.questions.length : 0), 0);
      expect(totalCheckQs).toBeGreaterThanOrEqual(10);
      checks.forEach((b) => {
        if (b.type !== 'check') return;
        b.questions.forEach((q) => {
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          expect(q.correct).toBeGreaterThanOrEqual(0);
          expect(q.correct).toBeLessThan(q.options.length);
          expect(q.feedback.trim().length).toBeGreaterThan(10);
        });
      });

      expect(lesson.filter((b) => b.type === 'summary').length).toBeGreaterThanOrEqual(1);

      const last = lesson[lesson.length - 1];
      expect(last.type).toBe('link');
      if (last.type === 'link') expect(last.target).toBe('examples');
    });

    it('Kidolgozott feladatok (examples.tsx): basedOn egyezés, tipikus hibák, érettségi feladatok', () => {
      const examples = sub.workedExamples!;
      expect(examples).toBeDefined();

      const theorySections = new Set<string>();
      for (const b of sub.lesson!) {
        if (b.type === 'section') theorySections.add(b.title);
      }

      const exampleBlocks = examples.filter((b) => b.type === 'example');
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(9);
      exampleBlocks.forEach((b) => {
        if (b.type !== 'example') return;
        expect(b.steps.length).toBeGreaterThanOrEqual(2);
        expect(b.answer.trim().length).toBeGreaterThan(0);
        expect(b.basedOn, `Hiányzó basedOn: ${b.title}`).toBeTruthy();
        expect(
          theorySections.has(b.basedOn!),
          `A "${b.title}" példa basedOn="${b.basedOn}" nem szerepel a theory.tsx szakaszcímei között!`,
        ).toBe(true);
      });

      expect(examples.filter((b) => b.type === 'mistake').length).toBeGreaterThanOrEqual(5);

      const examTasks = examples.filter((b) => b.type === 'exam-task');
      expect(examTasks.length).toBeGreaterThanOrEqual(3);
      examTasks.forEach((b) => {
        if (b.type !== 'exam-task') return;
        expect(b.points).toBeGreaterThan(0);
        expect(b.scoring?.length ?? 0).toBeGreaterThanOrEqual(2);
      });
    });

    it('Gyakorló kvíz (csak emelt): 3×10 kérdés, egyedi ID, 4 eltérő opció, ábrák, segédlet', () => {
      expect(sub.practiceQuiz?.kozep).toBeUndefined();
      const quiz = sub.practiceQuiz?.emelt;
      expect(quiz).toBeDefined();
      if (!quiz) return;

      expect(quiz.easy).toHaveLength(10);
      expect(quiz.medium).toHaveLength(10);
      expect(quiz.hard).toHaveLength(10);

      const seenIds = new Set<string>();
      const allQs: PracticeQuestion[] = [...quiz.easy, ...quiz.medium, ...quiz.hard];
      let figCount = 0;
      const answerDist = new Set<number>();

      for (const q of allQs) {
        expect(q.id.startsWith(spec.quizPrefix), `Rossz ID prefix: ${q.id} (elvárt: ${spec.quizPrefix})`).toBe(true);
        expect(seenIds.has(q.id), `Duplikált kvíz ID: ${q.id}`).toBe(false);
        seenIds.add(q.id);

        expect(q.options).toHaveLength(4);
        expect(new Set(q.options.map((o) => o.trim())).size, `Duplikált opció itt: ${q.id}`).toBe(4);
        expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswer).toBeLessThan(4);
        answerDist.add(q.correctAnswer);

        expect(q.explanation.trim().length).toBeGreaterThan(30);
        expect(q.questionTypeBadge.trim().length).toBeGreaterThan(1);
        assertCleanPlainText(q.questionTypeBadge, `${q.id}.questionTypeBadge`);

        if (q.figure) figCount++;
      }

      expect(answerDist.size, 'Túl egyoldalú correctAnswer eloszlás').toBeGreaterThanOrEqual(3);
      expect(figCount, `Kevés kvíz-ábra: ${figCount}`).toBeGreaterThanOrEqual(4);

      expect(quiz.cheatSheets?.length ?? 0).toBe(3);
      quiz.cheatSheets?.forEach((card) => {
        expect(card.title.trim().length).toBeGreaterThan(0);
        assertCleanPlainText(card.title, `${spec.id} emelt cheatSheet.title`);
        expect(card.items.length).toBeGreaterThanOrEqual(3);
      });
    });

    it(
      'KaTeX, Markdown és plain-text renderelés: nincs parse hiba, lezáratlan $ vagy nyers jelölés',
      () => {
        for (const item of collectBlockStrings(sub.lesson!)) {
          if (item.plain) assertCleanPlainText(item.text, `${spec.id} theory ${item.label}`);
          else assertValidMarkdown(item.text, `${spec.id} theory ${item.label}`, item.inline);
        }
        for (const item of collectBlockStrings(sub.workedExamples!)) {
          if (item.plain) assertCleanPlainText(item.text, `${spec.id} examples ${item.label}`);
          else assertValidMarkdown(item.text, `${spec.id} examples ${item.label}`, item.inline);
        }
        const quiz = sub.practiceQuiz!.emelt!;
        for (const q of [...quiz.easy, ...quiz.medium, ...quiz.hard]) {
          assertValidMarkdown(q.question, `${q.id}.question`);
          q.options.forEach((o, i) => assertValidMarkdown(o, `${q.id}.opt[${i}]`, true));
          assertValidMarkdown(q.explanation, `${q.id}.explanation`);
        }
      },
      25_000,
    );

    it('SVG ábrák renderelése: érvényes viewBox, role="img", aria-label, nincs NaN vagy nyers ^/_', () => {
      for (const f of collectBlockFigures(sub.lesson!)) {
        assertValidSvg(f.node, `${spec.id} theory ${f.label}`);
      }
      for (const f of collectBlockFigures(sub.workedExamples!)) {
        assertValidSvg(f.node, `${spec.id} examples ${f.label}`);
      }
      const quiz = sub.practiceQuiz!.emelt!;
      for (const q of [...quiz.easy, ...quiz.medium, ...quiz.hard]) {
        if (q.figure) assertValidSvg(q.figure, `${q.id}.figure`);
      }
    });
  });
});
