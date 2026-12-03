import type { ExamType, LessonBlock } from '../../../types';
import { AreaMultiplyGrid, CrossCancelDiagram, ReciprocalFlip } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Tört × egész:** csak a **számlálót** szorozzuk (és ha lehet, előbb egyszerűsítünk a nevezővel): $\\frac{3}{8} \\cdot 4 = \\frac{3}{2}$.`,
  `**Tört × tört:** számlálót számlálóval, nevezőt nevezővel — **közös nevező NEM kell!**`,
  `**Keresztben egyszerűsítés:** szorzás előtt bármelyik számláló egyszerűsíthető bármelyik nevezővel.`,
  `**Reciprok:** a számláló és a nevező helycseréje ($\\frac{3}{5} \\leftrightarrow \\frac{5}{3}$, $4 \\leftrightarrow \\frac{1}{4}$). Két reciprok szorzata **1**; a 0-nak nincs reciproka.`,
  `**Osztás:** törtet törttel úgy osztunk, hogy az **osztó reciprokával szorozzuk** ($\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}$).`,
  `**Vegyes számok:** szorzás és osztás előtt **mindig írd át áltörtbe**!`,
];

/**
 * 2.5 Törtek szorzása és osztása – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szorzasOsztasTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Jó hír: a törtek **szorzása és osztása** sokszor egyszerűbb, mint az összeadás, mert itt **nem kell közös nevezőt** keresni! A titok két dologban rejlik: **szorzás előtt egyszerűsíts keresztben**, osztásnál pedig **szorozz az osztó reciprokával**.`,
  },

  // ── 1. Tört szorzása és osztása egész számmal ──────────────
  { type: 'section', title: 'Tört szorzása és osztása egész számmal' },
  {
    type: 'rule',
    title: 'Egész szám = 1 nevezőjű tört',
    body: `- **Szorzás egész számmal:** a **számlálót** szorozzuk az egész számmal (vagy ha a nevező osztható vele, előbb egyszerűsítünk):
$$
\\frac{a}{b} \\cdot k = \\frac{a \\cdot k}{b}
$$
*Szemléltetés:* $\\frac{3}{10} \\cdot 5 = \\frac{3 \\cdot 5}{10} = \\frac{3}{2} = 1\\frac{1}{2}$.
- **Osztás egész számmal:** a **nevezőt** szorozzuk az egész számmal (vagy ha a számláló osztható vele, elosztjuk a számlálót):
$$
\\frac{a}{b} : k = \\frac{a}{b \\cdot k} \\qquad (k \\neq 0)
$$
*Szemléltetés:* $\\frac{4}{5} : 2 = \\frac{2}{5}$, illetve $\\frac{3}{5} : 2 = \\frac{3}{10}$.`,
  },
  {
    type: 'mistake',
    title: 'Mindkét tagot megszorozza az egész számmal',
    wrong: `$\\frac{2}{5} \\cdot 3 = \\frac{6}{15}$`,
    why: `Ha a számlálót ÉS a nevezőt is 3-mal szorzod, az **bővítés**, tehát a tört értéke nem nőtt 3-szorosára, hanem változatlan maradt!`,
    right: `Egész számmal szorzáskor csak a számlálót szorozd: $\\frac{2}{5} \\cdot 3 = \\frac{6}{5} = 1\\frac{1}{5}$.`,
  },

  // ── 2. Két tört szorzása és keresztben egyszerűsítés ───────
  { type: 'section', title: 'Két tört szorzása és keresztben egyszerűsítés' },
  {
    type: 'rule',
    title: 'Számlálót számlálóval, nevezőt nevezővel',
    body: `Két törtet úgy szorzunk össze, hogy a **számlálókat összeszorozzuk**, és a **nevezőket is összeszorozzuk**:

$$
\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}
$$

**Keresztben egyszerűsítés:** szorzás előtt a számláló bármelyik tényezője egyszerűsíthető a nevező bármelyik tényezőjével – így kis számokkal dolgozol, és rögtön legegyszerűbb alakot kapsz!`,
  },
  {
    type: 'figure',
    figure: <AreaMultiplyGrid a={2} b={3} c={3} d={4} captionText="2/3 · 3/4 = 6/12 = 1/2" />,
    caption: 'Területmodell: a 3×4 = 12 egyforma kis négyzetből a 2×3 = 6 négyzet esik az átfedésbe.',
  },
  {
    type: 'figure',
    figure: <CrossCancelDiagram n1={8} d1={15} n2={5} d2={12} n1New={2} d1New={3} n2New={1} d2New={3} resN={2} resD={9} />,
    caption: 'Keresztben egyszerűsítés: 8 és 12 osztható 4-gyel (2 és 3), 5 és 15 osztható 5-tel (1 és 3).',
  },

  // ── 3. A reciprok és a törtek osztása ──────────────────────
  { type: 'section', title: 'A reciprok és a törtek osztása' },
  {
    type: 'definition',
    term: 'Reciprok',
    body: `Két szám egymás **reciproka**, ha a szorzatuk **1**. Egy 0-tól különböző $\\frac{a}{b}$ tört reciproka $\\frac{b}{a}$ (a számláló és a nevező felcserélése). Egész szám reciproka: $5 \\leftrightarrow \\frac{1}{5}$. A **0-nak nincs reciproka**!`,
  },
  {
    type: 'rule',
    title: 'Törtet törttel: szorozz az osztó reciprokával!',
    body: `$$
\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} \\qquad (c \\neq 0)
$$

**Fontos:** mindig a **második** törtet (az osztót) fordítjuk meg, az elsőt soha!`,
  },
  {
    type: 'figure',
    figure: <ReciprocalFlip a={3} b={4} c={9} d={10} />,
    caption: '3/4 : 9/10 = 3/4 · 10/9 = 5/6 (keresztben egyszerűsítve 3-mal és 2-vel).',
  },
  {
    type: 'mistake',
    title: 'Osztás előtt egyszerűsít keresztben',
    wrong: `$\\frac{3}{4} : \\frac{9}{10}$ — „egyszerűsítek 3-mal és 9-cel, majd szorzok!”`,
    why: `Keresztben egyszerűsíteni **csak szorzásnál** szabad! Osztásnál előbb át kell írni szorzássá a reciprokával, és csak utána egyszerűsíteni.`,
    right: `Előbb fordítsd meg az osztót: $\\frac{3}{4} : \\frac{9}{10} = \\frac{3}{4} \\cdot \\frac{10}{9} = \\frac{1 \\cdot 5}{2 \\cdot 3} = \\frac{5}{6}$.`,
  },

  // ── 4. Vegyes számok szorzása és osztása ───────────────────
  { type: 'section', title: 'Vegyes számok szorzása és osztása' },
  {
    type: 'rule',
    title: 'Mindig írd át áltörtbe!',
    body: `Vegyes számok szorzásakor és osztásakor **soha** ne szorozd össze külön az egészeket és külön a törteket! Először írj át minden vegyes számot **áltörtbe**, majd egyszerűsíts és szorozz:

$$
1\\frac{1}{2} \\cdot 2\\frac{2}{3} = \\frac{3}{2} \\cdot \\frac{8}{3} = 4
$$`,
  },
  {
    type: 'mistake',
    title: 'Külön szorozza az egészeket és a törteket',
    wrong: `$1\\frac{1}{2} \\cdot 2\\frac{1}{2} = 2\\frac{1}{4}$`,
    why: `A $1\\frac{1}{2} = 1 + \\frac{1}{2}$ és $2\\frac{1}{2} = 2 + \\frac{1}{2}$ összeg; a keresztbe szorzatok ($1 \\cdot \\frac{1}{2}$ és $2 \\cdot \\frac{1}{2}$) kimaradtak!`,
    right: `Írd át áltörtbe: $\\frac{3}{2} \\cdot \\frac{5}{2} = \\frac{15}{4} = 3\\frac{3}{4}$.`,
  },

  // ── 5. Negatív törtek és műveleti sorrend ──────────────────
  { type: 'section', title: 'Negatív törtek és műveleti sorrend', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Előjelszabály és műveleti sorrend',
    body: `- **Előjelek:** azonos előjelű törtek szorzata/hányadosa **pozitív**, különböző előjelűeké **negatív**. Több tényezőnél számold meg a mínuszjeleket: páros darab → $+$, páratlan darab → $-$.
- **Műveleti sorrend:** először a zárójel, utána a **szorzás és osztás** (balról jobbra), végül az összeadás és kivonás.`,
  },

  // ── 6. Emeletes törtek ─────────────────────────────────────
  { type: 'section', title: 'Emeletes törtek', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A fő törtvonal osztásjel!',
    body: `Az **emeletes tört** fő törtvonala (amelyik az egyenlőségjel magasságában van) egyszerű **osztást** jelent:

$$
\\frac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}
$$

**Lépésrend összetett emeletes törtnél:**
1. Számold ki külön a **fő számlálót** egyetlen törtté!
2. Számold ki külön a **fő nevezőt** egyetlen törtté!
3. Oszd el a kettőt egymással (szorozz a nevező reciprokával)!`,
  },

  // ── 7. Melyik lépés jön előbb? ─────────────────────────────
  { type: 'section', title: 'Melyik lépés jön előbb?' },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Művelet | Mit csinálj először? | Példa |
