import type { PracticeQuizSet } from '../../../../types';
import { DirectProportionArrows, ProportionTableCard } from '../figures';

/**
 * 5.1 Egyenes és fordított arányosság – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Kizárólag egyenes arányosság következtetéssel, egyszerű táblázatok és nem arányos ellenpéldák.
 */
export const aranyossagQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'ars4-e-1',
      question: `Ha **$1\\text{ kg}$** alma **$420\\text{ Ft}$-ba** kerül, mennyibe kerül **$4\\text{ kg}$** ugyanilyen alma?`,
      options: ['1680 Ft', '1260 Ft', '1640 Ft', '1840 Ft'],
      correctAnswer: 0,
      explanation: `Egyenes arányosság: $4 \\cdot 420 = 4 \\cdot 400 + 4 \\cdot 20 = 1600 + 80 = \\mathbf{1680\\text{ Ft}}$.`,
      questionTypeBadge: 'Egyenes arányosság',
    },
    {
      id: 'ars4-e-2',
      question: `Ha **$3\\text{ kg}$** körte ára **$900\\text{ Ft}$**, mennyibe kerül **$1\\text{ kg}$** körte?`,
      options: ['250 Ft', '300 Ft', '350 Ft', '450 Ft'],
      correctAnswer: 1,
      explanation: `Osszuk el a $3\\text{ kg}$ árát $3$-mal: $900 : 3 = \\mathbf{300\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-e-3',
      question: `Egy dobozban **$8$ darab** színes ceruza van. Hány ceruza van **$6$ ugyanolyan** dobozban?`,
      options: ['42 darab', '46 darab', '54 darab', '48 darab'],
      correctAnswer: 3,
      explanation: `Minden dobozban $8$ ceruza van, így $6$ dobozban $6 \\cdot 8 = \\mathbf{48}$ darab van.`,
      questionTypeBadge: 'Egyenes arányosság',
    },
    {
      id: 'ars4-e-4',
      question: `Ha **$2$ csomag** matricában **$18$ matrica** van, hány matrica van **$5$ ugyanilyen** csomagban?`,
      options: ['36 matrica', '40 matrica', '45 matrica', '54 matrica'],
      correctAnswer: 2,
      explanation: `1 csomagban $18 : 2 = 9$ matrica van, így $5$ csomagban $5 \\cdot 9 = \\mathbf{45}$ matrica található.`,
      questionTypeBadge: 'Egységre következtetés',
      figure: (
        <DirectProportionArrows
          topLeft="2 csomag"
          topRight="18 matrica"
          midLeft="1 csomag"
          midRight="9 matrica"
          botLeft="5 csomag"
          botRight="?"
          op1Left=": 2"
          op1Right=": 2"
          op2Left="· 5"
          op2Right="· 5"
          hideUnknown
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ars4-e-5',
      question: `Egy kerékpáros minden órában pontosan **$12\\text{ km}$-t** tesz meg. Hány kilométert tesz meg **$3$ óra** alatt?`,
      options: ['24 km', '32 km', '36 km', '48 km'],
      correctAnswer: 2,
      explanation: `Állandó tempónál a megtett út egyenesen arányos az idővel: $3 \\cdot 12 = \\mathbf{36\\text{ km}}$.`,
      questionTypeBadge: 'Egyenletes haladás',
    },
    {
      id: 'ars4-e-6',
      question: `Melyik két mennyiség **egyenesen arányos** egymással?`,
      options: [
        'Egy gyerek életkora és a testmagassága',
        'A megvásárolt kiflik darabszáma és a fizetett ár',
        'Két testvér életkora az évek múlásával',
        'A nap hossza és a levegő hőmérséklete',
      ],
      correctAnswer: 1,
      explanation: `Ha kétszer annyi kiflit veszel, pontosan kétszer annyit fizetsz ($0$ kifli $\\to 0\\text{ Ft}$), tehát a darabszám és a fizetett ár **egyenesen arányos**.`,
      questionTypeBadge: 'Arányosság felismerése',
    },
    {
      id: 'ars4-e-7',
      question: `Egy pék **$4$ óra** alatt **$80$ zsömlét** süt. Hány zsömlét süt ugyanezzel a tempóval **$2$ óra** alatt?`,
      options: ['40 zsömlét', '20 zsömlét', '30 zsömlét', '60 zsömlét'],
      correctAnswer: 0,
      explanation: `Feleannyi idő alatt feleannyi zsömle sül ki: $80 : 2 = \\mathbf{40}$ zsömle.`,
      questionTypeBadge: 'Egyenes arányosság',
    },
    {
      id: 'ars4-e-8',
      question: `Ha **$5$ füzet** ára **$1250\\text{ Ft}$**, mennyibe kerül **$1$ füzet**?`,
      options: ['200 Ft', '225 Ft', '250 Ft', '350 Ft'],
      correctAnswer: 2,
      explanation: `$1250 : 5 = \\mathbf{250\\text{ Ft}}$ egy füzet ára.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-e-9',
      question: `Töltsd ki az egyenes arányossági táblázat hiányzó helyét: $1\\text{ csomag} \\to 3\\text{ ceruza}$, $3\\text{ csomag} \\to 9\\text{ ceruza}$, $7\\text{ csomag} \\to ?$`,
      options: ['14 ceruza', '18 ceruza', '21 ceruza', '24 ceruza'],
      correctAnswer: 2,
      explanation: `Minden csomagban $3$ ceruza van, így $7$ csomagban $7 \\cdot 3 = \\mathbf{21}$ ceruza van.`,
      questionTypeBadge: 'Arányossági táblázat',
    },
    {
      id: 'ars4-e-10',
      question: `Ha **$3$ liter** tej **$1050\\text{ Ft}$**, mennyibe kerül **$6$ liter** ugyanilyen tej?`,
      options: ['1800 Ft', '2050 Ft', '3150 Ft', '2100 Ft'],
      correctAnswer: 3,
      explanation: `Kétszer annyi tej kétszer annyiba kerül: $2 \\cdot 1050 = \\mathbf{2100\\text{ Ft}}$.`,
      questionTypeBadge: 'Közvetlen szorzás',
    },
  ],
  medium: [
    {
      id: 'ars4-m-1',
      question: `Ha **$3\\text{ kg}$** szőlő **$1350\\text{ Ft}$-ba** kerül, mennyibe kerül **$5\\text{ kg}$** ugyanilyen szőlő?`,
      options: ['1800 Ft', '2250 Ft', '2150 Ft', '2450 Ft'],
      correctAnswer: 1,
      explanation: `1 kg szőlő ára: $1350 : 3 = 450\\text{ Ft}$. Ebből $5\\text{ kg}$ szőlő: $5 \\cdot 450 = \\mathbf{2250\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
      figure: (
        <DirectProportionArrows
          topLeft="3 kg szőlő"
          topRight="1350 Ft"
          midLeft="1 kg szőlő"
          midRight="450 Ft"
          botLeft="5 kg szőlő"
          botRight="?"
          op1Left=": 3"
          op1Right=": 3"
          op2Left="· 5"
          op2Right="· 5"
          hideUnknown
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ars4-m-2',
      question: `Egy pékségben **$4$ kifli $520\\text{ Ft}$-ba** kerül. Mennyibe kerül **$7$ ugyanilyen kifli**?`,
      options: ['780 Ft', '840 Ft', '910 Ft', '960 Ft'],
      correctAnswer: 2,
      explanation: `1 kifli ára: $520 : 4 = 130\\text{ Ft}$. Így $7$ kifli ára: $7 \\cdot 130 = \\mathbf{910\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-m-3',
      question: `Egy csapból egyenletesen folyik a víz: **$3$ perc** alatt **$36\\text{ liter}$** víz folyik ki belőle. Hány perc alatt folyik ki **$84\\text{ liter}$** víz?`,
      options: ['7 perc', '5 perc', '6 perc', '8 perc'],
      correctAnswer: 0,
      explanation: `1 perc alatt $36 : 3 = 12\\text{ liter}$ víz folyik ki. A $84\\text{ liter}$-hez $84 : 12 = \\mathbf{7\\text{ perc}}$ kell.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'ars4-m-4',
      question: `Melyik állítás **HAMIS** az alábbiak közül?`,
      options: [
        'Ha kétszer annyi almát veszünk, kétszer annyit fizetünk',
        'Bence 7 éves, bátyja 11 éves; amikor Bence 14 éves lesz, a bátyja 22 éves lesz',
        'Ha 1 dobozban 12 ceruza van, 4 dobozban 48 ceruza van',
        'Állandó sebességgel haladva 3 óra alatt háromszor annyi utat teszünk meg, mint 1 óra alatt',
      ],
      correctAnswer: 1,
      explanation: `A két testvér korkülönbsége állandó ($11 - 7 = 4$ év). Amikor Bence $14$ éves lesz ($+7$ év), a bátyja $11 + 7 = \\mathbf{18}$ éves lesz, nem $22$!`,
      questionTypeBadge: 'Nem arányos ellenpélda',
    },
    {
      id: 'ars4-m-5',
      question: `Mennyi a hiányzó szám az alábbi egyenes arányossági táblázatban?`,
      options: ['1200 Ft', '1350 Ft', '1500 Ft', '1650 Ft'],
      correctAnswer: 2,
      explanation: `Ha $2\\text{ kg}$ ára $600\\text{ Ft}$, akkor $1\\text{ kg}$ ára $300\\text{ Ft}$, így $5\\text{ kg}$ ára $5 \\cdot 300 = \\mathbf{1500\\text{ Ft}}$.`,
      questionTypeBadge: 'Arányossági táblázat',
      figure: (
        <ProportionTableCard
          title="Banán tömege és ára"
          row1Header="Tömeg (kg)"
          row2Header="Ár (Ft)"
          badgeText="Egyenes arány"
          badgeTone="emerald"
          cols={[
            { top: '2', bottom: '600' },
            { top: '3', bottom: '900' },
            { top: '5', bottom: '?' },
            { top: '8', bottom: '2400' },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'ars4-m-6',
      question: `Egy **$500\\text{ Ft}$-os belépőjegy** mellett minden eltöltött óra **$400\\text{ Ft}$-ba** kerül a korcsolyapályán. Mennyibe kerül **$4$ óra**, és egyenesen arányos-e a fizetett díj az órák számával?`,
      options: [
        '1600 Ft, és egyenesen arányos',
        '2100 Ft, és NEM egyenesen arányos',
        '2000 Ft, és egyenesen arányos',
        '2600 Ft, és NEM egyenesen arányos',
      ],
      correctAnswer: 1,
      explanation: `A teljes ár: $500 + 4 \\cdot 400 = 500 + 1600 = \\mathbf{2100\\text{ Ft}}$. Mivel van egy fix $500\\text{ Ft}$-os belépőjegy ($1$ óra $= 900\\text{ Ft}$, $2$ óra $= 1300\\text{ Ft} \\neq 1800\\text{ Ft}$), a díj **NEM egyenesen arányos** az idővel.`,
      questionTypeBadge: 'Nem arányos ellenpélda',
    },
    {
      id: 'ars4-m-7',
      question: `**$6$ csomag** ropi ára **$1440\\text{ Ft}$**. Mennyibe kerül **$9$ csomag** ugyanilyen ropi?`,
      options: ['1920 Ft', '2060 Ft', '2400 Ft', '2160 Ft'],
      correctAnswer: 3,
      explanation: `1 csomag ára: $1440 : 6 = 240\\text{ Ft}$ (vagy $3$ csomag $= 720\\text{ Ft}$). Így $9$ csomag ára $9 \\cdot 240 = \\mathbf{2160\\text{ Ft}}$ ($3 \\cdot 720 = 2160\\text{ Ft}$).`,
      questionTypeBadge: 'Közös osztóra ugrás',
    },
    {
      id: 'ars4-m-8',
      question: `Egy gép **$5$ perc** alatt **$150$ borítékot** hajtogat meg. Hány borítékot hajtogat meg **$12$ perc** alatt?`,
      options: ['300 borítékot', '330 borítékot', '360 borítékot', '420 borítékot'],
      correctAnswer: 2,
      explanation: `1 perc alatt $150 : 5 = 30$ boríték készül el, így $12$ perc alatt $12 \\cdot 30 = \\mathbf{360}$ boríték készül el.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-m-9',
      question: `Egy séta során Dávid **$20$ perc** alatt **$1600\\text{ métert}$** tesz meg egyenletes tempóban. Hány métert tesz meg **$35$ perc** alatt?`,
      options: ['2400 métert', '2600 métert', '3200 métert', '2800 métert'],
      correctAnswer: 3,
      explanation: `Számoljunk $5$ percre ($20 : 4 = 5$): $5$ perc alatt $1600 : 4 = 400\\text{ m}$-t tesz meg. Mivel $35 = 7 \\cdot 5$, így $35$ perc alatt $7 \\cdot 400 = \\mathbf{2800\\text{ métert}}$ tesz meg.`,
      questionTypeBadge: 'Közös osztóra ugrás',
    },
    {
      id: 'ars4-m-10',
      question: `Ha **$4\\text{ méter}$** szalag **$1000\\text{ Ft}$-ba** kerül, hány méter szalagot vehetünk **$1750\\text{ Ft}$-ért**?`,
      options: ['5 métert', '6 métert', '7 métert', '8 métert'],
      correctAnswer: 2,
      explanation: `1 méter szalag $1000 : 4 = 250\\text{ Ft}$. A $1750\\text{ Ft}$-ból $1750 : 250 = \\mathbf{7\\text{ méter}}$ szalag vehető.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
  ],
  hard: [
    {
      id: 'ars4-h-1',
      question: `Az A boltban **$5$ darab** joghurt **$950\\text{ Ft}$**, a B boltban **$4$ darab** ugyanilyen joghurt **$800\\text{ Ft}$**. Mennyivel olcsóbb **$10$ darab** joghurt az olcsóbb boltban, mint a drágábban?`,
      options: ['50 Ft-tal', '100 Ft-tal', '150 Ft-tal', '200 Ft-tal'],
      correctAnswer: 1,
      explanation: `Az A boltban $1$ joghurt $950 : 5 = 190\\text{ Ft}$, így $10$ db $= 1900\\text{ Ft}$. A B boltban $1$ joghurt $800 : 4 = 200\\text{ Ft}$, így $10$ db $= 2000\\text{ Ft}$. A különbség: $2000 - 1900 = \\mathbf{100\\text{ Ft}}$.`,
      questionTypeBadge: 'Ár-összehasonlítás',
    },
    {
      id: 'ars4-h-2',
      question: `Egy pékségben **$6$ kakaós csiga $2040\\text{ Ft}$-ba** kerül. Misinek **$3000\\text{ Ft}$-ja** van. **Legfeljebb hány** ilyen kakaós csigát tud venni?`,
      options: ['8 darabot', '7 darabot', '9 darabot', '10 darabot'],
      correctAnswer: 0,
      explanation: `1 kakaós csiga ára: $2040 : 6 = 340\\text{ Ft}$. Nézzük a szorzatokat: $8 \\cdot 340 = 2720\\text{ Ft}$ (belefér!), $9 \\cdot 340 = 3060\\text{ Ft} > 3000\\text{ Ft}$. Legfeljebb **$8$ darabot** tud venni.`,
      questionTypeBadge: 'Egységár és keret',
    },
    {
      id: 'ars4-h-3',
      question: `Egy táblázat első oszlopa: $4\\text{ doboz} \\to 36\\text{ golyó}$. A második oszlop: $?\\text{ doboz} \\to 63\\text{ golyó}$. Hány doboz kell a $63$ golyóhoz?`,
      options: ['6 doboz', '7 doboz', '8 doboz', '9 doboz'],
      correctAnswer: 1,
      explanation: `1 dobozban $36 : 4 = 9$ golyó van. Így a $63$ golyóhoz $63 : 9 = \\mathbf{7}$ doboz kell.`,
      questionTypeBadge: 'Arányossági táblázat',
      figure: (
        <ProportionTableCard
          title="Egyforma dobozok és golyók"
          row1Header="Doboz (db)"
          row2Header="Golyó (db)"
          badgeText="Egyenes arány"
          badgeTone="indigo"
          cols={[
            { top: '4', bottom: '36' },
            { top: '1', bottom: '9' },
            { top: '?', bottom: '63' },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ars4-h-4',
      question: `Egy fénymásoló **$4$ perc** alatt **$100$ oldalt** nyomtat ki. Hány perc alatt nyomtat ki **$275$ oldalt**?`,
      options: ['9 perc', '10 perc', '11 perc', '12 perc'],
      correctAnswer: 2,
      explanation: `1 perc alatt $100 : 4 = 25$ oldal készül el. A $275$ oldalhoz $275 : 25 = \\mathbf{11\\text{ perc}}$ szükséges ($10 \\cdot 25 + 25 = 275$).`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'ars4-h-5',
      question: `Az alábbi táblázat egy taxifuvar díját mutatja (alapdíj $+$ kilométerdíj): $1\\text{ km} \\to 1300\\text{ Ft}$, $2\\text{ km} \\to 1700\\text{ Ft}$, $3\\text{ km} \\to 2100\\text{ Ft}$. Mennyibe kerül egy **$6\\text{ km}$-es** út?`,
      options: ['3300 Ft', '3400 Ft', '3900 Ft', '4200 Ft'],
      correctAnswer: 0,
      explanation: `Minden plusz $1\\text{ km}$ ára $1700 - 1300 = 400\\text{ Ft}$. Az alapdíj: $1300 - 400 = 900\\text{ Ft}$ (ezért **nem** egyenes arányos a teljes díj!). Így $6\\text{ km}$ ára: $900 + 6 \\cdot 400 = 900 + 2400 = \\mathbf{3300\\text{ Ft}}$.`,
      questionTypeBadge: 'Nem arányos csapda',
    },
    {
      id: 'ars4-h-6',
      question: `**$8$ csomag** szalvétában összesen **$120$ darab** szalvéta van. Hány szalvéta van **$14$ ugyanilyen** csomagban?`,
      options: ['180 darab', '195 darab', '240 darab', '210 darab'],
      correctAnswer: 3,
      explanation: `1 csomagban $120 : 8 = 15$ szalvéta van. Így $14$ csomagban $14 \\cdot 15 = 14 \\cdot 10 + 14 \\cdot 5 = 140 + 70 = \\mathbf{210}$ szalvéta van.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-h-7',
      question: `Egy **$2\\text{ kg}$-os** lisztcsomag **$560\\text{ Ft}$-ba** kerül. Mennyibe kerül **$7\\text{ kg}$** ugyanilyen liszt, ha darabban nem változik az egységár?`,
      options: ['1680 Ft', '1860 Ft', '1960 Ft', '2040 Ft'],
      correctAnswer: 2,
      explanation: `1 kg liszt ára: $560 : 2 = 280\\text{ Ft}$. Ebből $7\\text{ kg}$ liszt: $7 \\cdot 280 = 1400 + 560 = \\mathbf{1960\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars4-h-8',
      question: `Egy vonat egyenletes sebességgel haladva **$15\\text{ perc}$** alatt **$18\\text{ km}$-t** tesz meg. Hány kilométert tesz meg ugyanezzel a sebességgel **$1\\text{ óra } 15\\text{ perc}$** alatt?`,
      options: ['72 km', '84 km', '108 km', '90 km'],
      correctAnswer: 3,
      explanation: `$1\\text{ óra } 15\\text{ perc} = 60 + 15 = 75\\text{ perc}$. Mivel $75 : 15 = 5$, az idő ötszörösére nőtt, így az út is ötszöröse lesz: $5 \\cdot 18 = \\mathbf{90\\text{ km}}$.`,
      questionTypeBadge: 'Időváltás és arányosság',
    },
    {
      id: 'ars4-h-9',
      question: `Melyik táblázat mutat **biztosan egyenes arányosságot**?`,
      options: [
        '1 → 300; 2 → 500; 3 → 700',
        '2 → 140; 4 → 280; 6 → 420',
        '1 → 10; 2 → 12; 3 → 14',
        '2 → 100; 3 → 150; 4 → 180',
      ],
      correctAnswer: 1,
      explanation: `Csak a második sorozatnál igaz, hogy minden érték ugyanannyiszorosa az elsőnek ($140 : 2 = 70$, $280 : 4 = 70$, $420 : 6 = 70$).`,
      questionTypeBadge: 'Táblázat vizsgálata',
    },
    {
      id: 'ars4-h-10',
      question: `**$9$ darab** egyforma füzet **$2520\\text{ Ft}$-ba** kerül. Kata vesz **$4$ ilyen füzetet**, és egy **$2000\\text{ Ft}$-os** bankjeggyel fizet. Mennyi **visszajárót** kap?`,
      options: ['780 Ft', '880 Ft', '980 Ft', '1120 Ft'],
      correctAnswer: 1,
      explanation: `1 füzet ára: $2520 : 9 = 280\\text{ Ft}$. A $4$ füzet ára: $4 \\cdot 280 = 1120\\text{ Ft}$. Visszajáró: $2000 - 1120 = \\mathbf{880\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenes arányosság alapja',
      items: [
        'Kétszer annyi → kétszer annyi, feleannyi → feleannyi (és 0-hoz 0 tartozik!).',
        'Szorzással és osztással lépünk egyik értékről a másikra — soha nem összeadással!',
      ],
    },
    {
      title: 'Egységre következtetés 2 lépésben',
      items: [
        '1. lépés: számold ki 1 darab / 1 kg / 1 perc értékét osztással.',
        '2. lépés: szorozd meg a keresett darabszámmal.',
        'Ha szép többszörös (pl. 3 → 6 vagy 4 → 12), rögtön szorozhatsz!',
      ],
    },
    {
      title: 'Mikor NEM arányos két dolog?',
      items: [
        'Ha van fix alapdíj vagy belépőjegy (+ óradíj / km-díj).',
        'Ha a különbség állandó (testvérek életkora: mindig ugyanannyi év a különbség).',
        'Ha a növekedés nem egyenletes (életkor és cipőméret / magasság).',
      ],
    },
  ],
};
