import { admissionTopics } from '@/components/math/admission/registry';
import { ALL_EXAM_TYPES, EXAM_TYPE_LABEL, isForLevel } from '@/components/math/admission/types';

/** A fejléc-kereső felvételi névlistája a registryből (src/data/admissionSearchCatalog.json ebből készül). */
export function buildAdmissionSearchCatalog() {
  return admissionTopics.map((t) => ({
    id: t.id,
    title: t.title,
    icon: t.icon,
    subtopics: t.subtopics.map((s, si) => ({
      id: s.id,
      number: `${t.title.match(/^(\d+)\./)?.[1]}.${si + 1}`,
      title: s.title,
      comingSoon: !!s.comingSoon,
      levels: ALL_EXAM_TYPES.filter((e) => isForLevel(s.levels, e)).map((e) => EXAM_TYPE_LABEL[e]),
    })),
  }));
}
