import type { ExamType, LessonBlock } from '../../../types';
import { ClockQuarters } from '../figures';
import { PartWholeBar, RemainderCascade } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egy mennyiség törtrésze:** oszd el a nevezővel (1 rész), majd szorozd meg a számlálóval – vagy szorozd meg a törttel ($24 \\cdot \\frac{3}{4} = 18$).`,
  `**Visszafelé a részből az egész:** oszd el a számlálóval (1 rész), majd szorozd meg a nevezővel – vagy oszd el a törttel ($18 : \\frac{3}{4} = 24$).`,
  `**A maradék törtrésze:** a második tört a **maradékra** vonatkozik, nem az egészre! Mindig számold ki, mi maradt, és rajzolj szakaszos ábrát!`,
  `**Mértékegységek:** $\\frac{1}{4}$ óra $= 15$ perc, $\\frac{3}{4}$ óra $= 45$ perc, $\\frac{1}{4}\\text{ kg} = 250\\text{ g}$, $\\frac{1}{2}\\text{ l} = 5\\text{ dl}$.`,
];

/**
 * 2.6 Törtrész és visszakövetkeztetés az egészre – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const tortreszTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Mennyi 24 forint háromnegyede? Hány perc egy negyed óra, és hány centiméter fél méter? Ebben a leckében megtanulod, hogyan számold ki bármilyen mennyiség **törtrészét**, hogyan használd a felet, a negyedet és a háromnegyedet a hétköznapi mértékegységeknél, és hogyan találd meg az **egészet**, ha csak egy részét ismered.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A **törtrészes szöveges feladatok** a felvételi legfontosabb visszatérő típusai közé tartoznak. Két alapkérdést kell biztosan megkülönböztetned: **az egészből keresed a részt** (szorzás), vagy **a részből következtetsz vissza az egészre** (osztás)? És ha „a maradék” törtrészéről van szó, a szakaszos ábra azonnal megment a csapdától.`,
  },

  // ── 1. Egy mennyiség törtrésze ─────────────────────────────
  { type: 'section', title: 'Egy mennyiség törtrésze' },
  {
    type: 'rule',
    title: 'Előbb 1 rész, aztán ahány részt keresünk!',
    body: `Ha egy egész mennyiség $\\frac{a}{b}$ részét keressük:
1. **Oszd el a nevezővel ($b$):** megkapod, mennyi **1 rész** ($\\frac{1}{b}$).
2. **Szorozd meg a számlálóval ($a$):** megkapod a keresett $\\frac{a}{b}$ részt!

*Szemléltetés:* mennyi **24-nek a $\\frac{3}{4}$ része**?
- 1 negyed: $24 : 4 = 6$
- 3 negyed: $6 \\cdot 3 = 18$.`,
  },
  {
    type: 'figure',
    figure: <PartWholeBar parts={4} filled={3} wholeLabel="Egész: 24" partLabel="3/4 része = 18" cellText="6" />,
    caption: 'A 24-et 4 egyenlő részre osztjuk (6-6-6-6), ebből 3 részt veszünk: 18.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Törtszámolással ugyanez egyetlen szorzás: **egy szám $\\frac{a}{b}$ része $= \\text{szám} \\cdot \\frac{a}{b}$** (például $24 \\cdot \\frac{3}{4} = 6 \\cdot 3 = 18$).`,
  },

  // ── 2. Fél, negyed, háromnegyed a hétköznapokban ───────────
  { type: 'section', title: 'Fél, negyed, háromnegyed a hétköznapokban' },
  {
    type: 'text',
    body: `A mindennapi mértékegységek átváltásánál nagyon gyakran szerepel a fél ($\\frac{1}{2}$), a negyed ($\\frac{1}{4}$), a háromnegyed ($\\frac{3}{4}$) és a másfél ($1\\frac{1}{2}$):

| Mértékegység | 1 egész | $\\frac{1}{4}$ (negyed) | $\\frac{1}{2}$ (fél) | $\\frac{3}{4}$ (háromnegyed) |
|---|---|---|---|---|
| **óra → perc** | 60 perc | 15 perc | 30 perc | 45 perc |
| **méter → cm** | 100 cm | 25 cm | 50 cm | 75 cm |
| **kg → gramm** | 1000 g | 250 g | 500 g | 750 g |
| **liter → dl** | 10 dl | 2,5 dl | 5 dl | 7,5 dl |`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <ClockQuarters
        items={[
          { quarters: 1, label: '1/4 óra = 15 perc' },
          { quarters: 2, label: '1/2 óra = 30 perc' },
          { quarters: 3, label: '3/4 óra = 45 perc' },
        ]}
      />
    ),
    caption: 'Az óralapon 1 negyed = 15 perc, fél óra = 30 perc, háromnegyed óra = 45 perc.',
  },

  // ── 3. Visszafelé: a részből az egész ──────────────────────
  { type: 'section', title: 'Visszafelé: a részből az egész' },
  {
    type: 'rule',
    title: 'Oszd el a számlálóval, szorozd a nevezővel!',
    body: `Ha **nem az egészet** ismered, hanem csak egy adott törtrészét (pl. „egy szám $\\frac{3}{5}$ része 24”):
1. **Oszd el a számlálóval ($3$):** megkapod, mennyi **1 rész** ($24 : 3 = 8$).
2. **Szorozd meg a nevezővel ($5$):** megkapod az **egészet** ($8 \\cdot 5 = 40$)!`,
  },
  {
    type: 'figure',
    figure: <PartWholeBar parts={5} filled={3} wholeLabel="Egész = ?" partLabel="3/5 része = 24" cellText="8" />,
    caption: '3 egyforma rész együtt 24, így 1 rész 24 : 3 = 8, az egész (5 rész) pedig 5 · 8 = 40.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Törtszámolással ez **osztás a törttel**: $24 : \\frac{3}{5} = 24 \\cdot \\frac{5}{3} = 40$. Ellenőrizd mindig: 40-nek a $\\frac{3}{5}$ része valóban 24!`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri az oda- és a visszafelé irányt',
    wrong: `„Egy szám $\\frac{3}{4}$ része 18. A szám: $18 : 4 \\cdot 3$.”`,
    why: `A 18 **már a 3 negyed**, nem az egész! A keresett egész számnak **nagyobbnak** kell lennie 18-nál.`,
    right: `18-at a **3-mal** oszd el (1 negyed = 6), majd szorozd 4-gyel: az egész **24**.`,
  },

  // ── 4. A maradék törtrésze ─────────────────────────────────
  { type: 'section', title: 'A maradék törtrésze', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Figyeld, MIHEZ viszonyít a második tört!',
    body: `A felvételi kedvenc csapdája a két mondat közti különbség:
- *„Első nap elköltöttem a pénzem $\\frac{1}{3}$-át, másnap **a teljes pénzem** $\\frac{1}{2}$-ét.”* → Mindkettő az egészhez tartozik: együtt $\\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$, maradt $\\frac{1}{6}$.
- *„Első nap elköltöttem a pénzem $\\frac{1}{3}$-át, másnap **a maradék** $\\frac{1}{2}$-ét.”* → Az 1. nap után maradt $\\frac{2}{3}$. Ennek a fele $\\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{3}$, tehát a végén még **$\\frac{1}{3}$** maradt!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <RemainderCascade parts1={3} used1={1} parts2={2} used2={1} label1="1. nap (1/3)" label2="maradék (2/3)" finalLabel="maradt: 1/3" />,
    caption: 'A maradék (2/3) felét költöttük el a 2. napon: az a teljes pénz 1/3-a, és 1/3 maradt.',
  },

  // ── 5. Többlépéses visszafelé következtetés ────────────────
  { type: 'section', title: 'Többlépéses visszafelé következtetés', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Haladj a végétől visszafelé (vagy írj fel egyenletet)!',
    body: `Ha egy feladatban egymás után többször vesznek el a maradékból (akár még egy konkrét összeget is, pl. „a maradék felét és még 200 Ft-ot”), a **visszafelé következtetés** a leggyorsabb:
1. Írd fel a lépéseket előre nyilakkal.
2. Indulj a **végső maradéktól**, és minden lépést fordíts meg: „$- 200$” helyett „$+ 200$”, „maradt a $\\frac{2}{3}$-a” helyett „$: \\frac{2}{3}$”!`,
  },

  // ── 6. Melyik irányba számolj? ─────────────────────────────
  { type: 'section', title: 'Melyik irányba számolj?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Mit ismersz? | Mit keresel? | Hogyan számolj? |
|---|---|---|
| Az **egészet** (pl. 24) | A **törtrészét** ($\\frac{3}{4}$-ét) | Előbb oszd a nevezővel ($:4$), aztán szorozd a számlálóval ($\\cdot 3$) |
| Egy **törtrészét** ($\\frac{1}{4}$-e = 6) | Az **egészet** | Szorozd meg a nevezővel ($6 \\cdot 4 = 24$) |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Feladattípus | Művelet | Ellenőrzés |
|---|---|---|
| Egészből a rész ($N$-nek a $\\frac{a}{b}$-e) | $N : b \\cdot a$ (azaz $N \\cdot \\frac{a}{b}$) | Valódi törtnél kisebb lesz $N$-nél |
| Részből az egész ($\\frac{a}{b}$-e $= R$) | $R : a \\cdot b$ (azaz $R : \\frac{a}{b}$) | Valódi törtnél nagyobb lesz $R$-nél |
| A maradék törtrésze | Előbb $1 - \\text{első}$, aztán szorzás | Rajzolj 2 soros szalagot! |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Feladattípus | Leggyorsabb stratégia | Példa |
|---|---|---|
| Egészből rész / részből egész | Szorzás a törttel / osztás a törttel | $R : \\frac{3}{5} = R \\cdot \\frac{5}{3}$ |
| A maradék $\\frac{c}{d}$-e | Maradékrész szorzata: $\\left(1 - \\frac{a}{b}\\right) \\cdot \\left(1 - \\frac{c}{d}\\right)$ | $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$ maradt |
| Maradék törtrésze + fix összeg | **Visszafelé következtetés** a végétől | $+200$, majd $: \\frac{2}{3}$ |`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Törtrész kiszámítása:** előbb oszd el a nevezővel (1 rész), aztán szorozd a számlálóval!`,
      `**Visszafelé:** ha a negyede 6, az egész $6 \\cdot 4 = 24$.`,
      `**Óra:** negyed = 15 perc, fél = 30 perc, háromnegyed = 45 perc.`,
      `**Méter, kg, liter:** fél m = 50 cm, negyed kg = 250 g, fél liter = 5 dl.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_HATODIK,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_HATODIK,
      `**Több lépésben a maradék:** ha előbb elköltöd a $\\frac{1}{3}$-át, majd a maradék $\\frac{1}{4}$-ét, a végén $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$ marad.`,
      `**Visszafelé következtetés:** fix összeggel kombinált feladatnál indulj a végétől és fordítsd meg a műveleteket!`,
    ],
  },

  // ── Gyors önellenőrzés (5 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi 20-nak a $\\frac{3}{4}$ része?`,
        options: ['5', '15', '12'],
        correct: 1,
        feedback: `1 negyed: $20 : 4 = 5$, 3 negyed: $5 \\cdot 3 = 15$.`,
      },
      {
        question: `Hány perc háromnegyed óra?`,
        options: ['15 perc', '30 perc', '45 perc'],
        correct: 2,
        feedback: `1 óra = 60 perc; 1 negyed = 15 perc; 3 negyed = 45 perc.`,
      },
      {
        question: `Egy szalag negyede 7 cm. Hány cm az egész szalag?`,
        levels: NEGYEDIK,
        options: ['14 cm', '28 cm', '21 cm'],
        correct: 1,
        feedback: `Az egész 4 negyedből áll: $7 \\cdot 4 = 28\\text{ cm}$.`,
      },
      {
        question: `Egy szám $\\frac{2}{5}$ része 14. Mi ez a szám?`,
        levels: HATODIK,
        options: ['35', '28', '7'],
        correct: 0,
        feedback: `1 ötöd: $14 : 2 = 7$, az egész (5 ötöd): $7 \\cdot 5 = 35$.`,
      },
      {
        question: `Elköltöttem a pénzem $\\frac{1}{3}$-át, majd a **maradék** felét. A pénzem hányad része maradt meg?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$'],
        correct: 1,
        feedback: `1. lépés után $\\frac{2}{3}$ maradt, ennek a fele $\\frac{1}{3}$: ennyi maradt a végén is.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: törtrész, mértékegységek, visszakövetkeztetés, a maradék törtrésze és felvételi szöveges feladatok.`,
  },
];
