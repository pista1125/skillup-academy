import type { PracticeQuizSet } from '../../../../types';
import { InequalityNumberLine } from '../figures';

/**
 * 4.5 Egyenlőtlenségek – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Egyenlőtlenségi jelek, magyar kulcsszavak (legalább/legfeljebb), számegyeneses ábrázolás,
 * negatív számmal való szorzás/osztás, kettős egyenlőtlenségek, egész megoldások, szöveges feladatok.
 */
export const egyenlotlensegekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'egyl8-e-1',
      question: `Melyik egyenlőtlenség jelenti pontosan azt, hogy „a versenyen való részvételhez az életkor ($x$) **legalább $14$ év**”?`,
      options: ['$x \\ge 14$', '$x > 14$', '$x \\le 14$', '$x < 14$'],
      correctAnswer: 0,
      explanation: `A **„legalább 14”** azt jelenti, hogy a $14$ még megengedett (minimum $14$), ezért nem szigorú jelet használunk: **$x \\ge 14$**.`,
      questionTypeBadge: 'Kulcsszavak',
    },
    {
      id: 'egyl8-e-2',
      question: `Melyik egyenlőtlenség megoldáshalmaza látható a számegyenesen?`,
      options: ['$x > -1$', '$x \\ge -1$', '$x < -1$', '$x \\le -1$'],
      correctAnswer: 0,
      explanation: `A $-1$-nél **üres karika** van (tehát $-1$ nem tartozik bele), a félegyenes pedig **jobbra** mutat, ezért **$x > -1$**.`,
      questionTypeBadge: 'Számegyenes leolvasása',
      figure: (
        <InequalityNumberLine
          min={-4}
          max={5}
          interval={{ from: -1, fromInclusive: false, color: 'indigo' }}
          hideLabel
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egyl8-e-3',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $4x - 3 < 13$!`,
      options: ['$x < 4$', '$x > 4$', '$x \\le 4$', '$x < 2{,}5$'],
      correctAnswer: 0,
      explanation: `Adjunk hozzá $3$-at mindkét oldalhoz: $4x < 16$, majd osszunk pozitív $4$-gyel (a jel iránya marad): **$x < 4$**.`,
      questionTypeBadge: 'Alapegyenlőtlenség',
    },
    {
      id: 'egyl8-e-4',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $3x + 5 \\ge -7$!`,
      options: ['$x \\le -4$', '$x \\ge -4$', '$x \\ge -\\frac{2}{3}$', '$x > -4$'],
      correctAnswer: 1,
      explanation: `Vonjunk ki $5$-öt: $3x \\ge -12$. Ezután **pozitív $+3$-mal** osztunk, tehát hiába negatív a jobb oldal, a relációjel **nem** fordul meg: **$x \\ge -4$**.`,
      questionTypeBadge: 'Pozitív osztó szabálya',
    },
    {
      id: 'egyl8-e-5',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $-2x > 10$!`,
      options: ['$x > -5$', '$x < 5$', '$x < -5$', '$x \\le -5$'],
      correctAnswer: 2,
      explanation: `Mindkét oldalt **negatív $-2$-vel** osztjuk, ezért a $>$ jel megfordul $<$-re: **$x < -5$**.`,
      questionTypeBadge: 'Negatív osztás',
    },
    {
      id: 'egyl8-e-6',
      question: `Mi a **legkisebb egész** megoldása a $2x - 1 > 9$ egyenlőtlenségnek?`,
      options: ['$5$', '$4$', '$7$', '$6$'],
      correctAnswer: 3,
      explanation: `$2x > 10 \\implies x > 5$. Mivel szigorú $>$ jel van, az $5$ már nem megoldás, így a legkisebb egész megoldás a **$6$**.`,
      questionTypeBadge: 'Legkisebb egész',
    },
    {
      id: 'egyl8-e-7',
      question: `Mi a **legnagyobb egész** megoldása az $x \\le -3$ egyenlőtlenségnek?`,
      options: ['$-3$', '$-4$', '$-2$', '$3$'],
      correctAnswer: 0,
      explanation: `A $\\le$ jel megengedi az egyenlőséget, így maga a **$-3$** is megoldás, és ennél nagyobb szám már nem elégíti ki a feltételt.`,
      questionTypeBadge: 'Legnagyobb egész',
    },
    {
      id: 'egyl8-e-8',
      question: `Melyik kettős egyenlőtlenséget ábrázolja az alábbi számegyenes?`,
      options: ['$-2 < x \\le 3$', '$-2 \\le x < 3$', '$-2 < x < 3$', '$-2 \\le x \\le 3$'],
      correctAnswer: 1,
      explanation: `A $-2$-nél **teli pötty** van ($\\le$), a $3$-nál **üres karika** ($<$), tehát **$-2 \\le x < 3$**.`,
      questionTypeBadge: 'Korlátos intervallum',
      figure: (
        <InequalityNumberLine
          min={-4}
          max={5}
          interval={{ from: -2, to: 3, fromInclusive: true, toInclusive: false, color: 'emerald' }}
          hideLabel
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egyl8-e-9',
      question: `Hány **egész** megoldása van a $-1 < x \\le 4$ kettős egyenlőtlenségnek?`,
      options: ['$4$', '$6$', '$5$', '$3$'],
      correctAnswer: 2,
      explanation: `A $-1$ kimarad (szigorú $<$), a $4$ viszont beleszámít ($\\le$), így az egész megoldások: $0, 1, 2, 3, 4$ — ez **$5$ darab**.`,
      questionTypeBadge: 'Egész megoldások száma',
    },
    {
      id: 'egyl8-e-10',
      question: `Egy tábla csokoládé ára $350\\text{ Ft}$. **Legfeljebb hány** tábla csokoládét vehet Kata $2000\\text{ Ft}$-ból?`,
      options: ['$6$ darabot', '$4$ darabot', '$7$ darabot', '$5$ darabot'],
      correctAnswer: 3,
      explanation: `$350x \\le 2000 \\implies x \\le \\frac{2000}{350} \\approx 5{,}71$. Egész számú csokit vehet, így legfeljebb **$5$ darabot** ($5 \\cdot 350 = 1750\\text{ Ft} \\le 2000\\text{ Ft}$).`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],

  medium: [
    {
      id: 'egyl8-m-1',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $5x - 7 \\ge 8x + 5$!`,
      options: ['$x \\le -4$', '$x \\ge -4$', '$x \\le 4$', '$x \\ge -\\frac{2}{13}$'],
      correctAnswer: 0,
      explanation: `Vonjunk ki $8x$-et és adjunk hozzá $7$-et: $-3x \\ge 12$. Negatív $-3$-mal osztva megfordul a jel: **$x \\le -4$**.`,
      questionTypeBadge: 'Kétoldali egyenlőtlenség',
    },
    {
      id: 'egyl8-m-2',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $2(x + 3) - 5(x - 1) < 2$!`,
      options: ['$x < 3$', '$x > 3$', '$x > -3$', '$x \\ge 3$'],
      correctAnswer: 1,
      explanation: `Zárójelfelbontás után: $2x + 6 - 5x + 5 < 2 \\implies -3x + 11 < 2 \\implies -3x < -9$. Negatív $-3$-mal osztva: **$x > 3$**.`,
      questionTypeBadge: 'Zárójelfelbontás',
    },
    {
      id: 'egyl8-m-3',
      question: `Oldd meg az egyenlőtlenséget a valós számok halmazán: $\\dfrac{x + 1}{2} - \\dfrac{x - 2}{3} \\le 2$!`,
      options: ['$x \\le 1$', '$x \\ge 5$', '$x \\le 5$', '$x \\le 9$'],
      correctAnswer: 2,
      explanation: `Szorozzunk pozitív $6$-tal: $3(x + 1) - 2(x - 2) \\le 12 \\implies 3x + 3 - 2x + 4 \\le 12 \\implies x + 7 \\le 12 \\implies$ **$x \\le 5$**.`,
      questionTypeBadge: 'Törtes egyenlőtlenség',
    },
    {
      id: 'egyl8-m-4',
      question: `Hány **egész** megoldása van a $-7 \\le 2x - 3 < 5$ kettős egyenlőtlenségnek?`,
      options: ['$5$', '$7$', '$4$', '$6$'],
      correctAnswer: 3,
      explanation: `Adjunk hozzá $3$-at mindhárom részhez: $-4 \\le 2x < 8$, majd osszunk $2$-vel: $-2 \\le x < 4$. Az egész megoldások: $-2, -1, 0, 1, 2, 3$ (**$6$ darab**).`,
      questionTypeBadge: 'Kettős egyenlőtlenség',
    },
    {
      id: 'egyl8-m-5',
      question: `Mi a **legnagyobb egész** megoldása a $7 - 4x > 25$ egyenlőtlenségnek?`,
      options: ['$-5$', '$-4$', '$-6$', '$4$'],
      correctAnswer: 0,
      explanation: `$-4x > 18 \\implies x < -4{,}5$. A számegyenesen $-4{,}5$-től balra eső első egész szám a **$-5$** (a $-4$ már nagyobb, mint $-4{,}5$!).`,
      questionTypeBadge: 'Negatív határérték',
    },
    {
      id: 'egyl8-m-6',
      question: `Hány **pozitív egész** megoldása van a $3x - 4 \\le 11$ egyenlőtlenségnek?`,
      options: ['$6$', '$5$', '$4$', '$7$'],
      correctAnswer: 1,
      explanation: `$3x \\le 15 \\implies x \\le 5$. A pozitív egész számok $1$-től indulnak ($0$ nem pozitív!), tehát: $1, 2, 3, 4, 5$ — ez **$5$ darab**.`,
      questionTypeBadge: 'Pozitív egész megoldások',
    },
    {
      id: 'egyl8-m-7',
      question: `Az alábbi négy egyenlőtlenség közül melyiknek a megoldáshalmaza látható a számegyenesen?`,
      options: ['$2x + 1 < 7$', '$-2x \\le -6$', '$5 - 2x \\ge -1$', '$3x - 2 > 7$'],
      correctAnswer: 2,
      explanation: `Az ábrán teli pöttyel az **$x \\le 3$** látható. A harmadik egyenlőtlenségből: $5 - 2x \\ge -1 \\implies -2x \\ge -6 \\implies x \\le 3$. ✓`,
      questionTypeBadge: 'Ábra és képlet párosítása',
      figure: (
        <InequalityNumberLine
          min={-3}
          max={6}
          interval={{ to: 3, toInclusive: true, color: 'purple' }}
          hideLabel
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egyl8-m-8',
      question: `Mennyi a $4(x - 1) < 2x + 5$ egyenlőtlenség **nemnegatív egész** megoldásainak **összege**?`,
      options: ['$6$', '$15$', '$9$', '$10$'],
      correctAnswer: 3,
      explanation: `$4x - 4 < 2x + 5 \\implies 2x < 9 \\implies x < 4{,}5$. A nemnegatív egészek: $0, 1, 2, 3, 4$, összegük $0 + 1 + 2 + 3 + 4 = \\mathbf{10}$.`,
      questionTypeBadge: 'Megoldások összege',
    },
    {
      id: 'egyl8-m-9',
      question: `Egy telefonos csomag havi alapdíja $2400\\text{ Ft}$, emellett minden megkezdett perc $30\\text{ Ft}$-ba kerül. **Legfeljebb hány** percet telefonálhatsz, ha a havi számlád nem lehet több $4500\\text{ Ft}$-nál?`,
      options: ['$70$ percet', '$69$ percet', '$71$ percet', '$150$ percet'],
      correctAnswer: 0,
      explanation: `$2400 + 30x \\le 4500 \\implies 30x \\le 2100 \\implies x \\le \\mathbf{70}$ perc.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'egyl8-m-10',
      question: `Dóri első három matekdolgozatának eredménye: $41$, $44$ és $43$ pont. **Legalább hány** pontot kell elérnie a negyedik dolgozatán, hogy a négy dolgozat átlaga **legalább $45$ pont** legyen?`,
      options: ['$51$ pontot', '$52$ pontot', '$53$ pontot', '$50$ pontot'],
      correctAnswer: 1,
      explanation: `$\\frac{41 + 44 + 43 + x}{4} \\ge 45 \\implies 128 + x \\ge 180 \\implies x \\ge \\mathbf{52}$ pont.`,
      questionTypeBadge: 'Átlagos szöveges feladat',
    },
  ],

  hard: [
    {
      id: 'egyl8-h-1',
      question: `Hány **egész** megoldása van a $-11 < 4 - 3x \\le 13$ kettős egyenlőtlenségnek?`,
      options: ['$8$', '$7$', '$9$', '$6$'],
      correctAnswer: 0,
      explanation: `Vonjunk ki $4$-et: $-15 < -3x \\le 9$. Osszunk $-3$-mal (mindkét relációjel megfordul!): $5 > x \\ge -3$, azaz $-3 \\le x < 5$. Egész megoldások: $-3, -2, -1, 0, 1, 2, 3, 4$ (**$8$ darab**).`,
      questionTypeBadge: 'Kettős egyenlőtlenség',
    },
    {
      id: 'egyl8-h-2',
      question: `Az alábbi négy egyenlőtlenség közül melyiknek **nincs megoldása** (üres halmaz, $\\emptyset$)?`,
      options: [
        '$2(x + 3) > 2x + 1$',
        '$3(x - 2) \\le 3x + 4$',
        '$4x - 5 < 2(2x - 1)$',
        '$5(x + 1) - 2x < 3x + 2$',
      ],
      correctAnswer: 3,
      explanation: `Az utolsó egyenlőtlenség rendezése: $5x + 5 - 2x < 3x + 2 \\implies 3x + 5 < 3x + 2 \\implies 5 < 2$, ami **ellentmondás**, így nincs megoldása. (Az első háromnál $6 > 1$, $-6 \\le 4$, illetve $-5 < -2$ mindig igaz!)`,
      questionTypeBadge: 'Különleges esetek',
    },
    {
      id: 'egyl8-h-3',
      question: `Mi a **legkisebb egész** megoldása a $\\dfrac{2x - 1}{3} - \\dfrac{3x + 2}{4} < -1$ egyenlőtlenségnek?`,
      options: ['$2$', '$3$', '$1$', '$4$'],
      correctAnswer: 1,
      explanation: `Szorozzunk $12$-vel: $4(2x - 1) - 3(3x + 2) < -12 \\implies 8x - 4 - 9x - 6 < -12 \\implies -x - 10 < -12 \\implies -x < -2 \\implies x > 2$. A $2$-nél nagyobb legkisebb egész szám a **$3$**.`,
      questionTypeBadge: 'Összetett törtes feladat',
    },
    {
      id: 'egyl8-h-4',
      question: `Hány **egész** szám elégíti ki egyszerre a $3(x + 2) \\ge x - 2$ és a $\\dfrac{x + 5}{2} < 4$ egyenlőtlenségeket?`,
      options: ['$6$', '$8$', '$7$', '$5$'],
      correctAnswer: 2,
      explanation: `Az elsőből: $3x + 6 \\ge x - 2 \\implies 2x \\ge -8 \\implies x \\ge -4$. A másodikból: $x + 5 < 8 \\implies x < 3$. Együtt $-4 \\le x < 3$, aminek egész megoldásai: $-4, -3, -2, -1, 0, 1, 2$ (**$7$ darab**).`,
      questionTypeBadge: 'Egyenlőtlenség-rendszer',
    },
    {
      id: 'egyl8-h-5',
      question: `Melyik $a$ szám esetén lesz a $2x - a \\le 5x + 7$ egyenlőtlenség megoldáshalmaza pontosan $x \\ge -3$?`,
      options: ['$a = 2$', '$a = -2$', '$a = 16$', '$a = -16$'],
      correctAnswer: 0,
      explanation: `Rendezzük $x$-re: $-3x \\le 7 + a \\implies x \\ge -\\frac{7 + a}{3}$. Akkor egyenlő ez $-3$-mal, ha $-\\frac{7 + a}{3} = -3 \\implies 7 + a = 9 \\implies$ **$a = 2$**.`,
      questionTypeBadge: 'Paraméteres egyenlőtlenség',
    },
    {
      id: 'egyl8-h-6',
      question: `Egy $25$ kérdéses feleletválasztós versenyen minden helyes válasz **$+4$ pontot** ér, minden hibás válaszért **$-1$ pont** jár (üresen nem marad kérdés). Bence **legalább $72$ pontot** akar szerezni. **Legalább hány** kérdésre kell helyesen válaszolnia?`,
      options: ['$19$', '$20$', '$18$', '$21$'],
      correctAnswer: 1,
      explanation: `Ha $x$ a helyes válaszok száma, akkor $25 - x$ a hibás: $4x - (25 - x) \\ge 72 \\implies 5x - 25 \\ge 72 \\implies 5x \\ge 97 \\implies x \\ge 19{,}4$. Legalább **$20$** helyes válasz kell ($20 \\cdot 4 - 5 = 75 \\ge 72$).`,
      questionTypeBadge: 'Pontverseny feladat',
    },
    {
      id: 'egyl8-h-7',
      question: `Egy egyenlő szárú háromszög alapja $x\\text{ cm}$, a két szára pedig egyaránt $(x + 4)\\text{ cm}$ hosszú. A háromszög kerülete **kevesebb, mint** $41\\text{ cm}$, az alapja viszont **legalább** $5\\text{ cm}$. Hány különböző **egész** értéket vehet fel $x$?`,
      options: ['$5$', '$7$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `A kerületből: $x + 2(x + 4) < 41 \\implies 3x + 8 < 41 \\implies 3x < 33 \\implies x < 11$. Az alsó korláttal együtt $5 \\le x < 11$, és a háromszög-egyenlőtlenség is teljesül ($2x + 8 > x$). Így $x \\in \\{5, 6, 7, 8, 9, 10\\}$, ami **$6$ darab** érték.`,
      questionTypeBadge: 'Geometriai feltétel',
    },
    {
      id: 'egyl8-h-8',
      question: `Az ábrán egy kettős egyenlőtlenség megoldáshalmaza látható. Mennyi az ide tartozó **egész** megoldások **összege**?`,
      options: ['$-3$', '$-1$', '$2$', '$0$'],
      correctAnswer: 3,
      explanation: `Az ábra a $-3 < x \\le 2$ intervallumot mutatja ($-3$ üres karika, $2$ teli pötty). Az egész megoldások: $-2, -1, 0, 1, 2$, amelyek összege $(-2 + 2) + (-1 + 1) + 0 = \\mathbf{0}$.`,
      questionTypeBadge: 'Ábra és összegzés',
      figure: (
        <InequalityNumberLine
          min={-4}
          max={4}
          interval={{ from: -3, to: 2, fromInclusive: false, toInclusive: true, color: 'purple' }}
          hideLabel
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egyl8-h-9',
      question: `Három egymást követő páratlan egész szám összege **nagyobb $51$-nél**, de **legfeljebb $69$**. Hány ilyen számhármas létezik?`,
      options: ['$3$ darab', '$4$ darab', '$2$ darab', '$6$ darab'],
      correctAnswer: 0,
      explanation: `Legyen a három szám $n, n+2, n+4$ ($n$ páratlan). Összegük $3n + 6$, így $51 < 3n + 6 \\le 69 \\implies 45 < 3n \\le 63 \\implies 15 < n \\le 21$. A tartományba eső páratlan számok: $17, 19, 21$ — tehát **$3$ darab** számhármas van.`,
      questionTypeBadge: 'Számelméleti feltétel',
    },
    {
      id: 'egyl8-h-10',
      question: `Egy uszoda két bérletet kínál: az A csomag $3200\\text{ Ft}$ havidíj mellett belépésenként $600\\text{ Ft}$, míg a B csomag havidíj nélkül belépésenként $1100\\text{ Ft}$-ba kerül. **Legalább hány** alkalommal kell egy hónapban uszodába menned, hogy az A csomag **olcsóbb** legyen, mint a B?`,
      options: ['$6$ alkalommal', '$7$ alkalommal', '$8$ alkalommal', '$5$ alkalommal'],
      correctAnswer: 1,
      explanation: `$3200 + 600x < 1100x \\implies 3200 < 500x \\implies x > 6{,}4$. Egész számú alkalomról van szó, így legalább **$7$ alkalommal** kell menni ($7$-nél A: $7400\\text{ Ft}$, B: $7700\\text{ Ft}$).`,
      questionTypeBadge: 'Tarifa-összehasonlítás',
    },
  ],

  cheatSheets: [
    {
      title: 'Magyar kulcsszavak és jelek',
      items: [
        'legalább / minimum / nem kisebb → ≥ (a határszám IS beletartozik)',
        'több mint / nagyobb → > (a határszám NEM tartozik bele)',
        'legfeljebb / maximum / nem nagyobb → ≤ (a határszám IS beletartozik)',
        'kevesebb mint / kisebb → < (a határszám NEM tartozik bele)',
      ],
    },
    {
      title: 'Megoldás és a negatív szorzás szabálya',
      items: [
        'Összeadás, kivonás, pozitív számmal szorzás/osztás → a relációjel iránya MARAD.',
        'Negatív számmal szorzás vagy osztás → a relációjel iránya MEGFORDUL (< ↔ >, ≤ ↔ ≥)!',
        'Mindig ellenőrizz egy határközeli számmal az eredeti egyenlőtlenségben!',
      ],
    },
    {
      title: 'Számegyeneses ábrázolás',
      items: [
        'Szigorú jel (<, >) → üres karika (○) a határszámnál.',
        'Megengedő jel (≤, ≥) → teli pötty (●) a határszámnál.',
        'x > a jobbra mutat, x < a balra mutat (olvasd mindig x-szel a bal oldalon!).',
      ],
    },
    {
      title: 'Kettős egyenlőtlenség és egész megoldások',
      items: [
        'Kettős egyenlőtlenségnél mindhárom részen egyszerre végezzük el ugyanazt a műveletet.',
        'Pozitív egész: 1-től indul; nemnegatív egész: 0-tól indul; egész: negatívak is!',
        'Szöveges feladatban: „legfeljebb” → lefelé, „legalább” → felfelé kerekíts egészre!',
      ],
    },
  ],
};
