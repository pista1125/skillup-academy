import type { PracticeQuizSet } from '../../../../types';
import {
  AreaModelDistributive,
  DistributiveArrows,
  FactoringBridge,
  NestedBracketLayers,
} from '../figures';

/**
 * 4.3 Zárójelfelbontás és kiemelés – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Előjelek zárójel előtt, disztributivitás (negatív és törtes szorzók), egymásba ágyazott zárójelek,
 * kiemelés közös tényezővel (szám, betű, −1, zárójeles tényező), törtek egyszerűsítése, igazolások.
 */
export const zarojelQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'zar8-e-1',
      question: `Bontsd fel a zárójelet és vond össze az egynemű tagokat: $5x + (3x - 7)$!`,
      options: ['$8x - 7$', '$8x + 7$', '$2x - 7$', '$15x - 35$'],
      correctAnswer: 0,
      explanation: `A zárójel előtt $+$ áll, ezért a belső előjelek változatlanok maradnak: $5x + 3x - 7 = \\mathbf{8x - 7}$.`,
      questionTypeBadge: 'Plusz előjel',
    },
    {
      id: 'zar8-e-2',
      question: `Bontsd fel a zárójelet és egyszerűsíts: $9x - (4x - 6)$!`,
      options: ['$5x - 6$', '$5x + 6$', '$13x - 6$', '$13x + 6$'],
      correctAnswer: 1,
      explanation: `A mínusz előjel a zárójel mindkét tagjának előjelét megfordítja: $9x - 4x + 6 = \\mathbf{5x + 6}$.`,
      questionTypeBadge: 'Mínusz előjel',
    },
    {
      id: 'zar8-e-3',
      question: `Melyik kifejezés adja meg az ábrán látható téglalap teljes területét, azaz a $3(x + 5)$ szorzatot?`,
      options: ['$3x + 5$', '$x + 15$', '$3x + 15$', '$8x$'],
      correctAnswer: 2,
      explanation: `A két rész-téglalap területe $3 \\cdot x = 3x$ és $3 \\cdot 5 = 15$, így a teljes terület $\\mathbf{3x + 15}$.`,
      questionTypeBadge: 'Területmodell',
      figure: (
        <AreaModelDistributive
          heightLabel="3"
          leftWidthLabel="x"
          rightWidthLabel="5"
          leftAreaLabel="?"
          rightAreaLabel="?"
          hideFormula
          maxWidth={360}
        />
      ),
    },
    {
      id: 'zar8-e-4',
      question: `Bontsd fel az ábrán látható zárójelet: $-2(4x - 3)$!`,
      options: ['$-8x - 6$', '$-8x - 3$', '$8x - 6$', '$-8x + 6$'],
      correctAnswer: 3,
      explanation: `$(-2) \\cdot 4x = -8x$ és $(-2) \\cdot (-3) = +6$, ezért az eredmény $\\mathbf{-8x + 6}$.`,
      questionTypeBadge: 'Negatív szorzó',
      figure: (
        <DistributiveArrows
          multiplier="−2"
          term1="4x"
          term2="− 3"
          signNote1="− · + = ?"
          signNote2="− · − = ?"
          hideResult
          maxWidth={360}
        />
      ),
    },
    {
      id: 'zar8-e-5',
      question: `Végezd el a szorzást: $(3a - 4) \\cdot 5$!`,
      options: ['$15a - 20$', '$15a - 4$', '$3a - 20$', '$8a - 9$'],
      correctAnswer: 0,
      explanation: `Jobb oldali szorzónál is minden tagot megszorzunk $5$-tel: $3a \\cdot 5 - 4 \\cdot 5 = \\mathbf{15a - 20}$.`,
      questionTypeBadge: 'Disztributivitás',
    },
    {
      id: 'zar8-e-6',
      question: `Bontsd fel a zárójelet: $3x(x - 2)$!`,
      options: ['$3x^2 - 2$', '$3x^2 - 6x$', '$3x - 6x$', '$4x^2 - 6$'],
      correctAnswer: 1,
      explanation: `$3x \\cdot x = 3x^2$ és $3x \\cdot (-2) = -6x$, így a helyes alak $\\mathbf{3x^2 - 6x}$.`,
      questionTypeBadge: 'Betűs szorzó',
    },
    {
      id: 'zar8-e-7',
      question: `Emeld ki a legnagyobb közös tényezőt: $8x + 12$!`,
      options: ['$2(4x + 12)$', '$4(2x + 12)$', '$4(2x + 3)$', '$8(x + 4)$'],
      correctAnswer: 2,
      explanation: `A $8$ és a $12$ legnagyobb közös osztója $4$: $8x + 12 = 4 \\cdot 2x + 4 \\cdot 3 = \\mathbf{4(2x + 3)}$.`,
      questionTypeBadge: 'Szám kiemelése',
    },
    {
      id: 'zar8-e-8',
      question: `Alakítsd teljes szorzattá a $5x^2 - 10x$ kifejezést!`,
      options: ['$5(x^2 - 2x)$', '$x(5x - 10)$', '$5x(x - 2)$', '$5x(x + 2)$'],
      correctAnswer: 2,
      explanation: `Az együtthatók LNKO-ja $5$, a közös változó $x$, így a legnagyobb közös tényező $5x$: $\\mathbf{5x(x - 2)}$.`,
      questionTypeBadge: 'Kiemelés betűvel',
      figure: (
        <FactoringBridge
          expandedExpr="5x² − 10x"
          breakdownLeft="?"
          breakdownRight="?"
          gcfLabel="Közös tényező (LNKO): ?"
          hideFactored
          maxWidth={380}
        />
      ),
    },
    {
      id: 'zar8-e-9',
      question: `Emeld ki a közös tényezőt: $7a^2 + 7a$!`,
      options: ['$7a(a + 0)$', '$7a(a + 7)$', '$7(a^2 + a)$', '$7a(a + 1)$'],
      correctAnswer: 3,
      explanation: `A közös tényező $7a$. Mivel $7a : 7a = 1$, a zárójelben $\\mathbf{7a(a + 1)}$ marad.`,
      questionTypeBadge: 'Teljes tag kiemelése',
    },
    {
      id: 'zar8-e-10',
      question: `Egyszerűsítsd a törtet kiemeléssel: $\\frac{6x + 9}{3}$!`,
      options: ['$2x + 3$', '$2x + 9$', '$6x + 3$', '$3x + 3$'],
      correctAnswer: 0,
      explanation: `Kiemelve $3$-at a számlálóból: $\\frac{3(2x + 3)}{3} = \\mathbf{2x + 3}$.`,
      questionTypeBadge: 'Tört egyszerűsítése',
    },
  ],

  medium: [
    {
      id: 'zar8-m-1',
      question: `Bontsd fel a zárójeleket és vond össze az egynemű tagokat: $4(2x - 3) - 3(x - 1)$!`,
      options: ['$5x - 15$', '$5x - 9$', '$5x + 9$', '$11x - 15$'],
      correctAnswer: 1,
      explanation: `$4(2x - 3) - 3(x - 1) = 8x - 12 - 3x + 3 = \\mathbf{5x - 9}$.`,
      questionTypeBadge: 'Összetett felbontás',
    },
    {
      id: 'zar8-m-2',
      question: `Hozd a legegyszerűbb alakra: $2(a + 3b) - (4a - b) - 3(b - a)$!`,
      options: ['$a + 4b$', '$-a + 4b$', '$a + 2b$', '$a + 10b$'],
      correctAnswer: 0,
      explanation: `$2a + 6b - 4a + b - 3b + 3a = (2 - 4 + 3)a + (6 + 1 - 3)b = \\mathbf{a + 4b}$.`,
      questionTypeBadge: 'Kétváltozós kifejezés',
    },
    {
      id: 'zar8-m-3',
      question: `Egyszerűsítsd a törtes szorzót tartalmazó kifejezést: $12 \\cdot \\left(\\frac{x}{3} - \\frac{1}{4}\\right) - 6 \\cdot \\left(\\frac{x}{2} + \\frac{1}{3}\\right)$!`,
      options: ['$x - 1$', '$x - 5$', '$7x - 5$', '$x + 5$'],
      correctAnswer: 1,
      explanation: `$12 \\cdot \\frac{x}{3} - 12 \\cdot \\frac{1}{4} - 6 \\cdot \\frac{x}{2} - 6 \\cdot \\frac{1}{3} = 4x - 3 - 3x - 2 = \\mathbf{x - 5}$.`,
      questionTypeBadge: 'Törtes szorzó',
    },
    {
      id: 'zar8-m-4',
      question: `Bontsd fel belülről kifelé az ábrán látható kifejezést: $3 \\cdot \\left[4x - (x + 2)\\right]$!`,
      options: ['$9x - 2$', '$9x + 6$', '$9x - 6$', '$15x - 6$'],
      correctAnswer: 2,
      explanation: `Először belül: $4x - x - 2 = 3x - 2$. Ezután $3 \\cdot (3x - 2) = \\mathbf{9x - 6}$.`,
      questionTypeBadge: 'Egymásba ágyazott zárójel',
      figure: (
        <NestedBracketLayers
          outerPrefix="3 · [ 4x − "
          innerContent="(x + 2)"
          outerSuffix=" ]"
          step1Text="1. lépés (belső): −(x + 2) = −x − 2"
          step2Text="2. lépés (belül összevonás): 4x − x − 2 = 3x − 2"
          hideFinal
          maxWidth={380}
        />
      ),
    },
    {
      id: 'zar8-m-5',
      question: `Egyszerűsítsd az egymásba ágyazott zárójeles kifejezést: $5x - \\left[2x - 3(x - 1)\\right]$!`,
      options: ['$4x + 3$', '$6x + 3$', '$4x - 3$', '$6x - 3$'],
      correctAnswer: 3,
      explanation: `Belül: $2x - 3x + 3 = -x + 3$. Külső mínusszal: $5x - (-x + 3) = 5x + x - 3 = \\mathbf{6x - 3}$.`,
      questionTypeBadge: 'Egymásba ágyazott zárójel',
    },
    {
      id: 'zar8-m-6',
      question: `Alakítsd teljes szorzattá: $18a^2b - 12ab^2$!`,
      options: ['$6ab(3a - 2b)$', '$6a(3ab - 2b^2)$', '$3ab(6a - 4b)$', '$6ab(3a + 2b)$'],
      correctAnswer: 0,
      explanation: `$\\text{LNKO}(18; 12) = 6$, és mindkét tagban szerepel az $a$ és a $b$ is, így $6ab$-t emelünk ki: $\\mathbf{6ab(3a - 2b)}$.`,
      questionTypeBadge: 'Többváltozós kiemelés',
    },
    {
      id: 'zar8-m-7',
      question: `Melyik kifejezés egyenlő a $-6x^2 + 9x - 3$ kifejezéssel, ha $-3$-at emelünk ki belőle?`,
      options: [
        '$-3(2x^2 + 3x - 1)$',
        '$-3(2x^2 - 3x + 1)$',
        '$-3(2x^2 - 3x - 1)$',
        '$-3(2x^2 - 3x)$',
      ],
      correctAnswer: 1,
      explanation: `Negatív tényező kiemelésekor minden belső tag előjele ellentettjére vált: $\\mathbf{-3(2x^2 - 3x + 1)}$.`,
      questionTypeBadge: 'Negatív kiemelés',
    },
    {
      id: 'zar8-m-8',
      question: `Alakítsd szorzattá a közös zárójeles tényező kiemelésével: $a(x - 4) + 5(x - 4)$!`,
      options: ['$(x - 4)(a - 5)$', '$5a(x - 4)$', '$(x - 4)(a + 5)$', '$(x + 4)(a + 5)$'],
      correctAnswer: 2,
      explanation: `Mindkét tagban közös az $(x - 4)$ tényező, ezt kiemelve $\\mathbf{(x - 4)(a + 5)}$ adódik.`,
      questionTypeBadge: 'Zárójeles kiemelés',
    },
    {
      id: 'zar8-m-9',
      question: `Egyszerűsítsd a törtet ($x \\neq 0$): $\\frac{12x^2 - 8x}{4x}$!`,
      options: ['$3x - 8$', '$3x^2 - 2$', '$8x - 2$', '$3x - 2$'],
      correctAnswer: 3,
      explanation: `A számlálóból $4x$-et kiemelve: $\\frac{4x(3x - 2)}{4x} = \\mathbf{3x - 2}$.`,
      questionTypeBadge: 'Tört egyszerűsítése',
    },
    {
      id: 'zar8-m-10',
      question: `Bontsd fel két kéttagú szorzatát és vond össze: $(x + 4)(x - 3)$!`,
      options: ['$x^2 + x - 12$', '$x^2 - 12$', '$x^2 - x - 12$', '$x^2 + 7x - 12$'],
      correctAnswer: 0,
      explanation: `Minden tagot minden taggal szorozva: $x^2 - 3x + 4x - 12 = \\mathbf{x^2 + x - 12}$.`,
      questionTypeBadge: 'Kéttagúak szorzata',
    },
  ],

  hard: [
    {
      id: 'zar8-h-1',
      question: `Egyszerűsítsd a kifejezést: $4x - 2 \\cdot \\left[5x - (x - 4) - 2(x + 1)\\right]$!`,
      options: ['$-4$', '$4$', '$4x - 4$', '$-4x - 4$'],
      correctAnswer: 0,
      explanation: `Belül: $5x - x + 4 - 2x - 2 = 2x + 2$. Külsővel együtt: $4x - 2(2x + 2) = 4x - 4x - 4 = \\mathbf{-4}$.`,
      questionTypeBadge: 'Többszörös zárójel',
    },
    {
      id: 'zar8-h-2',
      question: `Melyik $k$ szám esetén teljesül minden $x$-re, hogy $3(2x - 5) - k(x - 3) = 2x - 3$?`,
      options: ['$k = 2$', '$k = 4$', '$k = -4$', '$k = 8$'],
      correctAnswer: 1,
      explanation: `Bal oldal felbontva: $6x - 15 - kx + 3k = (6 - k)x + (3k - 15)$. Az $x$ együtthatójából $6 - k = 2 \\implies k = \\mathbf{4}$ (és $3 \\cdot 4 - 15 = -3$ is stimmel).`,
      questionTypeBadge: 'Ismeretlen együttható',
    },
    {
      id: 'zar8-h-3',
      question: `Egyszerűsítsd ($x \\neq 0$): $\\frac{9x^2 + 6x}{3x} - \\frac{4x - 10}{2}$!`,
      options: ['$x - 3$', '$5x - 3$', '$x + 7$', '$5x + 7$'],
      correctAnswer: 2,
      explanation: `Az első tört $3x + 2$, a második $2x - 5$. A kivonásnál figyelj a zárójelre: $(3x + 2) - (2x - 5) = 3x + 2 - 2x + 5 = \\mathbf{x + 7}$.`,
      questionTypeBadge: 'Törtek különbsége',
    },
    {
      id: 'zar8-h-4',
      question: `Alakítsd szorzattá a $3x(a - b) + 2(b - a)$ kifejezést!`,
      options: [
        '$(a - b)(3x + 2)$',
        '$(a + b)(3x - 2)$',
        '$(b - a)(3x - 2)$',
        '$(a - b)(3x - 2)$',
      ],
      correctAnswer: 3,
      explanation: `Mivel $b - a = -(a - b)$, a kifejezés $3x(a - b) - 2(a - b)$ alakú, amiből $(a - b)$-t kiemelve $\\mathbf{(a - b)(3x - 2)}$ adódik.`,
      questionTypeBadge: 'Ellentett tényező',
    },
    {
      id: 'zar8-h-5',
      question: `Ha $a + b = 7$ és $x - y = -4$, akkor mennyi a $3a(x - y) + 3b(x - y)$ kifejezés értéke?`,
      options: ['$-84$', '$84$', '$-28$', '$-21$'],
      correctAnswer: 0,
      explanation: `Emeljük ki a $3(x - y)$ közös tényezőt: $3(x - y)(a + b) = 3 \\cdot (-4) \\cdot 7 = \\mathbf{-84}$.`,
      questionTypeBadge: 'Érték kiemeléssel',
    },
    {
      id: 'zar8-h-6',
      question: `Melyik számmal osztható **biztosan** a $4(3n + 2) - 2(3n - 5)$ kifejezés értéke minden $n$ egész szám esetén?`,
      options: ['$4$-gyel', '$6$-tal', '$9$-cel', '$12$-vel'],
      correctAnswer: 1,
      explanation: `Felbontva: $12n + 8 - 6n + 10 = 6n + 18 = \\mathbf{6(n + 3)}$, ami minden egész $n$-re osztható **$6$-tal**.`,
      questionTypeBadge: 'Oszthatóság igazolása',
    },
    {
      id: 'zar8-h-7',
      question: `Egy téglalap két részének területe $8x^2$ és $20x$ ($x > 0$), közös magasságuk $4x$. Mennyi a teljes téglalap **kerülete**?`,
      options: ['$6x + 5$', '$10x + 10$', '$12x + 10$', '$12x + 5$'],
      correctAnswer: 2,
      explanation: `Kiemeléssel $8x^2 + 20x = 4x(2x + 5)$, tehát a teljes szélesség $2x + 5$. A kerület $2(4x + 2x + 5) = 2(6x + 5) = \\mathbf{12x + 10}$.`,
      questionTypeBadge: 'Geometriai kiemelés',
      figure: (
        <AreaModelDistributive
          heightLabel="4x"
          leftWidthLabel="?"
          rightWidthLabel="?"
          leftAreaLabel="8x²"
          rightAreaLabel="20x"
          hideFormula
          maxWidth={360}
        />
      ),
    },
    {
      id: 'zar8-h-8',
      question: `Bontsd fel és egyszerűsítsd: $(2x - 3)(x + 4) - 2x(x + 1)$!`,
      options: ['$7x - 12$', '$3x + 12$', '$4x^2 + 3x - 12$', '$3x - 12$'],
      correctAnswer: 3,
      explanation: `$(2x - 3)(x + 4) = 2x^2 + 5x - 12$. Ebből kivonva $2x^2 + 2x$-et: $(2x^2 + 5x - 12) - 2x^2 - 2x = \\mathbf{3x - 12}$.`,
      questionTypeBadge: 'Kéttagúak és összevonás',
    },
    {
      id: 'zar8-h-9',
      question: `Alakítsd két tényező szorzatává csoportosítással: $ax + ay + 2x + 2y$!`,
      options: ['$(x + y)(a + 2)$', '$(x + 2)(a + y)$', '$2a(x + y)$', '$(x - y)(a + 2)$'],
      correctAnswer: 0,
      explanation: `Páronként kiemelve: $a(x + y) + 2(x + y) = \\mathbf{(x + y)(a + 2)}$.`,
      questionTypeBadge: 'Csoportosítás',
    },
    {
      id: 'zar8-h-10',
      question: `Egyszerűsítsd a kifejezést ($x \\neq 0$): $\\frac{x(x + 3) + 2(x + 3) - 6}{x}$!`,
      options: ['$x + 3$', '$x + 5$', '$x + 6$', '$2x + 5$'],
      correctAnswer: 1,
      explanation: `A számláló felbontva: $x^2 + 3x + 2x + 6 - 6 = x^2 + 5x = x(x + 5)$. Ezért $\\frac{x(x + 5)}{x} = \\mathbf{x + 5}$.`,
      questionTypeBadge: 'Összetett algebrai tört',
    },
  ],

  cheatSheets: [
    {
      title: 'Előjelek és disztributivitás',
      items: [
        '$+(a - b) = a - b$, viszont $-(a - b) = -a + b$ (minden belső előjel fordul!).',
        '$c(a + b) = ca + cb$, negatív szorzónál: $-3(2x - 5) = -6x + 15$.',
        'Törteknél válassz közös többszöröst vagy bonts tagonként: $6(\\frac{x}{2} - \\frac{1}{3}) = 3x - 2$.',
      ],
    },
    {
      title: 'Egymásba ágyazott zárójelek',
      items: [
        'Mindig BELÜLRŐL KIFELÉ haladj: először a $( \\dots )$, utána a $[ \\dots ]$!',
        'Minden szint felbontása után azonnal vond össze az egynemű tagokat!',
        'Ellenőrzés: helyettesíts be pl. $x = 2$-t az eredetibe és a végeredménybe is!',
      ],
    },
    {
      title: 'Kiemelés közös tényezővel',
      items: [
        'Keresd meg a számok LNKO-ját és a közös változók legkisebb hatványát: $6x^2 - 9x = 3x(2x - 3)$.',
        'Teljes tag kiemelésekor $1$ marad a helyén: $5x^2 + 5x = 5x(x + 1)$, NEM $0$!',
        'Ellentett kifejezésnél emelj ki $-1$-et: $b - a = -(a - b)$.',
      ],
    },
    {
      title: 'Algebrai törtek egyszerűsítése',
      items: [
        'Összeadandó taggal tilos egyszerűsíteni — először emelj ki a számlálóban!',
        '$\\frac{6x + 12}{3} = \\frac{3(2x + 4)}{3} = 2x + 4$; $\\frac{8x^2 - 4x}{4x} = 2x - 1$ ($x \\neq 0$).',
        'Törtek kivonásánál a második tört eredménye köré képzelj zárójelet!',
      ],
    },
  ],
};
