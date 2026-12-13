import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement, isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InlineMarkdown, LessonMarkdown } from '@/components/math/admission/lesson/LessonMarkdown';
import { graduationTopics } from '@/components/math/graduation/registry';
import { trigonometriaTopic } from '@/components/math/graduation/topics/12-trigonometria';
import {
  hasContent,
  isEmeltOnly,
  isForGradLevel,
  type GradLessonBlock,
  type GradLevel,
  type PracticeQuestion,
} from '@/components/math/graduation/types';

const ROOT = resolve(__dirname, '../..');
const TOPIC_DIR = resolve(ROOT, 'src/components/math/graduation/topics/12-trigonometria');

interface SubtopicSpec {
  number: string;
  folder: string;
  id: string;
  title: string;
  shortTitle?: string;
  levels: GradLevel[];
  emeltOnly?: boolean;
  quizPrefixes: Partial<Record<GradLevel, string>>;
  requirementsKozep: string;
  requirementsEmelt: string;
}

const TOPIC12_SPECS: SubtopicSpec[] = [
  {
    number: '12.1',
    folder: '01-derekszogu-haromszog',
    id: 'e-derekszogu-haromszog',
    title: 'Hegyesszögek szögfüggvényei, derékszögű háromszög',
    shortTitle: 'Derékszögű háromszög',
    levels: ['kozep', 'emelt'],
    quizPrefixes: { kozep: 'dsz-k-', emelt: 'dsz-e-' },
    requirementsKozep:
      'Szinusz, koszinusz, tangens a derékszögű háromszögben, oldalak és szögek kiszámítása, szög meghatározása számológéppel, emelkedési és lejtési szög.',
    requirementsEmelt: 'A középszint anyaga, összetett síkbeli és térbeli alkalmazásokban.',
  },
  {
    number: '12.2',
    folder: '02-egysegkor',
    id: 'e-egysegkor',
    title: 'A szögfüggvények általánosítása, egységkör',
    shortTitle: 'Egységkör',
    levels: ['kozep', 'emelt'],
    quizPrefixes: { kozep: 'egk-k-', emelt: 'egk-e-' },
    requirementsKozep:
      'Szögfüggvények tetszőleges szögre az egységkörön, ívmérték, sin²α + cos²α = 1, a szögfüggvények közötti egyszerű összefüggések.',
    requirementsEmelt: 'A középszint anyaga, továbbá a szögfüggvények előjele és periodicitása alapján összetett átalakítások.',
  },
  {
    number: '12.3',
    folder: '03-szinusz-koszinusztetel',
    id: 'e-szinusz-koszinusztetel',
    title: 'Szinusztétel, koszinusztétel, a háromszög területe',
    shortTitle: 'Szinusz- és koszinusztétel',
    levels: ['kozep', 'emelt'],
    quizPrefixes: { kozep: 'szk-k-', emelt: 'szk-e-' },
    requirementsKozep: 'Szinusztétel és koszinusztétel alkalmazása, a háromszög területe két oldal és a közbezárt szög szinuszával.',
    requirementsEmelt: 'A középszint anyaga, továbbá a tételek bizonyítása, a szinusztétel kétértelmű esete, összetett számítások.',
  },
  {
    number: '12.4',
    folder: '04-trig-fuggvenyek-egyenletek',
    id: 'e-trig-fuggvenyek-egyenletek',
    title: 'Trigonometrikus függvények és egyenletek',
    shortTitle: 'Trigonometrikus egyenletek',
    levels: ['kozep', 'emelt'],
    quizPrefixes: { kozep: 'trg-k-', emelt: 'trg-e-' },
    requirementsKozep: 'A sin x, cos x függvény grafikonja; sin x = a, cos x = a típusú egyszerű egyenletek megoldása adott intervallumon.',
    requirementsEmelt: 'A középszint anyaga, továbbá tg x, transzformált trigonometrikus függvények, összetett trigonometrikus egyenletek és egyenlőtlenségek.',
  },
  {
    number: '12.5',
    folder: '05-addicios-tetelek',
    id: 'e-addicios-tetelek',
    title: 'Addíciós tételek',
    levels: ['emelt'],
    emeltOnly: true,
    quizPrefixes: { emelt: 'add-e-' },
    requirementsKozep: '',
    requirementsEmelt:
      'sin(α + β), cos(α + β), tg(α + β), valamint sin 2α, cos 2α, tg 2α képletei és alkalmazásuk egyenletekben, kifejezések átalakításában.',
  },
];

