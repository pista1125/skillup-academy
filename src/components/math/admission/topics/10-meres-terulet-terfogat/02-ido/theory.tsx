import type { ExamType, LessonBlock } from '../../../types';
import {
  AnalogClockFigure,
  FractionDecimalHourBarFigure,
  TimeConversionLadderFigure,
  TimelineJumpFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Időmértékegységek:** $1\\text{ hét} = 7\\text{ nap}$, $1\\text{ nap} = 24\\text{ óra}$, $1\\text{ óra} = 60\\text{ perc}$, $1\\text{ perc} = 60\\text{ másodperc}$.`,
  `**Óra leolvasása:** a rövidebb mutató az órát, a hosszabb a percet mutatja; két szomszédos szám között a percmutató $5$ percet halad ($12 \\cdot 5 = 60\\text{ perc}$).`,
  `**Időpont vs. időtartam:** az **időpont** megmondja, *mikor* történik valami ($08:15$), az **időtartam** pedig azt, *mennyi ideig* tart ($45\\text{ perc}$).`,
  `**Időegyeneses számolás:** ugorj előbb a következő kerek órára, majd haladj egész órákban, végül add hozzá a maradék perceket!`,
];

const SUMMARY_HATODIK = [
  `**60-as váltószám:** óra $\\leftrightarrow$ perc és perc $\\leftrightarrow$ másodperc között $60$ a váltószám ($1\\text{ óra} = 60\\text{ perc} = 3600\\text{ mp}$).`,
  `**Éjfélen átnyúló időtartam:** számold ki az időt az indulástól **éjfélig ($24:00$)**, majd add hozzá a éjféltől ($00:00$) az érkezésig eltelt időt!`,
  `**Óra törtrésze:** $\\frac{1}{4}\\text{ óra} = 15\\text{ perc}$, $\\frac{3}{4}\\text{ óra} = 45\\text{ perc}$, $\\frac{1}{3}\\text{ óra} = 20\\text{ perc}$, $\\frac{1}{5}\\text{ óra} = 12\\text{ perc}$.`,
  `**Menetrendek:** figyelj az átszállási időkre és a várakozási időkre — az utazás teljes idejébe a várakozás is beleszámít!`,
];

const SUMMARY_NYOLCADIK = [
  `**Tizedes óra / perc:** a tizedes részt **szorozzuk $60$-nal**! Például $1{,}25\\text{ óra} = 1\\text{ óra} + 0{,}25 \\cdot 60\\text{ perc} = 1\\text{ óra } 15\\text{ perc}$ (SOHA nem $1\\text{ óra } 25\\text{ perc}$!).`,
  `**Időzónák:** kelet felé haladva az órák **előrébb** járnak (+óra), nyugat felé **hátrébb** (-óra). Utazásnál előbb számold ki a teljes repülési/utazási időt ugyanabban az időzónában, és csak a végén állítsd át az órát a helyi időre!`,
  `**Átszámítás mozgásos feladatokban:** ha a sebesség $\\text{km/óra}$-ban van, a perceket váltsd órába törtként vagy tizedesként: $20\\text{ perc} = \\frac{1}{3}\\text{ óra}$, $15\\text{ perc} = 0{,}25\\text{ óra}$, $12\\text{ perc} = 0{,}2\\text{ óra}$.`,
  `**Vegyes időegységek kivonása:** ha a percből nem tudsz kivonni, „kérj kölcsön” $1$ órát, ami **$60$ percet** ér (nem $100$-at!).`,
];

/**
 * 10.2 Idő: időpont, időtartam – ELMÉLET (Tananyag fül).
 */
export const idoTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Az időt nem tízesével, hanem **hatvanasával** és **huszonnégyesével** mérjük — épp ez okozza a legtöbb tévedést a számolásokban! Ebben a leckében megtanulod biztonságosan leolvasni a mutatós és a $24$ órás digitális órát, kiszámolni, mikor ér oda egy busz vagy vonat, és kiigazodni a menetrendekben.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az idővel kapcsolatos feladatok kedvenc trükkje az **éjfélen átnyúló időtartam** (például éjszakai vonatút), az **óra törtrészei** ($\\frac{3}{4}\\text{ óra}$, $\\frac{2}{5}\\text{ óra}$), valamint a több megállós **menetrendek és átszállások**. Ha betartod a 60-as váltószámot és az időegyeneses lépéseket, minden ilyen feladatot biztosan megoldasz.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi egyik klasszikus csapdája a **tizedes törtben megadott idő**: sokan rávágják, hogy $1{,}4\\text{ óra} = 1\\text{ óra } 40\\text{ perc}$, pedig a helyes érték $1\\text{ óra } 24\\text{ perc}$! Emellett átvesszük az **időzónák** egyszerű feladatait és az idő átszámítását mozgásos összefüggésekben.`,
  },

  // ── 4. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Az idő mértékegységei és az óra leolvasása',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Időpont és időtartam',
    body: `- Az **időpont** megmondja, hogy az óra szerint **mikor** történik valami (például: „Az edzés $16:30$-kor kezdődik”).
- Az **időtartam** megmondja, hogy egy esemény **mennyi ideig tart** (például: „Az edzés $1\\text{ óra } 15\\text{ percig}$ tart”).

| Mértékegység-kapcsolat | Példa |
|---|---|
| $1\\text{ perc} = 60\\text{ másodperc (mp)}$ | $2\\text{ perc} = 120\\text{ mp}$ |
| $1\\text{ óra} = 60\\text{ perc}$ | $3\\text{ óra} = 180\\text{ perc}$ |
| $1\\text{ nap} = 24\\text{ óra}$ | $2\\text{ nap} = 48\\text{ óra}$ |
| $1\\text{ hét} = 7\\text{ nap}$ | $3\\text{ hét} = 21\\text{ nap}$ |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <TimeConversionLadderFigure showWeek={true} />,
    caption: 'Az idő mértékegységei közötti váltószámok: 7, 24 és 60.',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <AnalogClockFigure hour={9} minute={25} digitalLabel="09:25 vagy 21:25" />,
    caption: 'A kék óramutató a 9-es és a 10-es között jár, a piros percmutató pedig az 5-ösön áll (5 × 5 = 25 perc).',
  },
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Időtartam számítása és érkezési idő',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <TimelineJumpFigure
        points={['08:40', '09:00', '10:00', '10:15']}
        jumps={['+20 p', '+1 óra', '+15 p']}
        highlightMidnightIndex={-1}
        totalLabel="1 óra 35 perc"
        title="Mennyi idő telik el 08:40-től 10:15-ig?"
        footer="Ugorj 09:00-ra (+20 p), majd 10:00-ra (+1 óra), végül 10:15-re (+15 p)!"
      />
    ),
    caption: 'Az időegyenesen lépésenként ugorva elkerülheted a 60-as átszámolási hibákat.',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: '100-nak számolja az órát kivonáskor',
    wrong: `„$10:15 - 08:40 = 2\\text{ óra } 75\\text{ perc}$.” (Vagy $1015 - 840 = 175$, azaz $1\\text{ óra } 75\\text{ perc}$!)`,
    why: `Egy órában nem $100$, hanem csak **$60$ perc** van! Írásbeli kivonással tízes rendszerben nem lehet egyszerűen kivonni az óra:perc alakot.`,
    right: `Használd az időegyenest: $08:40 \\xrightarrow{+20\\text{ p}} 09:00 \\xrightarrow{+1\\text{ óra } 15\\text{ p}} 10:15$, összesen **$1\\text{ óra } 35\\text{ perc}$**.`,
  },
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Menetrendek olvasása',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hogyan olvassunk menetrendet?',
    body: `Egy busz- vagy vonatmenetrendben minden sor vagy oszlop egy-egy járatot mutat:
