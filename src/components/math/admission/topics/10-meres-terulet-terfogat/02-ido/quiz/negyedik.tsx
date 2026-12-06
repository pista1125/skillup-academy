import type { PracticeQuizSet } from '../../../../types';
import {
  AnalogClockFigure,
  TimeConversionLadderFigure,
  TimelineJumpFigure,
} from '../figures';

/**
 * 10.2 Idő: időpont, időtartam – 4. osztályos kvíz ('8-osztaly').
 */
export const idoQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'ido4-e-1',
      question: `Hány perc $1$ óra?`,
      options: ['$10\\text{ perc}$', '$24\\text{ perc}$', '$60\\text{ perc}$', '$100\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Egy órában pontosan **$60$ perc** van.`,
      questionTypeBadge: 'Alapváltás',
    },
    {
      id: 'ido4-e-2',
      question: `Hány másodperc $2$ perc?`,
      options: ['$60\\text{ mp}$', '$100\\text{ mp}$', '$120\\text{ mp}$', '$200\\text{ mp}$'],
      correctAnswer: 2,
      explanation: `Mivel $1\\text{ perc} = 60\\text{ másodperc}$, ezért $2\\text{ perc} = 2 \\cdot 60 = \\mathbf{120\\text{ mp}}$.`,
      questionTypeBadge: 'Időváltás',
      figure: (
        <TimeConversionLadderFigure
          showWeek={true}
          hideFactorIndex={3}
          title="Mekkora a váltószám a perc és a másodperc között?"
          maxWidth={450}
        />
      ),
    },
    {
      id: 'ido4-e-3',
      question: `Hány óra $2$ nap?`,
      options: ['$24\\text{ óra}$', '$36\\text{ óra}$', '$48\\text{ óra}$', '$60\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `Mivel $1\\text{ nap} = 24\\text{ óra}$, ezért $2\\text{ nap} = 2 \\cdot 24 = \\mathbf{48\\text{ óra}}$.`,
      questionTypeBadge: 'Naptári idő',
    },
    {
      id: 'ido4-e-4',
      question: `Hány óra van az alábbi mutatós órán, ha tudjuk, hogy **délelőtt** van?`,
      options: ['$03:40$', '$04:40$', '$08:20$', '$15:40$'],
      correctAnswer: 0,
      explanation: `A rövidebb mutató a $3$-as és $4$-es között van (tehát még $3$ óra van), a hosszabb mutató pedig a $8$-ason áll ($8 \\cdot 5 = 40\\text{ perc}$). Délelőtt ez $\\mathbf{03:40}$.`,
      questionTypeBadge: 'Óra leolvasása',
      figure: (
        <AnalogClockFigure
          hour={3}
          minute={40}
          digitalLabel="?"
          title="Mennyi az idő délelőtt?"
          footer="Rövidebb mutató: óra · Hosszabb mutató: perc."
          maxWidth={300}
        />
      ),
    },
    {
      id: 'ido4-e-5',
      question: `Hány nap $4$ hét?`,
      options: ['$14\\text{ nap}$', '$21\\text{ nap}$', '$28\\text{ nap}$', '$30\\text{ nap}$'],
      correctAnswer: 2,
      explanation: `Egy hét $7$ napból áll, ezért $4\\text{ hét} = 4 \\cdot 7 = \\mathbf{28\\text{ nap}}$.`,
      questionTypeBadge: 'Naptári idő',
    },
    {
      id: 'ido4-e-6',
      question: `A délutáni rajzfilm $16:15$-kor kezdődik és $30\\text{ percig}$ tart. Mikor ér véget?`,
      options: ['$16:35$-kor', '$16:45$-kor', '$17:05$-kor', '$17:15$-kor'],
      correctAnswer: 1,
      explanation: `$16:15 + 30\\text{ perc} = \\mathbf{16:45}$.`,
      questionTypeBadge: 'Érkezés / befejezés',
    },
    {
      id: 'ido4-e-7',
      question: `Mennyi idő telik el $10:20$-tól $11:00$-ig?`,
      options: ['$20\\text{ perc}$', '$30\\text{ perc}$', '$40\\text{ perc}$', '$80\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Egy óra $60$ perc, így $60 - 20 = \\mathbf{40\\text{ perc}}$ hiányzik $11:00$-ig.`,
      questionTypeBadge: 'Időtartam',
    },
    {
      id: 'ido4-e-8',
      question: `Hány óra $180\\text{ perc}$?`,
      options: ['$2\\text{ óra}$', '$3\\text{ óra}$', '$4\\text{ óra}$', '$6\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `$180 : 60 = \\mathbf{3\\text{ óra}}$.`,
      questionTypeBadge: 'Időváltás',
    },
    {
      id: 'ido4-e-9',
      question: `Egy bolt délután $5$ óra $15$ perckor zár. Hogyan írjuk ezt $24$ órás digitális kijelzéssel?`,
      options: ['$05:15$', '$15:15$', '$17:15$', '$19:15$'],
      correctAnswer: 2,
      explanation: `Délután $5$ óra a $24$ órás rendszerben $12 + 5 = 17$ óra, így $\\mathbf{17:15}$.`,
      questionTypeBadge: '24 órás óra',
    },
    {
      id: 'ido4-e-10',
      question: `Mennyi idő telt el a bal oldali és a jobb oldali óraállás között (ugyanazon a délelőttön)?`,
      options: ['$45\\text{ perc}$', '$55\\text{ perc}$', '$1\\text{ óra } 15\\text{ perc}$', '$1\\text{ óra } 25\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Az első óra $09:10$-et mutat, a második $10:25$-öt. A kettő között $10:25 - 09:10 = \\mathbf{1\\text{ óra } 15\\text{ perc}}$ telt el.`,
      questionTypeBadge: 'Két óra összehasonlítása',
      figure: (
        <AnalogClockFigure
          hour={9}
          minute={10}
          digitalLabel="Indulás"
          secondClock={{ hour: 10, minute: 25, label: 'Érkezés' }}
          title="Mennyi idő telt el a két óraállás között?"
          maxWidth={430}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'ido4-m-1',
      question: `Hány perc $3\\text{ óra } 25\\text{ perc}$?`,
      options: ['$185\\text{ perc}$', '$205\\text{ perc}$', '$225\\text{ perc}$', '$325\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$3\\text{ óra} = 3 \\cdot 60 = 180\\text{ perc}$. Ehhez jön $25\\text{ perc}$: $180 + 25 = \\mathbf{205\\text{ perc}}$.`,
      questionTypeBadge: 'Vegyes időátváltás',
    },
    {
      id: 'ido4-m-2',
      question: `Egy busz $07:45$-kor indul, és az útja $55\\text{ percig}$ tart. Mikor ér a célállomásra?`,
      options: ['$08:30$-kor', '$08:40$-kor', '$08:45$-kor', '$09:00$-kor'],
      correctAnswer: 1,
      explanation: `$07:45$-től $08:00$-ig $15\\text{ perc}$ telik el. A maradék $55 - 15 = 40\\text{ perc}$ után $\\mathbf{08:40}$ lesz.`,
      questionTypeBadge: 'Érkezési idő',
      figure: (
        <TimelineJumpFigure
          points={['07:45', '08:00', '?']}
          jumps={['+15 p', '+40 p']}
          highlightMidnightIndex={-1}
          totalLabel="55 perc"
          title="Mikor érkezik meg a busz?"
          footer="15 perc + 40 perc = 55 perc."
          maxWidth={420}
        />
      ),
    },
    {
      id: 'ido4-m-3',
      question: `Az iskolai úszásóra $13:20$-tól $14:05$-ig tart. Hány percig tartott az óra?`,
      options: ['$35\\text{ percig}$', '$45\\text{ percig}$', '$55\\text{ percig}$', '$85\\text{ percig}$'],
      correctAnswer: 1,
      explanation: `$13:20$-tól $14:00$-ig $40\\text{ perc}$, majd még $5\\text{ perc}$, összesen $40 + 5 = \\mathbf{45\\text{ perc}}$.`,
      questionTypeBadge: 'Időtartam',
    },
    {
      id: 'ido4-m-4',
      question: `Egy vonat $11:10$-kor érkezett meg az állomásra. Ha a menetideje $1\\text{ óra } 35\\text{ perc}$ volt, mikor indult?`,
      options: ['$09:25$-kor', '$09:35$-kor', '$09:45$-kor', '$10:35$-kor'],
      correctAnswer: 1,
      explanation: `Számoljunk vissza: $11:10 - 1\\text{ óra} = 10:10$. Ebből még $35\\text{ perc}$ vissza: előbb $10\\text{ perc}$ ($10:00$), majd $25\\text{ perc}$ ($\\mathbf{09:35}$).`,
      questionTypeBadge: 'Visszaszámolás',
    },
    {
      id: 'ido4-m-5',
      question: `Menetrend szerint a vonatok $08:15$-kor, $09:05$-kor és $10:20$-kor indulnak, a menetidő mindegyiknél $40\\text{ perc}$. Melyik járattal érsz oda legkésőbb $10:00$-ra?`,
      options: [
        'Csak a $08:15$-ös járattal',
        'A $09:05$-ös járattal még pontosan odaérünk',
        'A $10:20$-as járattal is odaérünk',
        'Egyikkel sem érünk oda $10:00$-ra',
      ],
      correctAnswer: 1,
      explanation: `A $09:05$-ös vonat $09:05 + 40\\text{ perc} = 09:45$-kor érkezik, ami korábbi $10:00$-nál, így még kényelmesen odaérünk!`,
      questionTypeBadge: 'Menetrend',
    },
    {
      id: 'ido4-m-6',
      question: `Hány óra és hány perc $155\\text{ perc}$?`,
      options: ['$1\\text{ óra } 55\\text{ perc}$', '$2\\text{ óra } 25\\text{ perc}$', '$2\\text{ óra } 35\\text{ perc}$', '$2\\text{ óra } 55\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `$2\\text{ óra} = 120\\text{ perc}$, és $155 - 120 = 35\\text{ perc}$, tehát $\\mathbf{2\\text{ óra } 35\\text{ perc}}$.`,
      questionTypeBadge: 'Átváltás',
    },
    {
      id: 'ido4-m-7',
      question: `Egy óra jelenleg $15:40$-et mutat, de $15$ percet késik a pontos időhöz képest. Hány óra van valójában?`,
      options: ['$15:25$', '$15:55$', '$16:05$', '$16:15$'],
      correctAnswer: 1,
      explanation: `Ha az óra $15$ percet **késik**, akkor kevesebbet mutat a pontos időnél, ezért hozzá kell adnunk $15$ percet: $15:40 + 15\\text{ perc} = \\mathbf{15:55}$.`,
      questionTypeBadge: 'Késő/siető óra',
    },
    {
      id: 'ido4-m-8',
      question: `Egy nap $24$ órából áll. Ha valaki egy nap $9$ órát alszik és $6$ órát van az iskolában, hány órája marad a napból a többi tevékenységre?`,
      options: ['$8\\text{ órája}$', '$9\\text{ órája}$', '$10\\text{ órája}$', '$15\\text{ órája}$'],
      correctAnswer: 1,
      explanation: `$24 - (9 + 6) = 24 - 15 = \\mathbf{9\\text{ óra}}$.`,
      questionTypeBadge: 'Napi beosztás',
    },
    {
      id: 'ido4-m-9',
      question: `Egy kosárlabda-mérkőzésen négy darab $10\\text{ perces}$ negyedet játszanak. A negyedek között van két darab $2\\text{ perces}$ és egy darab $15\\text{ perces}$ szünet. Hány perc telik el a meccs kezdésétől a végéig (hosszabbítás és játékmegállás nélkül)?`,
      options: ['$40\\text{ perc}$', '$55\\text{ perc}$', '$59\\text{ perc}$', '$61\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Játékidő: $4 \\cdot 10 = 40\\text{ perc}$. Szünetek: $2 + 15 + 2 = 19\\text{ perc}$. Összesen: $40 + 19 = \\mathbf{59\\text{ perc}}$.`,
      questionTypeBadge: 'Szünetes időtartam',
    },
    {
      id: 'ido4-m-10',
      question: `Melyik időtartam a **leghosszabb**?`,
      options: ['$1\\text{ óra } 40\\text{ perc}$', '$95\\text{ perc}$', '$1\\text{ óra } 50\\text{ perc}$', '$105\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Váltsunk percre: $1\\text{ óra } 40\\text{ perc} = 100\\text{ perc}$; $95\\text{ perc}$; $1\\text{ óra } 50\\text{ perc} = \\mathbf{110\\text{ perc}}$; $105\\text{ perc}$. A leghosszabb $1\\text{ óra } 50\\text{ perc}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
  ],
  hard: [
    {
      id: 'ido4-h-1',
      question: `Bence $15:25$-kor indult el otthonról biciklivel a nagyihoz. $25\\text{ perc}$ alatt ért oda, $1\\text{ óra } 20\\text{ percet}$ beszélgettek, majd ugyanannyi idő alatt tekert haza. Hány órakor ért haza?`,
      options: ['$17:10$-kor', '$17:35$-kor', '$17:45$-kor', '$18:05$-kor'],
      correctAnswer: 1,
      explanation: `Odautazás: $25\\text{ perc}$, ottlét: $1\\text{ óra } 20\\text{ perc}$, hazaút: $25\\text{ perc}$. Összesen: $1\\text{ óra } 70\\text{ perc} = 2\\text{ óra } 10\\text{ perc}$. Érkezés: $15:25 + 2\\text{ óra } 10\\text{ perc} = \\mathbf{17:35}$.`,
      questionTypeBadge: 'Többlépéses utazás',
    },
    {
      id: 'ido4-h-2',
      question: `Egy órának a kijelzőjén a percmutató $12$-ről indulva pontosan a $7$-esig fordul el. Hány másodperc telt el ezalatt?`,
      options: ['$35\\text{ mp}$', '$420\\text{ mp}$', '$2100\\text{ mp}$', '$3500\\text{ mp}$'],
      correctAnswer: 2,
      explanation: `A $12$-től a $7$-esig $7 \\cdot 5 = 35\\text{ perc}$ telik el. Másodpercben: $35 \\cdot 60 = \\mathbf{2100\\text{ mp}}$.`,
      questionTypeBadge: 'Óra és másodperc',
    },
    {
      id: 'ido4-h-3',
      question: `A vonat menetrend szerint $12:48$-kor indult volna, de $17\\text{ percet}$ késett. A menetideje $1\\text{ óra } 35\\text{ perc}$ volt. Mikor érkezett meg a vonat?`,
      options: ['$14:23$-kor', '$14:30$-kor', '$14:40$-kor', '$14:50$-kor'],
      correctAnswer: 2,
      explanation: `Tényleges indulás: $12:48 + 17\\text{ perc} = 13:05$. Érkezés: $13:05 + 1\\text{ óra } 35\\text{ perc} = \\mathbf{14:40}$.`,
      questionTypeBadge: 'Késés + menetidő',
    },
    {
      id: 'ido4-h-4',
      question: `Egy falióra minden órában $3\\text{ percet}$ siet. Reggel $08:00$-kor pontosan beállítjuk. Mit fog mutatni ez a hibás óra akkor, amikor a valóságban pontosan $13:00$ óra lesz?`,
      options: ['$13:12$-t', '$13:15$-öt', '$12:45$-öt', '$13:18$-at'],
      correctAnswer: 1,
      explanation: `$08:00$-tól $13:00$-ig $5\\text{ óra}$ telik el. Ezalatt az óra $5 \\cdot 3 = 15\\text{ percet}$ siet előre, tehát $\\mathbf{13:15}$-öt mutat.`,
      questionTypeBadge: 'Siető óra',
    },
    {
      id: 'ido4-h-5',
      question: `Hány perc telik el az alábbi időegyenesen jelölt indulástól az érkezésig?`,
      options: ['$105\\text{ perc}$', '$115\\text{ perc}$', '$125\\text{ perc}$', '$135\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Az ugrások összege: $15\\text{ p} + 1\\text{ óra } (60\\text{ p}) + 50\\text{ p} = 15 + 60 + 50 = \\mathbf{125\\text{ perc}}$ ($2\\text{ óra } 5\\text{ perc}$).`,
      questionTypeBadge: 'Időegyenes',
      figure: (
        <TimelineJumpFigure
          points={['13:45', '14:00', '15:00', '15:50']}
          jumps={['+15 p', '+1 óra', '+50 p']}
          highlightMidnightIndex={-1}
          totalLabel="? perc"
          title="Számold ki a teljes időtartamot percben!"
          maxWidth={440}
        />
      ),
    },
    {
      id: 'ido4-h-6',
      question: `Egy iskolai tanítási nap $08:00$-kor kezdődik. Minden tanóra $45\\text{ perces}$, és a tanórák között $10\\text{ perces}$ szünet van (a $3.$ óra után pedig $20\\text{ perces}$ nagyszünet). Mikor ér véget a **$4.$ tanóra**?`,
      options: ['$11:20$-kor', '$11:30$-kor', '$11:40$-kor', '$11:50$-kor'],
      correctAnswer: 2,
      explanation: `Négy tanóra összesen $4 \\cdot 45 = 180\\text{ perc} = 3\\text{ óra}$. Három szünet van az első négy óra között: $10 + 10 + 20 = 40\\text{ perc}$. Így $08:00 + 3\\text{ óra } 40\\text{ perc} = \\mathbf{11:40}$.`,
      questionTypeBadge: 'Órarendi idő',
    },
    {
      id: 'ido4-h-7',
      question: `Egy hét $7$ napból áll. Hány óra telik el hétfő reggel $07:00$-tól csütörtök reggel $07:00$-ig?`,
      options: ['$48\\text{ óra}$', '$72\\text{ óra}$', '$84\\text{ óra}$', '$96\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Hétfő $07:00$-tól csütörtök $07:00$-ig pontosan $3\\text{ teljes nap}$ telik el (hétfő→kedd→szerda→csütörtök). $3 \\cdot 24 = \\mathbf{72\\text{ óra}}$.`,
      questionTypeBadge: 'Több napos idő',
    },
    {
      id: 'ido4-h-8',
      question: `Két vonat ugyanarra a városba tart. A gyorsvonat $09:15$-kor indul és $11:05$-kor érkezik. A személyvonat $08:50$-kor indul és $11:20$-kor érkezik. Hány perccel rövidebb a gyorsvonat útja a személyvonaténál?`,
      options: ['$30\\text{ perccel}$', '$40\\text{ perccel}$', '$50\\text{ perccel}$', '$60\\text{ perccel}$'],
      correctAnswer: 1,
      explanation: `Gyorsvonat: $09:15 \\to 11:05$ az $1\\text{ óra } 50\\text{ perc} = 110\\text{ perc}$. Személyvonat: $08:50 \\to 11:20$ az $2\\text{ óra } 30\\text{ perc} = 150\\text{ perc}$. Különbség: $150 - 110 = \\mathbf{40\\text{ perc}}$.`,
      questionTypeBadge: 'Menetidők különbsége',
    },
    {
      id: 'ido4-h-9',
      question: `Egy $2\\text{ nap } 6\\text{ órás}$ vitorlásverseny pénteken $10:00$-kor kezdődött. Melyik napon és hány órakor ért véget?`,
      options: [
        'Szombat $16:00$-kor',
        'Vasárnap $10:00$-kor',
        'Vasárnap $16:00$-kor',
        'Hétfő $04:00$-kor',
      ],
      correctAnswer: 2,
      explanation: `$2\\text{ nap}$ péntek $10:00$-tól vasárnap $10:00$-ig tart. Ehhez jön még $6\\text{ óra}$: **vasárnap $16:00$-kor** ér véget.`,
      questionTypeBadge: 'Naptári számolás',
    },
    {
      id: 'ido4-h-10',
      question: `Pótold a hiányzó számot: $3\\text{ óra} - 75\\text{ perc} + \\square\\text{ perc} = 130\\text{ perc}$`,
      options: ['$15$', '$25$', '$35$', '$45$'],
      correctAnswer: 1,
      explanation: `$3\\text{ óra} = 180\\text{ perc}$. $180 - 75 = 105\\text{ perc}$. Hogy $130\\text{ perc}$ legyen, még $130 - 105 = \\mathbf{25\\text{ perc}}$ hiányzik.`,
      questionTypeBadge: 'Hiányzó idő',
    },
  ],
  cheatSheets: [
    {
      title: 'Időmértékegységek váltószámai',
      items: [
        '$1\\text{ hét} = 7\\text{ nap}$, $1\\text{ nap} = 24\\text{ óra}$',
        '$1\\text{ óra} = 60\\text{ perc}$, $1\\text{ perc} = 60\\text{ másodperc}$',
        'Délutáni órák $24$ órás formában: adj hozzá **$12$-t** (pl. du. $3$ óra $= 15:00$).',
      ],
    },
    {
      title: 'Mutatós óra leolvasása',
      items: [
        '**Rövidebb mutató:** az órát mutatja (ha két szám között van, mindig a kisebbik az óra!).',
        '**Hosszabb mutató:** a percet mutatja; minden nagy szám $5$ percet jelent.',
        'Negyed $= 15\\text{ perc}$, fél $= 30\\text{ perc}$, háromnegyed $= 45\\text{ perc}$.',
      ],
    },
    {
      title: 'Időegyeneses számolás',
      items: [
        'Soha ne vonj ki óra:perc alakot úgy, mintha $100$ lenne az óra!',
        'Ugorj előbb a következő **kerek órára**, aztán egész órákat, végül a maradék perceket.',
        'Ha a percek összege $\\ge 60$, válts be $60\\text{ percet}$ **$1\\text{ órára}$**.',
      ],
    },
  ],
};
