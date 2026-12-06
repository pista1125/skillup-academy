import { Link } from 'react-router-dom';
import { School } from 'lucide-react';
import { SECTION_PARAM } from '@/data/navCatalog';
// Generálja: scratch/erettsegi/links/build-links.mjs; egyezését a src/test/graduationGradeLinks.test.ts ellenőrzi.
import GRADE_LINKS from './gradeLinks.json';

export interface GradeLessonLink {
  grade: number;
  topicId: string;
  topicTitle: string;
  sectionId: string;
  title: string;
}

const LINKS = GRADE_LINKS as Record<string, GradeLessonLink[]>;

export const gradeLinksFor = (subtopicId: string): GradeLessonLink[] => LINKS[subtopicId] ?? [];

export const gradeLessonPath = (l: GradeLessonLink) =>
  `/${l.grade}-osztaly/${l.topicId}?${SECTION_PARAM}=${encodeURIComponent(l.sectionId)}`;

/** „Hol tanultad?” sáv: az altéma anyagát feldolgozó 9–12. évfolyamos leckék, évfolyamonként. */
export function GradeLinks({ subtopicId }: { subtopicId: string }) {
  const links = gradeLinksFor(subtopicId);
  if (links.length === 0) return null;
  const grades = [...new Set(links.map((l) => l.grade))];

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-5 text-left">
      <h3 className="flex items-center gap-2 text-sm font-black text-slate-800 mb-1">
        <School className="w-4 h-4 text-purple-600" />
        Hol tanultad?
      </h3>
      <p className="text-xs text-slate-500 mb-3">Ha valami nem világos, nézd meg a középiskolai leckéket, ahol ezt részletesen vettük.</p>
      <div className="space-y-2.5">
        {grades.map((g) => (
          <div key={g} className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">
            <span className="shrink-0 sm:w-24 text-[11px] font-black uppercase tracking-wide text-slate-500 pt-1.5">{g}. osztály</span>
            <div className="flex flex-wrap gap-1.5">
              {links
                .filter((l) => l.grade === g)
                .map((l) => (
                  <Link
                    key={l.sectionId}
                    to={gradeLessonPath(l)}
                    title={`${g}. osztály › ${l.topicTitle} › ${l.title}`}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-800 transition-colors"
                  >
                    {l.title}
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
