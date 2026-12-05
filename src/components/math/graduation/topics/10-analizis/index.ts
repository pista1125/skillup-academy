import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 10. Analízis – csak emelt szinten */
export const analizisTopic: GraduationTopic = {
  id: 'e-t10-analizis',
  title: '10. Analízis',
  icon: '∫',
  block: 'fuggvenyek',
  levels: ['emelt'],
  subtopics: [
    cs({
      id: 'e-hatarertek-folytonossag',
      title: 'Függvény határértéke, folytonosság',
      shortTitle: 'Határérték, folytonosság',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt: 'Függvény határértéke véges helyen és a végtelenben, folytonosság, nevezetes határértékek szemléletesen.',
    }),
    cs({
      id: 'e-derivalas',
      title: 'A derivált és a deriválási szabályok',
      shortTitle: 'Deriválás',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'A differenciahányados és a derivált fogalma, az érintő egyenlete, az alapfüggvények deriváltjai, összeg, szorzat, hányados és összetett függvény deriválása.',
    }),
    cs({
      id: 'e-fuggvenyvizsgalat',
      title: 'Függvényvizsgálat és szélsőérték-feladatok',
      shortTitle: 'Függvényvizsgálat, optimalizálás',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Monotonitás és szélsőérték a derivált előjeléből, második derivált, konvexitás, inflexió; teljes függvényvizsgálat; gyakorlati szélsőérték-feladatok (doboz, kerítés, költség).',
    }),
    cs({
      id: 'e-integralas',
      title: 'Integrálszámítás',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'Primitív függvény, határozatlan integrál, a határozott integrál és a Newton–Leibniz-tétel, görbe alatti terület, két görbe közötti terület.',
    }),
  ],
};
