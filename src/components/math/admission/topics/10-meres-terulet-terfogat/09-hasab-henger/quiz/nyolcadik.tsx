import type { PracticeQuizSet } from '../../../../types';
import {
  CylinderAndNetFigure,
  PracticalCylinderTankFigure,
  PrismLateralNetFigure,
  TriangularPrismFigure,
} from '../figures';

/**
 * 10.9 Hasáb és henger – 8. osztályos kvíz ('9-osztaly').
 */
export const hasabHengerQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'has8-e-1',
      question: `Egy egyenes hasáb alaplapjának területe $T_{\\text{alap}} = 18\\text{ cm}^2$, a testmagassága $m = 5\\text{ cm}$. Mekkora a hasáb **térfogata**?`,
      options: ['$23\\text{ cm}^3$', '$45\\text{ cm}^3$', '$90\\text{ cm}^3$', '$180\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Minden egyenes hasáb térfogata $V = T_{\\text{alap}} \\cdot m = 18 \\cdot 5 = \\mathbf{90\\text{ cm}^3}$.`,
      questionTypeBadge: 'Hasáb térfogata',
    },
    {
      id: 'has8-e-2',
      question: `Egy háromszög alapú egyenes hasáb alapélei $5\\text{ cm}$, $6\\text{ cm}$ és $7\\text{ cm}$, a hasáb magassága $m = 10\\text{ cm}$. Mekkora a hasáb **palástjának** ($P$) területe?`,
      options: ['$90\\text{ cm}^2$', '$150\\text{ cm}^2$', '$180\\text{ cm}^2$', '$210\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az alaplap kerülete $K_{\\text{alap}} = 5 + 6 + 7 = 18\\text{ cm}$. A palást területe $P = K_{\\text{alap}} \\cdot m = 18 \\cdot 10 = \\mathbf{180\\text{ cm}^2}$.`,
      questionTypeBadge: 'Hasáb palástja',
      figure: (
        <PrismLateralNetFigure
          baseType="triangle"
          s1Label="5 cm"
          s2Label="6 cm"
          s3Label="7 cm"
          mLabel="m = 10 cm"
          title="Háromszög alapú hasáb kiterített hálója"
          footer="Számold ki a középső nagy téglalap területét!"
          maxWidth={420}
        />
      ),
    },
    {
      id: 'has8-e-3',
      question: `Egy egyenes hasáb alaplapja egy $3\\text{ cm}$ és $4\\text{ cm}$ befogójú derékszögű háromszög (átfogója $5\\text{ cm}$), a hasáb magassága $m = 8\\text{ cm}$. Mekkora a hasáb **térfogata**?`,
      options: ['$48\\text{ cm}^3$', '$60\\text{ cm}^3$', '$96\\text{ cm}^3$', '$120\\text{ cm}^3$'],
      correctAnswer: 0,
      explanation: `A derékszögű háromszög területe $T_{\\text{alap}} = \\frac{3 \\cdot 4}{2} = 6\\text{ cm}^2$. Így a hasáb térfogata $V = 6 \\cdot 8 = \\mathbf{48\\text{ cm}^3}$.`,
      questionTypeBadge: 'Derékszögű háromszög alap',
      figure: (
        <TriangularPrismFigure
          variant="right-triangle"
          aLabel="a = 3 cm"
          bLabel="b = 4 cm"
          cLabel="c = 5 cm"
          mLabel="m = 8 cm"
          title="3 cm, 4 cm, 5 cm-es háromszög alapú hasáb"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'has8-e-4',
      question: `Mekkora egy $r = 4\\text{ cm}$ sugarú és $m = 5\\text{ cm}$ magasságú egyenes körhenger **térfogata** ($\\pi$-vel kifejezve)?`,
      options: ['$20\\pi\\text{ cm}^3$', '$40\\pi\\text{ cm}^3$', '$80\\pi\\text{ cm}^3$', '$100\\pi\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A henger térfogata $V = r^2\\pi \\cdot m = 4^2\\pi \\cdot 5 = 16\\pi \\cdot 5 = \\mathbf{80\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Henger térfogata',
      figure: (
        <CylinderAndNetFigure
          rLabel="r = 4 cm"
          mLabel="m = 5 cm"
          showNet={false}
          title="r = 4 cm, m = 5 cm-es henger"
          maxWidth={320}
        />
      ),
    },
    {
      id: 'has8-e-5',
      question: `Mekkora egy $r = 5\\text{ cm}$ sugarú és $m = 6\\text{ cm}$ magasságú egyenes körhenger **palástjának** területe ($\\pi$-vel kifejezve)?`,
      options: ['$30\\pi\\text{ cm}^2$', '$50\\pi\\text{ cm}^2$', '$60\\pi\\text{ cm}^2$', '$110\\pi\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A henger palástja $P = 2r\\pi \\cdot m = 2 \\cdot 5\\pi \\cdot 6 = \\mathbf{60\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Henger palástja',
    },
    {
      id: 'has8-e-6',
      question: `Milyen síkidomot kapunk, ha egy egyenes körhenger palástját egy alkotója mentén felvágjuk és síkba kiterítjük?`,
      options: ['Háromszöget', 'Kört', 'Téglalapot', 'Trapéz alakú ívet'],
      correctAnswer: 2,
      explanation: `Az egyenes körhenger palástja kiterítve pontosan egy **$2r\\pi \\times m$** méretű **téglalap**.`,
      questionTypeBadge: 'Henger hálója',
    },
    {
      id: 'has8-e-7',
      question: `Egy egyenes körhenger alapkörének **átmérője** $d = 6\\text{ cm}$, magassága $m = 10\\text{ cm}$. Mekkora a henger **térfogata** ($\\pi$-vel kifejezve)?`,
      options: ['$60\\pi\\text{ cm}^3$', '$90\\pi\\text{ cm}^3$', '$180\\pi\\text{ cm}^3$', '$360\\pi\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `Az átmérőből a sugár $r = \\frac{6}{2} = 3\\text{ cm}$. Így $V = 3^2\\pi \\cdot 10 = 9\\pi \\cdot 10 = \\mathbf{90\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Átmérőből térfogat',
    },
    {
      id: 'has8-e-8',
      question: `Egy egyenes hasáb alaplapjának területe $20\\text{ cm}^2$, a palást területe $90\\text{ cm}^2$. Mekkora a hasáb **teljes felszíne**?`,
      options: ['$110\\text{ cm}^2$', '$130\\text{ cm}^2$', '$180\\text{ cm}^2$', '$200\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A hasábnak **két** egybevágó alaplapja van, így $A = 2 \\cdot T_{\\text{alap}} + P = 2 \\cdot 20 + 90 = 40 + 90 = \\mathbf{130\\text{ cm}^2}$.`,
      questionTypeBadge: 'Hasáb felszíne',
    },
    {
      id: 'has8-e-9',
      question: `Egy $r = 3\\text{ cm}$ sugarú, $m = 7\\text{ cm}$ magasságú körhenger **teljes felszíne** ($\\pi$-vel kifejezve):`,
      options: ['$42\\pi\\text{ cm}^2$', '$51\\pi\\text{ cm}^2$', '$60\\pi\\text{ cm}^2$', '$63\\pi\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A két alapkör területe $2 \\cdot r^2\\pi = 2 \\cdot 9\\pi = 18\\pi\\text{ cm}^2$. A palást $2r\\pi m = 2 \\cdot 3\\pi \\cdot 7 = 42\\pi\\text{ cm}^2$. Összesen $A = 18\\pi + 42\\pi = \\mathbf{60\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Henger felszíne',
    },
    {
      id: 'has8-e-10',
      question: `Egy $2\\text{ dm}$ sugarú, $5\\text{ dm}$ magas henger alakú vödör térfogata ($\\pi \\approx 3{,}14$-gyel) hány liter?`,
      options: ['$31{,}4\\text{ liter}$', '$62{,}8\\text{ liter}$', '$94{,}2\\text{ liter}$', '$125{,}6\\text{ liter}$'],
      correctAnswer: 1,
      explanation: `$V = r^2\\pi \\cdot m \\approx 2^2 \\cdot 3{,}14 \\cdot 5 = 20 \\cdot 3{,}14 = 62{,}8\\text{ dm}^3 = \\mathbf{62{,}8\\text{ liter}}$.`,
      questionTypeBadge: 'Gyakorlati űrtartalom',
    },
  ],
  medium: [
    {
      id: 'has8-m-1',
      question: `Egy trapéz alapú egyenes hasáb alaplapjának párhuzamos oldalai $a = 12\\text{ cm}$ és $c = 8\\text{ cm}$, a trapéz magassága $m_{\\text{trap}} = 5\\text{ cm}$. Ha a hasáb testmagassága $m = 10\\text{ cm}$, mekkora a hasáb **térfogata**?`,
      options: ['$400\\text{ cm}^3$', '$500\\text{ cm}^3$', '$600\\text{ cm}^3$', '$1000\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A trapéz területe $T_{\\text{alap}} = \\frac{12 + 8}{2} \\cdot 5 = 10 \\cdot 5 = 50\\text{ cm}^2$. A hasáb térfogata $V = 50 \\cdot 10 = \\mathbf{500\\text{ cm}^3}$.`,
      questionTypeBadge: 'Trapéz alapú hasáb',
      figure: (
        <PracticalCylinderTankFigure
          variant="trapezoid-prism"
          extraLabel="a = 12 cm, c = 8 cm"
          mLabel="m = 10 cm"
          title="Trapéz alapú egyenes hasáb"
          footer="Az alap trapéz magassága 5 cm."
          maxWidth={380}
        />
      ),
    },
    {
      id: 'has8-m-2',
      question: `Egy egyenes körhenger alapkörének kerülete $K = 10\\pi\\text{ cm}$, magassága $m = 9\\text{ cm}$. Mekkora a henger **térfogata** ($\\pi$-vel kifejezve)?`,
      options: ['$90\\pi\\text{ cm}^3$', '$180\\pi\\text{ cm}^3$', '$225\\pi\\text{ cm}^3$', '$450\\pi\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Az alapkör kerületéből $2r\\pi = 10\\pi \\implies r = 5\\text{ cm}$. Így a térfogat $V = 5^2\\pi \\cdot 9 = 25\\pi \\cdot 9 = \\mathbf{225\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Kerületből térfogat',
    },
    {
      id: 'has8-m-3',
      question: `Egy **felül nyitott**, henger alakú konzervdoboz sugara $r = 4\\text{ cm}$, magassága $m = 10\\text{ cm}$. Hány $\\text{cm}^2$ bádoglemezből készült ($\\pi$-vel kifejezve)?`,
      options: ['$80\\pi\\text{ cm}^2$', '$96\\pi\\text{ cm}^2$', '$112\\pi\\text{ cm}^2$', '$160\\pi\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Mivel felül nyitott, csak **$1$ alapkörrel** és a palásttal számolunk: $A_{\\text{nyitott}} = 4^2\\pi + 2 \\cdot 4\\pi \\cdot 10 = 16\\pi + 80\\pi = \\mathbf{96\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Nyitott henger',
    },
    {
      id: 'has8-m-4',
      question: `Egy háromszög alapú egyenes hasáb alaplapja egy $5\\text{ cm}$, $12\\text{ cm}$ és $13\\text{ cm}$ oldalú derékszögű háromszög. A hasáb térfogata $300\\text{ cm}^3$. Mekkora a hasáb **teljes felszíne**?`,
      options: ['$300\\text{ cm}^2$', '$330\\text{ cm}^2$', '$360\\text{ cm}^2$', '$420\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az alaplap területe $T_{\\text{alap}} = \\frac{5 \\cdot 12}{2} = 30\\text{ cm}^2$. A térfogatból a magasság $m = 300 : 30 = 10\\text{ cm}$. Az alap kerülete $K_{\\text{alap}} = 5 + 12 + 13 = 30\\text{ cm}$, így a palást $30 \\cdot 10 = 300\\text{ cm}^2$. Teljes felszín: $A = 2 \\cdot 30 + 300 = \\mathbf{360\\text{ cm}^2}$.`,
      questionTypeBadge: 'Térfogatból felszín',
    },
    {
      id: 'has8-m-5',
      question: `Egy festőhenger sugara $r = 3{,}5\\text{ cm}$, szélessége $m = 25\\text{ cm}$. Használd a $\\pi \\approx \\frac{22}{7}$ közelítést! Hány $\\text{cm}^2$ felületet fest be **egyetlen** teljes fordulat alatt?`,
      options: ['$275\\text{ cm}^2$', '$440\\text{ cm}^2$', '$550\\text{ cm}^2$', '$1100\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az átmérő $d = 2 \\cdot 3{,}5 = 7\\text{ cm}$. Egy fordulattal a palástot festi be: $P = d\\pi \\cdot m \\approx 7 \\cdot \\frac{22}{7} \\cdot 25 = 22 \\cdot 25 = \\mathbf{550\\text{ cm}^2}$.`,
      questionTypeBadge: 'Festőhenger',
      figure: (
        <PracticalCylinderTankFigure
          variant="roller"
          rLabel="r = 3,5 cm"
          mLabel="m = 25 cm"
          title="Festőhenger egy fordulata"
          footer="Egy teljes fordulat alatt pontosan a palást területét fedi le."
          maxWidth={380}
        />
      ),
    },
    {
      id: 'has8-m-6',
      question: `Egy $r = 5\\text{ dm}$ sugarú henger alakú tartályban $235{,}5\\text{ liter}$ víz van (használd $\\pi \\approx 3{,}14$-et). Milyen magasan áll benne a víz?`,
      options: ['$2\\text{ dm}$', '$3\\text{ dm}$', '$4\\text{ dm}$', '$5\\text{ dm}$'],
      correctAnswer: 1,
      explanation: `Az alapkör területe $T_{\\text{alap}} \\approx 5^2 \\cdot 3{,}14 = 25 \\cdot 3{,}14 = 78{,}5\\text{ dm}^2$. Mivel $235{,}5\\text{ liter} = 235{,}5\\text{ dm}^3$, a vízszint $h = 235{,}5 : 78{,}5 = \\mathbf{3\\text{ dm}}$.`,
      questionTypeBadge: 'Vízszint tartályban',
      figure: (
        <PracticalCylinderTankFigure
          variant="water-tank"
          rLabel="r = 5 dm"
          hLabel="h = ?"
          mLabel="m = 6 dm"
          title="Hány deciméter magasan áll a 235,5 liter víz?"
          footer="1 liter = 1 dm³, alapterület = r² · π."
          maxWidth={380}
        />
      ),
    },
    {
      id: 'has8-m-7',
      question: `Egy egyenes körhenger palástjának területe $120\\pi\\text{ cm}^2$, magassága $m = 10\\text{ cm}$. Mekkora a henger **térfogata** ($\\pi$-vel kifejezve)?`,
      options: ['$120\\pi\\text{ cm}^3$', '$240\\pi\\text{ cm}^3$', '$360\\pi\\text{ cm}^3$', '$720\\pi\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A palástból $2r\\pi \\cdot 10 = 120\\pi \\implies 20r\\pi = 120\\pi \\implies r = 6\\text{ cm}$. Ebből a térfogat: $V = 6^2\\pi \\cdot 10 = 36\\pi \\cdot 10 = \\mathbf{360\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Palástból térfogat',
    },
    {
      id: 'has8-m-8',
      question: `Egy egyenlő oldalú (szabályos) háromszög alapú hasáb minden egyes éle $6\\text{ cm}$ hosszú. Mekkora a hasáb **palástjának** területe?`,
      options: ['$36\\text{ cm}^2$', '$72\\text{ cm}^2$', '$108\\text{ cm}^2$', '$144\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A palást $3$ darab $6\\text{ cm} \\times 6\\text{ cm}$-es négyzetből áll (vagy $K_{\\text{alap}} \\cdot m = 18 \\cdot 6 = \\mathbf{108\\text{ cm}^2}$).`,
      questionTypeBadge: 'Szabályos háromszög hasáb',
    },
    {
      id: 'has8-m-9',
      question: `Ha egy henger alapkörének sugarát a **kétszeresére** növeljük, a magasságát pedig a **felére** csökkentjük, hogyan változik meg a henger **térfogata**?`,
      options: [
        'Nem változik meg',
        'A kétszeresére nő',
        'A négyszeresére nő',
        'A felére csökken',
      ],
      correctAnswer: 1,
      explanation: `Az új térfogat: $V' = (2r)^2\\pi \\cdot \\left(\\frac{1}{2}m\\right) = 4r^2\\pi \\cdot \\frac{1}{2}m = 2 \\cdot r^2\\pi m$, vagyis a **kétszeresére nő**.`,
      questionTypeBadge: 'Henger skálázása',
    },
    {
      id: 'has8-m-10',
      question: `Egy egyenes hasáb alaplapja egy $5\\text{ cm}$ oldalú, $8\\text{ cm}$ és $6\\text{ cm}$ átlójú rombusz. Ha a hasáb magassága $m = 5\\text{ cm}$, mekkora a hasáb **teljes felszíne**?`,
      options: ['$120\\text{ cm}^2$', '$124\\text{ cm}^2$', '$148\\text{ cm}^2$', '$196\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A rombusz alaplap területe $T_{\\text{alap}} = \\frac{e \\cdot f}{2} = \\frac{8 \\cdot 6}{2} = 24\\text{ cm}^2$, kerülete pedig $K_{\\text{alap}} = 4 \\cdot 5 = 20\\text{ cm}$. A palást $P = 20 \\cdot 5 = 100\\text{ cm}^2$, így a teljes felszín: $A = 2 \\cdot 24 + 100 = 48 + 100 = \\mathbf{148\\text{ cm}^2}$.`,
      questionTypeBadge: 'Rombusz alapú hasáb',
    },
  ],
  hard: [
    {
      id: 'has8-h-1',
      question: `Egy $16\\text{ cm} \\times 10\\text{ cm}$-es téglalap alakú papírlapból kétféle nyitott palástú hengert hajlíthatunk (egyszer a $16\\text{ cm}$-es, másszor a $10\\text{ cm}$-es oldalát hajlítjuk körbe átfedés nélkül). Hányszorosa a nagyobb térfogatú henger térfogata a kisebbikének?`,
      options: ['$1{,}25$-szöröse', '$1{,}6$-szorosa', '$2{,}56$-szorosa', '$2$-szerese'],
      correctAnswer: 1,
      explanation: `A $16\\text{ cm}$ kerületű henger térfogata $V_1 = \\left(\\frac{8}{\\pi}\\right)^2\\pi \\cdot 10 = \\frac{640}{\\pi}$, a $10\\text{ cm}$ kerületűé $V_2 = \\left(\\frac{5}{\\pi}\\right)^2\\pi \\cdot 16 = \\frac{400}{\\pi}$. Arányuk: $\\frac{640}{400} = \\frac{16}{10} = \\mathbf{1{,}6}$.`,
      questionTypeBadge: 'Palást kétféle hengerítése',
    },
    {
      id: 'has8-h-2',
      question: `Egy hengeres fémcső hossza $m = 100\\text{ cm}$, külső sugara $R = 5\\text{ cm}$, belső sugara $r = 3\\text{ cm}$ (a cső falvastagsága $2\\text{ cm}$). Hány $\\text{cm}^3$ fémből készült ez a cső ($\\pi$-vel kifejezve)?`,
      options: ['$400\\pi\\text{ cm}^3$', '$800\\pi\\text{ cm}^3$', '$1600\\pi\\text{ cm}^3$', '$2500\\pi\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A cső alapterülete egy körgyűrű: $T_{\\text{gyűrű}} = (R^2 - r^2)\\pi = (5^2 - 3^2)\\pi = (25 - 9)\\pi = 16\\pi\\text{ cm}^2$. A cső térfogata $V = 16\\pi \\cdot 100 = \\mathbf{1600\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Üreges cső térfogata',
    },
    {
      id: 'has8-h-3',
      question: `Egy egyenes körhenger **teljes felszíne** $150\\pi\\text{ cm}^2$, az alapkörének sugara $r = 5\\text{ cm}$. Mekkora a henger **térfogata** ($\\pi$-vel kifejezve)?`,
      options: ['$125\\pi\\text{ cm}^3$', '$200\\pi\\text{ cm}^3$', '$250\\pi\\text{ cm}^3$', '$300\\pi\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A két alapkör területe $2 \\cdot 5^2\\pi = 50\\pi\\text{ cm}^2$. Így a palástra $150\\pi - 50\\pi = 100\\pi\\text{ cm}^2$ jut. Ebből $2 \\cdot 5\\pi \\cdot m = 100\\pi \\implies m = 10\\text{ cm}$. Tehát a térfogat $V = 25\\pi \\cdot 10 = \\mathbf{250\\pi\\text{ cm}^3}$.`,
      questionTypeBadge: 'Felszínből térfogat',
    },
    {
      id: 'has8-h-4',
      question: `Egy egyenlő szárú trapéz alapú egyenes hasáb alaplapjának oldalai: párhuzamos alapok $a = 14\\text{ cm}$ és $c = 8\\text{ cm}$, a két szár $b = d = 5\\text{ cm}$, a trapéz magassága $4\\text{ cm}$. Ha a hasáb **teljes felszíne** $408\\text{ cm}^2$, mekkora a hasáb **térfogata**?`,
      options: ['$352\\text{ cm}^3$', '$440\\text{ cm}^3$', '$528\\text{ cm}^3$', '$616\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A trapéz területe $T_{\\text{alap}} = \\frac{14 + 8}{2} \\cdot 4 = 44\\text{ cm}^2$, kerülete $K_{\\text{alap}} = 14 + 8 + 5 + 5 = 32\\text{ cm}$.
A felszínből ($2 \\cdot 44 + 32 \\cdot m = 408$):
$$88 + 32m = 408 \\implies 32m = 320 \\implies m = 10\\text{ cm}.$$
A hasáb térfogata: $V = 44 \\cdot 10 = \\mathbf{440\\text{ cm}^3}$.`,
      questionTypeBadge: 'Trapéz hasáb felszínből',
    },
    {
      id: 'has8-h-5',
      question: `Egy $6\\text{ cm}$ élű tömör fakockából esztergálással kivágjuk a **lehető legnagyobb** egyenes körhengert (a henger alaplapja a kocka egyik lapjába írt kör, magassága pedig $6\\text{ cm}$). A fakocka térfogatának hány százaléka vész el forgácsként ($\\pi \\approx 3{,}14$-gyel)?`,
      options: ['$18{,}5\\%$', '$21{,}5\\%$', '$25{,}4\\%$', '$78{,}5\\%$'],
      correctAnswer: 1,
      explanation: `A kör átmérője $d = 6\\text{ cm}$, tehát sugara $r = 3\\text{ cm}$.
- Kocka térfogata: $V_{\\text{kocka}} = 6^3 = 216\\text{ cm}^3$.
- Henger térfogata: $V_{\\text{henger}} = 3^2\\pi \\cdot 6 = 54\\pi \\approx 54 \\cdot 3{,}14 = 169{,}56\\text{ cm}^3$.
A térfogatarány: $\\frac{54\\pi}{216} = \\frac{\\pi}{4} \\approx \\frac{3{,}14}{4} = 0{,}785 = 78{,}5\\%$, tehát a hulladék (forgács) aránya $100\\% - 78{,}5\\% = \\mathbf{21{,}5\\%}$.`,
      questionTypeBadge: 'Kockából esztergált henger',
    },
    {
      id: 'has8-h-6',
      question: `Egy $r = 6\\text{ cm}$ sugarú henger alakú mérőhengerben víz van. Belehelyezünk egy olyan $4\\text{ cm} \\times 4\\text{ cm}$ alapú és $9\\text{ cm}$ magas téglatestet, amely **teljesen elmerül** a vízben (a víz nem folyik ki). Hány centiméterrel emelkedik a vízszint ($\\pi \\approx 3{,}14$, kerekíts tizedre)?`,
      options: ['$1{,}1\\text{ cm}$-rel', '$1{,}3\\text{ cm}$-rel', '$1{,}6\\text{ cm}$-rel', '$2{,}1\\text{ cm}$-rel'],
      correctAnswer: 1,
      explanation: `A téglatest térfogata $V_{\\text{test}} = 4 \\cdot 4 \\cdot 9 = 144\\text{ cm}^3$. A henger alapterülete $T_{\\text{alap}} \\approx 6^2 \\cdot 3{,}14 = 36 \\cdot 3{,}14 = 113{,}04\\text{ cm}^2$. A vízszint emelkedése: $\\Delta h = \\frac{144}{113{,}04} \\approx 1{,}273 \\approx \\mathbf{1{,}3\\text{ cm}}$.`,
      questionTypeBadge: 'Bemártott test',
    },
    {
      id: 'has8-h-7',
      question: `Egy kétoldalt nyitott, $2\\text{ m}$ hosszú fémcső külső sugara $5\\text{ cm}$, belső sugara $4\\text{ cm}$. Ha a cső **mindkét** felületét (a külső palástot, a belső palástot, valamint a két végén lévő körgyűrűt is) lefestjük, hány $\\text{cm}^2$ lesz a teljes befestett felület ($\\pi$-vel kifejezve)?`,
      options: ['$1818\\pi\\text{ cm}^2$', '$3600\\pi\\text{ cm}^2$', '$3618\\pi\\text{ cm}^2$', '$3636\\pi\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Váltsuk át a cső hosszát centiméterbe: $m = 2\\text{ m} = 200\\text{ cm}$.
- Külső palást: $2 \\cdot 5\\pi \\cdot 200 = 2000\\pi\\text{ cm}^2$.
- Belső palást: $2 \\cdot 4\\pi \\cdot 200 = 1600\\pi\\text{ cm}^2$.
- Két véglap (egy-egy körgyűrű): $2 \\cdot (5^2 - 4^2)\\pi = 2 \\cdot 9\\pi = 18\\pi\\text{ cm}^2$.
Összesen: $2000\\pi + 1600\\pi + 18\\pi = \\mathbf{3618\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Cső teljes felszíne',
    },
    {
      id: 'has8-h-8',
      question: `Egy derékszögű háromszög alapú hasáb alapjának két befogója $6\\text{ cm}$ és $8\\text{ cm}$ (átfogója $10\\text{ cm}$), a hasáb **palástjának** területe pedig pontosan a **kétszerese** a két alaplap együttes területének. Mekkora a hasáb testmagassága ($m$)?`,
      options: ['$2\\text{ cm}$', '$3\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az alaplap területe $T_{\\text{alap}} = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2$, így a két alaplap együtt $48\\text{ cm}^2$. Ennek a kétszerese a palást: $P = 2 \\cdot 48 = 96\\text{ cm}^2$. Mivel $K_{\\text{alap}} = 6 + 8 + 10 = 24\\text{ cm}$, ezért $24 \\cdot m = 96 \\implies m = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlet hasábra',
    },
    {
      id: 'has8-h-9',
      question: `Egy egyenes körhenger alapkörének sugara $r$, magassága $m = 2r$ (a henger „négyzetes” metszetű). Hányszorosa a henger **teljes felszíne** a palástja területének?`,
      options: ['$1{,}25$-szöröse', '$1{,}5$-szöröse', '$2$-szerese', '$3$-szorosa'],
      correctAnswer: 1,
      explanation: `Ha $m = 2r$, akkor a palást $P = 2r\\pi \\cdot (2r) = 4r^2\\pi$. A teljes felszín $A = 2r^2\\pi + 4r^2\\pi = 6r^2\\pi$. Így az arányuk $\\frac{6r^2\\pi}{4r^2\\pi} = \\frac{6}{4} = \\mathbf{1{,}5}$.`,
      questionTypeBadge: 'Arányos henger',
    },
    {
      id: 'has8-h-10',
      question: `Egy kerti hengeres esővízgyűjtő hordó sugara $4\\text{ dm}$, magassága $10\\text{ dm}$, és jelenleg **félig** van vízzel. A hordóból kiveszünk $62{,}8\\text{ liter}$ vizet öntözésre ($\\pi \\approx 3{,}14$). Hány deciméter magasan marad víz a hordóban?`,
      options: ['$3{,}25\\text{ dm}$', '$3{,}5\\text{ dm}$', '$3{,}75\\text{ dm}$', '$4\\text{ dm}$'],
      correctAnswer: 2,
      explanation: `A hordó alapterülete $T_{\\text{alap}} \\approx 4^2 \\cdot 3{,}14 = 16 \\cdot 3{,}14 = 50{,}24\\text{ dm}^2$.
Kezdetben $5\\text{ dm}$ magasan állt a víz (mert félig volt!). A kivett $62{,}8\\text{ liter} = 62{,}8\\text{ dm}^3$ víz miatti vízszintcsökkenés:
$$\\Delta h = \\frac{62{,}8}{50{,}24} = \\frac{20}{16} = 1{,}25\\text{ dm}.$$
A megmaradt vízszint: $5 - 1{,}25 = \\mathbf{3{,}75\\text{ dm}}$.`,
      questionTypeBadge: 'Öntözőhordó',
    },
  ],
  cheatSheets: [
    {
      title: 'Az egyenes hasáb képletei',
      items: [
        '**Térfogat:** $V = T_{\\text{alap}} \\cdot m$.',
        '**Palást:** $P = K_{\\text{alap}} \\cdot m$ (kiterítve egy nagy téglalap!).',
        '**Teljes felszín:** $A = 2 \\cdot T_{\\text{alap}} + P$.',
        '**Derékszögű háromszög alap:** $T = \\dfrac{a \\cdot b}{2}$; **Trapéz alap:** $T = \\dfrac{a + c}{2} \\cdot m_{\\text{trap}}$.',
      ],
    },
    {
      title: 'Az egyenes körhenger képletei',
      items: [
        '**Térfogat:** $V = r^2\\pi \\cdot m$ (vigyázz: $r = \\frac{d}{2}$!).',
        '**Palást:** $P = 2r\\pi \\cdot m = d\\pi \\cdot m$.',
        '**Teljes felszín:** $A = 2r^2\\pi + 2r\\pi m = 2r\\pi(r + m)$.',
      ],
    },
    {
      title: 'Gyakorlati feladatok trükkjei',
      items: [
        '**Felül nyitott edény / kút:** csak $1$ alapkör van ($A = r^2\\pi + 2r\\pi m$).',
        '**Festőhenger 1 fordulata:** pontosan a palást területe ($P = d\\pi m$).',
        '**Cső térfogata:** körgyűrű alap $\\times$ hossz, azaz $V = (R^2 - r^2)\\pi \\cdot m$.',
      ],
    },
  ],
};
