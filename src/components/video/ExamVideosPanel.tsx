import { Video } from 'lucide-react';
import { getLessonVideos, type LessonVideoKind } from '@/lib/lessonVideos';
import { LessonVideoBanner } from './LessonVideos';

const PLANNED: { kind: LessonVideoKind; title: string; text: string }[] = [
  { kind: 'magyarazo', title: 'Tananyag videó', text: 'Az altéma elmélete lépésről lépésre.' },
  { kind: 'gyakorlo', title: 'Feladatmegoldó videó', text: 'Érettségi típusú feladatok közös megoldása.' },
];

/**
 * „Videótár” fül a felvételi és az érettségi altémáinál. A videókat az altéma azonosítója köti
 * (`src/data/lessonVideos.json`, kulcs = altéma-id, pl. `a-logic-halmazok`), feltöltés:
 * `scripts/video/prepare-video.mjs`. Videó nélkül egy rövid „hamarosan” kártya látszik.
 */
export function ExamVideosPanel({ subtopicId, title, level, showPlanned = false }: {
  subtopicId: string;
  title: string;
  /** érettségi: csak az adott szint videói */
  level?: 'kozep' | 'emelt';
  /** a hiányzó tananyag / feladatmegoldó videó helyén „Hamarosan” kártya (érettségi) */
  showPlanned?: boolean;
}) {
  const videos = getLessonVideos(subtopicId, level);
  const count = videos.length;
  const missing = showPlanned ? PLANNED.filter((p) => !videos.some((v) => v.kind === p.kind)) : [];
  return (
    <div className="animate-slide-up space-y-4 text-left">
      <div className="flex items-center justify-between gap-3 border-b pb-4">
        <div className="flex items-center gap-2 min-w-0">
          <Video className="w-6 h-6 text-red-500 shrink-0" />
          <h2 className="text-lg font-black text-slate-800 truncate">Oktatóvideók – {title}</h2>
        </div>
        {count > 0 && (
          <span className="text-xs font-bold bg-red-100 text-red-700 px-3 py-1 rounded-full shrink-0">
            {count} videó
          </span>
        )}
      </div>

      {count > 0 && <LessonVideoBanner lessonId={subtopicId} level={level} />}
      {missing.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {missing.map((p) => (
            <div key={p.kind} className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-red-500 shrink-0" />
                <p className="flex-1 font-black text-slate-800">{p.title}</p>
                <span className="text-[11px] font-black rounded-full bg-slate-200 text-slate-600 px-2 py-0.5">Hamarosan</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      )}
      {count === 0 && !showPlanned && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
            <Video className="w-6 h-6" />
          </div>
          <p className="font-black text-slate-800">Ehhez az altémához még nincs videó.</p>
          <p className="mt-1 text-sm text-slate-500">
            Hamarosan érkeznek a magyarázó és gyakorló videók. Addig a Tananyag és a Kidolgozott feladatok fül segít, kérdéseddel
            pedig fordulj az AI Korrepetitorhoz.
          </p>
        </div>
      )}
    </div>
  );
}
