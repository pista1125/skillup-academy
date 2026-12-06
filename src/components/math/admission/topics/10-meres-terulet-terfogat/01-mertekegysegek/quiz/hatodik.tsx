import type { PracticeQuizSet } from '../../../../types';
import {
  BalanceScaleMassFigure,
  MixedUnitSplitFigure,
  RulerAndMeasuringCupFigure,
  UnitLadderFigure,
} from '../figures';

/**
 * 10.1 Hosszúság, tömeg, űrtartalom – 6. osztályos kvíz ('6-osztaly').
 */
export const mertekegysegekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'mert6-e-1',
      question: `Hány kilogramm $3$ tonna?`,
      options: ['$30\\text{ kg}$', '$300\\text{ kg}$', '$3000\\text{ kg}$', '$30\\,000\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `Mivel $1\\text{ t} = 1000\\text{ kg}$, ezért $3\\text{ t} = 3 \\cdot 1000 = \\mathbf{3000\\text{ kg}}$.`,
      questionTypeBadge: 'Tonna átváltása',
      figure: (
        <UnitLadderFigure
          kind="mass"
          gradeLevel="6-8"
          hideFactorIndex={0}
          title="Mekkora a váltószám a t és a kg között?"
          footer="Tonna (t) → kilogramm (kg) → dekagramm (dkg) → gramm (g)."
          maxWidth={450}
        />
      ),
    },
    {
      id: 'mert6-e-2',
      question: `Hány liter $4$ hektoliter?`,
      options: ['$40\\text{ l}$', '$400\\text{ l}$', '$4000\\text{ l}$', '$440\\text{ l}$'],
      correctAnswer: 1,
      explanation: `A hektoliter a liter százszorosa ($1\\text{ hl} = 100\\text{ l}$), így $4\\text{ hl} = \\mathbf{400\\text{ l}}$.`,
      questionTypeBadge: 'Hektoliter átváltása',
    },
    {
      id: 'mert6-e-3',
      question: `Hány centiméter $\\frac{3}{4}\\text{ m}$?`,
      options: ['$25\\text{ cm}$', '$50\\text{ cm}$', '$75\\text{ cm}$', '$80\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m} = 100\\text{ cm}$. Ennek háromnegyede: $(100 : 4) \\cdot 3 = 25 \\cdot 3 = \\mathbf{75\\text{ cm}}$.`,
      questionTypeBadge: 'Törtrész átváltása',
    },
    {
      id: 'mert6-e-4',
      question: `Pótold a hiányzó mérőszámot: $5\\text{ m } 9\\text{ cm} = \\square\\text{ cm}$`,
      options: ['$59\\text{ cm}$', '$509\\text{ cm}$', '$590\\text{ cm}$', '$5009\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$5\\text{ m} = 500\\text{ cm}$, ehhez adunk $9\\text{ cm}$-t: $500 + 9 = \\mathbf{509\\text{ cm}}$.`,
      questionTypeBadge: 'Vegyes hosszúság',
      figure: (
        <MixedUnitSplitFigure
          leftLabel="5 m 9 cm"
          partALabel="5 m = 500 cm"
          partBLabel="9 cm"
          totalLabel="?"
          note="Ügyelj a tízesek helyén álló nullára!"
          title="Mennyi 5 m 9 cm centiméterben?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert6-e-5',
      question: `Hány centiliter $6\\text{ dl}$ gyümölcslé?`,
      options: ['$6\\text{ cl}$', '$60\\text{ cl}$', '$600\\text{ cl}$', '$6000\\text{ cl}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ dl} = 10\\text{ cl}$, ezért $6\\text{ dl} = 6 \\cdot 10 = \\mathbf{60\\text{ cl}}$.`,
      questionTypeBadge: 'Űrtartalom-létra',
    },
    {
      id: 'mert6-e-6',
      question: `Hány dekagramm $\\frac{1}{4}\\text{ kg}$ túró?`,
      options: ['$20\\text{ dkg}$', '$25\\text{ dkg}$', '$40\\text{ dkg}$', '$50\\text{ dkg}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ kg} = 100\\text{ dkg}$, így a negyede: $100 : 4 = \\mathbf{25\\text{ dkg}}$.`,
      questionTypeBadge: 'Törtrész átváltása',
    },
    {
      id: 'mert6-e-7',
      question: `Hány kilogramm $800\\text{ dkg}$?`,
      options: ['$8\\text{ kg}$', '$80\\text{ kg}$', '$8000\\text{ kg}$', '$18\\text{ kg}$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, nagyobb egységbe váltva osztunk $100$-zal: $800 : 100 = \\mathbf{8\\text{ kg}}$.`,
      questionTypeBadge: 'Tömegváltás',
    },
    {
      id: 'mert6-e-8',
      question: `Hány milliméter látható az alábbi vonalzón mért fémlap hossza?`,
      options: ['$54\\text{ mm}$', '$58\\text{ mm}$', '$64\\text{ mm}$', '$48\\text{ mm}$'],
      correctAnswer: 1,
      explanation: `A pálca végpontja az $5\\text{ cm}$ és $6\\text{ cm}$ között, a $6\\text{ cm}$-től $2\\text{ mm}$-rel balra, vagyis $5\\text{ cm } 8\\text{ mm} = \\mathbf{58\\text{ mm}}$-nél áll.`,
      questionTypeBadge: 'Mérés leolvasása',
      figure: (
        <RulerAndMeasuringCupFigure
          mode="ruler"
          objectLengthCm={5.8}
          objectLengthLabel="?"
          title="Milyen hosszú a fémlap milliméterben?"
          footer="1 cm = 10 mm."
          maxWidth={430}
        />
      ),
    },
    {
      id: 'mert6-e-9',
      question: `Hány kilogramm $\\frac{2}{5}\\text{ t}$ szén?`,
      options: ['$200\\text{ kg}$', '$250\\text{ kg}$', '$400\\text{ kg}$', '$500\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ t} = 1000\\text{ kg}$. Az ötöde $200\\text{ kg}$, tehát kétötöde $2 \\cdot 200 = \\mathbf{400\\text{ kg}}$.`,
      questionTypeBadge: 'Tonna törtrésze',
    },
    {
      id: 'mert6-e-10',
      question: `Melyik egyenlőség **IGAZ** az alábbiak közül?`,
      options: [
        '$2\\text{ hl} = 20\\text{ l}$',
        '$3\\text{ t} = 300\\text{ kg}$',
        '$4\\text{ l} = 400\\text{ cl}$',
        '$5\\text{ kg} = 50\\text{ dkg}$',
      ],
      correctAnswer: 2,
      explanation: `$1\\text{ l} = 10\\text{ dl} = 100\\text{ cl}$, ezért $4\\text{ l} = \\mathbf{400\\text{ cl}}$ igaz. (A többi helyesen: $2\\text{ hl} = 200\\text{ l}$, $3\\text{ t} = 3000\\text{ kg}$, $5\\text{ kg} = 500\\text{ dkg}$.)`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  medium: [
    {
      id: 'mert6-m-1',
      question: `Melyik jel kerül a négyzet helyére: $3\\text{ t } 45\\text{ kg} \\;\\square\\; 3450\\text{ kg}$?`,
      options: ['$<$', '$=$', '$>$', 'Nem hasonlítható össze'],
      correctAnswer: 0,
      explanation: `$3\\text{ t } 45\\text{ kg} = 3000 + 45 = 3045\\text{ kg}$. Mivel $3045\\text{ kg} < 3450\\text{ kg}$, a helyes jel: **$<$**.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'mert6-m-2',
      question: `Mennyi $\\frac{3}{4}\\text{ l} + 25\\text{ cl}$ literben?`,
      options: ['$1\\text{ l}$', '$10\\text{ l}$', '$3\\text{ l}$', '$2\\text{ l}$'],
      correctAnswer: 0,
      explanation: `$\\frac{3}{4}\\text{ l} = 75\\text{ cl}$. Ehhez jön $25\\text{ cl}$: $75 + 25 = 100\\text{ cl} = \\mathbf{1\\text{ l}}$.`,
      questionTypeBadge: 'Törtek összeadása',
    },
    {
      id: 'mert6-m-3',
      question: `Pótold a hiányzó mérőszámot: $7\\text{ km } 35\\text{ m} = \\square\\text{ m}$`,
      options: ['$735\\text{ m}$', '$7035\\text{ m}$', '$7350\\text{ m}$', '$70\\,035\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$7\\text{ km} = 7000\\text{ m}$, így $7000 + 35 = \\mathbf{7035\\text{ m}}$.`,
      questionTypeBadge: 'Vegyes hosszúság',
    },
    {
      id: 'mert6-m-4',
      question: `Az alábbi kétkarú mérleg egyensúlyban van. Hány grammos a jobb oldali ismeretlen tömeg?`,
      options: ['$2200\\text{ g}$', '$2250\\text{ g}$', '$2025\\text{ g}$', '$2500\\text{ g}$'],
      correctAnswer: 2,
      explanation: `A bal oldalon $2\\text{ kg } 25\\text{ g} = 2000 + 25 = \\mathbf{2025\\text{ g}}$ van. Mivel a mérleg egyensúlyban van, a jobb oldalon is $2025\\text{ g}$ tömeg található.`,
      questionTypeBadge: 'Mérleges összehasonlítás',
      figure: (
        <BalanceScaleMassFigure
          leftLabel="2 kg 25 g"
          rightLabel="? g"
          tilt="equal"
          title="Egyensúlyban lévő mérleg"
          footer="Váltsd át a bal oldali tömeget grammra!"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert6-m-5',
      question: `Mennyi $2\\text{ hl } 40\\text{ l} - 85\\text{ l}$ literben?`,
      options: ['$155\\text{ l}$', '$165\\text{ l}$', '$115\\text{ l}$', '$205\\text{ l}$'],
      correctAnswer: 0,
      explanation: `$2\\text{ hl } 40\\text{ l} = 200 + 40 = 240\\text{ l}$. Ebből kivonunk $85\\text{ l}$-t: $240 - 85 = \\mathbf{155\\text{ l}}$.`,
      questionTypeBadge: 'Művelet hektoliterrel',
    },
    {
      id: 'mert6-m-6',
      question: `Pótold a hiányzó mérőszámot: $45\\,000\\text{ mm} = \\square\\text{ dm}$`,
      options: ['$45\\text{ dm}$', '$450\\text{ dm}$', '$4500\\text{ dm}$', '$4\\text{ dm}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ dm} = 10\\text{ cm} = 100\\text{ mm}$, osztunk $100$-zal: $45\\,000 : 100 = \\mathbf{450\\text{ dm}}$.`,
      questionTypeBadge: 'Többlépéses átváltás',
    },
    {
      id: 'mert6-m-7',
      question: `Egy hordóban $1\\text{ hl}$ almalé van. Hány darab $\\frac{1}{2}\\text{ literes}$ palackot tudunk vele teljesen megtölteni?`,
      options: ['$50$ palackot', '$100$ palackot', '$200$ palackot', '$400$ palackot'],
      correctAnswer: 2,
      explanation: `$1\\text{ hl} = 100\\text{ l}$. Egy literből $2$ darab félliteres palack telik meg, így $100\\text{ l}$-ből $100 \\cdot 2 = \\mathbf{200}$ palack.`,
      questionTypeBadge: 'Szöveges űrtartalom',
    },
    {
      id: 'mert6-m-8',
      question: `Hány méter $\\frac{3}{5}\\text{ km}$?`,
      options: ['$350\\text{ m}$', '$600\\text{ m}$', '$60\\text{ m}$', '$750\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ km} = 1000\\text{ m}$, egyötöde $200\\text{ m}$, tehát háromötöde $3 \\cdot 200 = \\mathbf{600\\text{ m}}$.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'mert6-m-9',
      question: `Hány gramm $\\frac{3}{8}\\text{ kg}$ mandula?`,
      options: ['$125\\text{ g}$', '$250\\text{ g}$', '$375\\text{ g}$', '$625\\text{ g}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ kg} = 1000\\text{ g}$, ennek nyolcada $1000 : 8 = 125\\text{ g}$. Három nyolcada: $3 \\cdot 125 = \\mathbf{375\\text{ g}}$.`,
      questionTypeBadge: 'Törtrész grammban',
    },
    {
      id: 'mert6-m-10',
      question: `Egy $3\\text{ t}$ teherbírású kisteherautóra felraktak $18$ darab egyforma, egyenként $125\\text{ kg}$-os raklapot. Hány kilogramm terhet bírna még el a jármű a megengedett határig?`,
      options: ['$650\\text{ kg}$-ot', '$750\\text{ kg}$-ot', '$850\\text{ kg}$-ot', '$950\\text{ kg}$-ot'],
      correctAnswer: 1,
      explanation: `A felrakott teher: $18 \\cdot 125 = 2250\\text{ kg}$. A teherbírás $3\\text{ t} = 3000\\text{ kg}$, így még $3000 - 2250 = \\mathbf{750\\text{ kg}}$ rakható rá.`,
      questionTypeBadge: 'Teherbírás-számítás',
    },
  ],
  hard: [
    {
      id: 'mert6-h-1',
      question: `Pótold a hiányzó mérőszámot: $\\frac{4}{5}\\text{ m} + \\square\\text{ mm} = 1\\text{ m } 25\\text{ cm}$`,
      options: ['$45\\text{ mm}$', '$450\\text{ mm}$', '$250\\text{ mm}$', '$650\\text{ mm}$'],
      correctAnswer: 1,
      explanation: `$\\frac{4}{5}\\text{ m} = 800\\text{ mm}$, a jobb oldal $1\\text{ m } 25\\text{ cm} = 125\\text{ cm} = 1250\\text{ mm}$. A különbség: $1250 - 800 = \\mathbf{450\\text{ mm}}$.`,
      questionTypeBadge: 'Hiányzó tag',
    },
    {
      id: 'mert6-h-2',
      question: `Állítsd növekvő sorrendbe az alábbi mennyiségeket! Melyik a **második legnagyobb**?
$A = 2\\text{ hl } 5\\text{ l}$, $\\quad B = 2500\\text{ dl}$, $\\quad C = 1\\text{ hl } 95\\text{ l}$, $\\quad D = 220\\text{ l}$`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 3,
      explanation: `Váltsunk át mindent literre: $C = 195\\text{ l}$, $A = 205\\text{ l}$, $D = 220\\text{ l}$, $B = 250\\text{ l}$. A sorrend $C < A < D < B$, így a **második legnagyobb** a **$D$** ($220\\text{ l}$)!`,
      questionTypeBadge: 'Sorrendbe állítás',
    },
    {
      id: 'mert6-h-3',
      question: `Egy szőlősgazda $3\\text{ hl } 60\\text{ l}$ mustot szűrt le. A must $\\frac{1}{4}$ részét azonnal eladta, a maradékot pedig $15\\text{ dl}$-es üvegekbe töltötte. Hány üveg telt meg?`,
      options: ['$120$ üveg', '$160$ üveg', '$180$ üveg', '$240$ üveg'],
      correctAnswer: 2,
      explanation: `Összes must: $360\\text{ l}$. Az eladott negyed: $360 : 4 = 90\\text{ l}$, így maradt $270\\text{ l} = 2700\\text{ dl}$. Az üvegek száma: $2700 : 15 = \\mathbf{180}$ üveg.`,
      questionTypeBadge: 'Többlépéses szöveges',
    },
    {
      id: 'mert6-h-4',
      question: `Egy $6\\text{ km}$ hosszú futópályán Anna megtette a táv $\\frac{2}{3}$ részét, majd még $450\\text{ m}$-t, végül megállt. Hány méterre van még a céltól?`,
      options: ['$1450\\text{ m}$-re', '$1550\\text{ m}$-re', '$1650\\text{ m}$-re', '$2000\\text{ m}$-re'],
      correctAnswer: 1,
      explanation: `A teljes táv $6000\\text{ m}$. A $\\frac{2}{3}$-a: $(6000 : 3) \\cdot 2 = 4000\\text{ m}$. Összesen megtett $4000 + 450 = 4450\\text{ m}$-t, így a célig még $6000 - 4450 = \\mathbf{1550\\text{ m}}$ van.`,
      questionTypeBadge: 'Szöveges táv',
    },
    {
      id: 'mert6-h-5',
      question: `Pótold a hiányzó mérőszámot: $4\\text{ t} - 1\\text{ t } 350\\text{ kg} = \\square\\text{ dkg}$`,
      options: ['$2650$', '$26\\,500$', '$265\\,000$', '$2\\,650\\,000$'],
      correctAnswer: 2,
      explanation: `$4\\text{ t} - 1\\text{ t } 350\\text{ kg} = 4000\\text{ kg} - 1350\\text{ kg} = 2650\\text{ kg}$. Mivel $1\\text{ kg} = 100\\text{ dkg}$, ezért $2650\\text{ kg} = \\mathbf{265\\,000\\text{ dkg}}$.`,
      questionTypeBadge: 'Többlépéses átváltás',
    },
    {
      id: 'mert6-h-6',
      question: `Egy téglalap alakú telek hosszabbik oldala $42\\text{ m}$, rövidebbik oldala $280\\text{ dm}$. Hány centiméter a telek kerülete?`,
      options: ['$1400\\text{ cm}$', '$14\\,000\\text{ cm}$', '$7000\\text{ cm}$', '$140\\,000\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A rövidebb oldal $280\\text{ dm} = 28\\text{ m}$. A kerület: $2 \\cdot (42 + 28) = 2 \\cdot 70 = 140\\text{ m} = \\mathbf{14\\,000\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület átváltással',
    },
    {
      id: 'mert6-h-7',
      question: `Egy gyógyszertárban $3\\text{ kg } 60\\text{ dkg}$ gyógyteából készítenek egyforma, $45\\text{ g}$-os tasakokat. Hány tasak készül belőle?`,
      options: ['$60$ tasak', '$72$ tasak', '$80$ tasak', '$90$ tasak'],
      correctAnswer: 2,
      explanation: `Váltsuk grammra: $3\\text{ kg } 60\\text{ dkg} = 3000 + 600 = 3600\\text{ g}$. A tasakok száma: $3600 : 45 = \\mathbf{80}$ tasak.`,
      questionTypeBadge: 'Csomagolási feladat',
    },
    {
      id: 'mert6-h-8',
      question: `Egy nagy tartályban lévő víz $\\frac{3}{8}$ része pontosan $1\\text{ hl } 50\\text{ l}$. Hány liter víz fér a teljes tartályba?`,
      options: ['$300\\text{ l}$', '$360\\text{ l}$', '$400\\text{ l}$', '$450\\text{ l}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ hl } 50\\text{ l} = 150\\text{ l}$. Ha $3$ nyolcad rész $150\\text{ l}$, akkor $1$ nyolcad $150 : 3 = 50\\text{ l}$. A teljes tartály ($8$ nyolcad): $8 \\cdot 50 = \\mathbf{400\\text{ l}}$.`,
      questionTypeBadge: 'Visszafelé törtből',
    },
    {
      id: 'mert6-h-9',
      question: `Melyik átváltás **HIBÁS** az alábbi egyenlőségek közül?`,
      options: [
        '$\\frac{3}{4}\\text{ km} = 750\\text{ m}$',
        '$\\frac{2}{5}\\text{ hl} = 40\\text{ l}$',
        '$3\\text{ kg } 8\\text{ dkg} = 3080\\text{ g}$',
        '$5\\text{ l } 4\\text{ cl} = 540\\text{ ml}$',
      ],
      correctAnswer: 3,
      explanation: `$5\\text{ l} = 5000\\text{ ml}$, és $4\\text{ cl} = 40\\text{ ml}$, így $5\\text{ l } 4\\text{ cl} = 5040\\text{ ml}$, nem $540\\text{ ml}$! Tehát a negyedik állítás hamis.`,
      questionTypeBadge: 'Hibakeresés',
    },
    {
      id: 'mert6-h-10',
      question: `Négy egyforma láda tömege almával együtt $1\\text{ t } 200\\text{ kg}$. Ha egy láda üresen $25\\text{ kg}$-ot nyom, hány kilogramm alma van **egy** ládában?`,
      options: ['$250\\text{ kg}$', '$275\\text{ kg}$', '$300\\text{ kg}$', '$325\\text{ kg}$'],
      correctAnswer: 1,
      explanation: `A $4$ teli láda összesen $1200\\text{ kg}$, tehát $1$ teli láda $1200 : 4 = 300\\text{ kg}$. Ebből az alma tömege: $300 - 25 = \\mathbf{275\\text{ kg}}$.`,
      questionTypeBadge: 'Bruttó–nettó',
    },
  ],
  cheatSheets: [
    {
      title: 'Teljes mértékegység-létrák (6. osztály)',
      items: [
        '**Hosszúság:** $\\text{km} \\xrightarrow{\\cdot 1000} \\text{m} \\xrightarrow{\\cdot 10} \\text{dm} \\xrightarrow{\\cdot 10} \\text{cm} \\xrightarrow{\\cdot 10} \\text{mm}$',
        '**Tömeg:** $\\text{t} \\xrightarrow{\\cdot 1000} \\text{kg} \\xrightarrow{\\cdot 100} \\text{dkg} \\xrightarrow{\\cdot 10} \\text{g}$',
        '**Űrtartalom:** $\\text{hl} \\xrightarrow{\\cdot 100} \\text{l} \\xrightarrow{\\cdot 10} \\text{dl} \\xrightarrow{\\cdot 10} \\text{cl} \\xrightarrow{\\cdot 10} \\text{ml}$',
      ],
    },
    {
      title: 'Fontos törtrészek fejből',
      items: [
        '$\\frac{1}{2}\\text{ m} = 50\\text{ cm}$, $\\frac{1}{4}\\text{ m} = 25\\text{ cm}$, $\\frac{3}{4}\\text{ m} = 75\\text{ cm}$',
        '$\\frac{1}{5}\\text{ kg} = 20\\text{ dkg} = 200\\text{ g}$, $\\frac{1}{8}\\text{ kg} = 125\\text{ g}$',
        '$\\frac{1}{2}\\text{ t} = 500\\text{ kg}$, $\\frac{1}{4}\\text{ hl} = 25\\text{ l}$, $\\frac{3}{4}\\text{ hl} = 75\\text{ l}$',
      ],
    },
    {
      title: 'Vegyes alakok buktatói',
      items: [
        'Mindig nézd meg a két egység közötti **váltószám nulláinak számát**!',
        '$1\\text{ m} = 100\\text{ cm}$ (2 nulla) $\\Rightarrow 3\\text{ m } 7\\text{ cm} = 307\\text{ cm}$ (NEM $37\\text{ cm}$!).',
        '$1\\text{ t} = 1000\\text{ kg}$ (3 nulla) $\\Rightarrow 2\\text{ t } 45\\text{ kg} = 2045\\text{ kg}$ (NEM $245\\text{ kg}$!).',
      ],
    },
  ],
};
