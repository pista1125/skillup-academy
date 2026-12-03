import type { ExamType, LessonBlock } from '../../../types';
import { DecimalPlaceTable } from '../figures';
import { CommaShiftDiagram, DecimalDivShift } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Helyi érték:** a tizedesvessző után **tizedek** ($0{,}1$), **századok** ($0{,}01$), **ezredek** ($0{,}001$). A tizedes tört végére bármennyi 0 írható: $2{,}5 = 2{,}50$.`,
  `**Összehasonlítás:** balról jobbra, helyi értékenként (vagy töltsd fel 0-kkal azonos hosszúságúra: $0{,}40 > 0{,}385$).`,
  `**Összeadás, kivonás:** írd a számokat **vesszőt vessző alá**, a hiányzó helyekre képzelj 0-t!`,
  `**Szorzás / osztás 10-zel, 100-zal, 1000-rel:** szorzáskor **jobbra**, osztáskor **balra** tolódik a tizedesvessző annyi helyiértékkel, ahány 0 van.`,
  `**Szorzás tizedes törttel:** szorozz, mintha egészek lennének, majd a szorzatban legyen **összesen annyi** tizedesjegy, mint a két tényezőben együtt!`,
  `**Osztás tizedes törttel:** szorozd meg **mindkét** számot 10-zel / 100-zal…, hogy az **osztó egész szám** legyen!`,
];

/**
 * 2.7 Tizedes törtek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const tizedesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Pénz, hőmérséklet, stopperóra, bolti mérleg: a **tizedes törtek** a mindennapi számolás és a felvételi 1. feladatának alapjai. Ebben a leckében rendbe tesszük a helyi értékeket, az összehasonlítást, a négy alapműveletet és a **becslést**, amellyel 3 másodperc alatt kiszűrheted a tizedesvessző-hibákat.`,
  },

  // ── 1. Helyi érték és összehasonlítás ──────────────────────
  { type: 'section', title: 'Helyi érték és összehasonlítás' },
  {
    type: 'definition',
    term: 'Tizedes tört',
    body: `A tizedesvessző választja el az **egész részt** a **törtrésztől**. A vesszőtől jobbra sorban a **tizedek** ($\\frac{1}{10}$), **századok** ($\\frac{1}{100}$), **ezredek** ($\\frac{1}{1000}$) következnek. A tört végére írt 0 nem változtatja meg az értéket: $3{,}4 = 3{,}40 = 3{,}400$.`,
  },
  {
    type: 'figure',
    figure: <DecimalPlaceTable numbers={['23,407', '4,50', '0,385']} intCols={2} decCols={3} />,
    caption: 'A tizedesvessző mindig ugyanabba az oszlopba kerül; így helyi értékenként könnyű leolvasni és összehasonlítani.',
  },
  {
    type: 'mistake',
    title: '„Több számjegy → nagyobb szám”',
    wrong: `„$0{,}385 > 0{,}4$, mert $385 > 4$.”`,
    why: `A $0{,}4$-ben **4 tized** van, a $0{,}385$-ben csak **3 tized**! A hosszabb szám nem feltétlenül nagyobb.`,
    right: `Írj a végére 0-kat azonos hosszúságúra: $0{,}400 > 0{,}385$.`,
  },

  // ── 2. Összeadás és kivonás ────────────────────────────────
  { type: 'section', title: 'Összeadás és kivonás' },
  {
    type: 'rule',
    title: 'Vesszőt vessző alá!',
    body: `Összeadáskor és kivonáskor mindig **azonos helyi értékeket** adunk össze vagy vonunk ki: a tizedesvesszők egymás alá kerülnek, a hiányzó tizedesjegyek helyére pedig **0-t** írunk!

*Szemléltetés:* $5 - 1{,}37 = 5{,}00 - 1{,}37 = 3{,}63$.`,
  },

  // ── 3. Szorzás és osztás 10-zel, 100-zal, 1000-rel ─────────
  { type: 'section', title: 'Szorzás és osztás 10-zel, 100-zal, 1000-rel' },
  {
    type: 'rule',
    title: 'Szorzás → jobbra, osztás → balra!',
    body: `- **Szorzás $10, 100, 1000$-rel:** a szám nő, a tizedesvessző **jobbra** tolódik 1, 2, 3 helyiértékkel.
- **Osztás $10, 100, 1000$-rel:** a szám csökken, a tizedesvessző **balra** tolódik 1, 2, 3 helyiértékkel.
- **Fordított trükk ($0{,}1$-del, $0{,}01$-dal):** $0{,}1$-del szorozni ugyanaz, mint **10-zel osztani**; $0{,}1$-del osztani ugyanaz, mint **10-zel szorozni**!`,
  },
  {
    type: 'figure',
    figure: <CommaShiftDiagram fromText="3,45" op="· 100" toText="345" direction="right" steps={2} />,
    caption: '100-zal szorozva a tizedesvessző 2 helyiértékkel jobbra tolódik.',
  },
  {
    type: 'figure',
    figure: <CommaShiftDiagram fromText="42,5" op=": 100" toText="0,425" direction="left" steps={2} />,
    caption: '100-zal osztva 2 helyiértékkel balra tolódik (ha elfogynak a jegyek, 0-t írunk elé).',
  },

  // ── 4. Szorzás tizedes törtekkel ───────────────────────────
  { type: 'section', title: 'Szorzás tizedes törtekkel' },
  {
    type: 'rule',
    title: 'Számold meg együtt a tizedesjegyeket!',
    body: `1. Szorozd össze a két számot, **mintha egészek lennének** (vessző nélkül).
2. Számold össze, hány tizedesjegy van **összesen** a két tényezőben!
3. A szorzat végéről visszaszámolva tegyél ki pontosan ennyi tizedesjegyet!

*Szemléltetés:* $0{,}4 \\cdot 0{,}03$: $4 \\cdot 3 = 12$; összesen $1 + 2 = 3$ tizedesjegy → **$0{,}012$**.`,
  },

  // ── 5. Osztás egész számmal és tizedes törttel ─────────────
  { type: 'section', title: 'Osztás egész számmal és tizedes törttel' },
  {
    type: 'rule',
    title: 'Tedd az osztót egész számmá!',
    body: `- **Osztás egész számmal:** amikor az osztandóban átléped a tizedesvesszőt, a hányadosba is kiteszed a tizedesvesszőt ($7{,}2 : 6 = 1{,}2$).
- **Osztás tizedes törttel:** bővítsd **mindkét** számot $10$-zel, $100$-zal vagy $1000$-rel úgy, hogy az **osztó egész szám** legyen – a hányados közben nem változik!`,
  },
  {
    type: 'figure',
    figure: <DecimalDivShift a="1,44" b="0,12" factor={100} aNew="144" bNew="12" result="12" />,
    caption: 'Mindkét számot 100-zal szorozzuk: az osztó egész szám lesz (12), a hányados változatlan.',
  },
  {
    type: 'mistake',
    title: 'Csak az osztóban tolja el a tizedesvesszőt',
    wrong: `$1{,}2 : 0{,}4 = 1{,}2 : 4 = 0{,}3$`,
    why: `Ha csak az osztót szorzod meg 10-zel, a hányados tizedére csökken!`,
    right: `Mindkét számot szorozd 10-zel: $12 : 4 = 3$.`,
  },

  // ── 6. Becslés és gyors ellenőrzés ─────────────────────────
  { type: 'section', title: 'Becslés és gyors ellenőrzés', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Becsülj egész számokkal a vesszőhely ellenőrzésére!',
    body: `A tizedes törteknél a hibák 90%-a **tízszeres elcsúszás** (rossz helyen lévő tizedesvessző). Kerekítsd fejben mindkét számot az első értelmes jegyre:
- $4{,}92 \\cdot 3{,}05 \\approx 5 \\cdot 3 = 15$ (tehát biztosan nem $1{,}5006$ és nem $150{,}06$!).
- $14{,}8 : 0{,}49 \\approx 15 : 0{,}5 = 30$ (ha $0$ és $1$ közötti számmal osztasz, az eredmény **nő**!).`,
  },

  // ── 7. Összefoglaló döntési táblázat ───────────────────────
  { type: 'section', title: 'Műveletek összefoglalása' },
  {
    type: 'text',
    body: `| Művelet | Kulcsszabály | Példa |
|---|---|---|
| Összeadás / kivonás | Vesszőt vessző alá, hiányzó helyre 0 | $5 - 1{,}37 = 3{,}63$ |
| $\\cdot 10, 100, 1000$ | Vessző jobbra ($: 10, 100, 1000$ → balra) | $0{,}35 \\cdot 100 = 35$ |
| Szorzás | Tizedesjegyek száma **összeadódik** | $0{,}2 \\cdot 0{,}04 = 0{,}008$ |
| Osztás tizedes törttel | Mindkettőt szorozd 10/100-zal → **egész osztó** | $2{,}4 : 0{,}06 = 240 : 6 = 40$ |`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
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
      `**$0{,}1$-del / $0{,}01$-dal:** $a \\cdot 0{,}1 = a : 10$, míg $a : 0{,}1 = a \\cdot 10$ (és $a : 0{,}5 = 2a$, $a : 0{,}25 = 4a$).`,
      `**Becslés:** kerekített számokkal mindig ellenőrizd a tizedesvessző helyét!`,
    ],
  },

  // ── Gyors önellenőrzés (4 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik nagyobb: $0{,}4$ vagy $0{,}39$?`,
        options: ['$0{,}39$', '$0{,}4$', 'Egyenlők'],
        correct: 1,
        feedback: `$0{,}4 = 0{,}40 > 0{,}39$, mert 4 tized több, mint 3 tized.`,
      },
      {
        question: `Mennyi $0{,}2 \\cdot 0{,}3$?`,
        options: ['$0{,}6$', '$0{,}06$', '$0{,}006$'],
        correct: 1,
        feedback: `$2 \\cdot 3 = 6$, és összesen $1 + 1 = 2$ tizedesjegy kell: $0{,}06$.`,
      },
      {
        question: `Mennyi $3{,}6 : 0{,}4$?`,
        levels: HATODIK,
        options: ['$0{,}9$', '9', '90'],
        correct: 1,
        feedback: `Mindkettőt 10-zel szorozva: $36 : 4 = 9$.`,
      },
      {
        question: `Mennyi $12 : 0{,}25$?`,
        levels: NYOLCADIK,
        options: ['3', '48', '30'],
        correct: 1,
        feedback: `$0{,}25 = \\frac{1}{4}$, tehát $12 : \\frac{1}{4} = 12 \\cdot 4 = 48$ (vagy $1200 : 25 = 48$).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: összeadás, kivonás, 10/100-as ugrások, tizedes szorzás és osztás, becslés és felvételi mintapéldák.`,
  },
];
