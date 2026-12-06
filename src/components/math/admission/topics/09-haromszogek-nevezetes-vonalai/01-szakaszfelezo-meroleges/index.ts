import type { AdmissionSubtopicContent } from '../../../types';
import { felezoMerolegesTheory } from './theory';
import { felezoMerolegesExamples } from './examples';
import { felezoMerolegesQuizHatodik } from './quiz/hatodik';
import { felezoMerolegesQuizNyolcadik } from './quiz/nyolcadik';

/**
 * 9.1 Szakaszfelező merőleges, a köré írt kör (6. és 8. osztályosoknak).
 */
export const felezoMerolegesSubtopic: AdmissionSubtopicContent = {
  id: 'a-hvon-felezo-meroleges',
  title: 'Szakaszfelező merőleges, a köré írt kör',
  shortTitle: 'Szakaszfelező merőleges',
  level: 0,
  levels: ['6-osztaly', '9-osztaly'],
  requirements8th: '',
  requirements6th:
    'A szakaszfelező merőleges szerkesztése körzővel és vonalzóval, a tulajdonsága: pontjai egyenlő távol vannak a szakasz két végpontjától.',
  requirements9th:
    'A szakaszfelező merőleges mint ponthalmaz, a három oldalfelező merőleges metszéspontja a köré írt kör középpontja; hol van a középpont hegyes-, derék- és tompaszögű háromszögben.',
  lesson: felezoMerolegesTheory,
  workedExamples: felezoMerolegesExamples,
  practiceQuiz: {
    '6-osztaly': felezoMerolegesQuizHatodik,
    '9-osztaly': felezoMerolegesQuizNyolcadik,
  },
};