|---|---|---|
| Vegyes szám szorzása / osztása | Írd át **áltörtbe** | $1\\frac{1}{2} \\cdot \\frac{4}{9} = \\frac{3}{2} \\cdot \\frac{4}{9} = \\frac{2}{3}$ |
| Osztás törttel | Írd át **szorzássá** az osztó reciprokával | $\\frac{3}{4} : \\frac{9}{10} = \\frac{3}{4} \\cdot \\frac{10}{9} = \\frac{5}{6}$ |
| Szorzás törttel | **Egyszerűsíts keresztben**, utána szorozz | $\\frac{8}{15} \\cdot \\frac{5}{12} = \\frac{2}{9}$ |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Helyzet | Legbiztosabb út | Példa |
|---|---|---|
| Több tényező előjelekkel | Előbb az **előjelet** döntsd el, utána egyszerűsíts | $\\left(-\\frac{2}{3}\\right) \\cdot \\left(-\\frac{9}{4}\\right) = +\\frac{3}{2}$ |
| Emeletes tört | Fő számláló és fő nevező külön → osztás | $\\frac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{5}{6}} = \\frac{\\frac{5}{6}}{\\frac{5}{6}} = 1$ |
| Tört és tizedes vegyes szorzása | Tizedes → közönséges tört, majd keresztben egyszerűsítés | $0{,}75 \\cdot \\frac{8}{9} = \\frac{3}{4} \\cdot \\frac{8}{9} = \\frac{2}{3}$ |`,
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
      `**Negatív előjelek:** páros számú mínusz → $+$, páratlan → $-$.`,
      `**Emeletes tört:** a fő törtvonal osztásjel – előbb a fő számlálót és a fő nevezőt számold ki egy-egy törtté!`,
    ],
  },

  // ── Gyors önellenőrzés (4 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Kell-e közös nevező két tört **szorzásához**?`,
        options: ['Igen, mindig kell', 'Nem, számlálót számlálóval és nevezőt nevezővel szorzunk'],
        correct: 1,
        feedback: `Szorzásnál és osztásnál **nem kell** közös nevező – sőt, előtte érdemes keresztben egyszerűsíteni!`,
      },
      {
        question: `Mi a $\\frac{4}{7}$ tört **reciproka**?`,
        options: ['$-\\frac{4}{7}$', '$\\frac{7}{4}$', '$\\frac{3}{7}$'],
        correct: 1,
        feedback: `A reciprok a számláló és a nevező helycseréje: $\\frac{7}{4}$ (mert $\\frac{4}{7} \\cdot \\frac{7}{4} = 1$).`,
      },
      {
        question: `Mennyi $1\\frac{1}{2} \\cdot 2$?`,
        levels: HATODIK,
        options: ['$2\\frac{1}{2}$', '3', '$2\\frac{2}{4}$'],
        correct: 1,
        feedback: `$1\\frac{1}{2} = \\frac{3}{2}$, és $\\frac{3}{2} \\cdot 2 = 3$.`,
      },
      {
        question: `Mennyi $\\frac{\\frac{2}{3}}{\\frac{4}{9}}$?`,
        levels: NYOLCADIK,
        options: ['$\\frac{8}{27}$', '$\\frac{3}{2}$', '$\\frac{2}{3}$'],
        correct: 1,
        feedback: `$\\frac{2}{3} : \\frac{4}{9} = \\frac{2}{3} \\cdot \\frac{9}{4} = \\frac{3}{2}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: egész számmal szorzás, keresztben egyszerűsítés, osztás reciprokával, vegyes számok, emeletes törtek és felvételi mintapéldák.`,
  },
];
