import type { LessonBlock } from '../../../types';

/** 2.9 Negatív törtek, összetett kifejezések – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak). A `basedOn` a Tananyag egy szakaszcíme! */
export const osszetettExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A központi 8. osztályos felvételi **1. (Számolás)** feladatában rendszeresen szerepelnek többműveletes, negatív előjeles, vegyesen közönséges és tizedes törteket tartalmazó kifejezések. Itt a **tiszta lépések**, az **előjelek ellenőrzése** és a **jó alakválasztás** hozzák a biztos pontokat.`,
    typicalTasks: [
      'Számítsd ki: $-1\\frac{1}{2} + \\left(-\\frac{2}{3}\\right)^2 : \\frac{8}{9} - 0{,}25$!',
      'Számítsd ki: $\\frac{1{,}5 - 2\\frac{1}{4}}{-\\frac{3}{8} + 0{,}5}$!',
      'Számítsd ki ügyesen: $-\\frac{5}{9} \\cdot 2{,}7 - \\frac{5}{9} \\cdot 6{,}3$!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Hatvány, szorzás és kivonás előjelekkel',
    difficulty: 1,
    basedOn: 'Negatív törtek, előjelek és hatványok',
    problem: `Számítsd ki legegyszerűbb alakban: $\\left(-\\frac{2}{3}\\right)^2 - \\frac{5}{6} \\cdot \\left(-\\frac{4}{5}\\right)$!`,
    steps: [
      { text: `**1. Hatványozás:** $\\left(-\\frac{2}{3}\\right)^2 = +\\frac{4}{9}$.` },
      { text: `**2. Szorzás:** $-\\frac{5}{6} \\cdot \\left(-\\frac{4}{5}\\right) = +\\frac{2}{3}$ (két mínusz → plusz, 5-ösök kiesnek, 4 és 6 osztható 2-vel).` },
      { text: `**3. Összeadás:** $\\frac{4}{9} + \\frac{2}{3} = \\frac{4 + 6}{9} = \\frac{10}{9} = 1\\frac{1}{9}$.` },
    ],
    answer: `$\\frac{10}{9} = 1\\frac{1}{9}$.`,
  },
  {
    type: 'example',
    title: 'Tizedes vagy közönséges tört? – két példa',
    difficulty: 1,
    basedOn: 'Közönséges tört vagy tizedes tört?',
    problem: `Számítsd ki a könnyebb alakban!
