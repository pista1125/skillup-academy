import { FixIt, type FixItConfig, type FixItItem } from '../../shared/prep/FixIt';
import { findSubtopic, graduationTopics, subtopicNumber } from '../registry';
import type { GradLevel } from '../types';
// Generálja: scratch/erettsegi/fixit/build-fixit.mjs (ágensek + check.mjs).
import ITEMS from './fixitItems.json';

export const FIXIT_ITEMS = ITEMS as FixItItem<GradLevel>[];
export const fixItCount = (subtopicId: string, level: GradLevel) =>
  FIXIT_ITEMS.filter((i) => i.subtopic === subtopicId && i.levels.includes(level)).length;

const CONFIG: FixItConfig<GradLevel> = {
  items: FIXIT_ITEMS,
  doneKey: 'diakzona_grad_fixit_done',
  topics: graduationTopics,
  subtopic: (id) => {
    const f = findSubtopic(id);
    return f && { topicId: f.topic.id, label: `${subtopicNumber(f.topic, f.subtopic)} ${f.subtopic.shortTitle ?? f.subtopic.title}` };
  },
};

/** Az érettségi „Javítsd ki!” hibakereső gyakorlója. */
export function GradFixIt(props: { level: GradLevel; initialSubtopic?: string; onOpenSubtopic: (subtopicId: string) => void }) {
  return <FixIt config={CONFIG} {...props} />;
}
