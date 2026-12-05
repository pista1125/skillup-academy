import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 4. Hatvány, gyök, logaritmus */
export const hatvanyGyokLogTopic: GraduationTopic = {
  id: 'e-t04-hatvany-gyok-logaritmus',
  title: '4. Hatvány, gyök, logaritmus',
  icon: '🧮',
  block: 'algebra',
  subtopics: [
    cs({
      id: 'e-hatvanyozas',
      title: 'Hatványozás és azonosságai',
      shortTitle: 'Hatványozás',
      requirementsKozep:
        'Pozitív egész, nulla, negatív egész és racionális kitevőjű hatvány; a hatványozás azonosságai és alkalmazásuk kifejezések egyszerűsítésében.',
      requirementsEmelt:
        'A középszint anyaga, továbbá az azonosságok bizonyítása, a fogalom kiterjesztésének indoklása (permanencia-elv), irracionális kitevő szemléletesen.',
    }),
    cs({
      id: 'e-gyokok',
      title: 'Négyzetgyök és n-edik gyök',
      shortTitle: 'Gyökök',
      requirementsKozep:
        'A négyzetgyök és az n-edik gyök fogalma, a gyökvonás azonosságai, bevitel és kiemelés a gyökjel alól, a nevező gyöktelenítése egyszerű esetekben.',
      requirementsEmelt: 'A középszint anyaga, továbbá összetettebb gyökös kifejezések, gyöktelenítés konjugálttal, az azonosságok bizonyítása.',
    }),
    cs({
      id: 'e-logaritmus',
      title: 'A logaritmus és azonosságai',
      shortTitle: 'Logaritmus',
      requirementsKozep:
        'A logaritmus fogalma (log_a b az a kitevő, amelyre a-t emelve b-t kapunk), kiszámítása számológéppel, a logaritmus azonosságai egyszerű esetekben.',
      requirementsEmelt: 'A középszint anyaga, továbbá az azonosságok bizonyítása, áttérés más alapú logaritmusra, logaritmikus kifejezések átalakítása.',
    }),
  ],
};
