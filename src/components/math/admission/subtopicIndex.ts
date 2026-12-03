import { admissionTopics } from './registry';
import type { AdmissionSubtopicContent, AdmissionTopic } from './types';

/**
 * Altéma-azonosító → hely a felkészítőben (témakör, sorszám, cím, „Hamarosan” állapot).
 * A sorszám a témakörön belüli FIX hely (a szint szerint rejtett altémák helyén ugrik), mint a menüben.
 * Ezt használja a profil, a tanári nézet, a feladatkiosztás és a kereső.
 */
export interface SubtopicInfo {
  topic: AdmissionTopic;
  topicNo: number;
  subNo: number;
  /** pl. „2.1” */
  number: string;
  sub: AdmissionSubtopicContent;
  /** rövid cím (menübeli) */
  title: string;
  comingSoon: boolean;
}

const INDEX = new Map<string, SubtopicInfo>();
admissionTopics.forEach((topic, ti) =>
  topic.subtopics.forEach((sub, si) =>
    INDEX.set(sub.id, {
      topic,
      topicNo: ti + 1,
      subNo: si + 1,
      number: `${ti + 1}.${si + 1}`,
      sub,
      title: sub.shortTitle ?? sub.title,
      comingSoon: !!sub.comingSoon,
    }),
  ),
);

/** Megszűnt (beolvasztott) régi altémák címe, hogy a régi eredmények olvashatók maradjanak. */
const RETIRED_TITLES: Record<string, string> = {
  'a-num-tobbszoros': 'Többszörös',
  'a-num-tizedestortek': 'A tizedes törtek fajtái',
};

export const subtopicInfo = (id: string): SubtopicInfo | undefined => INDEX.get(id);

/** „2.1 A tört értelmezése”; régi, megszűnt altémánál „Többszörös (régi tananyag)”. */
export function subtopicLabel(id: string): string {
  const i = INDEX.get(id);
  if (i) return `${i.number} ${i.title}`;
  return `${RETIRED_TITLES[id] ?? id} (régi tananyag)`;
}

/** Van-e az altémának használható (új) tartalma. */
export const subtopicAvailable = (id: string) => {
  const i = INDEX.get(id);
  return !!i && !i.comingSoon;
};

/** Az összes altéma sorrendben (a keresőnek, a kiosztásnak). */
export const allSubtopicInfos = (): SubtopicInfo[] => [...INDEX.values()];
