import type { ExamType, LessonBlock } from '../../../types';
import { FractionNumberLine, FractionPies } from '../figures';
import { CompareBars, CrossCompare } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egyenlő nevező:** a **nagyobb számlálójú** tört a nagyobb ($\\frac{5}{8} > \\frac{3}{8}$).`,
  `**Egyenlő számláló:** a **kisebb nevezőjű** tört a nagyobb ($\\frac{3}{5} > \\frac{3}{7}$).`,
  `**Viszonyítás:** először nézd meg a **félhez** ($\\frac{1}{2}$) vagy az **egészhez** ($1$) képest! Kiegészítés az egészre: amelyikből kevesebb hiányzik, az a nagyobb ($\\frac{7}{8} > \\frac{6}{7}$).`,
  `**Általános eset:** hozzuk **közös nevezőre** (vagy közös számlálóra, ha az egyszerűbb), és úgy hasonlítsuk össze.`,
  `**Vegyes számok:** előbb az **egész részeket** hasonlítsd össze; csak ha az egészek egyenlők, nézd a törtrészeket.`,
  `**Számegyenes:** amelyik pont **jobbra** van, az a nagyobb szám.`,
];

/**
 * 2.3 Törtek összehasonlítása és sorba rendezése – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszehasonlitasTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Melyik a több: $\\frac{3}{8}$ vagy $\\frac{5}{8}$ pizza? És melyik a nagyobb szelet: $\\frac{1}{4}$ vagy $\\frac{1}{6}$? Ebben a leckében megtanulod, hogyan hasonlítsd össze biztosan a törteket – akkor is, ha a nevezőjük egyenlő, akkor is, ha a számlálójuk egyenlő, és hogyan segít a **fél** vagy az **egész**.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételin nagyon gyakori a **törtek összehasonlítása** és **sorba rendezése** (gyakran negatív törtekkel vagy tizedes törtekkel keverve). A jó hír: sokszor nem is kell nagy számokkal közös nevezőt keresni, ha ismered a gyors döntési trükköket – a félhez és egészhez viszonyítást, a közös számlálót és a számegyenes képét.`,
  },

  // ── 1. Egyenlő nevezőjű törtek ─────────────────────────────
  { type: 'section', title: 'Egyenlő nevezőjű törtek összehasonlítása' },
  {
    type: 'rule',
    title: 'Egyenlő nevezőnél a nagyobb számláló nyer',
    body: `Ha két pozitív tört **nevezője egyenlő**, akkor ugyanolyan méretű részekből állnak. Ezért az a nagyobb, amelyikben **több rész** van – vagyis amelyiknek a **számlálója nagyobb**.

*Szemléltetés:* $\\frac{3}{8} < \\frac{5}{8}$, mert 5 nyolcad több, mint 3 nyolcad.`,
  },
  {
    type: 'figure',
    figure: (
      <CompareBars
        rows={[
          { parts: 8, filled: 3, label: { n: 3, d: 8 } },
          { parts: 8, filled: 5, label: { n: 5, d: 8 }, altColor: true },
        ]}
      />
    ),
    caption: 'Mindkét szalag 8 egyforma részre van osztva: 5 rész hosszabb, mint 3 rész (5/8 > 3/8).',
  },

  // ── 2. Egyenlő számlálójú törtek és egységtörtek ───────────
  { type: 'section', title: 'Egyenlő számlálójú törtek és egységtörtek' },
  {
    type: 'rule',
    title: 'Egyenlő számlálónál a kisebb nevező nyer!',
    body: `Ha két pozitív tört **számlálója egyenlő**, akkor mindkettőben ugyanannyi szelet van. Minél **kevesebb** részre vágjuk az egészet, annál **nagyobb** egy szelet! Ezért egyenlő számláló esetén a **kisebb nevezőjű** tört a nagyobb.

*Szemléltetés:* $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4} > \\frac{1}{6}$, és ugyanígy $\\frac{3}{5} > \\frac{3}{8}$.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionPies
        r={42}
        pies={[
          { parts: 3, filled: 1, label: { n: 1, d: 3 } },
          { parts: 4, filled: 1, label: { n: 1, d: 4 } },
          { parts: 6, filled: 1, label: { n: 1, d: 6 } },
        ]}
      />
    ),
    caption: 'Egységtörtek: minél nagyobb a nevező, annál apróbb szeletet kapunk (1/3 > 1/4 > 1/6).',
  },
  {
    type: 'mistake',
    title: '„Nagyobb nevező → nagyobb tört”',
    wrong: `„A $\\frac{1}{8}$ nagyobb, mint az $\\frac{1}{5}$, mert 8 nagyobb 5-nél.”`,
    why: `Ha ugyanazt a pizzát 8 szeletre vágjuk, a szeletek **kisebbek** lesznek, mint ha csak 5 szeletre vágnánk!`,
    right: `Egyenlő számlálónál mindig fordított a sorrend: a **kisebb nevező** adja a nagyobb törtet ($\\frac{1}{5} > \\frac{1}{8}$).`,
  },

  // ── 3. Viszonyítás a félhez és az egészhez ─────────────────
  { type: 'section', title: 'Viszonyítás a félhez és az egészhez' },
  {
    type: 'rule',
    title: 'Gyorspróba: kisebb vagy nagyobb a félnél?',
    body: `Sokszor számolás nélkül is eldönthető, melyik tört nagyobb, ha mindkettőt a **félhez ($\\frac{1}{2}$)** hasonlítod:
- Ha a számláló **kisebb** a nevező felénél, a tört kisebb $\\frac{1}{2}$-nél (pl. $\\frac{3}{7}$, mert 7 fele 3 és fél).
- Ha a számláló **nagyobb** a nevező felénél, a tört nagyobb $\\frac{1}{2}$-nél (pl. $\\frac{5}{9}$, mert 9 fele 4 és fél).
- Ezért rögtön látszik: $\\frac{3}{7} < \\frac{1}{2} < \\frac{5}{9}$.`,
  },
  {
    type: 'figure',
    figure: (
      <CompareBars
        rows={[
          { parts: 7, filled: 3, label: { n: 3, d: 7 } },
          { parts: 9, filled: 5, label: { n: 5, d: 9 }, altColor: true },
        ]}
        guideAt={0.5}
        guideLabel="1/2 (fél)"
      />
    ),
    caption: 'A szaggatott fél-vonal azonnal elválasztja a két törtet: 3/7 a féltől balra, 5/9 a féltől jobbra van.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Kiegészítés az egészre (mennyi hiányzik 1-hez?)',
    body: `Ha két valódi tört nagyon közel van az 1-hez (például $\\frac{7}{8}$ és $\\frac{8}{9}$), nézd meg, **mennyi hiányzik** belőlük az egészhez!
- A $\\frac{7}{8}$-ból $\\frac{1}{8}$ hiányzik, a $\\frac{8}{9}$-ből csak $\\frac{1}{9}$.
- Mivel $\\frac{1}{9} < \\frac{1}{8}$, a $\\frac{8}{9}$-ből **kevesebb hiányzik**, tehát $\\frac{8}{9} > \\frac{7}{8}$!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <CompareBars
        rows={[
          { parts: 8, filled: 7, label: { n: 7, d: 8 }, highlightRest: true },
          { parts: 9, filled: 8, label: { n: 8, d: 9 }, highlightRest: true, altColor: true },
        ]}
      />
    ),
    caption: 'A rózsaszín hiányzó darab 8/9-nél kisebb (1/9 < 1/8), ezért 8/9 közelebb van az egészhez, tehát nagyobb.',
  },

  // ── 4. Közös nevező és közös számláló ──────────────────────
  { type: 'section', title: 'Közös nevezőre és közös számlálóra hozás', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Közös nevező (és közös számláló)',
    body: `Ha a gyors trükkök nem döntenek (például mindkét tört nagyobb $\\frac{1}{2}$-nél), a **2.2**-ben tanult **bővítéssel** hozzuk a törteket közös alakra:
- **Közös nevező:** keressünk közös többszöröst a nevezőkre (lehetőleg a legkisebbet, az LKKT-t). Pl. $\\frac{5}{6}$ és $\\frac{7}{9}$ közös nevezője 18: $\\frac{15}{18} > \\frac{14}{18} \\Rightarrow \\frac{5}{6} > \\frac{7}{9}$.
- **Közös számláló:** ha a számlálók kicsik, a nevezők viszont nagyok (pl. $\\frac{2}{13}$ és $\\frac{4}{25}$), gyorsabb a számlálót közösre bővíteni: $\\frac{2}{13} = \\frac{4}{26} < \\frac{4}{25}$!`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Gyors ellenőrzés pozitív törteknél (keresztbe szorzás):** két pozitív törtet ($\\frac{a}{b}$ és $\\frac{c}{d}$) úgy is összevethetsz, hogy összeveted $a \\cdot d$-t és $c \\cdot b$-t – ez valójában a $b \\cdot d$ közös nevező két számlálója.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CrossCompare left={{ n: 5, d: 8 }} right={{ n: 7, d: 11 }} relation="<" showProducts />,
    caption: '5 · 11 = 55 és 7 · 8 = 56. Mivel 55 < 56, ezért 5/8 < 7/11.',
  },

  // ── 5. Vegyes számok és áltörtek ───────────────────────────
  { type: 'section', title: 'Vegyes számok és áltörtek összehasonlítása', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Előbb az egészrész, aztán a törtrész',
    body: `1. **Valódi tört** ($< 1$) mindig kisebb minden **áltörtnél** ($\\ge 1$) és pozitív vegyes számnál.
2. **Két pozitív vegyes számnál** először az **egész részeket** hasonlítsd össze: $3\\frac{1}{9} > 2\\frac{7}{8}$, mert $3 > 2$!
3. Ha az egész részek egyenlők, csak a **törtrészeket** kell összevetni.
4. Ha az egyik áltört, a másik vegyes szám (pl. $\\frac{19}{6}$ és $3\\frac{1}{4}$), írd át az áltörtet vegyes számmá ($3\\frac{1}{6} < 3\\frac{1}{4}$).`,
  },

  // ── 6. Számegyenes és sorba rendezés ───────────────────────
  { type: 'section', title: 'Törtek a számegyenesen és sorba rendezés', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A számegyenesen a számok **balról jobbra növekednek**: amelyik pont jobbra van, az a nagyobb. Ha 3–5 törtet kell **növekvő** ($<$) vagy **csökkenő** ($>$) sorrendbe tenned, először csoportosítsd őket durva sávokba (negatív, $0$ és $\\frac{1}{2}$ között, $\\frac{1}{2}$ és $1$ között, $1$-nél nagyobb), és csak az egy sávba esőket hozd közös nevezőre!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionNumberLine
        from={0}
        to={2}
        ticks={6}
        marks={[
          { value: 1 / 3, label: { n: 1, d: 3 } },
          { value: 5 / 6, label: { n: 5, d: 6 } },
          { value: 7 / 6, label: { n: 1, d: 6, whole: 1 } },
          { value: 5 / 3, label: { n: 5, d: 3 } },
        ]}
      />
    ),
    caption: 'A számegyenesen balról jobbra növekszik a sorrend: 1/3 < 5/6 < 1 1/6 < 5/3.',
  },

  // ── 7. Negatív törtek összehasonlítása ─────────────────────
  { type: 'section', title: 'Negatív törtek összehasonlítása', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Negatív oldalon megfordul a sorrend!',
    body: `A számegyenesen a negatív számok a 0-tól **balra** vannak. Ezért két negatív tört közül az a **nagyobb**, amelyik **közelebb van a 0-hoz** (kisebb az abszolút értéke)!

*Szemléltetés:* mivel $\\frac{3}{4} > \\frac{2}{3}$, a negatív oldalon pontosan fordítva igaz:

$$
-\\frac{3}{4} < -\\frac{2}{3}
$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <FractionNumberLine
        from={-1}
        to={1}
        ticks={12}
        marks={[
          { value: -3 / 4, label: { n: 3, d: 4, neg: true }, highlight: true },
          { value: -2 / 3, label: { n: 2, d: 3, neg: true } },
          { value: 2 / 3, label: { n: 2, d: 3 } },
          { value: 3 / 4, label: { n: 3, d: 4 } },
        ]}
      />
    ),
    caption: 'A 3/4 messzebb van a 0-tól, mint a 2/3, ezért a negatív oldalon −3/4 balrább van, tehát kisebb: −3/4 < −2/3.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Pozitívként hasonlítja össze a negatív törteket',
    wrong: `„Mivel $\\frac{5}{6} > \\frac{3}{4}$, ezért $-\\frac{5}{6} > -\\frac{3}{4}$.”`,
    why: `A negatív előjel tükrözi a számegyenest a 0-ra: ami jobbra volt, balra kerül.`,
    right: `Ha $\\frac{5}{6} > \\frac{3}{4}$, akkor $-\\frac{5}{6} < -\\frac{3}{4}$. Keresztbe szorzásnál a mínuszjelet mindig a **számlálóba** tedd!`,
  },

  // ── 8. Két tört közé eső törtek és tizedes törtek ──────────
  { type: 'section', title: 'Két tört közé eső törtek és tizedes törtek', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két különböző tört között végtelen sok tört van',
    body: `Ha két tört közé keresel törtet (pl. $\\frac{2}{5}$ és $\\frac{3}{5}$ közé), **bővítsd** mindkettőt 2-vel, 3-mal, …:
- 2-vel bővítve: $\\frac{4}{10}$ és $\\frac{6}{10}$ közé esik az $\\frac{5}{10} = \\frac{1}{2}$.
- Ha adott nevezővel (pl. 20) keresed, hány tört esik két szám közé, írd át mindkét határt arra a nevezőre, és számold meg a köztes egész számlálókat!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Tört és tizedes tört összehasonlítása:** írd át a tizedes törtet közönséges törtbe (pl. $0{,}75 = \\frac{3}{4}$, $0{,}6 = \\frac{3}{5}$), vagy oszd el a tört számlálóját a nevezővel tizedes alakra (pl. $\\frac{5}{8} = 0{,}625$, $\\frac{2}{3} = 0{,}666\\dots$). Az átváltást részletesen a **2.8** altéma tárgyalja.`,
  },

  // ── 9. Melyik módszert válaszd? ────────────────────────────
  { type: 'section', title: 'Melyik módszert válaszd?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Mit látsz a két törtben? | Hogyan döntsd el? | Példa |
|---|---|---|
| Egyenlő a **nevező** | A nagyobb számláló a nagyobb | $\\frac{5}{8} > \\frac{3}{8}$ |
| Egyenlő a **számláló** | A **kisebb** nevező a nagyobb! | $\\frac{1}{3} > \\frac{1}{5}$ |
| Egyik kisebb, másik nagyobb a félnél | Hasonlítsd az $\\frac{1}{2}$-hez | $\\frac{2}{5} < \\frac{1}{2} < \\frac{4}{6}$ |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Helyzet | Leggyorsabb módszer | Példa |
|---|---|---|
| Egyenlő nevező / számláló | Közvetlen szabály | $\\frac{4}{7} > \\frac{4}{9}$ |
| Egyik $< \\frac{1}{2}$, másik $> \\frac{1}{2}$ | Viszonyítás $\\frac{1}{2}$-hez | $\\frac{3}{7} < \\frac{5}{8}$ |
| Mindkettő 1-hez közeli | Kiegészítés az egészre | $\\frac{8}{9} > \\frac{7}{8}$ |
| Vegyes számok | Előbb az egészrészeket nézd | $3\\frac{1}{5} > 2\\frac{7}{8}$ |
| Általános eset | Közös nevező (vagy közös számláló) | $\\frac{5}{6} = \\frac{15}{18} > \\frac{14}{18} = \\frac{7}{9}$ |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Helyzet | Legjobb stratégia | Példa |
|---|---|---|
| Két pozitív tört gyors összevetése | $\\frac{1}{2}$-hez / 1-hez viszonyítás, vagy közös nevező / keresztbe szorzás | $\\frac{5}{8} < \\frac{7}{11}$ ($55 < 56$) |
| Negatív törtek | Abszolút értékre fordított sorrend (számegyenes!) | $-\\frac{5}{6} < -\\frac{3}{4}$ |
| Két tört közé eső törtek | Közös nevezőre hozás + szükség esetén bővítés | $\\frac{2}{5} < \\frac{5}{10} < \\frac{3}{5}$ |
| Tört és tizedes tört vegyesen | Közös alakra hozás (tizedes vagy közönséges tört) | $\\frac{5}{8} = 0{,}625 > 0{,}6$ |`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Egyenlő nevezőnél** a nagyobb számlálójú tört a nagyobb ($\\frac{5}{8} > \\frac{3}{8}$).`,
      `**Egyenlő számlálónál** a **kisebb nevezőjű** tört a nagyobb ($\\frac{1}{3} > \\frac{1}{6}$, $\\frac{2}{5} > \\frac{2}{7}$).`,
      `Az **egységtörtek** sorrendje: $\\frac{1}{2} > \\frac{1}{3} > \\frac{1}{4} > \\frac{1}{5} > \\frac{1}{6} > \\frac{1}{8} > \\frac{1}{10}$.`,
      `Gyors segítség a **fél ($\\frac{1}{2}$)**: nézd meg, a számláló kisebb vagy nagyobb-e a nevező felénél!`,
      `Minden valódi tört kisebb 1 egésznél ($\\frac{7}{8} < 1 = \\frac{8}{8}$).`,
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
      `**Negatív törtek:** amelyik közelebb van a 0-hoz, az a nagyobb ($-\\frac{2}{3} > -\\frac{3}{4}$).`,
      `**Két tört között:** végtelen sok tört van; bővítéssel mindig találhatsz köztük újat.`,
      `**Tört és tizedes tört:** hozd mindkettőt tizedes vagy közönséges tört alakra ($0{,}625 = \\frac{5}{8}$).`,
    ],
  },

  // ── Gyors önellenőrzés (5 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik tört nagyobb: $\\frac{3}{7}$ vagy $\\frac{3}{5}$?`,
        options: ['$\\frac{3}{7}$', '$\\frac{3}{5}$', 'Egyenlők'],
        correct: 1,
        feedback: `Egyenlő számláló esetén a **kisebb nevezőjű** tört a nagyobb, mert 5 részre vágva nagyobbak a szeletek: $\\frac{3}{5} > \\frac{3}{7}$.`,
      },
      {
        question: `Melyik tört nagyobb a félnél ($\\frac{1}{2}$)?`,
        options: ['$\\frac{3}{7}$', '$\\frac{4}{9}$', '$\\frac{5}{8}$'],
        correct: 2,
        feedback: `8-nak a fele 4, az 5 pedig nagyobb 4-nél, tehát $\\frac{5}{8} > \\frac{1}{2}$. A másik kettő kisebb $\\frac{1}{2}$-nél.`,
      },
      {
        question: `Melyik egységtört a **legkisebb**?`,
        levels: NEGYEDIK,
        options: ['$\\frac{1}{3}$', '$\\frac{1}{5}$', '$\\frac{1}{9}$', '$\\frac{1}{4}$'],
        correct: 2,
        feedback: `Minél több egyenlő részre osztjuk az egészet, annál kisebb egy rész: a $\\frac{1}{9}$ a legkisebb.`,
      },
      {
        question: `Melyik nagyobb: $\\frac{7}{8}$ vagy $\\frac{8}{9}$?`,
        levels: HATODIK,
        options: ['$\\frac{7}{8}$', '$\\frac{8}{9}$', 'Egyenlők'],
        correct: 1,
        feedback: `A $\\frac{8}{9}$-ből csak $\\frac{1}{9}$ hiányzik az egészhez, míg a $\\frac{7}{8}$-ból $\\frac{1}{8}$. Kevesebb hiányzik, tehát $\\frac{8}{9} > \\frac{7}{8}$.`,
      },
      {
        question: `Melyik reláció igaz?`,
        levels: NYOLCADIK,
        options: ['$-\\frac{3}{4} > -\\frac{2}{3}$', '$-\\frac{3}{4} < -\\frac{2}{3}$', '$-\\frac{3}{4} = -\\frac{2}{3}$'],
        correct: 1,
        feedback: `Mivel $\\frac{3}{4} > \\frac{2}{3}$, a negatív oldalon megfordul a reláció: $-\\frac{3}{4} < -\\frac{2}{3}$ (balrább van a számegyenesen).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: összehasonlítás képpel, közös nevezővel és számlálóval, vegyes számok, negatív törtek, sorba rendezés és felvételi példák.`,
  },
];
