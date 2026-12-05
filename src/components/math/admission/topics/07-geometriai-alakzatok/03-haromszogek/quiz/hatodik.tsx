import type { PracticeQuizSet } from '../../../../types';
import { TriangleBySidesFigure, TriangleQuizDiagramFigure } from '../figures';

/**
 * 7.3 Háromszögek – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Témakörök: oldalak és szögek szerinti osztályozás, belső szögek összege (180°),
 * derékszögű, egyenlő szárú és szabályos háromszögek szögei.
 */
export const haromszogekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'har6-e-1',
      question: `Hány fok a háromszög belső szögeinek összege?`,
      options: ['$90^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
      correctAnswer: 1,
      explanation: `Minden háromszög három belső szögének összege mindig pontosan **$180^\\circ$**.`,
      questionTypeBadge: 'Belső szögek összege',
    },
    {
      id: 'har6-e-2',
      question: `Mi a neve annak a háromszögnek, amelynek minden oldala egyenlő hosszúságú?`,
      options: ['Derékszögű háromszög', 'Egyenlő szárú háromszög', 'Szabályos (egyenlő oldalú) háromszög', 'Tompaszögű háromszög'],
      correctAnswer: 2,
      explanation: `A **szabályos (egyenlő oldalú) háromszög** mindhárom oldala egyforma hosszú, és mindhárom szöge $60^\\circ$.`,
      questionTypeBadge: 'Osztályozás',
    },
    {
      id: 'har6-e-3',
      question: `Hány fokos a szabályos háromszög egy belső szöge?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `A három egyenlő szög összege $180^\\circ$, így egy szög $180^\\circ : 3 = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'har6-e-4',
      question: `Egy háromszög két belső szöge $50^\\circ$ és $70^\\circ$. Hány fokos a harmadik szöge?`,
      options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$', '$80^\\circ$'],
      correctAnswer: 1,
      explanation: `$180^\\circ - (50^\\circ + 70^\\circ) = 180^\\circ - 120^\\circ = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <TriangleQuizDiagramFigure
          kind="general"
          angles={['50°', '70°', '?']}
          title="Számítsd ki a C csúcsnál lévő szöget!"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har6-e-5',
      question: `Egy derékszögű háromszög egyik hegyesszöge $35^\\circ$. Hány fokos a másik hegyesszöge?`,
      options: ['$45^\\circ$', '$55^\\circ$', '$65^\\circ$', '$145^\\circ$'],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben a két hegyesszög összege $90^\\circ$, tehát $90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
      figure: (
        <TriangleQuizDiagramFigure
          kind="right"
          showRightAngle={true}
          angles={['', '35°', '?']}
          title="Derékszögű háromszög két hegyesszöge"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har6-e-6',
      question: `Egy háromszög szögei $35^\\circ$, $45^\\circ$ és $100^\\circ$. Milyen fajta ez a háromszög a szögei szerint?`,
      options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű', 'Szabályos'],
      correctAnswer: 2,
      explanation: `Mivel van benne $90^\\circ$-nál nagyobb ($100^\\circ$-os) szög, a háromszög **tompaszögű**.`,
      questionTypeBadge: 'Osztályozás szögek szerint',
    },
    {
      id: 'har6-e-7',
      question: `Hogy hívjuk a derékszögű háromszögben a derékszöggel szemközti leghosszabb oldalt?`,
      options: ['Befogó', 'Átfogó', 'Alap', 'Szár'],
      correctAnswer: 1,
      explanation: `A derékszöggel szemben lévő oldal az **átfogó**, a derékszöget közrefogó két oldal pedig a befogók.`,
      questionTypeBadge: 'Szakkifejezések',
    },
    {
      id: 'har6-e-8',
      question: `Egy háromszög két szöge $65^\\circ$ és $65^\\circ$. Hány fokos a harmadik szöge?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$65^\\circ$'],
      correctAnswer: 1,
      explanation: `$180^\\circ - (65^\\circ + 65^\\circ) = 180^\\circ - 130^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'har6-e-9',
      question: `Melyik állítás IGAZ az ábra jobb oldali (zöld) háromszögéről?`,
      options: [
        'Minden szöge $60^\\circ$-os és minden oldala egyenlő',
        'Csak két oldala egyenlő hosszú',
        'Van benne egy $90^\\circ$-os szög',
        'Mindhárom szöge különböző',
      ],
      correctAnswer: 0,
      explanation: `A jobb oldali zöld háromszög mindhárom oldalán egyforma vonás van: ez a **szabályos háromszög**, minden szöge $60^\\circ$.`,
      questionTypeBadge: 'Ábraolvasás',
      figure: (
        <TriangleBySidesFigure
          showAngleEqualities={true}
          hideLabels={true}
          ariaText="Három háromszög oldal- és szögjelölésekkel"
          maxWidth={460}
        />
      ),
    },
    {
      id: 'har6-e-10',
      question: `Lehetséges-e olyan háromszög, amelynek belső szögei $50^\\circ$, $60^\\circ$ és $80^\\circ$?`,
      options: [
        'Igen, mert mindegyik kisebb $90^\\circ$-nál',
        'Nem, mert az összegük $190^\\circ$, nem $180^\\circ$',
        'Igen, mert pontosan $3$ belső szöge van',
        'Nem, mert nincs köztük $90^\\circ$-os szög',
      ],
      correctAnswer: 1,
      explanation: `$50^\\circ + 60^\\circ + 80^\\circ = 190^\\circ \\neq 180^\\circ$, tehát ilyen háromszög **nem létezik**.`,
      questionTypeBadge: 'Létezési feltétel',
    },
  ],
  medium: [
    {
      id: 'har6-m-1',
      question: `Egy egyenlő szárú háromszög szárszöge $40^\\circ$. Hány fokosak az alapon fekvő szögei?`,
      options: ['$40^\\circ$ és $40^\\circ$', '$60^\\circ$ és $60^\\circ$', '$70^\\circ$ és $70^\\circ$', '$80^\\circ$ és $80^\\circ$'],
      correctAnswer: 2,
      explanation: `Az alapszögek összege: $180^\\circ - 40^\\circ = 140^\\circ$. Egy alapszög: $140^\\circ : 2 = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
      figure: (
        <TriangleQuizDiagramFigure
          kind="isosceles"
          angles={['?', '?', '40°']}
          title="Egyenlő szárú háromszög 40°-os szárszöggel"
          maxWidth={295}
        />
      ),
    },
    {
      id: 'har6-m-2',
      question: `Egy egyenlő szárú háromszög egyik alapon fekvő szöge $52^\\circ$. Hány fokos a szárszöge?`,
      options: ['$52^\\circ$', '$64^\\circ$', '$76^\\circ$', '$128^\\circ$'],
      correctAnswer: 2,
      explanation: `Mindkét alapszög $52^\\circ$, így a szárszög: $180^\\circ - 2 \\cdot 52^\\circ = 180^\\circ - 104^\\circ = \\mathbf{76^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
      figure: (
        <TriangleQuizDiagramFigure
          kind="isosceles"
          angles={['52°', '52°', '?']}
          title="Számítsd ki a szárszöget!"
          maxWidth={295}
        />
      ),
    },
    {
      id: 'har6-m-3',
      question: `Mekkorák egy **derékszögű egyenlő szárú** háromszög hegyesszögei?`,
      options: ['$30^\\circ$ és $60^\\circ$', '$40^\\circ$ és $50^\\circ$', '$45^\\circ$ és $45^\\circ$', '$60^\\circ$ és $60^\\circ$'],
      correctAnswer: 2,
      explanation: `A derékszög $90^\\circ$, a másik két szög egyenlő és összegük $90^\\circ$, tehát $90^\\circ : 2 = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Speciális háromszög',
      figure: (
        <TriangleQuizDiagramFigure
          kind="right-isosceles"
          showRightAngle={true}
          angles={['', '?', '?']}
          title="Derékszögű egyenlő szárú háromszög"
          maxWidth={295}
        />
      ),
    },
    {
      id: 'har6-m-4',
      question: `Az alábbiak közül melyik háromszög-fajta **LEHETETLEN**?`,
      options: [
        'Tompaszögű egyenlő szárú háromszög',
        'Derékszögű szabályos háromszög',
        'Derékszögű általános háromszög',
        'Hegyesszögű egyenlő szárú háromszög',
      ],
      correctAnswer: 1,
      explanation: `A szabályos háromszög minden szöge kötelezően $60^\\circ$, ezért sosem lehet benne $90^\\circ$-os szög (sem tompaszög)!`,
      questionTypeBadge: 'Kettős osztályozás',
    },
    {
      id: 'har6-m-5',
      question: `Egy egyenlő szárú háromszög szárszöge $108^\\circ$. Milyen a háromszög a szögei szerint, és mekkora egy alapszöge?`,
      options: [
        'Hegyesszögű, alapszöge $36^\\circ$',
        'Tompaszögű, alapszöge $36^\\circ$',
        'Tompaszögű, alapszöge $72^\\circ$',
        'Derékszögű, alapszöge $45^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Mivel $108^\\circ > 90^\\circ$, a háromszög **tompaszögű**. Az alapszög: $(180^\\circ - 108^\\circ) : 2 = 72^\\circ : 2 = \\mathbf{36^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'har6-m-6',
      question: `Egy háromszög két szöge egyenlő, a harmadik szöge pedig pontosan **kétszer** akkora, mint az egyik egyenlő szög. Hány fokosak a szögek?`,
      options: [
        '$30^\\circ, 30^\\circ, 60^\\circ$',
        '$45^\\circ, 45^\\circ, 90^\\circ$',
        '$40^\\circ, 40^\\circ, 100^\\circ$',
        '$36^\\circ, 36^\\circ, 72^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Az alapszögek $1-1$ rész, a harmadik szög $2$ rész: összesen $1 + 1 + 2 = 4$ egyenlő rész ad ki $180^\\circ$-ot. $1$ rész $= 180^\\circ : 4 = 45^\\circ$, tehát $45^\\circ, 45^\\circ, 90^\\circ$.`,
      questionTypeBadge: 'Részekre osztás',
    },
    {
      id: 'har6-m-7',
      question: `Egy háromszög belső szögeinek aránya $2 : 3 : 4$. Hány fokos a háromszög **legnagyobb** szöge?`,
      options: ['$40^\\circ$', '$60^\\circ$', '$80^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Összesen $2 + 3 + 4 = 9$ egyenlő rész ad ki $180^\\circ$-ot. Egy rész: $180^\\circ : 9 = 20^\\circ$. A legnagyobb szög: $4 \\cdot 20^\\circ = \\mathbf{80^\\circ}$.`,
      questionTypeBadge: 'Szögek aránya',
    },
    {
      id: 'har6-m-8',
      question: `Egy egyenlő szárú háromszög egyik szöge **$100^\\circ$**. Hány különböző háromszögnek felelhet meg ez a leírás (szögek szempontjából)?`,
      options: [
        'Egynek sem, mert $100^\\circ$ túl nagy',
        'Csak egynek ($100^\\circ, 40^\\circ, 40^\\circ$)',
        'Kettőnek ($100^\\circ, 40^\\circ, 40^\\circ$ és $100^\\circ, 100^\\circ, \\dots$)',
        'Végtelen sok különböző szöghármas lehet',
      ],
      correctAnswer: 1,
      explanation: `A $100^\\circ$ nem lehet alapszög (mert $100^\\circ + 100^\\circ = 200^\\circ > 180^\\circ$), ezért **biztosan** csak a szárszög lehet! Így a szögek egyértelműen $100^\\circ, 40^\\circ, 40^\\circ$.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'har6-m-9',
      question: `Egy háromszög két szöge $42^\\circ$ és $48^\\circ$. Melyik csoportba tartozik a háromszög az oldalak és a szögek szerint?`,
      options: [
        'Egyenlő szárú és hegyesszögű',
        'Általános és derékszögű',
        'Általános és tompaszögű',
        'Szabályos és hegyesszögű',
      ],
      correctAnswer: 1,
      explanation: `A harmadik szög $180^\\circ - (42^\\circ + 48^\\circ) = 90^\\circ$, tehát **derékszögű**. Mivel mindhárom szöge különböző ($42^\\circ, 48^\\circ, 90^\\circ$), az oldalai is különböznek (**általános**).`,
      questionTypeBadge: 'Kettős osztályozás',
    },
    {
      id: 'har6-m-10',
      question: `Egy $ABC$ háromszögben az $A$ csúcsnál lévő szög $25^\\circ$-kal nagyobb, mint a $B$ csúcsnál lévő $35^\\circ$-os szög. Hány fokos a $C$ csúcsnál lévő szög?`,
      options: ['$60^\\circ$', '$85^\\circ$', '$95^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $A$ szög $35^\\circ + 25^\\circ = 60^\\circ$. A $C$ szög: $180^\\circ - (35^\\circ + 60^\\circ) = 180^\\circ - 95^\\circ = \\mathbf{85^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
  ],
  hard: [
    {
      id: 'har6-h-1',
      question: `Egy egyenlő szárú háromszög egyik szöge **$50^\\circ$** (de nem tudjuk, hogy szárszög vagy alapszög). Mekkora lehet a háromszög **legnagyobb** szöge?`,
      options: [
        'Csak $80^\\circ$',
        'Csak $65^\\circ$',
        '$80^\\circ$ vagy $65^\\circ$',
        '$80^\\circ$ vagy $100^\\circ$',
      ],
      correctAnswer: 2,
      explanation: `Ha $50^\\circ$ az alapszög, a szögek $50^\\circ, 50^\\circ, 80^\\circ$ (legnagyobb $80^\\circ$). Ha $50^\\circ$ a szárszög, az alapszögek $(180^\\circ - 50^\\circ):2 = 65^\\circ$ (szögek: $50^\\circ, 65^\\circ, 65^\\circ$, legnagyobb $65^\\circ$).`,
      questionTypeBadge: 'Két megoldás',
    },
    {
      id: 'har6-h-2',
      question: `Egy derékszögű háromszög két hegyesszöge közül az egyik $18^\\circ$-kal nagyobb a másiknál. Hány fokos a **kisebbik** hegyesszög?`,
      options: ['$32^\\circ$', '$36^\\circ$', '$42^\\circ$', '$54^\\circ$'],
      correctAnswer: 1,
      explanation: `A két hegyesszög összege $90^\\circ$, különbségük $18^\\circ$. Ha levonjuk a többletet: $90^\\circ - 18^\\circ = 72^\\circ$, így a kisebbik szög $72^\\circ : 2 = \\mathbf{36^\\circ}$ (a nagyobb $54^\\circ$).`,
      questionTypeBadge: 'Összeg és különbség',
    },
    {
      id: 'har6-h-3',
      question: `Az ábrán egy egyenlő szárú háromszög egyik alapszöge $15^\\circ$-kal kisebb a szárszögnél. Hány fokos egy alapszög?`,
      options: ['$45^\\circ$', '$55^\\circ$', '$60^\\circ$', '$70^\\circ$'],
      correctAnswer: 1,
      explanation: `Ha a szárszög $15^\\circ$-kal nagyobb egy alapszögnél, vegyük el a $180^\\circ$-ból ezt a $+15^\\circ$-ot: $180^\\circ - 15^\\circ = 165^\\circ$. Ez a $3$ egyenlő alapszögnyi rész! Így egy alapszög: $165^\\circ : 3 = \\mathbf{55^\\circ}$ (a szárszög $70^\\circ$).`,
      questionTypeBadge: 'Egyenlő szárú rejtvény',
      figure: (
        <TriangleQuizDiagramFigure
          kind="isosceles"
          angles={['?', '?', '?']}
          title="Egyenlő szárú: szárszög = alapszög + 15°"
          maxWidth={295}
        />
      ),
    },
    {
      id: 'har6-h-4',
      question: `Egy háromszög három szöge közül a második $20^\\circ$-kal nagyobb az elsőnél, a harmadik pedig $20^\\circ$-kal nagyobb a másodiknál. Hány fokos a **középső** (második) szög?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$80^\\circ$'],
      correctAnswer: 2,
      explanation: `A három szög átlaga éppen a középső szög! Mivel az összegük $180^\\circ$, a középső szög $180^\\circ : 3 = \\mathbf{60^\\circ}$ (a három szög: $40^\\circ, 60^\\circ, 80^\\circ$).`,
      questionTypeBadge: 'Átlagos trükk',
    },
    {
      id: 'har6-h-5',
      question: `Egy háromszög szögeinek aránya $1 : 3 : 5$. Mekkora a **legnagyobb** és a **legkisebb** szög különbsége?`,
      options: ['$60^\\circ$', '$70^\\circ$', '$80^\\circ$', '$100^\\circ$'],
      correctAnswer: 2,
      explanation: `Összesen $1 + 3 + 5 = 9$ rész ad $180^\\circ$-ot, így $1$ rész $= 20^\\circ$. A szögek $20^\\circ, 60^\\circ, 100^\\circ$. A különbség: $100^\\circ - 20^\\circ = \\mathbf{80^\\circ}$ (vagy $4$ rész $= 4 \\cdot 20^\\circ$).`,
      questionTypeBadge: 'Szögek aránya',
    },
    {
      id: 'har6-h-6',
      question: `Egy egyenlő szárú háromszögben a szárszög pontosan **háromszor** akkora, mint az egyik alapszög. Hány fokos a szárszög?`,
      options: ['$36^\\circ$', '$72^\\circ$', '$108^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `Az alapszögek $1-1$ rész, a szárszög $3$ rész: összesen $1 + 1 + 3 = 5$ rész ad $180^\\circ$-ot. Egy rész $= 180^\\circ : 5 = 36^\\circ$. A szárszög: $3 \\cdot 36^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Részekre osztás',
    },
    {
      id: 'har6-h-7',
      question: `Egy $ABC$ háromszögben két belső szög összege **kisebb**, mint a harmadik belső szög. Milyen fajta ez a háromszög a szögei szerint?`,
      options: [
        'Biztosan hegyesszögű',
        'Biztosan derékszögű',
        'Biztosan tompaszögű',
        'Nem lehet eldönteni',
      ],
      correctAnswer: 2,
      explanation: `Ha $\\alpha + \\beta < \\gamma$ és $\\alpha + \\beta + \\gamma = 180^\\circ$, akkor $\\gamma$-nak többnek kell lennie, mint a $180^\\circ$ fele, vagyis $\\gamma > 90^\\circ$ — tehát a háromszög **biztosan tompaszögű**!`,
      questionTypeBadge: 'Logikai becslés',
    },
    {
      id: 'har6-h-8',
      question: `Hány olyan különböző szöghármas létezik egy háromszögben, amelynek mindhárom szöge $10$-zel osztható egész fokszám, és **két szöge egyenlő**, továbbá a legnagyobb szög $100^\\circ$-nál nagyobb?`,
      options: ['$3$', '$4$', '$5$', '$7$'],
      correctAnswer: 0,
      explanation: `A legnagyobb szög csak a szárszög lehet ($> 100^\\circ$), és mivel a két alapszög összege páros ($2\\alpha$), ezért a szárszög is páros, $10$-zel osztható, azaz $20$-szal osztható fokszám! ($120^\\circ \\to 30^\\circ, 30^\\circ$; $140^\\circ \\to 20^\\circ, 20^\\circ$; $160^\\circ \\to 10^\\circ, 10^\\circ$; a $180^\\circ$ nem háromszög). Összesen **$3$** ilyen van!`,
      questionTypeBadge: 'Kombinatorikus szögek',
    },
    {
      id: 'har6-h-9',
      question: `Egy $ABC$ háromszöget a $C$ csúcsából az $AB$ oldal $D$ pontjába húzott szakasszal két kisebb háromszögre vágunk. Az $ADC$ háromszög **szabályos**, a $DBC$ háromszög pedig egyenlő szárú ($CD = DB$). Hány fokos a nagy $ABC$ háromszög $C$ csúcsánál lévő szöge?`,
      options: ['$60^\\circ$', '$75^\\circ$', '$90^\\circ$', '$105^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $ADC$ szabályos, $ACD\\sphericalangle = 60^\\circ$ és $ADC\\sphericalangle = 60^\\circ$. Az $AB$ egyenesen $BDC\\sphericalangle = 180^\\circ - 60^\\circ = 120^\\circ$. A $DBC$ egyenlő szárú ($CD = DB$), így $BCD\\sphericalangle = (180^\\circ - 120^\\circ) : 2 = 30^\\circ$. A teljes szög: $60^\\circ + 30^\\circ = \\mathbf{90^\\circ}$!`,
      questionTypeBadge: 'Összerakott háromszögek',
    },
    {
      id: 'har6-h-10',
      question: `Egy háromszög két szöge egyforma, a harmadik pedig $18^\\circ$-os. Melyik állítás **IGAZ** erre a háromszögre?`,
      options: [
        'Hegyesszögű és egyenlő szárú',
        'Tompaszögű és egyenlő szárú',
        'Derékszögű és egyenlő szárú',
        'Ilyen háromszög nem létezik',
      ],
      correctAnswer: 0,
      explanation: `A két egyforma alapszög: $(180^\\circ - 18^\\circ) : 2 = 162^\\circ : 2 = 81^\\circ$. Mindhárom szög ($81^\\circ, 81^\\circ, 18^\\circ$) kisebb $90^\\circ$-nál, tehát **hegyesszögű és egyenlő szárú**!`,
      questionTypeBadge: 'Kettős osztályozás',
    },
  ],
  cheatSheets: [
    {
      title: 'Belső szögek összege',
      items: [
        'Minden háromszögben $\\alpha + \\beta + \\gamma = 180^\\circ$.',
        'Derékszögű háromszögben a két hegyesszög összege pontosan $90^\\circ$.',
        'Egy háromszögben legfeljebb $1$ derékszög vagy $1$ tompaszög lehet.',
      ],
    },
    {
      title: 'Különleges háromszögek',
      items: [
        'Szabályos háromszög: mindhárom oldala egyenlő, mindhárom szöge $60^\\circ$.',
        'Egyenlő szárú háromszög: a két alapon fekvő szög egyenlő ($2\\alpha + \\gamma = 180^\\circ$).',
        'Derékszögű egyenlő szárú háromszög szögei mindig $45^\\circ, 45^\\circ, 90^\\circ$.',
      ],
    },
    {
      title: 'Gyors tippek felvételihez',
      items: [
        'Ha egy egyenlő szárú háromszögnek csak az egyik szögét adják meg ($< 90^\\circ$), vizsgáld meg, hogy szárszög vagy alapszög-e!',
        'Szögarányoknál ($a : b : c$) oszd el a $180^\\circ$-ot az arányszámok összegével!',
      ],
    },
  ],
};
