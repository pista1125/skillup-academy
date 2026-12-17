import { FixIt, type FixItConfig } from '../../shared/prep/FixIt';
import { admissionTopics } from '../registry';
import { subtopicInfo, subtopicLabel } from '../subtopicIndex';
import type { ExamType } from '../types';
import { fixIt010311 } from './items/01-03-11';
import { fixIt0204 } from './items/02-04';
import { fixIt050610 } from './items/05-06-10';
import { fixIt070809 } from './items/07-08-09';
import type { AdmissionFixItItem } from './types';

export const ADMISSION_FIXIT_ITEMS: AdmissionFixItItem[] = [...fixIt010311, ...fixIt0204, ...fixIt050610, ...fixIt070809];
export const admissionFixItCount = (subtopicId: string, level: ExamType) =>
  ADMISSION_FIXIT_ITEMS.filter((i) => i.subtopic === subtopicId && i.levels.includes(level)).length;

const CONFIG: FixItConfig<ExamType> = {
  items: ADMISSION_FIXIT_ITEMS,
  doneKey: 'diakzona_admission_fixit_done',
  topics: admissionTopics,
  subtopic: (id) => {
    const i = subtopicInfo(id);
    return i && { topicId: i.topic.id, label: subtopicLabel(id) };
  },
  large: (level) => level === '8-osztaly',
};

/** A felvételi „Javítsd ki!” hibakereső gyakorlója. */
export function AdmissionFixIt(props: { level: ExamType; initialSubtopic?: string; onOpenSubtopic: (subtopicId: string) => void }) {
  return <FixIt config={CONFIG} {...props} />;
}
