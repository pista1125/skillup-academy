import { useMemo } from 'react';
import { Clock, FileText, Target } from 'lucide-react';
import { CountdownCard } from '../shared/prep/CountdownCard';
import { ADMISSION_FORMAT, ADMISSION_NOTES, topicPoints, topicsForLevel } from './examFormat';
import { quizKey, type useAdmissionProgress } from './progress/admissionProgress';
import { nextAdmissionExam } from './tools/examDates';
import { EXAM_TYPE_LABEL, type ExamType } from './types';

function AdmissionCountdown() {
  const exam = nextAdmissionExam();
  if (!exam) return null;
  return (
    <CountdownCard
      iso={exam.iso}
      title={exam.kind === 'fo' ? 'Visszaszámláló a központi írásbeliig' : 'Visszaszámláló a pótló írásbeliig'}
      when={
        <>
          Időpont: <span className="font-bold text-slate-800">{exam.label}</span>
          {exam.kind === 'potlo' && ' (azoknak, akik a januári írásbeliről igazoltan hiányoztak)'}
        </>
      }
      hint={({ days }) =>
        days > 28
          ? 'Most a témaköröké a főszerep: hetente 3–4 altémát vegyél át, és hetente írj meg egy feladatsort is!'
          : days > 7
            ? 'Hetente legalább két teljes feladatsort írj meg időre, és gyakorold azt, ami nem sikerült!'
            : 'Az utolsó napokban már csak ismételj, pihenj sokat, és készítsd össze, amit a vizsgára viszel!'
      }
    />
  );
}

/** A felvételi felkészítő kezdőlapja: visszaszámláló, a vizsga szerkezete az adott szinten, témakörök. */
export function AdmissionOverview({
  examType,
  quizzes,
  onOpenTopic,
  onOpenSection,
}: {
  examType: ExamType;
  quizzes: ReturnType<typeof useAdmissionProgress>['quizzes'];
  onOpenTopic: (topicId: string) => void;
  onOpenSection: (section: 'papers' | 'mock' | 'map') => void;
}) {
  const format = ADMISSION_FORMAT[examType];
  const topics = useMemo(() => topicsForLevel(examType), [examType]);
  const points = useMemo(() => topicPoints(examType), [examType]);
  const maxPoints = Math.max(1, ...points.values());

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto w-full space-y-8 text-left">
      <AdmissionCountdown />

      <section>
        <h2 className="text-lg font-black text-slate-800 mb-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-600" />
          Így néz ki az írásbeli – {EXAM_TYPE_LABEL[examType]}
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3 bg-slate-50 border-b border-slate-200 text-sm font-bold text-slate-700">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-500" />
              45 perc
            </span>
            <span>10 feladat</span>
            <span>50 pont</span>
          </div>
          <div className="px-5 py-4">
            <p className="text-sm text-slate-600 mb-3">{format.taskPoints} Ilyen feladatok szoktak lenni:</p>
            <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {format.tasks.map((t) => (
                <div key={t.name} className="flex items-start gap-2.5 text-sm">
                  <span className="w-6 text-center shrink-0">{t.icon}</span>
                  <span className="text-slate-600">
                    <b className="text-slate-800">{t.name}:</b> {t.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ul className="px-5 py-3 bg-purple-50/50 border-t border-slate-200 text-xs text-slate-600 space-y-1 list-disc pl-9">
            {ADMISSION_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => onOpenSection('papers')}
            className="text-sm font-bold px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
          >
            📝 Felvételi feladatsorok 2020–2026
          </button>
          <button
            onClick={() => onOpenSection('mock')}
            className="text-sm font-bold px-4 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          >
            🎯 Próbafelvételi
          </button>
          <button
            onClick={() => onOpenSection('map')}
            className="text-sm font-bold px-4 py-2.5 rounded-xl border border-orange-300 bg-orange-50 text-orange-800 hover:bg-orange-100"
          >
            🗺️ Feladattérkép
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-black text-slate-800 mb-1 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-600" />
          Témakörök
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          A sáv azt mutatja, hogy az 50 pontból átlagosan mennyi jutott egy-egy témakörre a 2020–2026-os központi írásbeliken. A kevés pontot érő
          témákra is szükséged lesz, mert sokszor más feladatok részeként kerülnek elő.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {topics.map(({ topic, no, subs }) => {
            const p = points.get(no) ?? 0;
            const done = subs.filter((s) => ([1, 2, 3] as const).some((lv) => (quizzes[quizKey(s.id, examType, lv)]?.best ?? 0) >= 80)).length;
            return (
              <button
                key={topic.id}
                onClick={() => onOpenTopic(topic.id)}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 text-left hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
              >
                <span className="flex items-start gap-2.5">
                  <span className="text-xl w-7 text-center shrink-0">{topic.icon}</span>
                  <span className="flex-1 min-w-0 font-black text-slate-800 text-sm leading-snug pt-0.5">{topic.title}</span>
                  <span className="text-xs font-black text-purple-700 tabular-nums shrink-0 pt-1">
                    {Math.round(p) > 0 ? `~${Math.round(p)} pont` : p > 0 ? '1 pont alatt' : ''}
                  </span>
                </span>
                <span className="block h-1.5 rounded-full bg-slate-100 my-2.5 overflow-hidden">
                  <span
                    className="block h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                    style={{ width: `${(p / maxPoints) * 100}%` }}
                  />
                </span>
                <span className="flex justify-between text-[11px] font-bold text-slate-500 tabular-nums">
                  <span>{subs.length} altéma</span>
                  {done > 0 && <span className="text-emerald-700">✓ {done} kvíz teljesítve</span>}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
