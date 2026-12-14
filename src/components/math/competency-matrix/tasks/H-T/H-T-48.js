export default {
  id: 'H-T-48',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '1.2',
      title: 'Ismétlődő gyöngysor',
      difficulty: 4,
      scenario: 'Kincső háromféle gyöngyből fűz nyakláncot ismétlődő sorrendben: **csillag, kör, háromszög**, majd újra elölről.',
      question: 'Melyik gyöngy lesz a **10.** a sorban?',
      visual: {
        type: 'sequence',
        elements: ['★', '●', '▲', '★', '●', '▲']
      },
      options: ['★ (csillag)', '● (kör)', '▲ (háromszög)', 'egyik sem'],
      answer: '★ (csillag)',
      keywords: ['ábrasorozat', 'ismétlődés', 'sorszám'],
      solution: `A 3 elemű minta háromszor ismétlődik teljesen a 9. gyöngyig (3 · 3 = 9), tehát a 9. gyöngy ▲.

A **10.** gyöngy új mintát kezd, ezért **★ (csillag)** lesz.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sportrajt — számlálás',
      difficulty: 2,
      scenario: 'A 400 m-es futópálya minden 50 m-énél jelzőtábla van, a rajttól indulva.',
      question: 'Hány jelzőtábla van a **3. jelzőtől kezdve** a célvonalig (a célt nem számítva)?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 400,
        step: 50,
        markers: [
          {
            value: 150,
            label: '3.'
          },
          {
            value: 400,
            label: 'cél'
          }
        ]
      },
      options: ['4', '5', '6', '7'],
      answer: '5',
      keywords: ['számegyenes', 'számlálás'],
      solution: 'A 3-tól a 7-ig (150, 200, 250, 300, 350 m) = **5** jelzőtábla.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '1.1',
      title: 'Fordított arányosság felismerése',
      difficulty: 1,
      scenario: 'Az alábbiakban négy hétköznapi mennyiségpárt soroltunk fel.',
      question: 'Melyik két mennyiség között áll fenn **fordított arányosság**?',
      visual: null,
      options: [
        'A vásárolt alma tömege és a fizetendő összeg',
        'Egy állandó hosszúságú út megtételéhez szükséges idő és az átlagsebesség',
        'Egy négyzet oldalának hossza és a kerülete',
        'A ledolgozott órák száma és a fix órabérért kapott fizetés'
      ],
      answer: 'Egy állandó hosszúságú út megtételéhez szükséges idő és az átlagsebesség',
      keywords: ['fordított arányosság', 'egyenes arányosság', 'változók kapcsolata'],
      solution: `Fordított arányosságnál ha az egyik mennyiség $k$-szorosára nő, a másik $k$-ad részére csökken (szorzatuk állandó).

Állandó $s$ úthossz esetén $v \\cdot t = s$: kétszer akkora átlagsebességgel feleannyi idő alatt tesszük meg ugyanazt az utat.

*A másik három esetben a mennyiségek együtt, ugyanakkora arányban nőnek (egyenes arányosság).*`
    }
  }
};
