import type { PracticeQuizSet } from '../../../../types';
import {
  CompositePolygonAreaFigure,
  KiteRhombusDiagonalsFigure,
  ParallelogramCutFigure,
  TrapezoidAreaFigure,
  TriangleAreaFigure,
} from '../figures';

/**
 * 10.5 Háromszög, paralelogramma, trapéz, deltoid területe – 8. osztályos gyakorló kvíz ('9-osztaly').
 */
export const sikidomokTeruleteQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'sik8-e-1',
      question: `Az alábbi háromszög alapja $a = 12\\text{ cm}$, a hozzá tartozó magassága $m_a = 7\\text{ cm}$. Mennyi a háromszög **területe**?`,
      options: ['$19\\text{ cm}^2$', '$38\\text{ cm}^2$', '$42\\text{ cm}^2$', '$84\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = \\frac{a \\cdot m_a}{2} = \\frac{12 \\cdot 7}{2} = \\mathbf{42\\text{ cm}^2}$.`,
      questionTypeBadge: 'Háromszög területe',
      figure: (
        <TriangleAreaFigure
          variant="acute-quiz"
          baseLabel="a = 12 cm"
          heightLabel="ma = 7 cm"
          heightSub=""
          title="Mekkora a háromszög területe?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-e-2',
      question: `Egy derékszögű háromszög két befogója $9\\text{ cm}$ és $8\\text{ cm}$. Mennyi a területe?`,
      options: ['$17\\text{ cm}^2$', '$36\\text{ cm}^2$', '$72\\text{ cm}^2$', '$34\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A két befogó merőleges egymásra: $T = \\frac{9 \\cdot 8}{2} = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'sik8-e-3',
      question: `Egy paralelogramma alapja $a = 11\\text{ cm}$, a hozzá tartozó magassága $m_a = 6\\text{ cm}$. Mennyi a paralelogramma **területe**?`,
      options: ['$17\\text{ cm}^2$', '$33\\text{ cm}^2$', '$34\\text{ cm}^2$', '$66\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `Paralelogramma területe $T = a \\cdot m_a = 11 \\cdot 6 = \\mathbf{66\\text{ cm}^2}$.`,
      questionTypeBadge: 'Paralelogramma',
      figure: (
        <ParallelogramCutFigure
          mode="quiz"
          baseLabel="a = 11 cm"
          heightLabel="ma = 6 cm"
          heightSub=""
          title="Mekkora a paralelogramma területe?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-e-4',
      question: `Egy trapéz két párhuzamos alapja $a = 10\\text{ cm}$ és $c = 6\\text{ cm}$, magassága $m = 5\\text{ cm}$. Mennyi a trapéz **területe**?`,
      options: ['$40\\text{ cm}^2$', '$80\\text{ cm}^2$', '$30\\text{ cm}^2$', '$50\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `$T = \\frac{a + c}{2} \\cdot m = \\frac{10 + 6}{2} \\cdot 5 = 8 \\cdot 5 = \\mathbf{40\\text{ cm}^2}$.`,
      questionTypeBadge: 'Trapéz területe',
      figure: (
        <TrapezoidAreaFigure
          mode="quiz"
          aLabel="a = 10 cm"
          cLabel="c = 6 cm"
          mLabel="m = 5 cm"
          title="Mekkora a trapéz területe?"
          footer="A vízszintes alapok párhuzamosak egymással."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-e-5',
      question: `Egy deltoid két átlója $e = 14\\text{ cm}$ és $f = 9\\text{ cm}$. Mennyi a deltoid **területe**?`,
      options: ['$23\\text{ cm}^2$', '$46\\text{ cm}^2$', '$63\\text{ cm}^2$', '$126\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A deltoid átlói merőlegesek: $T = \\frac{e \\cdot f}{2} = \\frac{14 \\cdot 9}{2} = \\mathbf{63\\text{ cm}^2}$.`,
      questionTypeBadge: 'Deltoid területe',
    },
    {
      id: 'sik8-e-6',
      question: `Egy rombusz két átlója $8\\text{ cm}$ és $10\\text{ cm}$. Mennyi a rombusz **területe**?`,
      options: ['$18\\text{ cm}^2$', '$36\\text{ cm}^2$', '$40\\text{ cm}^2$', '$80\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = \\frac{8 \\cdot 10}{2} = \\mathbf{40\\text{ cm}^2}$.`,
      questionTypeBadge: 'Rombusz területe',
      figure: (
        <KiteRhombusDiagonalsFigure
          variant="rhombus-quiz"
          eLabel="10 cm"
          fLabel="8 cm"
          title="Mekkora a rombusz területe?"
          footer="A két átló merőleges egymásra."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-e-7',
      question: `Egy trapéz középvonala $k = 13\\text{ cm}$, magassága $m = 4\\text{ cm}$. Mennyi a trapéz területe?`,
      options: ['$17\\text{ cm}^2$', '$26\\text{ cm}^2$', '$52\\text{ cm}^2$', '$104\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A középvonallal $T = k \\cdot m = 13 \\cdot 4 = \\mathbf{52\\text{ cm}^2}$.`,
      questionTypeBadge: 'Középvonal',
    },
    {
      id: 'sik8-e-8',
      question: `Egy rombusz oldala $7\\text{ cm}$, a hozzá tartozó magassága $5\\text{ cm}$. Mennyi a rombusz területe?`,
      options: ['$17{,}5\\text{ cm}^2$', '$24\\text{ cm}^2$', '$35\\text{ cm}^2$', '$70\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A rombusz paralelogramma is, így $T = a \\cdot m_a = 7 \\cdot 5 = \\mathbf{35\\text{ cm}^2}$.`,
      questionTypeBadge: 'Rombusz',
    },
    {
      id: 'sik8-e-9',
      question: `Melyik állítás **IGAZ** a háromszög területképletének ($T = \\frac{a \\cdot m_a}{2}$) levezetéséről?`,
      options: [
        'Két egybevágó háromszögből mindig egy $a$ alapú, $m_a$ magasságú paralelogramma rakható össze.',
        'Három egybevágó háromszögből egy négyzet rakható össze.',
        'A háromszög területe mindig egyenlő két oldalának szorzatával.',
        'A tompaszögű háromszög külső magasságát nem szabad használni a képletben.',
      ],
      correctAnswer: 0,
      explanation: `Két egybevágó háromszög egy $a \\cdot m_a$ területű paralelogrammát ad, ezért egy háromszög területe ennek a fele.`,
      questionTypeBadge: 'Levezetés',
    },
    {
      id: 'sik8-e-10',
      question: `Egy háromszög alapja $16\\text{ cm}$, területe $48\\text{ cm}^2$. Mekkora az alaphoz tartozó magasság?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$\\frac{16 \\cdot m_a}{2} = 48 \\implies 8 \\cdot m_a = 48 \\implies m_a = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Visszaszámítás',
    },
  ],
  medium: [
    {
      id: 'sik8-m-1',
      question: `Egy paralelogramma oldalai $a = 18\\text{ cm}$ és $b = 12\\text{ cm}$. A hosszabbik ($a$) oldalhoz tartozó magasság $m_a = 8\\text{ cm}$. Mekkora a rövidebbik ($b$) oldalhoz tartozó $m_b$ magasság?`,
      options: ['$6\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$T = 18 \\cdot 8 = 144\\text{ cm}^2$. Ebből $12 \\cdot m_b = 144 \\implies m_b = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Két magasság',
    },
    {
      id: 'sik8-m-2',
      question: `Egy tompaszögű háromszögben a $9\\text{ cm}$-es oldalhoz tartozó külső magasság $8\\text{ cm}$, az oldal meghosszabbítása a talppontig még $4\\text{ cm}$. Mennyi a háromszög **területe**?`,
      options: ['$36\\text{ cm}^2$', '$52\\text{ cm}^2$', '$72\\text{ cm}^2$', '$104\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `A külső meghosszabbítást ($4\\text{ cm}$) **nem** adjuk hozzá az alaphoz! Csak a $9\\text{ cm}$-es oldallal számolunk: $T = \\frac{9 \\cdot 8}{2} = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Tompaszögű csapda',
      figure: (
        <TriangleAreaFigure
          variant="obtuse"
          baseLabel="a = 9 cm"
          heightLabel="ma = 8 cm"
          heightSub=""
          title="Tompaszögű háromszög külső magassággal"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-m-3',
      question: `Egy trapéz területe $75\\text{ cm}^2$, magassága $m = 5\\text{ cm}$, egyik párhuzamos alapja $a = 19\\text{ cm}$. Mekkora a másik alap ($c$)?`,
      options: ['$9\\text{ cm}$', '$11\\text{ cm}$', '$13\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A középvonal $k = \\frac{75}{5} = 15\\text{ cm}$. Mivel $\\frac{19 + c}{2} = 15$, ezért $19 + c = 30 \\implies c = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó alap',
    },
    {
      id: 'sik8-m-4',
      question: `Egy deltoid területe $90\\text{ cm}^2$, egyik átlója $15\\text{ cm}$. Mennyivel rövidebb a másik átlója ennél?`,
      options: ['$3\\text{ cm}$-rel', '$6\\text{ cm}$-rel', '$9\\text{ cm}$-rel', '$12\\text{ cm}$-rel'],
      correctAnswer: 0,
      explanation: `$\\frac{15 \\cdot f}{2} = 90 \\implies f = \\frac{180}{15} = 12\\text{ cm}$. A különbség $15 - 12 = \\mathbf{3\\text{ cm}}$.`,
      questionTypeBadge: 'Deltoid átlója',
    },
    {
      id: 'sik8-m-5',
      question: `Az alábbi házikó alakú összetett síkidom alsó része egy $10\\text{ cm} \\times 6\\text{ cm}$-es téglalap, tetején egy $10\\text{ cm}$ alapú, $4\\text{ cm}$ magasságú háromszög van. Mennyi a teljes síkidom **területe**?`,
      options: ['$70\\text{ cm}^2$', '$80\\text{ cm}^2$', '$90\\text{ cm}^2$', '$100\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Téglalap: $10 \\cdot 6 = 60\\text{ cm}^2$. Háromszög: $\\frac{10 \\cdot 4}{2} = 20\\text{ cm}^2$. Összesen: $60 + 20 = \\mathbf{80\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összetett sokszög',
      figure: (
        <CompositePolygonAreaFigure
          mode="house"
          wLabel="10 cm"
          hRectLabel="6 cm"
          hTriLabel="4 cm"
          title="Mekkora a házikó alakú síkidom területe?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-m-6',
      question: `Egy trapéz két párhuzamos alapja $14\\text{ cm}$ és $8\\text{ cm}$, területe $66\\text{ cm}^2$. Mekkora a trapéz **magassága**?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$', '$11\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A középvonal $\\frac{14 + 8}{2} = 11\\text{ cm}$, ezért $m = \\frac{66}{11} = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Magasság keresése',
    },
    {
      id: 'sik8-m-7',
      question: `Egy háromszög két oldala $12\\text{ cm}$ és $8\\text{ cm}$. A $12\\text{ cm}$-es oldalhoz tartozó magasság $4\\text{ cm}$. Mekkora a $8\\text{ cm}$-es oldalhoz tartozó magasság?`,
      options: ['$3\\text{ cm}$', '$4{,}8\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A terület $T = \\frac{12 \\cdot 4}{2} = 24\\text{ cm}^2$, tehát $8 \\cdot m_c = 48 \\implies m_c = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Oldal és magasság',
    },
    {
      id: 'sik8-m-8',
      question: `Egy rombusz két átlója $14\\text{ cm}$ és $10\\text{ cm}$. Ha mindkét átlót $50\\%$-kal növeljük, hányszorosára nő a rombusz területe?`,
      options: ['$1{,}5$-szörösére', '$2$-szeresére', '$2{,}25$-szörösére', '$3$-szorosára'],
      correctAnswer: 2,
      explanation: `$T' = \\frac{(1{,}5e) \\cdot (1{,}5f)}{2} = 2{,}25 \\cdot \\frac{e \\cdot f}{2} = \\mathbf{2{,}25}$-szörösére nő.`,
      questionTypeBadge: 'Arányos változás',
    },
    {
      id: 'sik8-m-9',
      question: `Egy téglalap átlói által létrehozott 4 kis háromszög egyike $15\\text{ cm}^2$ területű. Mekkora a teljes téglalap területe?`,
      options: ['$30\\text{ cm}^2$', '$45\\text{ cm}^2$', '$60\\text{ cm}^2$', '$75\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A téglalap átlói négy egyenlő területű háromszögre bontják a téglalapot, így $T = 4 \\cdot 15 = \\mathbf{60\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területfelezés',
    },
    {
      id: 'sik8-m-10',
      question: `Az alábbi nyíl alakú ötszög bal oldali téglalapja $10\\text{ cm} \\times 6\\text{ cm}$-es, a jobb oldali háromszög magassága pedig $5\\text{ cm}$. Mennyi a teljes ötszög **területe**?`,
      options: ['$75\\text{ cm}^2$', '$85\\text{ cm}^2$', '$90\\text{ cm}^2$', '$110\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Téglalap: $10 \\cdot 6 = 60\\text{ cm}^2$. Jobb oldali háromszög alapja $6\\text{ cm}$, magassága $5\\text{ cm}$, így területe $\\frac{6 \\cdot 5}{2} = 15\\text{ cm}^2$. Összesen: $60 + 15 = \\mathbf{75\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összetett ötszög',
      figure: (
        <CompositePolygonAreaFigure
          mode="arrow"
          wLabel="10 cm"
          hRectLabel="6 cm"
          hTriLabel="5 cm"
          title="Mekkora az összetett ötszög területe?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'sik8-h-1',
      question: `Egy rombusz oldalai $13\\text{ cm}$-esek, egyik átlója $10\\text{ cm}$, a másik $24\\text{ cm}$. Mekkora a rombusz **magassága**?`,
      options: ['$\\frac{120}{13}\\text{ cm}$ ($\\approx 9{,}23\\text{ cm}$)', '$\\frac{240}{13}\\text{ cm}$', '$12\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A rombusz területe $T = \\frac{10 \\cdot 24}{2} = 120\\text{ cm}^2$. Mivel $T = a \\cdot m_a$, ezért $13 \\cdot m_a = 120 \\implies m_a = \\mathbf{\\frac{120}{13}\\text{ cm}}$.`,
      questionTypeBadge: 'Rombusz magassága',
    },
    {
      id: 'sik8-h-2',
      question: `Egy derékszögű háromszög befogói $9\\text{ cm}$ és $12\\text{ cm}$, átfogója $15\\text{ cm}$. Mekkora az átfogóhoz tartozó **magassága**?`,
      options: ['$5{,}4\\text{ cm}$', '$6{,}8\\text{ cm}$', '$7{,}2\\text{ cm}$', '$8{,}4\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A háromszög területe $T = \\frac{9 \\cdot 12}{2} = 54\\text{ cm}^2$. Másrészt $T = \\frac{15 \\cdot m_c}{2} = 54 \\implies 15 \\cdot m_c = 108 \\implies m_c = \\mathbf{7{,}2\\text{ cm}}$.`,
      questionTypeBadge: 'Átfogó magassága',
    },
    {
      id: 'sik8-h-3',
      question: `Egy trapéz területe $96\\text{ cm}^2$, magassága $8\\text{ cm}$, a hosszabbik alapja pedig kétszer akkora, mint a rövidebbik. Mekkorák a trapéz alapjai?`,
      options: ['$6\\text{ cm}$ és $12\\text{ cm}$', '$8\\text{ cm}$ és $16\\text{ cm}$', '$10\\text{ cm}$ és $20\\text{ cm}$', '$12\\text{ cm}$ és $24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A középvonal $k = \\frac{96}{8} = 12\\text{ cm}$, így a két alap összege $a + c = 24\\text{ cm}$. Mivel $a = 2c$, ezért $3c = 24 \\implies c = \\mathbf{8\\text{ cm}}$ és $a = \\mathbf{16\\text{ cm}}$.`,
      questionTypeBadge: 'Arányos alapok',
    },
    {
      id: 'sik8-h-4',
      question: `Az alábbi hatszög alsó része egy $16\\text{ cm} \\times 7\\text{ cm}$-es téglalap, tetején egy $10\\text{ cm}$-es felső alapú trapéz van. A hatszög teljes magassága $13\\text{ cm}$. Mennyi a teljes síkidom **területe**?`,
      options: ['$160\\text{ cm}^2$', '$172\\text{ cm}^2$', '$190\\text{ cm}^2$', '$208\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Téglalap: $16 \\cdot 7 = 112\\text{ cm}^2$. A trapéz magassága $13 - 7 = 6\\text{ cm}$, alapjai $16\\text{ cm}$ és $10\\text{ cm}$, területe $\\frac{16 + 10}{2} \\cdot 6 = 13 \\cdot 6 = 78\\text{ cm}^2$. Összesen: $112 + 78 = \\mathbf{190\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összetett hatszög',
      figure: (
        <CompositePolygonAreaFigure
          mode="trapezoid-rect"
          wLabel="16 cm"
          hRectLabel="7 cm"
          hTriLabel="10 cm"
          title="Mekkora a hatszög területe (teljes magasság: 13 cm)?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sik8-h-5',
      question: `Egy $ABCD$ téglalap oldalai $AB = 14\\text{ cm}$ és $BC = 8\\text{ cm}$. Az $AB$ oldalon kijelölünk egy tetszőleges $P$ pontot, majd összekötjük a $C$ és $D$ csúcsokkal. Mekkora a $PCD$ háromszög területe?`,
      options: ['$28\\text{ cm}^2$', '$42\\text{ cm}^2$', '$56\\text{ cm}^2$', '$84\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A $PCD$ háromszög alapja $CD = 14\\text{ cm}$, a $P$ csúcsból bocsátott magassága pedig pontosan a téglalap $BC = 8\\text{ cm}$-es oldala, így $T = \\frac{14 \\cdot 8}{2} = \\mathbf{56\\text{ cm}^2}$ (a téglalap területének a fele, bármely $P$ pont esetén!).`,
      questionTypeBadge: 'Területfelezés',
    },
    {
      id: 'sik8-h-6',
      question: `Egy paralelogramma területe $72\\text{ cm}^2$. Ha az egyik oldalát $25\\%$-kal növeljük, a hozzá tartozó magasságát pedig $20\\%$-kal csökkentjük, mennyi lesz az új paralelogramma területe?`,
      options: ['$68\\text{ cm}^2$', '$72\\text{ cm}^2$', '$75\\text{ cm}^2$', '$80\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `$T' = (1{,}25 \\cdot a) \\cdot (0{,}8 \\cdot m_a) = 1{,}00 \\cdot T = \\mathbf{72\\text{ cm}^2}$.`,
      questionTypeBadge: 'Százalékos változás',
    },
    {
      id: 'sik8-h-7',
      question: `Egy egyenlő szárú trapéz két alapja $18\\text{ cm}$ és $10\\text{ cm}$, a szárak hossza egyenként $5\\text{ cm}$. Mennyi a trapéz **területe**?`,
      options: ['$42\\text{ cm}^2$', '$56\\text{ cm}^2$', '$70\\text{ cm}^2$', '$84\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `A két magasság levág egy-egy derékszögű háromszöget, amelyek vízszintes befogója $\\frac{18 - 10}{2} = 4\\text{ cm}$. A $5\\text{ cm}$-es szárral (átfogó) $m = \\sqrt{5^2 - 4^2} = 3\\text{ cm}$. A terület $\\frac{18 + 10}{2} \\cdot 3 = 14 \\cdot 3 = \\mathbf{42\\text{ cm}^2}$.`,
      questionTypeBadge: 'Trapéz magassága',
    },
    {
      id: 'sik8-h-8',
      question: `Egy $ABCD$ téglalap $AB = 12\\text{ cm}$, $BC = 9\\text{ cm}$. Az $A$ csúcsot összekötjük a $BC$ oldal felezőpontjával ($F$) és a $CD$ oldal felezőpontjával ($G$). Mekkora az $AFG$ háromszög területe?`,
      options: ['$27\\text{ cm}^2$', '$36\\text{ cm}^2$', '$40{,}5\\text{ cm}^2$', '$54\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A téglalap területe $12 \\cdot 9 = 108\\text{ cm}^2$. Kiegészítéssel kivonjuk a $3$ sarokháromszöget: $T_{ABF} = \\frac{12 \\cdot 4{,}5}{2} = 27\\text{ cm}^2$, $T_{ADG} = \\frac{9 \\cdot 6}{2} = 27\\text{ cm}^2$, $T_{FCG} = \\frac{4{,}5 \\cdot 6}{2} = 13{,}5\\text{ cm}^2$. Így $T_{AFG} = 108 - (27 + 27 + 13{,}5) = \\mathbf{40{,}5\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kiegészítéses módszer',
    },
    {
      id: 'sik8-h-9',
      question: `Egy deltoid egyik átlója háromszorosa a másiknak, területe pedig $54\\text{ cm}^2$. Mekkorák az átlói?`,
      options: ['$3\\text{ cm}$ és $9\\text{ cm}$', '$4\\text{ cm}$ és $12\\text{ cm}$', '$6\\text{ cm}$ és $18\\text{ cm}$', '$9\\text{ cm}$ és $27\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Ha $f = 3e$, akkor $T = \\frac{e \\cdot 3e}{2} = 54 \\implies 3e^2 = 108 \\implies e^2 = 36 \\implies e = \\mathbf{6\\text{ cm}}$ és $f = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Arányos átlók',
    },
    {
      id: 'sik8-h-10',
      question: `Egy háromszög egyik oldalát $20\\%$-kal megnöveljük, a hozzá tartozó magasságát pedig $25\\%$-kal növeljük. Hány százalékkal nő a háromszög területe?`,
      options: ['$45\\%$-kal', '$50\\%$-kal', '$55\\%$-kal', '$60\\%$-kal'],
      correctAnswer: 1,
      explanation: `$T' = \\frac{(1{,}2a) \\cdot (1{,}25m_a)}{2} = 1{,}5 \\cdot \\frac{a \\cdot m_a}{2} = 1{,}5T$, tehát a terület **$50\\%$-kal** nő.`,
      questionTypeBadge: 'Százalékos növekedés',
    },
  ],
  cheatSheets: [
    {
      title: 'Nevezetes négyszögek és háromszög területképletei',
      items: [
        '**Háromszög:** $T = \\frac{a \\cdot m_a}{2}$ (derékszögűnél $T = \\frac{a \\cdot b}{2}$).',
        '**Paralelogramma:** $T = a \\cdot m_a = b \\cdot m_b$.',
        '**Trapéz:** $T = \\frac{a + c}{2} \\cdot m = k \\cdot m$ ($k$ a középvonal).',
        '**Rombusz és deltoid:** $T = \\frac{e \\cdot f}{2}$ ($e \\perp f$ átlók).',
      ],
    },
    {
      title: 'Képletek visszaszámítása',
      items: [
        'Háromszög magassága: $m_a = \\frac{2T}{a}$.',
        'Trapéz középvonala: $k = \\frac{T}{m}$, másik alapja: $c = 2k - a$.',
        'Rombusz magassága átlókból: $m_a = \\frac{e \\cdot f}{2a}$.',
      ],
    },
    {
      title: 'Összetett síkidomok és trükkök',
      items: [
        '**Darabolás:** bonts téglalapra, háromszögre, trapézra.',
        '**Kiegészítés:** tedd befoglaló téglalapba, és vond ki a külső derékszögű háromszögeket.',
        '**Tompaszögű háromszögnél** a külső meghosszabbítás hosszát ne add hozzá az alaphoz!',
      ],
    },
  ],
};