1. Keresd meg a **felszállás helyét** és a **célállomást**.
2. Olvasd le az **indulási időt** és az **érkezési időt** ugyanabban az oszlopban/sorban!
3. Ha a kérdés az, hogy **melyik járattal érsz oda időben**, ellenőrizd, hogy az érkezési idő korábbi-e a megadott határnál, és van-e elég időd elindulni!`,
  },

  // ── 6. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Átváltás 60-as váltószámmal és éjfél átlépése',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <TimeConversionLadderFigure showWeek={false} title="A 60-as és 24-es váltószámok" />,
    caption: 'Másodperc, perc, óra között 60, óra és nap között 24 a váltószám.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Időtartam éjfélen át',
    body: `Ha egy utazás vagy műszak este indul és másnap reggel ér véget, **mindig bontsd két részre éjfél ($24:00 = 00:00$) segítségével**:
1. **Éjfélig eltelt idő:** $24:00 - \\text{indulási idő}$.
   *(Tipp: a $24:00$-t írd fel úgy, hogy **$23:60$**, így fejben egyből ki tudod vonni a perceket is!)*
2. **Éjfél utáni idő:** pontosan megegyezik a másnapi érkezési idővel!
3. **Add össze a két részt** (ha a percek összege $\\ge 60$, válts át $60$ percet $1$ órára).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <TimelineJumpFigure
        points={['21:45', '22:00', '00:00', '06:00', '06:20']}
        jumps={['+15 p', '+2 óra', '+6 óra', '+20 p']}
        highlightMidnightIndex={2}
        totalLabel="8 óra 35 perc"
        title="Éjszakai vonatút: 21:45-től másnap 06:20-ig"
      />
    ),
    caption: 'Éjfél előtti 2 óra 15 perc + éjfél utáni 6 óra 20 perc = 8 óra 35 perc.',
  },
  {
    type: 'section',
    levels: HATODIK,
    title: 'Törtrészek órából és percből',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <FractionDecimalHourBarFigure mode="fraction" title="Az óra gyakori törtrészei percekben" />,
    caption: 'Egy óra 60 perc: oszd el a 60-at a nevezővel, és szorozd meg a számlálóval!',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Fontos törtek az időszámításban',
    body: `| Törtrész | Számolás ($60$-ból) | Eredmény |
|---|---|---|
| $\\frac{1}{2}\\text{ óra}$ | $60 : 2$ | $30\\text{ perc}$ |
| $\\frac{1}{4}\\text{ óra}$, $\\frac{3}{4}\\text{ óra}$ | $60 : 4 = 15$, $3 \\cdot 15$ | $15\\text{ perc}$, $45\\text{ perc}$ |
| $\\frac{1}{3}\\text{ óra}$, $\\frac{2}{3}\\text{ óra}$ | $60 : 3 = 20$, $2 \\cdot 20$ | $20\\text{ perc}$, $40\\text{ perc}$ |
| $\\frac{1}{5}\\text{ óra}$, $\\frac{2}{5}\\text{ óra}$ | $60 : 5 = 12$, $2 \\cdot 12$ | $12\\text{ perc}$, $24\\text{ perc}$ |
| $\\frac{1}{6}\\text{ óra}$, $\\frac{5}{6}\\text{ óra}$ | $60 : 6 = 10$, $5 \\cdot 10$ | $10\\text{ perc}$, $50\\text{ perc}$ |`,
  },
  {
    type: 'section',
    levels: HATODIK,
    title: 'Menetrendek, átszállások és várakozási idő',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Átszállásos menetrendi feladatok ellenőrzőlistája',
    body: `Ha két járművel utazol (pl. busz + vonat):
1. Nézd meg, **mikor érkezik** az első jármű az átszállóhelyre.
2. Csak olyan második járatot választhatsz, amely **később** (vagy legalább a megadott minimum átszállási idő után) indul!
3. A teljes utazási időbe **beleszámít** a két járat közötti **várakozási idő** is: $\\text{teljes idő} = \\text{végső érkezés} - \\text{első indulás}$.`,
  },

  // ── 8. OSZTÁLY ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Vegyes alakok és tizedes törtként megadott idő',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <FractionDecimalHourBarFigure mode="decimal" title="Tizedes óra átszámítása órára és percre" />,
    caption: 'A tizedesvessző után álló rész az óra tizedes törtrésze: 60-nal kell szorozni, nem 100-zal!',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Átváltás tizedes és vegyes időegységek között',
    body: `- **Tizedesből vegyes alakba:** az egész rész megmarad órának (vagy percnek), a **törtrészt megszorozzuk $60$-nal**:
  $$1{,}25\\text{ óra} = 1\\text{ óra} + 0{,}25 \\cdot 60\\text{ perc} = \\mathbf{1\\text{ óra } 15\\text{ perc}},$$
  $$2{,}4\\text{ perc} = 2\\text{ perc} + 0{,}4 \\cdot 60\\text{ mp} = \\mathbf{2\\text{ perc } 24\\text{ mp}}.$$
- **Vegyes alakból tizedesbe:** a kisebb egységet **elosztjuk $60$-nal**:
  $$2\\text{ óra } 12\\text{ perc} = 2 + \\frac{12}{60} = 2 + \\frac{1}{5} = \\mathbf{2{,}2\\text{ óra}},$$
  $$1\\text{ óra } 45\\text{ perc} = 1 + \\frac{45}{60} = 1 + \\frac{3}{4} = \\mathbf{1{,}75\\text{ óra}}.$$`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A klasszikus 1,40 óra = 1 óra 40 perc tévedés',
    wrong: `„$1{,}40\\text{ óra} = 1\\text{ óra } 40\\text{ perc}$, és $2\\text{ óra } 30\\text{ perc} = 2{,}3\\text{ óra}$.”`,
    why: `A tizedes tört a $100$-as/tizedes rendszeren alapul, az óra viszont **$60$ perces**! A $0{,}40\\text{ óra}$ valójában $\\frac{4}{10}$ óra, ami $0{,}4 \\cdot 60 = 24\\text{ perc}$.`,
    right: `$1{,}40\\text{ óra} = 1\\text{ óra } 24\\text{ perc}$, míg $2\\text{ óra } 30\\text{ perc} = 2{,}5\\text{ óra}$.`,
  },
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Időzónák egyszerű esetben',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan számoljunk időzónákkal?',
    body: `A Földön kelet felé haladva az idő **előrébb** van ($+$), nyugat felé **hátrébb** ($-$).
- Például Londonban $1$ órával **kevesebb** van, mint Budapesten ($-1\\text{ óra}$), New Yorkban $6$ órával **kevesebb** ($-6\\text{ óra}$), Tokióban pedig télen $8$ órával **több** ($+8\\text{ óra}$).
- **Biztos módszer utazásnál:**
  1. Számold ki az érkezési időt az **indulási város órája szerint** (indulás $+$ repülési idő).
  2. A végén **állítsd át az órát** a célváros időzónájára!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TimelineJumpFigure
        points={['10:20 (BP)', '13:05 (BP)', '12:05 (LON)']}
        jumps={['+2 óra 45 p (repülés)', '-1 óra (időzóna)']}
        highlightMidnightIndex={-1}
        totalLabel="2 óra 45 perc"
        title="Repülés Budapest (10:20) → London (−1 óra időeltolódás)"
        footer="Előbb add hozzá a repülési időt, majd a végén vond le az 1 óra időeltolódást!"
      />
    ),
    caption: 'Az időeltolódást mindig külön lépésként kezeld az utazási időtől!',
  },
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Időátváltás a mozgásos feladatokban',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mikor váltsd az időt órába, mikor percbe?',
    body: `Ha egy feladatban a sebesség $\\text{km/óra}$ egységben van megadva, az időt **órában** kell behelyettesíteni a számolásba!
