import type { PracticeQuizSet } from '../../../../types';
import {
  AreaHundredGridFigure,
  AreaVolumeLadderFigure,
  VolumeCapacityBridgeFigure,
} from '../figures';

/**
 * 10.3 Terület és térfogat mértékegységei – 8. osztályos kvíz ('9-osztaly').
 */
export const teruletTerfogatMertekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ttm8-e-1',
      question: `Hány négyzetméter ($\\text{m}^2$) pontosan $1$ hektár ($1\\text{ ha}$)?`,
      options: ['$100\\text{ m}^2$', '$1000\\text{ m}^2$', '$10\\,000\\text{ m}^2$', '$100\\,000\\text{ m}^2$'],
      correctAnswer: 2,
      explanation: `Egy hektár egy $100\\text{ m} \\times 100\\text{ m}$-es négyzet területe: $100 \\cdot 100 = \\mathbf{10\\,000\\text{ m}^2}$.`,
      questionTypeBadge: 'Hektár fogalma',
      figure: (
        <AreaVolumeLadderFigure
          mode="area"
          includeHectare={true}
          title="A terület teljes váltószám-létrája"
          maxWidth={480}
        />
      ),
    },
    {
      id: 'ttm8-e-2',
      question: `Hány hektár ($\\text{ha}$) pontosan $1\\text{ km}^2$?`,
      options: ['$10\\text{ ha}$', '$100\\text{ ha}$', '$1000\\text{ ha}$', '$10\\,000\\text{ ha}$'],
      correctAnswer: 1,
      explanation: `A $\\text{km}^2$ és a $\\text{ha}$ szomszédosak a $100$-as létrán, tehát $1\\text{ km}^2 = \\mathbf{100\\text{ ha}}$.`,
      questionTypeBadge: 'Területlétra',
    },
    {
      id: 'ttm8-e-3',
      question: `Hány négyzetméter $3{,}5\\text{ a}$ (ár)?`,
      options: ['$35\\text{ m}^2$', '$350\\text{ m}^2$', '$3500\\text{ m}^2$', '$0{,}35\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ a} = 100\\text{ m}^2$, ezért $3{,}5 \\cdot 100 = \\mathbf{350\\text{ m}^2}$.`,
      questionTypeBadge: 'Ár átváltása',
    },
    {
      id: 'ttm8-e-4',
      question: `Hány $\\text{dm}^2$ pontosan $45\\text{ cm}^2$?`,
      options: ['$0{,}45\\text{ dm}^2$', '$4{,}5\\text{ dm}^2$', '$0{,}045\\text{ dm}^2$', '$4500\\text{ dm}^2$'],
      correctAnswer: 0,
      explanation: `$1\\text{ dm}^2 = 100\\text{ cm}^2$, így $45 : 100 = \\mathbf{0{,}45\\text{ dm}^2}$.`,
      questionTypeBadge: 'Tizedes terület',
      figure: (
        <AreaHundredGridFigure
          sideLabel="1 dm = 10 cm"
          unitLabel="0,01 dm²"
          totalLabel="1 dm² = 100 cm²"
          title="Hány dm² a 45 darab 1 cm²-es kis négyzet?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'ttm8-e-5',
      question: `Hány köbdeciméter ($\\text{dm}^3$) pontosan $1{,}8\\text{ m}^3$?`,
      options: ['$18\\text{ dm}^3$', '$180\\text{ dm}^3$', '$1800\\text{ dm}^3$', '$18\\,000\\text{ dm}^3$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m}^3 = 1000\\text{ dm}^3$, így $1{,}8 \\cdot 1000 = \\mathbf{1800\\text{ dm}^3}$.`,
      questionTypeBadge: 'Tizedes térfogat',
    },
    {
      id: 'ttm8-e-6',
      question: `Hány hektoliter ($\\text{hl}$) víz fér egy $2{,}5\\text{ m}^3$-es tartályba?`,
      options: ['$2{,}5\\text{ hl}$', '$25\\text{ hl}$', '$250\\text{ hl}$', '$2500\\text{ hl}$'],
      correctAnswer: 1,
      explanation: `$2{,}5\\text{ m}^3 = 2500\\text{ dm}^3 = 2500\\text{ liter}$. Mivel $1\\text{ hl} = 100\\text{ l}$, ez $2500 : 100 = \\mathbf{25\\text{ hl}}$.`,
      questionTypeBadge: 'Térfogat és hl',
      figure: (
        <VolumeCapacityBridgeFigure
          cubeLabel="2,5 m³"
          jugLabel="? hl"
          bottomNote="1 m³ = 1000 liter és 1 hl = 100 liter."
          maxWidth={410}
        />
      ),
    },
    {
      id: 'ttm8-e-7',
      question: `Hány $\\text{cm}^3$ térfogatú $0{,}75\\text{ liter}$ ásványvíz?`,
      options: ['$7{,}5\\text{ cm}^3$', '$75\\text{ cm}^3$', '$750\\text{ cm}^3$', '$7500\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `$0{,}75\\text{ liter} = 0{,}75\\text{ dm}^3 = 0{,}75 \\cdot 1000 = \\mathbf{750\\text{ cm}^3}$.`,
      questionTypeBadge: 'Űrtartalom–térfogat',
    },
    {
      id: 'ttm8-e-8',
      question: `Hány hektár $85\\,000\\text{ m}^2$ szántóföld?`,
      options: ['$0{,}85\\text{ ha}$', '$8{,}5\\text{ ha}$', '$85\\text{ ha}$', '$850\\text{ ha}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ ha} = 10\\,000\\text{ m}^2$, így $85\\,000 : 10\\,000 = \\mathbf{8{,}5\\text{ ha}}$.`,
      questionTypeBadge: 'Földterület',
    },
    {
      id: 'ttm8-e-9',
      question: `Tedd igazzá az egyenlőséget: $320\\text{ cm}^3 = \\square\\text{ dm}^3$`,
      options: ['$0{,}032$', '$0{,}32$', '$3{,}2$', '$32$'],
      correctAnswer: 1,
      explanation: `$1\\text{ dm}^3 = 1000\\text{ cm}^3$, így $320 : 1000 = \\mathbf{0{,}32\\text{ dm}^3}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'ttm8-e-10',
      question: `Melyik átváltási egyenlőség **HIBÁS** a négy közül?`,
      options: [
        '$0{,}5\\text{ ha} = 50\\text{ a}$',
        '$2\\text{ dl} = 200\\text{ cm}^3$',
        '$0{,}4\\text{ m}^2 = 400\\text{ cm}^2$',
        '$1{,}2\\text{ dm}^3 = 1200\\text{ ml}$',
      ],
      correctAnswer: 2,
      explanation: `$0{,}4\\text{ m}^2 = 40\\text{ dm}^2 = 4000\\text{ cm}^2$, nem $400\\text{ cm}^2$! Tehát a harmadik állítás hamis.`,
      questionTypeBadge: 'Hibakeresés',
    },
  ],
  medium: [
    {
      id: 'ttm8-m-1',
      question: `Tedd igazzá az egyenlőséget: $0{,}08\\text{ km}^2 - 350\\text{ a} = \\square\\text{ ha}$`,
      options: ['$4{,}5$', '$45$', '$450$', '$7{,}65$'],
      correctAnswer: 0,
      explanation: `$0{,}08\\text{ km}^2 = 8\\text{ ha}$, és $350\\text{ a} = 3{,}5\\text{ ha}$. A különbség: $8 - 3{,}5 = \\mathbf{4{,}5\\text{ ha}}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ttm8-m-2',
      question: `Tedd igazzá az egyenlőséget: $0{,}65\\text{ m}^3 + \\square\\text{ l} = 8{,}2\\text{ hl}$`,
      options: ['$17$', '$170$', '$1700$', '$755$'],
      correctAnswer: 1,
      explanation: `Váltsunk literre: $0{,}65\\text{ m}^3 = 650\\text{ l}$, a jobb oldal $8{,}2\\text{ hl} = 820\\text{ l}$. Így $820 - 650 = \\mathbf{170\\text{ l}}$ hiányzik.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ttm8-m-3',
      question: `Hány négyzetcentiméter $0{,}042\\text{ m}^2$?`,
      options: ['$4{,}2\\text{ cm}^2$', '$42\\text{ cm}^2$', '$420\\text{ cm}^2$', '$4200\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, tehát $0{,}042 \\cdot 10\\,000 = \\mathbf{420\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kétlépéses tizedes',
    },
    {
      id: 'ttm8-m-4',
      question: `Egy gazda $1{,}6\\text{ ha}$ területet szeretne felosztani egyforma, egyenként $400\\text{ m}^2$-es építési telkekre. Hány telket tud kialakítani?`,
      options: ['$4$ telket', '$40$ telket', '$400$ telket', '$160$ telket'],
      correctAnswer: 1,
      explanation: `$1{,}6\\text{ ha} = 16\\,000\\text{ m}^2$. A telkek száma: $16\\,000 : 400 = 160 : 4 = \\mathbf{40}$ telek.`,
      questionTypeBadge: 'Telekosztás',
    },
    {
      id: 'ttm8-m-5',
      question: `Melyik a **legnagyobb** térfogat vagy űrtartalom az alábbiak közül?`,
      options: ['$0{,}15\\text{ m}^3$', '$145\\text{ dm}^3$', '$1{,}6\\text{ hl}$', '$148\\,000\\text{ ml}$'],
      correctAnswer: 2,
      explanation: `Váltsunk literre: $0{,}15\\text{ m}^3 = 150\\text{ l}$; $145\\text{ dm}^3 = 145\\text{ l}$; $1{,}6\\text{ hl} = \\mathbf{160\\text{ l}}$; $148\\,000\\text{ ml} = 148\\text{ l}$. A legnagyobb az $1{,}6\\text{ hl}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'ttm8-m-6',
      question: `Tedd igazzá az egyenlőséget: $4{,}5\\text{ dm}^2 - 125\\text{ cm}^2 = \\square\\text{ mm}^2$`,
      options: ['$325$', '$3250$', '$32\\,500$', '$325\\,000$'],
      correctAnswer: 2,
      explanation: `$4{,}5\\text{ dm}^2 = 450\\text{ cm}^2$. Különbség: $450 - 125 = 325\\text{ cm}^2$. Mivel $1\\text{ cm}^2 = 100\\text{ mm}^2$, ez $\\mathbf{32\\,500\\text{ mm}^2}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ttm8-m-7',
      question: `Hány $\\text{dm}^3$ térfogatú egy olyan edény, amelybe pontosan $35\\text{ dl}$ tej fér?`,
      options: ['$0{,}35\\text{ dm}^3$', '$3{,}5\\text{ dm}^3$', '$35\\text{ dm}^3$', '$350\\text{ dm}^3$'],
      correctAnswer: 1,
      explanation: `$35\\text{ dl} = 3{,}5\\text{ liter} = \\mathbf{3{,}5\\text{ dm}^3}$.`,
      questionTypeBadge: 'dl és dm³',
    },
    {
      id: 'ttm8-m-8',
      question: `Egy $2\\text{ km} \\times 1{,}5\\text{ km}$-es téglalap alakú természetvédelmi terület hány hektár?`,
      options: ['$3\\text{ ha}$', '$30\\text{ ha}$', '$300\\text{ ha}$', '$3000\\text{ ha}$'],
      correctAnswer: 2,
      explanation: `A terület: $2 \\cdot 1{,}5 = 3\\text{ km}^2$. Mivel $1\\text{ km}^2 = 100\\text{ ha}$, ez $3 \\cdot 100 = \\mathbf{300\\text{ ha}}$.`,
      questionTypeBadge: 'Téglalap hektárban',
    },
    {
      id: 'ttm8-m-9',
      question: `Mennyi $1\\text{ m}^3\\; 40\\text{ dm}^3 - 250\\text{ l}$ köbdeciméterben?`,
      options: ['$790\\text{ dm}^3$', '$890\\text{ dm}^3$', '$1150\\text{ dm}^3$', '$150\\text{ dm}^3$'],
      correctAnswer: 0,
      explanation: `$1\\text{ m}^3\\; 40\\text{ dm}^3 = 1040\\text{ dm}^3$, és $250\\text{ l} = 250\\text{ dm}^3$. Így $1040 - 250 = \\mathbf{790\\text{ dm}^3}$.`,
      questionTypeBadge: 'Vegyes térfogat',
    },
    {
      id: 'ttm8-m-10',
      question: `Hány $\\text{cm}^3$ van $0{,}006\\text{ m}^3$-ben?`,
      options: ['$60\\text{ cm}^3$', '$600\\text{ cm}^3$', '$6000\\text{ cm}^3$', '$60\\,000\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$ ($1000 \\cdot 1000$). Így $0{,}006 \\cdot 1\\,000\\,000 = \\mathbf{6000\\text{ cm}^3}$.`,
      questionTypeBadge: 'Kétlépéses térfogat',
    },
  ],
  hard: [
    {
      id: 'ttm8-h-1',
      question: `Tedd igazzá az egyenlőséget: $0{,}024\\text{ ha} + \\square\\text{ dm}^2 = 3{,}2\\text{ a}$`,
      options: ['$800$', '$8000$', '$80\\,000$', '$80$'],
      correctAnswer: 1,
      explanation: `$0{,}024\\text{ ha} = 2{,}4\\text{ a} = 240\\text{ m}^2$. A jobb oldal $3{,}2\\text{ a} = 320\\text{ m}^2$. A hiányzó rész: $320 - 240 = 80\\text{ m}^2 = \\mathbf{8000\\text{ dm}^2}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ttm8-h-2',
      question: `Tedd igazzá az egyenlőséget: $0{,}085\\text{ m}^3 - 450\\text{ cl} = \\square\\text{ dm}^3 + 20{,}5\\text{ l}$`,
      options: ['$6$', '$60$', '$600$', '$80$'],
      correctAnswer: 1,
      explanation: `Váltsunk literre ($=\\text{dm}^3$): $0{,}085\\text{ m}^3 = 85\\text{ l}$, és $450\\text{ cl} = 4{,}5\\text{ l}$, különbségük $80{,}5\\text{ l}$. Ebből kivonva $20{,}5\\text{ l}$-t: $80{,}5 - 20{,}5 = \\mathbf{60\\text{ dm}^3}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ttm8-h-3',
      question: `Egy mezőgazdasági terület $\\frac{3}{8}$ része szántó, amelynek területe $45\\text{ ha}$. Hány négyzetkilométer a **teljes** terület?`,
      options: ['$0{,}12\\text{ km}^2$', '$1{,}2\\text{ km}^2$', '$12\\text{ km}^2$', '$120\\text{ km}^2$'],
      correctAnswer: 1,
      explanation: `Ha $\\frac{3}{8}$ rész $45\\text{ ha}$, akkor $\\frac{1}{8}$ rész $45 : 3 = 15\\text{ ha}$. A teljes terület $8 \\cdot 15 = 120\\text{ ha}$. Mivel $1\\text{ km}^2 = 100\\text{ ha}$, ez $120 : 100 = \\mathbf{1{,}2\\text{ km}^2}$.`,
      questionTypeBadge: 'Tört + km²',
    },
    {
      id: 'ttm8-h-4',
      question: `Egy gyárban $3{,}6\\text{ m}^3$ gyümölcslevet töltenek ki $300\\text{ ml}$-es dobozokba. Hány darab $12$-es gyűjtőkartont tudnak megtölteni velük?`,
      options: ['$100$ kartont', '$1000$ kartont', '$1200$ kartont', '$10\\,000$ kartont'],
      correctAnswer: 1,
      explanation: `$3{,}6\\text{ m}^3 = 3600\\text{ liter} = 3\\,600\\,000\\text{ ml}$. Egy $12$-es kartonban $12 \\cdot 300 = 3600\\text{ ml}$ ($3{,}6\\text{ liter}$) van. A kartonok száma: $3600 : 3{,}6 = \\mathbf{1000}$ karton.`,
      questionTypeBadge: 'Többlépéses csomagolás',
    },
    {
      id: 'ttm8-h-5',
      question: `Egy téglalap alapú szoba területe $24{,}5\\text{ m}^2$. Ha a szoba egyik része egy $3{,}5\\text{ m}^2$-es beépített szekrény alatti sáv, a többi részt pedig $25\\text{ cm} \\times 25\\text{ cm}$-es padlólapokkal burkolják, hány darab padlólapra van szükség?`,
      options: ['$288$ darabra', '$336$ darabra', '$360$ darabra', '$392$ darabra'],
      correctAnswer: 1,
      explanation: `Burkolandó terület: $24{,}5 - 3{,}5 = 21\\text{ m}^2 = 210\\,000\\text{ cm}^2$. Egy padlólap területe: $25 \\cdot 25 = 625\\text{ cm}^2$. Darabszám: $210\\,000 : 625 = \\mathbf{336}$ darab.`,
      questionTypeBadge: 'Burkolás tizedessel',
    },
    {
      id: 'ttm8-h-6',
      question: `Melyik terület- vagy térfogat-egyenlőség **IGAZ** az alábbiak közül?`,
      options: [
        '$0{,}004\\text{ km}^2 = 40\\text{ m}^2$',
        '$1250\\text{ mm}^3 = 1{,}25\\text{ ml}$',
        '$0{,}5\\text{ ha} = 500\\text{ m}^2$',
        '$3{,}2\\text{ m}^3 = 320\\text{ hl}$',
      ],
      correctAnswer: 1,
      explanation: `$1250\\text{ mm}^3 = 1{,}25\\text{ cm}^3 = \\mathbf{1{,}25\\text{ ml}}$ igaz! (A többi helyesen: $0{,}004\\text{ km}^2 = 4000\\text{ m}^2$; $0{,}5\\text{ ha} = 5000\\text{ m}^2$; $3{,}2\\text{ m}^3 = 32\\text{ hl}$.)`,
      questionTypeBadge: 'Csapdák szűrése',
    },
    {
      id: 'ttm8-h-7',
      question: `Egy kerti öntözőcsőből másodpercenként $150\\text{ cm}^3$ víz folyik ki. Hány perc alatt folyik ki pontosan $0{,}27\\text{ m}^3$ víz?`,
      options: ['$20\\text{ perc}$', '$25\\text{ perc}$', '$30\\text{ perc}$', '$35\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `$0{,}27\\text{ m}^3 = 270\\text{ dm}^3 = 270\\,000\\text{ cm}^3$. Másodpercek száma: $270\\,000 : 150 = 1800\\text{ mp}$. Percben: $1800 : 60 = \\mathbf{30\\text{ perc}}$.`,
      questionTypeBadge: 'Idő és köbméter',
    },
    {
      id: 'ttm8-h-8',
      question: `Egy négyzet alakú telek kerülete $600\\text{ m}$. Hány hektár a telek területe?`,
      options: ['$0{,}225\\text{ ha}$', '$2{,}25\\text{ ha}$', '$22{,}5\\text{ ha}$', '$3{,}6\\text{ ha}$'],
      correctAnswer: 1,
      explanation: `A négyzet oldala: $600 : 4 = 150\\text{ m}$. Területe: $150 \\cdot 150 = 22\\,500\\text{ m}^2$. Mivel $1\\text{ ha} = 10\\,000\\text{ m}^2$, ez $\\mathbf{2{,}25\\text{ ha}}$.`,
      questionTypeBadge: 'Kerületből hektár',
    },
    {
      id: 'ttm8-h-9',
      question: `Egy $2\\text{ l}$-es mérőhengerbe beleteszünk egy teljesen elmerülő tömör fémkockát, és a vízszint $1{,}35\\text{ l}$-ről $1{,}862\\text{ l}$-re emelkedik. Hány $\\text{cm}^3$ a fémkocka térfogata?`,
      options: ['$51{,}2\\text{ cm}^3$', '$512\\text{ cm}^3$', '$5120\\text{ cm}^3$', '$488\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A kiszorított víz térfogata: $1{,}862 - 1{,}35 = 0{,}512\\text{ liter} = 0{,}512\\text{ dm}^3 = \\mathbf{512\\text{ cm}^3}$.`,
      questionTypeBadge: 'Kiszorításos térfogat',
    },
    {
      id: 'ttm8-h-10',
      question: `Egy $4{,}8\\text{ ha}$-os erdőben $1$ négyzetméterre átlagosan $2$ darab facsemetét számolnak a fiatalosban, de csak a terület $\\frac{1}{4}$ része fiatalos. Hány facsemete van ebben a fiatalos részben?`,
      options: ['$2400$', '$12\\,000$', '$24\\,000$', '$48\\,000$'],
      correctAnswer: 2,
      explanation: `A fiatalos területe: $4{,}8 : 4 = 1{,}2\\text{ ha} = 12\\,000\\text{ m}^2$. Mivel minden négyzetméterre $2$ facsemete jut, a számuk: $12\\,000 \\cdot 2 = \\mathbf{24\\,000}$.`,
      questionTypeBadge: 'Hektár és sűrűség',
    },
  ],
  cheatSheets: [
    {
      title: 'Terület-mértékegységek (8. osztály)',
      items: [
        'Teljes sorrend ($\\times 100$ / $:100$): $\\text{km}^2 \\leftrightarrow \\text{ha} \\leftrightarrow \\text{a} \\leftrightarrow \\text{m}^2 \\leftrightarrow \\text{dm}^2 \\leftrightarrow \\text{cm}^2 \\leftrightarrow \\text{mm}^2$.',
        '$1\\text{ a} = 100\\text{ m}^2$, $1\\text{ ha} = 100\\text{ a} = 10\\,000\\text{ m}^2$, $1\\text{ km}^2 = 100\\text{ ha} = 1\\,000\\,000\\text{ m}^2$.',
        'Minden szomszédos lépés **2 tizedesjeggyel** tolja el a tizedesvesszőt!',
      ],
    },
    {
      title: 'Térfogat és űrtartalom hídja',
      items: [
        '$1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ l} = 10\\text{ hl}$.',
        '$1\\text{ hl} = 100\\text{ l} = 100\\text{ dm}^3$.',
        '$1\\text{ dl} = 100\\text{ cm}^3$, $1\\text{ cl} = 10\\text{ cm}^3$, $1\\text{ ml} = 1\\text{ cm}^3 = 1000\\text{ mm}^3$.',
      ],
    },
    {
      title: 'Biztos vizsgastratégia',
      items: [
        'Térfogat és űrtartalom keverésekor válts át mindent **literbe ($=\\text{dm}^3$)** vagy **$\\text{cm}^3$-be ($=\\text{ml}$)**!',
        'Területnél, ha két egység $\\text{ha}$ és $\\text{m}^2$ vagy $\\text{a}$, válts át **árba ($\\text{a}$)** vagy **$\\text{m}^2$-be**!',
      ],
    },
  ],
};
