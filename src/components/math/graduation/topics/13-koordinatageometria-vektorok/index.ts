import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 13. Vektorok és koordinátageometria */
export const koordinataGeometriaTopic: GraduationTopic = {
  id: 'e-t13-koordinatageometria',
  title: '13. Vektorok és koordinátageometria',
  icon: '🧭',
  block: 'geometria',
  subtopics: [
    cs({
      id: 'e-vektorok',
      title: 'Vektorok, műveletek, skaláris szorzat',
      shortTitle: 'Vektorok',
      requirementsKozep:
        'Vektor fogalma, összeadás, kivonás, számmal szorzás, vektor koordinátái, hossza; skaláris szorzat és alkalmazása (merőlegesség, szögszámítás).',
      requirementsEmelt: 'A középszint anyaga, továbbá vektorfelbontás, vektorok a térben, a skaláris szorzat tulajdonságai és bizonyításokban való alkalmazása.',
    }),
    cs({
      id: 'e-pontok-tavolsag',
      title: 'Pontok, felezőpont, osztópont, távolság',
      shortTitle: 'Pontok, távolság',
      requirementsKozep: 'Két pont távolsága, szakasz felezőpontja és harmadolópontja, a háromszög súlypontjának koordinátái.',
      requirementsEmelt: 'A középszint anyaga, továbbá szakasz adott arányú osztópontja, pont és egyenes távolsága.',
    }),
    cs({
      id: 'e-egyenes-egyenlete',
      title: 'Az egyenes egyenlete',
      requirementsKozep:
        'Irányvektor, normálvektor, meredekség; az egyenes egyenlete különböző adatokból, párhuzamos és merőleges egyenesek, két egyenes metszéspontja.',
      requirementsEmelt: 'A középszint anyaga, továbbá két egyenes hajlásszöge, ponthalmazok egyenlete, összetettebb feladatok.',
    }),
    cs({
      id: 'e-kor-egyenlete',
      title: 'A kör egyenlete, kör és egyenes',
      shortTitle: 'A kör egyenlete',
      requirementsKozep: 'A kör egyenlete adott középponttal és sugárral, középpont és sugár leolvasása (teljes négyzetté alakítással), kör és egyenes metszéspontjai.',
      requirementsEmelt: 'A középszint anyaga, továbbá a kör érintőjének egyenlete adott pontban, két kör kölcsönös helyzete.',
    }),
    cs({
      id: 'e-parabola',
      title: 'A parabola',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'A parabola mint ponthalmaz (fókusz, vezéregyenes), az y tengellyel párhuzamos tengelyű parabola egyenlete, parabola és egyenes kölcsönös helyzete.',
    }),
  ],
};
