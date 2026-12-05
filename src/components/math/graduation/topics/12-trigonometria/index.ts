import { comingSoonSubtopic as cs, type GraduationTopic } from '../../types';

/** 12. Trigonometria */
export const trigonometriaTopic: GraduationTopic = {
  id: 'e-t12-trigonometria',
  title: '12. Trigonometria',
  icon: '📐',
  block: 'geometria',
  subtopics: [
    cs({
      id: 'e-derekszogu-haromszog',
      title: 'Hegyesszögek szögfüggvényei, derékszögű háromszög',
      shortTitle: 'Derékszögű háromszög',
      requirementsKozep:
        'Szinusz, koszinusz, tangens a derékszögű háromszögben, oldalak és szögek kiszámítása, szög meghatározása számológéppel, emelkedési és lejtési szög.',
      requirementsEmelt: 'A középszint anyaga, összetett síkbeli és térbeli alkalmazásokban.',
    }),
    cs({
      id: 'e-egysegkor',
      title: 'A szögfüggvények általánosítása, egységkör',
      shortTitle: 'Egységkör',
      requirementsKozep:
        'Szögfüggvények tetszőleges szögre az egységkörön, ívmérték, sin²α + cos²α = 1, a szögfüggvények közötti egyszerű összefüggések.',
      requirementsEmelt: 'A középszint anyaga, továbbá a szögfüggvények előjele és periodicitása alapján összetett átalakítások.',
    }),
    cs({
      id: 'e-szinusz-koszinusztetel',
      title: 'Szinusztétel, koszinusztétel, a háromszög területe',
      shortTitle: 'Szinusz- és koszinusztétel',
      requirementsKozep: 'Szinusztétel és koszinusztétel alkalmazása, a háromszög területe két oldal és a közbezárt szög szinuszával.',
      requirementsEmelt: 'A középszint anyaga, továbbá a tételek bizonyítása, a szinusztétel kétértelmű esete, összetett számítások.',
    }),
    cs({
      id: 'e-trig-fuggvenyek-egyenletek',
      title: 'Trigonometrikus függvények és egyenletek',
      shortTitle: 'Trigonometrikus egyenletek',
      requirementsKozep: 'A sin x, cos x függvény grafikonja; sin x = a, cos x = a típusú egyszerű egyenletek megoldása adott intervallumon.',
      requirementsEmelt: 'A középszint anyaga, továbbá tg x, transzformált trigonometrikus függvények, összetett trigonometrikus egyenletek és egyenlőtlenségek.',
    }),
    cs({
      id: 'e-addicios-tetelek',
      title: 'Addíciós tételek',
      levels: ['emelt'],
      requirementsKozep: '',
      requirementsEmelt:
        'sin(α + β), cos(α + β), tg(α + β), valamint sin 2α, cos 2α, tg 2α képletei és alkalmazásuk egyenletekben, kifejezések átalakításában.',
    }),
  ],
};