- Ha az idő kerek törtrésze az órának ($15, 20, 30, 40, 45$ perc), használd a tört vagy tizedes alakot ($\\frac{1}{4}, \\frac{1}{3}, \\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}$ óra).
- Ha az út vagy sebesség számolásából tizedes óra jön ki (pl. $t = 1{,}6\\text{ óra}$), a válaszadáshoz váltsd vissza órára és percre: $1{,}6\\text{ óra} = 1\\text{ óra } 36\\text{ perc}$!`,
  },

  // ── Összefoglalók ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ────────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány perc $2\\text{ óra } 15\\text{ perc}$?`,
        levels: NEGYEDIK,
        options: ['$125\\text{ perc}$', '$135\\text{ perc}$', '$215\\text{ perc}$'],
        correct: 1,
        feedback: `$2\\text{ óra} = 2 \\cdot 60 = 120\\text{ perc}$, ehhez jön $15\\text{ perc}$: $120 + 15 = \\mathbf{135\\text{ perc}}$.`,
      },
      {
        question: `Egy rajzfilm $16:40$-kor kezdődik és $45\\text{ percig}$ tart. Mikor ér véget?`,
        levels: NEGYEDIK,
        options: ['$17:15$-kor', '$17:25$-kor', '$17:85$-kor'],
        correct: 1,
        feedback: `$16:40$-től $17:00$-ig $20\\text{ perc}$ telik el, a maradék $45 - 20 = 25\\text{ perc}$ pedig $17:00$ után $\\mathbf{17:25}$-re visz.`,
      },
      {
        question: `Hány perc $\\frac{2}{5}\\text{ óra}$?`,
        levels: HATODIK,
        options: ['$20\\text{ perc}$', '$24\\text{ perc}$', '$40\\text{ perc}$'],
        correct: 1,
        feedback: `$1\\text{ óra} = 60\\text{ perc}$. Egyötöde $60 : 5 = 12\\text{ perc}$, kétötöde $2 \\cdot 12 = \\mathbf{24\\text{ perc}}$.`,
      },
      {
        question: `Egy vonat $22:35$-kor indul, és másnap $05:15$-kor érkezik meg. Mennyi ideig tartott az út?`,
        levels: HATODIK,
        options: ['$6\\text{ óra } 40\\text{ perc}$', '$7\\text{ óra } 20\\text{ perc}$', '$7\\text{ óra } 40\\text{ perc}$'],
        correct: 0,
        feedback: `Éjfélig: $23:60 - 22:35 = 1\\text{ óra } 25\\text{ perc}$. Éjfél után: $5\\text{ óra } 15\\text{ perc}$. Összesen: $\\mathbf{6\\text{ óra } 40\\text{ perc}}$.`,
      },
      {
        question: `Hány óra és hány perc $1{,}35\\text{ óra}$?`,
        levels: NYOLCADIK,
        options: ['$1\\text{ óra } 35\\text{ perc}$', '$1\\text{ óra } 21\\text{ perc}$', '$1\\text{ óra } 18\\text{ perc}$'],
        correct: 1,
        feedback: `Az egész $1\\text{ óra}$, a törtrész pedig $0{,}35 \\cdot 60 = 21\\text{ perc}$, tehát $\\mathbf{1\\text{ óra } 21\\text{ perc}}$.`,
      },
      {
        question: `Budapesten $14:00$ óra van, amikor New Yorkban $08:00$ óra ($-6\\text{ óra}$ az eltérés). Ha egy repülő $11:30$-kor indul Budapestről, és $9\\text{ óra } 15\\text{ percet}$ repül, hány óra lesz helyi idő szerint New Yorkban leszálláskor?`,
        levels: NYOLCADIK,
        options: ['$20:45$', '$14:45$', '$02:45$'],
        correct: 1,
        feedback: `Budapesti idő szerint: $11:30 + 9\\text{ óra } 15\\text{ perc} = 20:45$. Ebből vonjuk le a $6\\text{ óra}$ időeltolódást: $\\mathbf{14:45}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön az óra leolvasásos, érkezési idős és menetrendes példákat!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön az éjfélen átnyúló utazásos és átszállásos menetrendes példákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a tizedes idős, időzónás és mozgásos felvételi mintapéldákat!`,
  },
];
