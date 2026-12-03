import type { LessonBlock } from '../../../types';
import { OrderOfOpsLadder, SignRulesGrid } from './figures';

/**
 * 2.9 Negatív törtek, összetett kifejezések – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszetettTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Ez a 2. témakör **záró, felvételi csúcsszintű** leckéje a 8. osztályosoknak. Itt összekötjük mindazt, amit a 2.1–2.8 altémákban tanultál: **negatív törtek**, **hatványok**, **egymásba ágyazott zárójelek**, **emeletes törtek**, valamint a tudatos döntés, hogy mikor érdemes **közönséges törtben**, és mikor **tizedes törtben** számolni.`,
  },

  // ── 1. Negatív törtek és hatványok ─────────────────────────
  { type: 'section', title: 'Negatív törtek, előjelek és hatványok' },
  {
    type: 'rule',
    title: 'Három aranyszabály negatív törtekhez',
    body: `1. **Előjel helye:** $-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$ (számoláskor mindig a számlálóban vagy a tört előtt tartsd, a nevező maradjon pozitív!).
2. **Negatív vegyes szám:** $-2\\frac{3}{4} = -\\left(2 + \\frac{3}{4}\\right) = -\\frac{11}{4}$ — összetett feladatban **mindig írd át áltörtbe**!
3. **Hatványozás zárójellel és anélkül:**
   - $\\left(-\\frac{2}{3}\\right)^2 = +\\frac{4}{9}$ (a mínuszjel is a zárójelben van → páros kitevőn pozitív),
   - $-\\left(\\frac{2}{3}\\right)^2 = -\\frac{4}{9}$ (a mínuszjel a hatványozás **előtt** áll → negatív marad!).`,
  },
  {
    type: 'figure',
    figure: <SignRulesGrid />,
    caption: 'Szorzásnál és osztásnál azonos előjelek pozitívat, különböző előjelek negatívat adnak.',
  },
  {
    type: 'mistake',
    title: 'Összekeveri a (−2/3)² és a −(2/3)² kifejezéseket',
    wrong: `„$-\\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$, mert a négyzet mindig pozitív!”`,
    why: `A négyzetre emelés erősebb az előjelnél: itt csak a $\\frac{2}{3}$-ot emeljük négyzetre, a mínuszjel megmarad előtte.`,
    right: `$\\left(-\\frac{2}{3}\\right)^2 = \\frac{4}{9}$, de $-\\left(\\frac{2}{3}\\right)^2 = -\\frac{4}{9}$.`,
  },

  // ── 2. Műveleti sorrend és egymásba ágyazott zárójelek ─────
  { type: 'section', title: 'Műveleti sorrend és egymásba ágyazott zárójelek' },
  {
    type: 'figure',
    figure: <OrderOfOpsLadder />,
    caption: 'Összetett kifejezéseknél mindig ebben a sorrendben haladj – így nem csúszik el egyetlen művelet sem.',
  },
  {
    type: 'rule',
    title: 'Zárójel előtti mínusz és osztás csapdája',
    body: `- **Zárójel előtt mínusz:** $a - (b - c) = a - b + c$ (bent minden tag előjele megfordul!).
- **Szorzás és osztás egyenrangú:** mindig **balról jobbra** végezd! Pl. $\\frac{3}{4} : \\frac{1}{2} \\cdot \\frac{2}{3} = \\left(\\frac{3}{4} \\cdot 2\\right) \\cdot \\frac{2}{3} = 1$, **nem** $\\frac{3}{4} : \\left(\\frac{1}{2} \\cdot \\frac{2}{3}\\right)$!`,
  },

  // ── 3. Közönséges tört vagy tizedes tört? ──────────────────
  { type: 'section', title: 'Közönséges tört vagy tizedes tört?' },
  {
    type: 'text',
    body: `Mielőtt elkezded a számolást, **3 másodpercig nézd meg a kifejezést**, és válassz egyetlen közös alakot:

| Mit látsz a kifejezésben? | Melyik alakot válaszd? | Példa |
|---|---|---|
| Csak 2, 4, 5, 8, 10, 20, 25 nevezők + összeadás/kivonás | **Tizedes tört** (gyors és tiszta) | $-\\frac{3}{4} + 1{,}35 - \\frac{1}{5} = -0{,}75 + 1{,}35 - 0{,}2 = 0{,}4$ |
| Van benne 3, 6, 7, 9, 11, 12, 15 nevező | **Közönséges tört** (ne kerekíts!) | $0{,}75 \\cdot \\left(-\\frac{4}{9}\\right) = \\frac{3}{4} \\cdot \\left(-\\frac{4}{9}\\right) = -\\frac{1}{3}$ |
| Szorzás/osztás vegyesen törttel és tizedessel | **Közönséges tört** (keresztben egyszerűsödik!) | $1{,}2 : \\frac{9}{5} = \\frac{6}{5} \\cdot \\frac{5}{9} = \\frac{2}{3}$ |`,
  },

  // ── 4. Összetett emeletes törtek és kiemelés ───────────────
  { type: 'section', title: 'Összetett emeletes törtek és kiemelés' },
  {
    type: 'rule',
    title: 'Oszd ketté, vagy bővítsd az egész emeletes törtet!',
    body: `- **1. módszer (klasszikus):** számold ki külön a fő számlálót egyetlen törtté, külön a fő nevezőt egyetlen törtté, majd szorozz a nevező reciprokával.
- **2. módszer (villámtrükk):** szorozd meg a fő számláló és a fő nevező **minden tagját** a kis nevezők közös többszörösével!
  *Szemléltetés:* $\\frac{\\frac{1}{2} - \\frac{1}{3}}{\\frac{1}{4} + \\frac{1}{6}}$ → szorozzunk 12-vel fent és lent: $\\frac{6 - 4}{3 + 2} = \\frac{2}{5}$!
- **Kiemelés:** ha ugyanaz a tört több szorzatban is megjelenik, emeld ki zárójel elé! Pl. $-\\frac{3}{7} \\cdot \\frac{5}{8} - \\frac{3}{7} \\cdot \\frac{3}{8} = -\\frac{3}{7} \\cdot 1 = -\\frac{3}{7}$.`,
  },

  // ── Összefoglaló kártya ────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Műveleti sorrend:** 1. Zárójelek (belülről kifelé), 2. Hatványok, 3. Szorzás/osztás (balról jobbra), 4. Összeadás/kivonás.`,
      `**Előjelcsapdák:** $-2\\frac{3}{4} = -\\frac{11}{4}$; $\\left(-\\frac{2}{3}\\right)^2 = +\\frac{4}{9}$, de $-\\left(\\frac{2}{3}\\right)^2 = -\\frac{4}{9}$.`,
      `**Alakválasztás:** 3, 6, 7, 9, 11 nevezőnél vagy szorzás/osztásnál **közönséges tört**; 2, 4, 5, 8 nevezős összeadásnál gyakran a **tizedes tört** a gyorsabb.`,
      `**Emeletes tört trükk:** szorozd meg fent és lent minden tagot a kis nevezők LKKT-jával!`,
    ],
  },

  // ── Gyors önellenőrzés (4 kérdés) ──────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $-\\left(\\frac{3}{4}\\right)^2$?`,
        options: ['$\\frac{9}{16}$', '$-\\frac{9}{16}$', '$-\\frac{6}{8}$'],
        correct: 1,
        feedback: `Előbb a hatványozás ($\\frac{9}{16}$), a mínuszjel megmarad előtte: $-\\frac{9}{16}$.`,
      },
      {
        question: `Mennyi $\\frac{1}{2} - \\frac{1}{2} \\cdot \\frac{1}{3}$?`,
        options: ['0', '$\\frac{1}{3}$', '$\\frac{1}{6}$'],
        correct: 1,
        feedback: `Előbb a szorzás: $\\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6}$. Utána $\\frac{1}{2} - \\frac{1}{6} = \\frac{2}{6} = \\frac{1}{3}$.`,
      },
      {
        question: `Melyik alakban érdemes kiszámolni: $0{,}75 \\cdot \\left(-\\frac{8}{9}\\right)$?`,
        options: ['Tizedes törtben ($0{,}75 \\cdot (-0{,}89)$)', 'Közönséges törtben ($\\frac{3}{4} \\cdot (-\\frac{8}{9}) = -\\frac{2}{3}$)', 'Egyikben sem'],
        correct: 1,
        feedback: `A $-\\frac{8}{9}$ végtelen szakaszos, közönséges törtben viszont azonnal keresztben egyszerűsödik: $-\\frac{2}{3}$.`,
      },
      {
        question: `Mennyi $\\frac{\\frac{1}{2} - \\frac{1}{3}}{\\frac{1}{4} + \\frac{1}{6}}$?`,
        options: ['$\\frac{1}{5}$', '$\\frac{2}{5}$', '$\\frac{5}{2}$'],
        correct: 1,
        feedback: `12-vel bővítve fent és lent: $\\frac{6 - 4}{3 + 2} = \\frac{2}{5}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott 8. osztályos felvételi mintafeladatok: összetett zárójeles kifejezések, emeletes törtek, kiemelés és helyettesítési értékek.`,
  },
];
