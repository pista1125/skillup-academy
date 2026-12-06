import type { PracticeQuizSet } from '../../../../types';
import {
  AreaHundredGridFigure,
  AreaVolumeLadderFigure,
  VolumeCapacityBridgeFigure,
  VolumeThousandCubeFigure,
} from '../figures';

/**
 * 10.3 Terület és térfogat mértékegységei – 6. osztályos kvíz ('6-osztaly').
 */
export const teruletTerfogatMertekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ttm6-e-1',
      question: `Hány négyzetcentiméter ($\\text{cm}^2$) pontosan $1\\text{ dm}^2$?`,
      options: ['$10\\text{ cm}^2$', '$100\\text{ cm}^2$', '$1000\\text{ cm}^2$', '$50\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Egy $1\\text{ dm} \\times 1\\text{ dm}$-es négyzetben $10 \\cdot 10 = \\mathbf{100\\text{ cm}^2}$ fér el.`,
      questionTypeBadge: 'Terület alapváltás',
      figure: (
        <AreaHundredGridFigure
          totalLabel="?"
          hideTotalFormula={true}
          title="Hány 1 cm²-es kis négyzet alkotja az 1 dm²-t?"
          footer="Számold meg a rács kis négyzeteit!"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'ttm6-e-2',
      question: `Hány köbcentiméter ($\\text{cm}^3$) pontosan $1\\text{ dm}^3$?`,
      options: ['$10\\text{ cm}^3$', '$100\\text{ cm}^3$', '$1000\\text{ cm}^3$', '$10\\,000\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Egy $1\\text{ dm}$ élű kocka $10 \\cdot 10 \\cdot 10 = \\mathbf{1000}$ darab $1\\text{ cm}^3$-es kiskockából áll.`,
      questionTypeBadge: 'Térfogat alapváltás',
      figure: (
        <VolumeThousandCubeFigure
          volumeLabel="? cm³"
          unitCubeLabel="1 cm³"
          title="Hány kiskocka alkotja az 1 dm³-es kockát?"
          footer="10 réteg, mindegyikben 10 × 10 kiskocka található."
          maxWidth={430}
        />
      ),
    },
    {
      id: 'ttm6-e-3',
      question: `Hány liter víz fér el pontosan egy $1\\text{ dm}^3$-es üreges kockában?`,
      options: ['$1\\text{ liter}$', '$10\\text{ liter}$', '$100\\text{ liter}$', '$1000\\text{ liter}$'],
      correctAnswer: 0,
      explanation: `Az alapvető kapcsolat: $1\\text{ dm}^3 = \\mathbf{1\\text{ liter}}$.`,
      questionTypeBadge: 'Űrtartalom-híd',
      figure: (
        <VolumeCapacityBridgeFigure
          cubeLabel="1 dm³"
          jugLabel="? liter"
          bottomNote="Hány liter fér bele az 1 dm³-es kockába?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'ttm6-e-4',
      question: `Hány $\\text{dm}^2$ pontosan $5\\text{ m}^2$?`,
      options: ['$50\\text{ dm}^2$', '$500\\text{ dm}^2$', '$5000\\text{ dm}^2$', '$50\\,000\\text{ dm}^2$'],
      correctAnswer: 1,
      explanation: `Területnél a váltószám $100$: $5\\text{ m}^2 = 5 \\cdot 100 = \\mathbf{500\\text{ dm}^2}$.`,
      questionTypeBadge: 'Területváltás',
    },
    {
      id: 'ttm6-e-5',
      question: `Hány $\\text{dm}^3$ pontosan $4\\text{ m}^3$?`,
      options: ['$40\\text{ dm}^3$', '$400\\text{ dm}^3$', '$4000\\text{ dm}^3$', '$40\\,000\\text{ dm}^3$'],
      correctAnswer: 2,
      explanation: `Térfogatnál a váltószám $1000$: $4\\text{ m}^3 = 4 \\cdot 1000 = \\mathbf{4000\\text{ dm}^3}$.`,
      questionTypeBadge: 'Térfogatváltás',
    },
    {
      id: 'ttm6-e-6',
      question: `Hány négyzetcentiméter ($\\text{cm}^2$) pontosan $700\\text{ mm}^2$?`,
      options: ['$7\\text{ cm}^2$', '$70\\text{ cm}^2$', '$7000\\text{ cm}^2$', '$70\\,000\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Nagyobb egységbe váltunk ($1\\text{ cm}^2 = 100\\text{ mm}^2$), ezért osztunk $100$-zal: $700 : 100 = \\mathbf{7\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területváltás',
    },
    {
      id: 'ttm6-e-7',
      question: `Hány milliliter ($\\text{ml}$) pontosan $250\\text{ cm}^3$ folyadék?`,
      options: ['$25\\text{ ml}$', '$250\\text{ ml}$', '$2500\\text{ ml}$', '$25\\,000\\text{ ml}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ cm}^3 = 1\\text{ ml}$, ezért $250\\text{ cm}^3 = \\mathbf{250\\text{ ml}}$.`,
      questionTypeBadge: 'Űrtartalom-híd',
    },
    {
      id: 'ttm6-e-8',
      question: `Hány $\\text{m}^2$ pontosan $3200\\text{ dm}^2$?`,
      options: ['$32\\text{ m}^2$', '$320\\text{ m}^2$', '$3\\text{ m}^2$', '$320\\,000\\text{ m}^2$'],
      correctAnswer: 0,
      explanation: `$1\\text{ m}^2 = 100\\text{ dm}^2$, így $3200 : 100 = \\mathbf{32\\text{ m}^2}$.`,
      questionTypeBadge: 'Területváltás',
    },
    {
      id: 'ttm6-e-9',
      question: `Hány liter víz fér egy $3\\text{ m}^3$-es medencébe?`,
      options: ['$30\\text{ liter}$', '$300\\text{ liter}$', '$3000\\text{ liter}$', '$30\\,000\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ liter}$, tehát $3\\text{ m}^3 = \\mathbf{3000\\text{ liter}}$.`,
      questionTypeBadge: 'Medence űrtartalma',
    },
    {
      id: 'ttm6-e-10',
      question: `Melyik egyenlőség **HAMIS** az alábbiak közül?`,
      options: [
        '$8\\text{ cm}^2 = 800\\text{ mm}^2$',
        '$2\\text{ dm}^3 = 2000\\text{ cm}^3$',
        '$6\\text{ m}^2 = 60\\text{ dm}^2$',
        '$5\\text{ dm}^3 = 5\\text{ liter}$',
      ],
      correctAnswer: 2,
      explanation: `$6\\text{ m}^2 = 6 \\cdot 100 = 600\\text{ dm}^2$, nem $60\\text{ dm}^2$! Tehát a harmadik állítás hamis.`,
      questionTypeBadge: 'Hibakeresés',
      figure: (
        <AreaVolumeLadderFigure
          mode="area"
          includeHectare={false}
          hideFactor={true}
          title="Mekkora a váltószám a terület szomszédos egységei között?"
          footer="Használd a szomszédos egységek közötti helyes váltószámot!"
          maxWidth={450}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'ttm6-m-1',
      question: `Pótold a hiányzó mérőszámot: $4\\text{ dm}^2\\; 8\\text{ cm}^2 = \\square\\text{ cm}^2$`,
      options: ['$48$', '$408$', '$480$', '$4008$'],
      correctAnswer: 1,
      explanation: `$4\\text{ dm}^2 = 400\\text{ cm}^2$. Ehhez jön $8\\text{ cm}^2$: $400 + 8 = \\mathbf{408\\text{ cm}^2}$.`,
      questionTypeBadge: 'Vegyes terület',
    },
    {
      id: 'ttm6-m-2',
      question: `Pótold a hiányzó mérőszámot: $2\\text{ m}^3\\; 45\\text{ dm}^3 = \\square\\text{ dm}^3$`,
      options: ['$245$', '$2045$', '$2450$', '$20\\,045$'],
      correctAnswer: 1,
      explanation: `$2\\text{ m}^3 = 2000\\text{ dm}^3$. Ehhez adjuk a $45\\text{ dm}^3$-t: $2000 + 45 = \\mathbf{2045\\text{ dm}^3}$.`,
      questionTypeBadge: 'Vegyes térfogat',
    },
    {
      id: 'ttm6-m-3',
      question: `Hány négyzetcentiméter ($\\text{cm}^2$) pontosan $3\\text{ m}^2$?`,
      options: ['$300\\text{ cm}^2$', '$3000\\text{ cm}^2$', '$30\\,000\\text{ cm}^2$', '$300\\,000\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Két lépés van a létrán: $3\\text{ m}^2 = 300\\text{ dm}^2 = \\mathbf{30\\,000\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kétlépéses váltás',
    },
    {
      id: 'ttm6-m-4',
      question: `Egy akváriumban $36\\text{ liter}$ víz van. Hány $\\text{cm}^3$ a víz térfogata?`,
      options: ['$360\\text{ cm}^3$', '$3600\\text{ cm}^3$', '$36\\,000\\text{ cm}^3$', '$360\\,000\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `$36\\text{ liter} = 36\\text{ dm}^3 = 36 \\cdot 1000 = \\mathbf{36\\,000\\text{ cm}^3}$.`,
      questionTypeBadge: 'Liter és cm³',
    },
    {
      id: 'ttm6-m-5',
      question: `Melyik jel kerül a két mennyiség közé: $5\\text{ dm}^2\\; 30\\text{ cm}^2 \\;\\square\\; 53\\,000\\text{ mm}^2$?`,
      options: ['$<$', '$=$', '$>$', 'Nem hasonlítható össze'],
      correctAnswer: 1,
      explanation: `$5\\text{ dm}^2\\; 30\\text{ cm}^2 = 530\\text{ cm}^2$. Mivel $1\\text{ cm}^2 = 100\\text{ mm}^2$, ez $530 \\cdot 100 = 53\\,000\\text{ mm}^2$. Tehát a jel **$=$**!`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'ttm6-m-6',
      question: `Hány darab $1\\text{ dm}^3$-es kiskockából építhető fel egy pontosan $2\\text{ m}^3$ térfogatú nagy kocka vagy téglatest?`,
      options: ['$20$ darabból', '$200$ darabból', '$2000$ darabból', '$20\\,000$ darabból'],
      correctAnswer: 2,
      explanation: `$2\\text{ m}^3 = 2000\\text{ dm}^3$, tehát pontosan **$2000$ darab** $1\\text{ dm}^3$-es kockára van szükség.`,
      questionTypeBadge: 'Kockaszámlálás',
    },
    {
      id: 'ttm6-m-7',
      question: `Mennyi $\\frac{3}{4}\\text{ dm}^2 + 45\\text{ cm}^2$ négyzetcentiméterben?`,
      options: ['$105\\text{ cm}^2$', '$120\\text{ cm}^2$', '$135\\text{ cm}^2$', '$150\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `$\\frac{3}{4}\\text{ dm}^2 = (100 : 4) \\cdot 3 = 75\\text{ cm}^2$. Összesen: $75 + 45 = \\mathbf{120\\text{ cm}^2}$.`,
      questionTypeBadge: 'Törtrész területtel',
    },
    {
      id: 'ttm6-m-8',
      question: `Egy $12\\text{ literes}$ vödröt egy $500\\text{ cm}^3$-es mérőpohárral szeretnénk megtölteni. Hányszor kell telimeríteni a poharat?`,
      options: ['$12$-szer', '$20$-szor', '$24$-szer', '$240$-szer'],
      correctAnswer: 2,
      explanation: `$12\\text{ liter} = 12\\text{ dm}^3 = 12\\,000\\text{ cm}^3$. Ennyiszer fér bele az $500\\text{ cm}^3$: $12\\,000 : 500 = 120 : 5 = \\mathbf{24}$-szer.`,
      questionTypeBadge: 'Űrtartalom-osztás',
    },
    {
      id: 'ttm6-m-9',
      question: `Pótold a hiányzó mérőszámot: $7\\text{ m}^2 - 240\\text{ dm}^2 = \\square\\text{ dm}^2$`,
      options: ['$460$', '$560$', '$46$', '$6760$'],
      correctAnswer: 0,
      explanation: `$7\\text{ m}^2 = 700\\text{ dm}^2$, így $700 - 240 = \\mathbf{460\\text{ dm}^2}$.`,
      questionTypeBadge: 'Kivonás területtel',
    },
    {
      id: 'ttm6-m-10',
      question: `Hány literes az a tartály, amelybe $\\frac{2}{5}\\text{ m}^3$ víz fér pontosan?`,
      options: ['$200\\text{ literes}$', '$250\\text{ literes}$', '$400\\text{ literes}$', '$500\\text{ literes}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m}^3 = 1000\\text{ liter}$. Ennek ötöde $200\\text{ liter}$, kétötöde $2 \\cdot 200 = \\mathbf{400\\text{ liter}}$.`,
      questionTypeBadge: 'Törtrész térfogattal',
    },
  ],
  hard: [
    {
      id: 'ttm6-h-1',
      question: `Egy $3\\text{ m}^2$-es falfelületre csempéket ragasztanak. Egy csempe területe $250\\text{ cm}^2$. Hány darab csempére van szükség pontosan (vágási veszteség nélkül)?`,
      options: ['$12$ darabra', '$100$ darabra', '$120$ darabra', '$150$ darabra'],
      correctAnswer: 2,
      explanation: `$3\\text{ m}^2 = 300\\text{ dm}^2 = 30\\,000\\text{ cm}^2$. A csempék száma: $30\\,000 : 250 = 3000 : 25 = \\mathbf{120}$ darab.`,
      questionTypeBadge: 'Burkolás átváltással',
    },
    {
      id: 'ttm6-h-2',
      question: `Állítsd növekvő sorrendbe: $A = 4\\text{ dm}^3$, $B = 3800\\text{ ml}$, $C = 4\\text{ l } 50\\text{ cm}^3$, $D = 39\\text{ dl}$. Melyik a **második legkisebb**?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 3,
      explanation: `Váltsunk milliliterre ($=\\text{cm}^3$): $B = 3800\\text{ ml}$, $D = 3900\\text{ ml}$, $A = 4000\\text{ ml}$, $C = 4050\\text{ ml}$. A növekvő sorrend $B < D < A < C$, így a második legkisebb a **$D$**!`,
      questionTypeBadge: 'Sorrendbe állítás',
    },
    {
      id: 'ttm6-h-3',
      question: `Egy esővíztartályban $1\\text{ m}^3\\; 200\\text{ dm}^3$ víz volt. Ebből elhasználtak $450\\text{ liter}$ locsolóvizet, majd az eső után belefolyt még $35\\text{ dm}^3$. Hány liter víz van most a tartályban?`,
      options: ['$715\\text{ liter}$', '$750\\text{ liter}$', '$785\\text{ liter}$', '$815\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `Kezdeti víz: $1000 + 200 = 1200\\text{ liter}$. A változás után: $1200 - 450 + 35 = 750 + 35 = \\mathbf{785\\text{ liter}}$.`,
      questionTypeBadge: 'Többlépéses szöveges',
    },
    {
      id: 'ttm6-h-4',
      question: `Pótold a hiányzó mérőszámot: $2\\text{ dm}^2 + 45\\text{ cm}^2 + \\square\\text{ mm}^2 = 30\\,000\\text{ mm}^2$`,
      options: ['$55$', '$550$', '$5500$', '$25\\,500$'],
      correctAnswer: 2,
      explanation: `Váltsunk $\\text{cm}^2$-re: $2\\text{ dm}^2 + 45\\text{ cm}^2 = 245\\text{ cm}^2$, a jobb oldal $30\\,000\\text{ mm}^2 = 300\\text{ cm}^2$. Hiányzik $300 - 245 = 55\\text{ cm}^2 = \\mathbf{5500\\text{ mm}^2}$.`,
      questionTypeBadge: 'Hiányzó tag',
    },
    {
      id: 'ttm6-h-5',
      question: `Egy szirupos üvegben $\\frac{3}{4}\\text{ dm}^3$ szörp van. Hány darab $15\\text{ ml}$-es kanál adagolható ki belőle pontosan?`,
      options: ['$40$ kanál', '$45$ kanál', '$50$ kanál', '$60$ kanál'],
      correctAnswer: 2,
      explanation: `$\\frac{3}{4}\\text{ dm}^3 = 750\\text{ cm}^3 = 750\\text{ ml}$. Adagok száma: $750 : 15 = \\mathbf{50}$ kanál.`,
      questionTypeBadge: 'Adagolás',
    },
    {
      id: 'ttm6-h-6',
      question: `Egy $8\\text{ dm}^2\\; 40\\text{ cm}^2$-es kartonlapból kivágunk egy $12\\,000\\text{ mm}^2$ területű részt. Hány $\\text{cm}^2$ a **maradék** kartonlap területe?`,
      options: ['$600\\text{ cm}^2$', '$700\\text{ cm}^2$', '$720\\text{ cm}^2$', '$760\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Kezdeti terület: $840\\text{ cm}^2$. A kivágott rész: $12\\,000\\text{ mm}^2 = 120\\text{ cm}^2$. A maradék: $840 - 120 = \\mathbf{720\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kivonás területtel',
    },
    {
      id: 'ttm6-h-7',
      question: `Egy téglatest alapja $2\\text{ dm}^2$, magassága $15\\text{ cm}$. Hány liter víz fér bele, ha $1\\text{ liter} = 1\\text{ dm}^3$?`,
      options: ['$3\\text{ liter}$', '$30\\text{ liter}$', '$300\\text{ liter}$', '$17\\text{ liter}$'],
      correctAnswer: 0,
      explanation: `Alapterület $2\\text{ dm}^2 = 200\\text{ cm}^2$. Térfogat: $200 \\cdot 15 = 3000\\text{ cm}^3 = 3\\text{ dm}^3 = \\mathbf{3\\text{ liter}}$.`,
      questionTypeBadge: 'Térfogat és liter',
    },
    {
      id: 'ttm6-h-8',
      question: `Egy $2\\text{ m} \\times 3\\text{ m}$-es konyha padlóját $20\\text{ cm} \\times 20\\text{ cm}$-es négyzet alakú járólapokkal burkolják. Hány darab járólap kell?`,
      options: ['$100$ darab', '$120$ darab', '$150$ darab', '$200$ darab'],
      correctAnswer: 2,
      explanation: `A konyha területe: $200\\text{ cm} \\cdot 300\\text{ cm} = 60\\,000\\text{ cm}^2$. Egy járólap területe: $20 \\cdot 20 = 400\\text{ cm}^2$. Darabszám: $60\\,000 : 400 = \\mathbf{150}$ darab.`,
      questionTypeBadge: 'Padlóburkolás',
    },
    {
      id: 'ttm6-h-9',
      question: `Egy csapból percenként $250\\text{ cm}^3$ víz folyik. Hány perc alatt tölt meg teljesen egy $18\\text{ literes}$ akváriumot?`,
      options: ['$36\\text{ perc}$', '$54\\text{ perc}$', '$64\\text{ perc}$', '$72\\text{ perc}$'],
      correctAnswer: 3,
      explanation: `$18\\text{ liter} = 18\\text{ dm}^3 = 18\\,000\\text{ cm}^3$. Mivel $4 \\cdot 250 = 1000\\text{ cm}^3$ ($1\\text{ liter}$ folyik ki $4\\text{ perc}$ alatt), $18$ literhez $18 \\cdot 4 = \\mathbf{72\\text{ perc}}$ kell.`,
      questionTypeBadge: 'Töltési idő',
    },
    {
      id: 'ttm6-h-10',
      question: `Melyik állítás **IGAZ** a négy közül?`,
      options: [
        '$1\\text{ m}^2 = 1000\\text{ cm}^2$',
        '$1\\text{ m}^3 = 100\\text{ liter}$',
        '$2\\text{ dm}^3\\; 50\\text{ cm}^3 = 2050\\text{ ml}$',
        '$4\\text{ dm}^2\\; 6\\text{ cm}^2 = 460\\text{ cm}^2$',
      ],
      correctAnswer: 2,
      explanation: `$2\\text{ dm}^3\\; 50\\text{ cm}^3 = 2000 + 50 = 2050\\text{ cm}^3 = \\mathbf{2050\\text{ ml}}$ igaz! (A többi helyesen: $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$; $1\\text{ m}^3 = 1000\\text{ l}$; $4\\text{ dm}^2\\; 6\\text{ cm}^2 = 406\\text{ cm}^2$.)`,
      questionTypeBadge: 'Csapdák szűrése',
    },
  ],
  cheatSheets: [
    {
      title: 'Terület és térfogat váltószámai',
      items: [
        '**Terület (100-as létra):** $1\\text{ m}^2 = 100\\text{ dm}^2$, $1\\text{ dm}^2 = 100\\text{ cm}^2$, $1\\text{ cm}^2 = 100\\text{ mm}^2$.',
        '**Térfogat (1000-es létra):** $1\\text{ m}^3 = 1000\\text{ dm}^3$, $1\\text{ dm}^3 = 1000\\text{ cm}^3$, $1\\text{ cm}^3 = 1000\\text{ mm}^3$.',
        'Két lépésnél a szorzó: területnél **$10\\,000$** ($1\\text{ m}^2 = 10\\,000\\text{ cm}^2$), térfogatnál **$1\\,000\\,000$**!',
      ],
    },
    {
      title: 'Térfogat és űrtartalom hídja',
      items: [
        '$1\\text{ dm}^3 = 1\\text{ liter}$',
        '$1\\text{ cm}^3 = 1\\text{ ml}$',
        '$1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ liter}$',
      ],
    },
    {
      title: 'Vegyes alakok 6. osztályban',
      items: [
        'Területnél $2$ számjegy jut egy kisebb egységre: $3\\text{ dm}^2\\; 7\\text{ cm}^2 = 307\\text{ cm}^2$.',
        'Térfogatnál $3$ számjegy jut egy kisebb egységre: $2\\text{ m}^3\\; 45\\text{ dm}^3 = 2045\\text{ dm}^3$.',
      ],
    },
  ],
};
