import type { PracticeQuizSet } from '../../../../types';
import {
  CrossGridPuzzle,
  InverseMachineChain,
  NumberPyramid,
  ShapePuzzleCard,
} from '../figures';

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 */
export const hianyzoSzamQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'hsz4-e-1',
      question: `Melyik számot rejti a $\\square$, ha $\\square + 17 = 42$?`,
      options: ['$59$', '$25$', '$35$', '$26$'],
      correctAnswer: 1,
      explanation: `Összeadásnál a hiányzó tagot kivonással kapjuk meg: $\\square = 42 - 17 = 25$. Ellenőrzés: $25 + 17 = 42$.`,
      questionTypeBadge: 'Nyitott mondat',
    },
    {
      id: 'hsz4-e-2',
      question: `Melyik szám kerül a $\\square$ helyére: $6 \\cdot \\square = 54$?`,
      options: ['$8$', '$9$', '$48$', '$324$'],
      correctAnswer: 1,
      explanation: `Szorzásnál a hiányzó tényezőt osztással találjuk meg: $\\square = 54 : 6 = 9$. Ellenőrzés: $6 \\cdot 9 = 54$.`,
      questionTypeBadge: 'Nyitott mondat',
    },
    {
      id: 'hsz4-e-3',
      question: `Melyik számot rejti a $\\square$, ha $65 - \\square = 28$?`,
      options: ['$93$', '$47$', '$37$', '$43$'],
      correctAnswer: 2,
      explanation: `A **kivonandót** keressük (a mínuszjel után áll), ezért kivonunk: $\\square = 65 - 28 = 37$. Ellenőrzés: $65 - 37 = 28$.`,
      questionTypeBadge: 'Kivonás csapdája',
    },
    {
      id: 'hsz4-e-4',
      question: `Mennyi a $\\square$ értéke, ha $\\square : 7 = 8$?`,
      options: ['$56$', '$15$', '$1$', '$49$'],
      correctAnswer: 0,
      explanation: `Az **osztandót** keressük, ezért szorzunk: $\\square = 8 \\cdot 7 = 56$. Ellenőrzés: $56 : 7 = 8$.`,
      questionTypeBadge: 'Nyitott mondat',
    },
    {
      id: 'hsz4-e-5',
      question: `Melyik számot rejti a $\\square$, ha $72 : \\square = 9$?`,
      options: ['$63$', '$81$', '$648$', '$8$'],
      correctAnswer: 3,
      explanation: `Az **osztót** keressük (az osztásjel után áll), ezért osztással számolunk: $\\square = 72 : 9 = 8$. Ellenőrzés: $72 : 8 = 9$.`,
      questionTypeBadge: 'Osztás csapdája',
    },
    {
      id: 'hsz4-e-6',
      question: `Az ábrán látható egyenletekben az azonos alakzatok azonos számot jelölnek. Mennyi a lila háromszög értéke?`,
      options: ['$9$', '$7$', '$16$', '$17$'],
      correctAnswer: 2,
      explanation: `Az 1. sorból két kör $18$, így egy kör $18 : 2 = 9$. A 2. sorból $9 + \\triangle = 25 \\implies \\triangle = 25 - 9 = 16$.`,
      questionTypeBadge: 'Alakzatok értéke',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '18' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '25' },
            { left: [{ kind: 'triangle' }], right: '?' },
          ]}
          title=""
          maxWidth={360}
        />
      ),
    },
    {
      id: 'hsz4-e-7',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **?** helyére?`,
      options: ['$73$', '$27$', '$37$', '$23$'],
      correctAnswer: 1,
      explanation: `$23 + ? = 50 \\implies ? = 50 - 23 = 27$. Ellenőrzés: $23 + 27 = 50$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['50'],
            ['23', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'hsz4-e-8',
      question: `Melyik számot rejti a $\\square$, ha $\\square - 19 = 35$?`,
      options: ['$16$', '$44$', '$54$', '$64$'],
      correctAnswer: 2,
      explanation: `A **kisebbítendőt** keressük (a kivonás előtt áll), ezért összeadunk: $\\square = 35 + 19 = 54$. Ellenőrzés: $54 - 19 = 35$.`,
      questionTypeBadge: 'Nyitott mondat',
    },
    {
      id: 'hsz4-e-9',
      question: `Mennyi a $\\square$ értéke, ha $\\square + \\square + \\square = 36$?`,
      options: ['$12$', '$9$', '$18$', '$108$'],
      correctAnswer: 0,
      explanation: `Három egyforma szám összege $36$, tehát $3 \\cdot \\square = 36 \\implies \\square = 36 : 3 = 12$.`,
      questionTypeBadge: 'Alakzatok értéke',
    },
    {
      id: 'hsz4-e-10',
      question: `Gondoltam egy számra, hozzáadtam $14$-et, és $30$-at kaptam. Melyik számra gondoltam?`,
      options: ['$44$', '$26$', '$14$', '$16$'],
      correctAnswer: 3,
      explanation: `Visszafelé kivonunk: $30 - 14 = 16$. Ellenőrzés: $16 + 14 = 30$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
  ],
  medium: [
    {
      id: 'hsz4-m-1',
      question: `Melyik számot rejti a $\\square$, ha $4 \\cdot \\square + 9 = 45$?`,
      options: ['$13$', '$9$', '$11$', '$8$'],
      correctAnswer: 1,
      explanation: `Először a $+9$-et vesszük le: $4 \\cdot \\square = 45 - 9 = 36$. Utána osztunk $4$-gyel: $\\square = 36 : 4 = 9$. Ellenőrzés: $4 \\cdot 9 + 9 = 45$.`,
      questionTypeBadge: 'Kétlépéses nyitott mondat',
    },
    {
      id: 'hsz4-m-2',
      question: `Melyik számot rejti a $\\square$, ha $(\\square - 7) \\cdot 5 = 35$?`,
      options: ['$0$', '$12$', '$14$', '$28$'],
      correctAnswer: 2,
      explanation: `Először a külső szorzást fordítjuk meg: $\\square - 7 = 35 : 5 = 7$. Innen $\\square = 7 + 7 = 14$. Ellenőrzés: $(14 - 7) \\cdot 5 = 35$.`,
      questionTypeBadge: 'Zárójeles nyitott mondat',
    },
    {
      id: 'hsz4-m-3',
      question: `Kövesd visszafelé az ábrán látható műveleti láncot! Melyik számból indultunk ki?`,
      options: ['$8$', '$6$', '$12$', '$7$'],
      correctAnswer: 0,
      explanation: `Hátulról visszafelé: $20 + 4 = 24$, majd $24 : 3 = 8$. Ellenőrzés elölről: $8 \\cdot 3 - 4 = 24 - 4 = 20$.`,
      questionTypeBadge: 'Műveleti lánc',
      figure: (
        <InverseMachineChain
          startLabel="☐"
          forwardOps={['· 3', '− 4']}
          reverseOps={[': 3', '+ 4']}
          endValue="20"
          hideUnknown={true}
          maxWidth={420}
        />
      ),
    },
    {
      id: 'hsz4-m-4',
      question: `Az ábrán látható alakzatrejtvényben mennyi a zöld négyzet értéke?`,
      options: ['$9$', '$5$', '$10$', '$14$'],
      correctAnswer: 3,
      explanation: `1. sor: $\\bigcirc = 27 : 3 = 9$. 2. sor: $9 \\cdot \\triangle = 45 \\implies \\triangle = 5$. 3. sor: $5 + \\square = 19 \\implies \\square = 14$.`,
      questionTypeBadge: 'Alakzatok értéke',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '27' },
            { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'triangle' }], right: '45' },
            { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '19' },
            { left: [{ kind: 'square' }], right: '?' },
          ]}
          title=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'hsz4-m-5',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$32$', '$17$', '$19$', '$15$'],
      correctAnswer: 1,
      explanation: `A második sor jobb téglája: $60 - 28 = 32$. Innen a jobb alsó tégla: $32 - 15 = 17$. Ellenőrzés: $13 + 15 = 28$, $15 + 17 = 32$, $28 + 32 = 60$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['60'],
            ['28', '?'],
            ['13', '15', '?'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz4-m-6',
      question: `Melyik számot rejti a $\\square$, ha $80 - 3 \\cdot \\square = 44$?`,
      options: ['$12$', '$14$', '$41$', '$18$'],
      correctAnswer: 0,
      explanation: `A $3 \\cdot \\square$ szorzat a kivonandó: $3 \\cdot \\square = 80 - 44 = 36$, tehát $\\square = 36 : 3 = 12$. Ellenőrzés: $80 - 3 \\cdot 12 = 44$.`,
      questionTypeBadge: 'Kivonás csapdája',
    },
    {
      id: 'hsz4-m-7',
      question: `A keresztrejtvény-táblában vízszintesen és függőlegesen is igazak a műveletek. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$36$', '$13$', '$37$', '$29$'],
      correctAnswer: 2,
      explanation: `A felső sor közepén $25 - 16 = 9$, a 2. sor elején $12 - 4 = 8$. A jobb szélső oszlopban $25 + 12 = 37$.`,
      questionTypeBadge: 'Keresztrejtvény-tábla',
      figure: (
        <CrossGridPuzzle
          grid={[
            ['16', '+', '?', '=', '25'],
            ['−', '', '·', '', '+'],
            ['?', '+', '4', '=', '12'],
            ['=', '', '=', '', '='],
            ['8', '', '?', '', '?'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz4-m-8',
      question: `Gondoltam egy számra, elosztottam $4$-gyel, majd hozzáadtam $15$-öt, így $24$-et kaptam. Melyik számra gondoltam?`,
      options: ['$9$', '$32$', '$28$', '$36$'],
      correctAnswer: 3,
      explanation: `Visszafelé: először $24 - 15 = 9$, majd $9 \\cdot 4 = 36$. Ellenőrzés: $36 : 4 + 15 = 9 + 15 = 24$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'hsz4-m-9',
      question: `Melyik számot rejti a $\\square$, ha $90 : (\\square + 4) = 6$?`,
      options: ['$11$', '$15$', '$19$', '$14$'],
      correctAnswer: 0,
      explanation: `A $(\\square + 4)$ az osztó: $\\square + 4 = 90 : 6 = 15$, innen $\\square = 15 - 4 = 11$. Ellenőrzés: $90 : (11 + 4) = 6$.`,
      questionTypeBadge: 'Osztás csapdája',
    },
    {
      id: 'hsz4-m-10',
      question: `Ha $\\bigcirc + \\triangle = 24$ és $\\bigcirc + \\bigcirc = 14$, mennyi a $\\triangle - \\bigcirc$ különbség?`,
      options: ['$17$', '$10$', '$7$', '$3$'],
      correctAnswer: 1,
      explanation: `A második egyenletből $\\bigcirc = 14 : 2 = 7$, így $\\triangle = 24 - 7 = 17$. A kért különbség: $17 - 7 = 10$.`,
      questionTypeBadge: 'Alakzatok értéke',
    },
  ],
  hard: [
    {
      id: 'hsz4-h-1',
      question: `Az ábrán látható számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül az **alsó sor közepére**?`,
      options: ['$8$', '$9$', '$10$', '$18$'],
      correctAnswer: 1,
      explanation: `Az alsó középső szám mindkét középső téglába beleszámít, így a csúcsba kétszer kerül: $44 - (11 + 15) = 18$, ennek a fele $18 : 2 = 9$. Ellenőrzés: $20 + 24 = 44$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['44'],
            ['?', '?'],
            ['11', '?', '15'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz4-h-2',
      question: `Gondoltam egy számra. Hozzáadtam $6$-ot, az összeget megszoroztam $3$-mal, végül kivontam $9$-et, így $36$-ot kaptam. Melyik számra gondoltam?`,
      options: ['$9$', '$15$', '$11$', '$7$'],
      correctAnswer: 0,
      explanation: `Visszafelé: $36 + 9 = 45$, majd $45 : 3 = 15$, végül $15 - 6 = 9$. Ellenőrzés: $(9 + 6) \\cdot 3 - 9 = 45 - 9 = 36$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'hsz4-h-3',
      question: `Tudjuk, hogy $\\bigcirc + \\triangle = 19$, $\\bigcirc + \\square = 15$ és $\\triangle + \\square = 22$. Mennyi a $\\bigcirc$ értéke?`,
      options: ['$9$', '$13$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `Mindhárom egyenletet összeadva minden alakzat kétszer szerepel: $2 \\cdot (\\bigcirc + \\triangle + \\square) = 19 + 15 + 22 = 56$, tehát $\\bigcirc + \\triangle + \\square = 28$. Kivonva a $\\triangle + \\square = 22$ sort: $\\bigcirc = 28 - 22 = 6$.`,
      questionTypeBadge: 'Alakzatrendszer',
    },
    {
      id: 'hsz4-h-4',
      question: `Ha $\\triangle + \\triangle + \\square = 29$ és $\\triangle + \\square = 18$, mennyi a $\\square$ értéke?`,
      options: ['$11$', '$8$', '$9$', '$7$'],
      correctAnswer: 3,
      explanation: `Az első sorban pontosan egy $\\triangle$-gel van több: $\\triangle = 29 - 18 = 11$. Ezután $\\square = 18 - 11 = 7$. Ellenőrzés: $11 + 11 + 7 = 29$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz4-h-5',
      question: `Melyik számot rejti a $\\square$, ha $100 - (5 \\cdot \\square + 10) = 45$?`,
      options: ['$9$', '$11$', '$7$', '$13$'],
      correctAnswer: 0,
      explanation: `A zárójel a kivonandó: $5 \\cdot \\square + 10 = 100 - 45 = 55$. Innen $5 \\cdot \\square = 45$, vagyis $\\square = 9$. Ellenőrzés: $100 - (45 + 10) = 45$.`,
      questionTypeBadge: 'Többlépéses nyitott mondat',
    },
    {
      id: 'hsz4-h-6',
      question: `Az ábrán látható képes egyenletekből számítsd ki a **zöld négyzet és a lila háromszög összegét**!`,
      options: ['$14$', '$15$', '$13$', '$16$'],
      correctAnswer: 1,
      explanation: `1. sor: $\\bigcirc \\cdot \\bigcirc = 36 \\implies \\bigcirc = 6$. 2. sor: $6 + 2\\triangle = 20 \\implies \\triangle = 7$. 3. sor: $7 \\cdot \\square = 56 \\implies \\square = 8$. Összegük: $8 + 7 = 15$.`,
      questionTypeBadge: 'Alakzatok értéke',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '·' }, { kind: 'circle' }], right: '36' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle', opAfter: '+' }, { kind: 'triangle' }], right: '20' },
            { left: [{ kind: 'triangle', opAfter: '·' }, { kind: 'square' }], right: '56' },
          ]}
          title=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'hsz4-h-7',
      question: `Egy $4$ soros összeadós számpiramis alján sorban az $5$; $?$; $8$; $4$ számok állnak. Ha a legfelső csúcs $45$, melyik szám hiányzik az alsó sorból?`,
      options: ['$3$', '$6$', '$4$', '$5$'],
      correctAnswer: 2,
      explanation: `Ha a kérdőjel helyén $4$ áll, akkor a 3. sor: $9; 12; 12$, a 2. sor: $21; 24$, a csúcs pedig $21 + 24 = 45$. (Általánosan: a középső elemek $3$-szor számítanak a csúcsba, $33 + 3 \\cdot ? = 45 \\implies ? = 4$.)`,
      questionTypeBadge: 'Számpiramis',
    },
    {
      id: 'hsz4-h-8',
      question: `Tudjuk, hogy $\\triangle \\cdot \\triangle = 49$ és $\\triangle \\cdot \\bigcirc + \\bigcirc = 48$ (pozitív egész számok). Mennyi a $\\bigcirc$ értéke?`,
      options: ['$7$', '$8$', '$5$', '$6$'],
      correctAnswer: 3,
      explanation: `Az első egyenletből $\\triangle = 7$. Beírva a másodikba: $7 \\cdot \\bigcirc + 1 \\cdot \\bigcirc = 8 \\cdot \\bigcirc = 48 \\implies \\bigcirc = 6$. Ellenőrzés: $7 \\cdot 6 + 6 = 48$.`,
      questionTypeBadge: 'Alakzatok értéke',
    },
    {
      id: 'hsz4-h-9',
      question: `Péter leírt egy számot, elosztotta $5$-tel, majd a kapott számhoz hozzáadta önmagát, és így $28$-at kapott. Melyik volt az eredeti szám?`,
      options: ['$70$', '$65$', '$35$', '$75$'],
      correctAnswer: 0,
      explanation: `Mivel egy szám önmagával összeadva $28$, a felezés előtti érték $28 : 2 = 14$. Visszafelé szorzunk $5$-tel: $14 \\cdot 5 = 70$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'hsz4-h-10',
      question: `Melyik számot rejti a $\\square$, ha $(48 : \\square + 7) \\cdot 3 = 45$?`,
      options: ['$8$', '$6$', '$12$', '$4$'],
      correctAnswer: 1,
      explanation: `Először $: 3$: $48 : \\square + 7 = 15$. Majd $-7$: $48 : \\square = 8$. Végül az osztó: $\\square = 48 : 8 = 6$. Ellenőrzés: $(48 : 6 + 7) \\cdot 3 = 15 \\cdot 3 = 45$.`,
      questionTypeBadge: 'Többlépéses nyitott mondat',
    },
  ],
  cheatSheets: [
    {
      title: 'A négy művelet megfordítása',
      items: [
        'Összeadás (☐ + a = b) → kivonással: ☐ = b − a.',
        'Kivonás elöl (☐ − a = b) → összeadással: ☐ = b + a.',
        'Kivonás hátul (a − ☐ = b) → kivonással: ☐ = a − b!',
        'Szorzás (a · ☐ = b) → osztással: ☐ = b : a. Osztás elöl (☐ : a = b) → ☐ = b · a; osztás hátul (a : ☐ = b) → ☐ = a : b!',
      ],
    },
    {
      title: 'Visszafejtés sorrendje',
      items: [
        'A műveleti sorrendben UTOLJÁRA elvégzett műveletet fordítjuk meg ELSŐKÉNT.',
        'Példa: 4 · ☐ + 9 = 45 → előbb −9 (36), utána :4 (☐ = 9).',
        'Mindig ellenőrizz visszahelyettesítéssel!',
      ],
    },
    {
      title: 'Alakzatok értéke, piramis, táblázat',
      items: [
        'Alakzatrejtvényben kezdd azzal a sorral, ahol csak egyféle alakzat szerepel.',
        'Figyeld a kérdést: sokszor két alakzat összegét vagy különbségét kérik!',
        'Számpiramisnál keress olyan hármast, ahol 3 számból 2 már ismert.',
      ],
    },
  ],
};
