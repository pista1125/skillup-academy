import type { ExamType, LessonBlock } from '../../../types';
import { ConvertFlow, RepeatingDigits } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Tizedes → közönséges tört:** írd fel 10, 100, 1000 nevezővel (ahány tizedesjegy, annyi 0), majd **egyszerűsíts** ($0{,}35 = \\frac{35}{100} = \\frac{7}{20}$).`,
  `**Közönséges → tizedes tört:** bővíts 10, 100, 1000 nevezőre, **vagy oszd el** a számlálót a nevezővel!`,
  `**Fejből tudandó párok:** $\\frac{1}{2} = 0{,}5$; $\\frac{1}{4} = 0{,}25$; $\\frac{3}{4} = 0{,}75$; $\\frac{1}{5} = 0{,}2$; $\\frac{1}{8} = 0{,}125$.`,
];

/**
 * 2.8 Átváltás, véges és szakaszos tizedes törtek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const atvaltasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Ugyanazt a számot leírhatjuk **közönséges törtként** ($\\frac{3}{4}$) és **tizedes törtként** ($0{,}75$) is. A felvételin gyakran keverik a kettőt egyetlen feladatban – ha rutinból váltasz köztük, mindig a könnyebb alakban számolhatsz!`,
  },

  // ── 1. Tizedes tört → közönséges tört ──────────────────────
  { type: 'section', title: 'Tizedes tört átírása közönséges törtté' },
  {
    type: 'rule',
    title: 'Ahány tizedesjegy, annyi 0 a nevezőben!',
    body: `1. Írd fel a számot tizedesvessző nélkül a számlálóba, a nevezőbe pedig 1-est és **annyi 0-t, ahány tizedesjegy** van (1 jegy → 10, 2 jegy → 100, 3 jegy → 1000).
2. **Egyszerűsíts** legegyszerűbb alakra!

*Szemléltetés:* $0{,}35 = \\frac{35}{100} = \\frac{7}{20}$; $1{,}4 = 1\\frac{4}{10} = 1\\frac{2}{5} = \\frac{7}{5}$.`,
  },
  {
    type: 'figure',
    figure: <ConvertFlow step1="0,35" arrow1="2 jegy" step2="35/100" arrow2=": 5" step3="7/20" />,
    caption: 'Két tizedesjegy → 100-as nevező, majd egyszerűsítés 5-tel.',
  },

  // ── 2. Közönséges tört → tizedes tört ──────────────────────
  { type: 'section', title: 'Közönséges tört átírása tizedes törtté' },
  {
    type: 'rule',
    title: 'Két út: bővítés 10/100/1000-re, vagy osztás!',
    body: `- **1. út (bővítés):** ha a nevező bővíthető 10-re, 100-ra vagy 1000-re ($2 \\cdot 5 = 10$, $4 \\cdot 25 = 100$, $8 \\cdot 125 = 1000$, $20 \\cdot 5 = 100$, $25 \\cdot 4 = 100$), azonnal leolvasható a tizedes tört!
- **2. út (osztás):** a törtvonal osztásjel → **számláló : nevező** (mindig működik!).

| Közönséges tört | $\\frac{1}{2}$ | $\\frac{1}{4}$ | $\\frac{3}{4}$ | $\\frac{1}{5}$ | $\\frac{2}{5}$ | $\\frac{1}{8}$ | $\\frac{3}{8}$ | $\\frac{5}{8}$ | $\\frac{7}{8}$ |
|---|---|---|---|---|---|---|---|---|---|
| **Tizedes tört** | $0{,}5$ | $0{,}25$ | $0{,}75$ | $0{,}2$ | $0{,}4$ | $0{,}125$ | $0{,}375$ | $0{,}625$ | $0{,}875$ |`,
  },
  {
    type: 'figure',
    figure: <ConvertFlow step1="3/8" arrow1="· 125" step2="375/1000" arrow2="3 jegy" step3="0,375" />,
    caption: 'Mivel 8 · 125 = 1000, a nyolcadok 3 tizedesjegyes véges tizedes törtek.',
  },

  // ── 3. Mikor véges és mikor végtelen szakaszos? ────────────
  { type: 'section', title: 'Véges és végtelen szakaszos tizedes törtek', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A 2-es és 5-ös szabály (előbb egyszerűsíts!)',
    body: `Egy **legegyszerűbb alakú** közönséges tört tizedes alakja pontosan akkor **véges**, ha a nevezőjének prímtényezős felbontásában **csak 2-es és/vagy 5-ös** szerepel!
- Ha más prímtényező (3, 7, 11, …) is van a nevezőben, akkor a tizedes alak **végtelen szakaszos**!
- *Figyelem:* előbb mindig egyszerűsíts! Pl. $\\frac{9}{15} = \\frac{3}{5} = 0{,}6$ **véges**, hiába osztható 15 hárommal!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RepeatingDigits prefix="0," period="27" repeats={3} caption="3/11 = 0,272727… — a szakasz (periódus) hossza 2, jelölése: 0,2̇7̇" />,
    caption: 'A végtelen szakaszos tizedes törtben egy számsor (a periódus) a végtelenségig ismétlődik.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyakori végtelen szakaszos törtek:**
- $\\frac{1}{3} = 0{,}\\dot{3} = 0{,}333\\dots$, $\\quad \\frac{2}{3} = 0{,}\\dot{6} = 0{,}666\\dots$
- $\\frac{1}{6} = 0{,}1\\dot{6} = 0{,}1666\\dots$, $\\quad \\frac{5}{6} = 0{,}8\\dot{3} = 0{,}8333\\dots$
- $\\frac{1}{9} = 0{,}\\dot{1}$, $\\quad \\frac{1}{11} = 0{,}\\dot{0}\\dot{9}$, $\\quad \\frac{1}{7} = 0{,}\\dot{1}4285\\dot{7}$ (6 jegyű szakasz!).`,
  },

  // ── 4. Szakaszos tizedes tört → közönséges tört ────────────
  { type: 'section', title: 'Szakaszos tizedes tört átírása közönséges törtté', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tiszta és vegyes szakaszos átírás',
    body: `- **Tiszta szakaszos (a szakasz rögtön a vessző után indul):** annyi 9-es kerül a nevezőbe, ahány jegyű a szakasz!
  - $0{,}\\dot{7} = \\frac{7}{9}$, $\\quad 0{,}\\dot{3}\\dot{6} = \\frac{36}{99} = \\frac{4}{11}$, $\\quad 0{,}\\dot{9} = \\frac{9}{9} = 1$!
- **Vegyes szakaszos ($x$-es módszer):** legyen $x = 0{,}1\\dot{6}$. Ekkor $100x = 16{,}\\dot{6}$ és $10x = 1{,}\\dot{6}$. Kivonva a végtelen farok kiesik: $90x = 15 \\Rightarrow x = \\frac{15}{90} = \\frac{1}{6}$!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Egyszerűsítés nélkül nézi a nevezőt',
    wrong: `„A $\\frac{21}{30}$ végtelen szakaszos, mert a 30 osztható 3-mal.”`,
    why: `A 3-as prímtényező **kiesik** egyszerűsítéskor: $\\frac{21}{30} = \\frac{7}{10} = 0{,}7$!`,
    right: `Mindig **előbb egyszerűsíts legegyszerűbb alakra**, és csak utána nézd a nevező prímtényezőit!`,
  },

  // ── 5. Összefoglaló döntési táblázat ───────────────────────
  { type: 'section', title: 'Mikor melyik alakot válaszd?' },
  {
    type: 'text',
    body: `| Helyzet | Jobb választás | Példa |
|---|---|---|
| A nevező csak 2-esből és 5-ösből áll (2, 4, 5, 8, 10, 20, 25) | Bármelyik (gyakran a tizedes gyors) | $\\frac{3}{4} + 0{,}15 = 0{,}75 + 0{,}15 = 0{,}9$ |
| A nevezőben 3, 6, 7, 9, 11 van (végtelen szakaszos!) | **Közönséges tört** (ne kerekíts!) | $\\frac{1}{3} + 0{,}5 = \\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$ |`,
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
      `**Véges tizedes tört feltétele:** legegyszerűbb alakban a nevező prímtényezői **csak 2 és/vagy 5** lehetnek.`,
      `**Szakaszos → tört:** tiszta szakaszosnál 9-esek ($0{,}\\dot{a} = \\frac{a}{9}$, $0{,}\\dot{a}\\dot{b} = \\frac{ab}{99}$); vegyesnél $x$-es kivonás ($90x = 16 - 1$).`,
      `**$n$-edik tizedesjegy:** oszd el $n$-et a periódus hosszával, a **maradék** megadja a jegyet!`,
    ],
  },

  // ── Gyors önellenőrzés (4 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mi a $0{,}6$ legegyszerűbb közönséges tört alakja?`,
        options: ['$\\frac{6}{10}$', '$\\frac{3}{5}$', '$\\frac{2}{3}$'],
        correct: 1,
        feedback: `$0{,}6 = \\frac{6}{10} = \\frac{3}{5}$.`,
      },
      {
        question: `Mi az $\\frac{5}{8}$ tizedes tört alakja?`,
        options: ['$0{,}58$', '$0{,}625$', '$0{,}75$'],
        correct: 1,
        feedback: `$\\frac{1}{8} = 0{,}125$, így $\\frac{5}{8} = 5 \\cdot 0{,}125 = 0{,}625$.`,
      },
      {
        question: `Melyik tört tizedes alakja **véges**: $\\frac{5}{12}$, $\\frac{9}{15}$, $\\frac{4}{7}$?`,
        levels: NYOLCADIK,
        options: ['$\\frac{5}{12}$', '$\\frac{9}{15}$', '$\\frac{4}{7}$'],
        correct: 1,
        feedback: `$\\frac{9}{15} = \\frac{3}{5} = 0{,}6$ (egyszerűsítés után eltűnik a 3-as a nevezőből!).`,
      },
      {
        question: `Mi a $0{,}\\dot{4}$ közönséges tört alakja?`,
        levels: NYOLCADIK,
        options: ['$\\frac{4}{10}$', '$\\frac{4}{9}$', '$\\frac{4}{99}$'],
        correct: 1,
        feedback: `Egyjegyű tiszta szakasz → 9-es nevező: $\\frac{4}{9}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: átváltás mindkét irányba, véges vagy szakaszos vizsgálat, szakaszos tört átírása és n-edik tizedesjegy.`,
  },
];