function expectedFilesFor(spec: SubtopicSpec): string[] {
  const base = ['index.ts', 'theory.tsx', 'examples.tsx', 'figures.tsx', 'quiz/emelt.tsx', 'quiz/emelt-figures.tsx'];
  if (!spec.emeltOnly) base.push('quiz/kozep.tsx', 'quiz/kozep-figures.tsx');
  return base;
}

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

describe('Érettségi – 12. témakör (12. Trigonometria)', () => {
  it('a témakör regisztrálva van és mind az 5 altéma tartalommal rendelkezik', () => {
    expect(graduationTopics[11].id).toBe('e-t12-trigonometria');
    expect(trigonometriaTopic.subtopics).toHaveLength(5);

    TOPIC12_SPECS.forEach((spec, idx) => {
      const sub = trigonometriaTopic.subtopics[idx];
      expect(sub.id).toBe(spec.id);
      expect(sub.title).toBe(spec.title);
      if (spec.shortTitle !== undefined) expect(sub.shortTitle).toBe(spec.shortTitle);
      expect(sub.requirementsKozep).toBe(spec.requirementsKozep);
      expect(sub.requirementsEmelt).toBe(spec.requirementsEmelt);
      expect(isEmeltOnly(sub.levels)).toBe(Boolean(spec.emeltOnly));
      expect(hasContent(sub)).toBe(true);

      for (const rel of expectedFilesFor(spec)) {
        const full = resolve(TOPIC_DIR, spec.folder, rel);
        expect(existsSync(full), `Hiányzó fájl: ${spec.folder}/${rel}`).toBe(true);
      }
    });
  });

  describe.each(TOPIC12_SPECS)('$number $title ($id)', (spec) => {
    const sub = trigonometriaTopic.subtopics.find((s) => s.id === spec.id)!;

    it('Tananyag (theory.tsx): blokkok, szintek, ellenőrző kérdések és összefoglaló', () => {
      const lesson = sub.lesson!;
      expect(lesson).toBeDefined();

      if (spec.emeltOnly) {
        const examFocusEmelt = lesson.filter((b) => b.type === 'exam-focus' && isForGradLevel(b.levels, 'emelt'));
        expect(examFocusEmelt.length).toBeGreaterThanOrEqual(1);
        examFocusEmelt.forEach((b) => {
          if (b.type === 'exam-focus') expect(b.typicalTasks?.length ?? 0).toBeGreaterThanOrEqual(4);
        });
      } else {
        const examFocusKozep = lesson.filter((b) => b.type === 'exam-focus' && b.levels?.includes('kozep'));
        const examFocusEmelt = lesson.filter((b) => b.type === 'exam-focus' && b.levels?.includes('emelt'));
        expect(examFocusKozep.length).toBeGreaterThanOrEqual(1);
        expect(examFocusEmelt.length).toBeGreaterThanOrEqual(1);
        examFocusKozep.forEach((b) => {
          if (b.type === 'exam-focus') expect(b.typicalTasks?.length ?? 0).toBeGreaterThanOrEqual(4);
        });
        examFocusEmelt.forEach((b) => {
          if (b.type === 'exam-focus') expect(b.typicalTasks?.length ?? 0).toBeGreaterThanOrEqual(4);
        });
      }

      const sections = lesson.filter((b) => b.type === 'section');
      expect(sections.length).toBeGreaterThanOrEqual(8);
      if (!spec.emeltOnly) {
        expect(sections.some((b) => b.levels?.includes('emelt') && !b.levels?.includes('kozep'))).toBe(true);
      }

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

      const summaries = lesson.filter((b) => b.type === 'summary');
      expect(summaries.length).toBeGreaterThanOrEqual(spec.emeltOnly ? 1 : 2);

      const last = lesson[lesson.length - 1];
      expect(last.type).toBe('link');
      if (last.type === 'link') expect(last.target).toBe('examples');
    });

    it('Kidolgozott feladatok (examples.tsx): basedOn egyezés, tipikus hibák, érettségi feladatok', () => {
      const examples = sub.workedExamples!;
      expect(examples).toBeDefined();

      const theorySectionLevels = new Map<string, GradLevel[] | undefined>();
      for (const b of sub.lesson!) {
        if (b.type === 'section') theorySectionLevels.set(b.title, b.levels);
      }

      const exampleBlocks = examples.filter((b) => b.type === 'example');
      expect(exampleBlocks.length).toBeGreaterThanOrEqual(spec.emeltOnly ? 9 : 10);
      exampleBlocks.forEach((b) => {
        if (b.type !== 'example') return;
        expect(b.steps.length).toBeGreaterThanOrEqual(2);
        expect(b.answer.trim().length).toBeGreaterThan(0);
        expect(b.basedOn, `Hiányzó basedOn: ${b.title}`).toBeTruthy();
        expect(
          theorySectionLevels.has(b.basedOn!),
          `A "${b.title}" példa basedOn="${b.basedOn}" nem szerepel a theory.tsx szakaszcímei között!`,
        ).toBe(true);
        if (!spec.emeltOnly && isForGradLevel(b.levels, 'kozep')) {
          expect(
            isForGradLevel(theorySectionLevels.get(b.basedOn!), 'kozep'),
            `A "${b.title}" példa középszinten látszik, de a basedOn="${b.basedOn}" szakasz csak emelt!`,
          ).toBe(true);
        }
      });

      const mistakes = examples.filter((b) => b.type === 'mistake');
      expect(mistakes.length).toBeGreaterThanOrEqual(5);

      const examTasks = examples.filter((b) => b.type === 'exam-task');
      if (spec.emeltOnly) {
        expect(examTasks.length).toBeGreaterThanOrEqual(3);
      } else {
        const kozepTasks = examTasks.filter((b) => b.levels?.includes('kozep'));
        const emeltTasks = examTasks.filter((b) => b.levels?.includes('emelt'));
        expect(kozepTasks.length).toBeGreaterThanOrEqual(2);
        expect(emeltTasks.length).toBeGreaterThanOrEqual(2);
      }
      examTasks.forEach((b) => {
        if (b.type !== 'exam-task') return;
        expect(b.points).toBeGreaterThan(0);
        expect(b.scoring?.length ?? 0).toBeGreaterThanOrEqual(2);
      });
    });

    it('Gyakorló kvíz: 3×10 kérdés szintenként, egyedi ID, 4 eltérő opció, ábrák, segédlet', () => {
      const seenIds = new Set<string>();

      for (const level of spec.levels) {
        const quiz = sub.practiceQuiz?.[level];
        expect(quiz, `Hiányzó ${level} kvíz`).toBeDefined();
        if (!quiz) continue;

        expect(quiz.easy).toHaveLength(10);
        expect(quiz.medium).toHaveLength(10);
        expect(quiz.hard).toHaveLength(10);

        const allQs: PracticeQuestion[] = [...quiz.easy, ...quiz.medium, ...quiz.hard];
        const prefix = spec.quizPrefixes[level]!;
        let figCount = 0;
        const answerDist = new Set<number>();

        for (const q of allQs) {
          expect(q.id.startsWith(prefix), `Rossz ID prefix: ${q.id} (elvárt: ${prefix})`).toBe(true);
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

        expect(answerDist.size, `Túl egyoldalú correctAnswer eloszlás (${level})`).toBeGreaterThanOrEqual(3);
        expect(figCount, `Kevés kvíz-ábra (${level}): ${figCount}`).toBeGreaterThanOrEqual(4);

        expect(quiz.cheatSheets?.length ?? 0).toBe(3);
        quiz.cheatSheets?.forEach((card) => {
          expect(card.title.trim().length).toBeGreaterThan(0);
          assertCleanPlainText(card.title, `${spec.id} ${level} cheatSheet.title`);
          expect(card.items.length).toBeGreaterThanOrEqual(3);
        });
      }

      if (spec.emeltOnly) {
        expect(sub.practiceQuiz?.kozep).toBeUndefined();
      }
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
        for (const level of spec.levels) {
          const quiz = sub.practiceQuiz![level]!;
          for (const q of [...quiz.easy, ...quiz.medium, ...quiz.hard]) {
            assertValidMarkdown(q.question, `${q.id}.question`);
            q.options.forEach((o, i) => assertValidMarkdown(o, `${q.id}.opt[${i}]`, true));
            assertValidMarkdown(q.explanation, `${q.id}.explanation`);
          }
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
      for (const level of spec.levels) {
        const quiz = sub.practiceQuiz![level]!;
        for (const q of [...quiz.easy, ...quiz.medium, ...quiz.hard]) {
          if (q.figure) assertValidSvg(q.figure, `${q.id}.figure`);
        }
      }
    });
  });
});