a) $-\\frac{3}{4} + 1{,}45 - \\frac{1}{5}$
b) $-0{,}6 \\cdot \\left(-\\frac{5}{9}\\right) : 1\\frac{1}{3}$`,
    steps: [
      { text: `**a)** Mindegyik szép tizedes tört: $-0{,}75 + 1{,}45 - 0{,}2 = 0{,}7 - 0{,}2 = 0{,}5$ ($= \\frac{1}{2}$).` },
      { text: `**b)** Szorzás/osztás 9-es és 3-as nevezővel → közönséges tört! Két mínusz → pozitív: $\\frac{3}{5} \\cdot \\frac{5}{9} \\cdot \\frac{3}{4} = \\frac{1}{4}$.` },
    ],
    answer: `a) $0{,}5 = \\frac{1}{2}$; b) $\\frac{1}{4}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Egymásba ágyazott zárójelek',
    difficulty: 2,
    basedOn: 'Műveleti sorrend és egymásba ágyazott zárójelek',
    problem: `Számítsd ki: $\\frac{5}{6} - \\left[1\\frac{1}{3} - \\left(\\frac{3}{4} - \\frac{1}{2}\\right) \\cdot 2\\right]$!`,
    steps: [
      { text: `**1. Belső zárójel:** $\\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$.` },
      { text: `**2. Szorzás a szögletes zárójelen belül:** $\\frac{1}{4} \\cdot 2 = \\frac{1}{2}$.` },
      { text: `**3. Szögletes zárójel:** $1\\frac{1}{3} - \\frac{1}{2} = \\frac{4}{3} - \\frac{1}{2} = \\frac{8 - 3}{6} = \\frac{5}{6}$.` },
      { text: `**4. Kivonás:** $\\frac{5}{6} - \\frac{5}{6} = 0$!` },
    ],
    answer: `$0$.`,
  },
  {
    type: 'example',
    title: 'Ügyes kiemelés negatív törtekkel',
    difficulty: 2,
    basedOn: 'Összetett emeletes törtek és kiemelés',
    problem: `Számítsd ki kiemeléssel: $-\\frac{5}{9} \\cdot 2{,}7 - \\frac{5}{9} \\cdot 6{,}3$!`,
    steps: [
      { text: `Emeljük ki a közös $-\\frac{5}{9}$ tényezőt: $-\\frac{5}{9} \\cdot (2{,}7 + 6{,}3)$.` },
      { text: `A zárójelben $2{,}7 + 6{,}3 = 9$, így $-\\frac{5}{9} \\cdot 9 = -5$!` },
    ],
    answer: `$-5$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Összetett emeletes tört tizedessel és negatívval',
    difficulty: 3,
    basedOn: 'Összetett emeletes törtek és kiemelés',
    problem: `Számítsd ki az emeletes tört értékét:
$$
\\frac{1{,}5 - 2\\frac{1}{4}}{-\\frac{3}{8} + 0{,}5}
$$`,
    steps: [
      { text: `**Számláló:** $1{,}5 - 2{,}25 = -0{,}75 = -\\frac{3}{4}$.` },
      { text: `**Nevező:** $-\\frac{3}{8} + \\frac{4}{8} = \\frac{1}{8}$.` },
      { text: `**Osztás:** $\\left(-\\frac{3}{4}\\right) : \\frac{1}{8} = -\\frac{3}{4} \\cdot 8 = -6$.` },
    ],
    answer: `$-6$.`,
  },
  {
    type: 'example',
    title: 'Teljes felvételi számolási lánc',
    difficulty: 3,
    basedOn: 'Műveleti sorrend és egymásba ágyazott zárójelek',
    problem: `Számítsd ki: $-1\\frac{1}{2} + \\left(-\\frac{2}{3}\\right)^2 : \\frac{8}{9} - 0{,}25$!`,
    steps: [
      { text: `**1. Hatványozás:** $\\left(-\\frac{2}{3}\\right)^2 = \\frac{4}{9}$.` },
      { text: `**2. Osztás:** $\\frac{4}{9} : \\frac{8}{9} = \\frac{4}{9} \\cdot \\frac{9}{8} = \\frac{1}{2} = 0{,}5$.` },
      { text: `**3. Összeadás és kivonás (tizedesben tiszta):** $-1{,}5 + 0{,}5 - 0{,}25 = -1 - 0{,}25 = -1{,}25$ ($= -1\\frac{1}{4}$).` },
    ],
    answer: `$-1{,}25 = -1\\frac{1}{4}$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Szorzás helyett előbb kivon vagy összead',
    wrong: `$\\frac{3}{4} - \\frac{1}{4} \\cdot \\frac{2}{5} = \\frac{2}{4} \\cdot \\frac{2}{5} = \\frac{1}{5}$`,
    why: `A szorzás erősebb a kivonásnál, nem szabad előre összevonni $\\frac{3}{4} - \\frac{1}{4}$-et!`,
    right: `$\\frac{3}{4} - \\frac{1}{10} = \\frac{15 - 2}{20} = \\frac{13}{20}$.`,
  },
  {
    type: 'tip',
    title: 'Tagold függőlegesen a hosszú kifejezéseket!',
    body: `A felvételin ne próbálj mindent fejben egy sorban kiszámolni: írd le az alá-fölé lépéseket, és minden lépésnél külön ellenőrizd a **mínuszjelek számát**!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: '8. osztályos felvételi számolási blokk',
    points: 6,
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\left(\\frac{1}{3} - 0{,}5\\right) : \\left(-\\frac{5}{6}\\right)$
b) $-\\left(\\frac{1}{2}\\right)^2 + \\left(-\\frac{1}{2}\\right)^3 \\cdot 4$
c) $\\frac{\\frac{2}{3} - 1{,}2}{\\frac{4}{5} - \\frac{2}{3}}$`,
    steps: [
      { text: `**a)** Zárójelben $\\frac{2}{6} - \\frac{3}{6} = -\\frac{1}{6}$. Osztás: $\\left(-\\frac{1}{6}\\right) : \\left(-\\frac{5}{6}\\right) = +\\frac{1}{5}$ ($= 0{,}2$).` },
      { text: `**b)** $-\\frac{1}{4} + \\left(-\\frac{1}{8}\\right) \\cdot 4 = -\\frac{1}{4} - \\frac{1}{2} = -\\frac{3}{4}$ ($= -0{,}75$).` },
      { text: `**c)** Számláló: $\\frac{2}{3} - \\frac{6}{5} = \\frac{10 - 18}{15} = -\\frac{8}{15}$. Nevező: $\\frac{12 - 10}{15} = \\frac{2}{15}$. Hányadosuk: $\\left(-\\frac{8}{15}\\right) : \\frac{2}{15} = -4$!` },
    ],
    answer: `a) $\\frac{1}{5} = 0{,}2$; b) $-\\frac{3}{4} = -0{,}75$; c) $-4$.`,
    scoring: [`a) 2 pont.`, `b) 2 pont.`, `c) 2 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
