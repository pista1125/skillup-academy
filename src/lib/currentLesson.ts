/**
 * Az éppen megnyitott évfolyamos lecke (évfolyam-slug / témakör / alszekció).
 * A MathPage állítja be; a kvízmentés (quizProgressService) ezt írja az eredmény mellé `lessonKey`-ként,
 * így a kiosztott feladatok teljesítése pontosan a leckéhez köthető (a kvízek saját azonosítói ettől eltérhetnek).
 */
export interface CurrentLesson {
  gradeSlug: string;
  topicId: string;
  sectionId: string | null;
}

let current: CurrentLesson | null = null;

export const setCurrentLesson = (l: CurrentLesson | null) => {
  current = l;
};

/** pl. „5-osztaly/g5-integers/g5-int-sec-1” (alszekció nélkül csak évfolyam/témakör). */
export const lessonKeyOf = (l: CurrentLesson) => [l.gradeSlug, l.topicId, l.sectionId].filter(Boolean).join('/');

export const getCurrentLessonKey = (): string | null => (current ? lessonKeyOf(current) : null);
