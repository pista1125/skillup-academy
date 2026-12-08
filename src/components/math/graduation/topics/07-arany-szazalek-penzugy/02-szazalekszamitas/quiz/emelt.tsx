import type { PracticeQuizSet } from '../../../../types';
import {
  QuizInflationPrompt,
  QuizMarginMarkupPrompt,
  QuizPricingPipelinePrompt,
  QuizProductChangePrompt,
  QuizWeightedSplitPrompt,
} from './emelt-figures';

/**
 * 7.2 Százalékszámítás – emelt szintű gyakorló kvíz (30 kérdés).
 */
export const szazalekszamitasQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'sza-e-e-1',
      question: 'Egy kereskedő nettó $10\\,000\\text{ Ft}$-ért szerez be egy árut, és nettó $12\\,500\\text{ Ft}$-ért adja el. Hány százalékos a haszonkulcsa, illetve az árrése?',
      options: [
        'Haszonkulcs: $25\\%$, árrés: $20\\%$',
        'Haszonkulcs: $20\\%$, árrés: $25\\%$',
        'Haszonkulcs: $25\\%$, árrés: $25\\%$',
        'Haszonkulcs: $20\\%$, árrés: $20\\%$',
      ],
      correctAnswer: 0,
      explanation: 'A haszon $2\\,500\\text{ Ft}$. Haszonkulcs: $\\dfrac{2\\,500}{10\\,000} = 25\\%$; árrés: $\\dfrac{2\\,500}{12\\,500} = 20\\%$.',
      questionTypeBadge: 'Árrés és haszonkulcs',
      figure: <QuizMarginMarkupPrompt cost="10 000 Ft" profit="2 500 Ft" sell="12 500 Ft" />,
    },
    {
      id: 'sza-e-e-2',
      question: 'Egy dolgozó nominálbére egy év alatt $10\\%$-kal emelkedett, az éves infláció pedig szintén $10\\%$ volt. Hány százalékkal változott a reálbére?',
      options: ['$+1\\%$', '$0\\%$ (nem változott)', '$-1\\%$', '$+10\\%$'],
      correctAnswer: 1,
      explanation: '$1 + r_{\\text{reál}} = \\dfrac{1{,}10}{1{,}10} = 1{,}00$, tehát $r_{\\text{reál}} = 0\\%$: a vásárlóerő változatlan maradt.',
      questionTypeBadge: 'Reálbér',
      figure: <QuizInflationPrompt nominal="+10%" inflation="+10%" real="?" />,
    },
    {
      id: 'sza-e-e-3',
      question: 'Egy bolt $20\\%$-kal emelte egy termék árát, ami miatt az eladott darabszám $10\\%$-kal csökkent. Hány százalékkal változott a termék eladásából származó bevétel?',
      options: ['$+10\\%$', '$+8\\%$', '$-8\\%$', '$+12\\%$'],
      correctAnswer: 1,
      explanation: 'A bevétel szorzója $q = 1{,}20 \\cdot 0{,}90 = 1{,}08$, tehát a bevétel $8\\%$-kal nőtt.',
      questionTypeBadge: 'Szorzatmennyiség',
      figure: (
        <QuizProductChangePrompt
          factor1Name="Egységár"
          factor1Change="+20%"
          factor2Name="Mennyiség"
          factor2Change="−10%"
          productName="Bevétel"
        />
      ),
    },
    {
      id: 'sza-e-e-4',
      question: 'Ha egy termék haszonkulcsa $100\\%$, hány százalékos az árrése?',
      options: ['$100\\%$', '$50\\%$', '$66{,}7\\%$', '$75\\%$'],
      correctAnswer: 1,
      explanation: '$m = \\dfrac{k}{1 + k} = \\dfrac{1}{1 + 1} = 0{,}50 = 50\\%$.',
      questionTypeBadge: 'Árrés átváltás',
    },
    {
      id: 'sza-e-e-5',
      question: 'Egy téglalap hosszát $30\\%$-kal növeljük, szélességét $20\\%$-kal csökkentjük. Hány százalékkal változik a területe?',
      options: ['$+10\\%$', '$+4\\%$', '$-4\\%$', '$+6\\%$'],
      correctAnswer: 1,
      explanation: 'A terület szorzója $1{,}30 \\cdot 0{,}80 = 1{,}04$, tehát $4\\%$-kal nőtt.',
      questionTypeBadge: 'Szorzatmennyiség',
    },
    {
      id: 'sza-e-e-6',
      question: 'Egy cég bevételének felét adó részleg forgalma $12\\%$-kal nőtt, a másik felét adó részlegé $4\\%$-kal csökkent. Hány százalékkal változott az összbevétel?',
      options: ['$+8\\%$', '$+4\\%$', '$+3{,}5\\%$', '$+6\\%$'],
      correctAnswer: 1,
      explanation: 'Egyenlő ($0{,}5\\text{--}0{,}5$) súlyoknál: $0{,}5 \\cdot 1{,}12 + 0{,}5 \\cdot 0{,}96 = 1{,}04$, vagyis $+4\\%$.',
      questionTypeBadge: 'Súlyozott átlag',
    },
    {
      id: 'sza-e-e-7',
      question: 'Egy $27\\%$-os ÁFA-körbe tartozó termék nettó ára $20\\,000\\text{ Ft}$. Ha a bruttó árból $10\\%$-os kedvezményt adnak, mennyi lesz az akciós nettó ár?',
      options: ['$18\\,000\\text{ Ft}$', '$17\\,460\\text{ Ft}$', '$18\\,540\\text{ Ft}$', '$17\\,800\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: 'Mivel $\\text{Bruttó}_{\\text{akció}} = 0{,}90 \\cdot (1{,}27 \\cdot N) = 1{,}27 \\cdot (0{,}90 \\cdot N)$, a nettó ár is pontosan $10\\%$-kal csökken: $20\\,000 \\cdot 0{,}90 = 18\\,000\\text{ Ft}$.',
      questionTypeBadge: 'Nettó–bruttó akció',
    },
    {
      id: 'sza-e-e-8',
      question: 'Egy befektetés nominális hozama $26\\%$, az éves infláció $5\\%$. Hány százalékos a pontos reálhozam?',
      options: ['$21\\%$', '$20\\%$', '$19{,}5\\%$', '$22\\%$'],
      correctAnswer: 1,
      explanation: '$1 + r_{\\text{reál}} = \\dfrac{1{,}26}{1{,}05} = 1{,}20$, tehát a reálhozam pontosan $20\\%$.',
      questionTypeBadge: 'Reálkamat',
    },
    {
      id: 'sza-e-e-9',
      question: 'Ha egy termék árrése $25\\%$, körülbelül hány százalékos a haszonkulcsa?',
      options: ['$20\\%$', '$25\\%$', '$33{,}33\\%$', '$30\\%$'],
      correctAnswer: 2,
      explanation: '$k = \\dfrac{m}{1 - m} = \\dfrac{0{,}25}{0{,}75} = \\dfrac{1}{3} \\approx 33{,}33\\%$.',
      questionTypeBadge: 'Haszonkulcs',
    },
    {
      id: 'sza-e-e-10',
      question: 'Egy dolgozó bruttó béréből összesen $33{,}5\\%$ adót és járulékot vonnak le. Mennyi a nettó bére, ha a bruttó bére $400\\,000\\text{ Ft}$?',
      options: ['$266\\,000\\text{ Ft}$', '$268\\,000\\text{ Ft}$', '$274\\,000\\text{ Ft}$', '$299\\,600\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: 'A nettó bér a bruttó $66{,}5\\%$-a: $400\\,000 \\cdot 0{,}665 = 266\\,000\\text{ Ft}$.',
      questionTypeBadge: 'Bérkalkuláció',
    },
  ],

  medium: [
    {
      id: 'sza-e-m-1',
      question: 'Egy kereskedő $50\\%$-os haszonkulccsal áraz be egy terméket, majd $20\\%$-os akciót hirdet. Hány százalékos marad a tényleges haszonkulcsa?',
      options: ['$30\\%$', '$20\\%$', '$25\\%$', '$16{,}7\\%$'],
      correctAnswer: 1,
      explanation: 'A beszerzési árhoz viszonyított szorzó $1{,}50 \\cdot 0{,}80 = 1{,}20$, vagyis a tényleges haszonkulcs $20\\%$.',
      questionTypeBadge: 'Árképzési lánc',
      figure: <QuizPricingPipelinePrompt cost="B" markup="+50%" discount="−20%" vat="nettó" finalVal="?" />,
    },
    {
      id: 'sza-e-m-2',
      question: 'Egy év alatt a nominálbér $16\\%$-kal emelkedett, az infláció $20\\%$ volt. Körülbelül hány százalékkal változott a reálbér?',
      options: ['$-4\\%$', '$-3{,}33\\%$', '$-3{,}45\\%$', '$-4{,}17\\%$'],
      correctAnswer: 1,
      explanation: '$1 + r_{\\text{reál}} = \\dfrac{1{,}16}{1{,}20} = \\dfrac{29}{30} \\approx 0{,}9667$, tehát a reálbér $3{,}33\\%$-kal csökkent.',
      questionTypeBadge: 'Fisher-képlet',
      figure: <QuizInflationPrompt nominal="+16%" inflation="+20%" real="?" />,
    },
    {
      id: 'sza-e-m-3',
      question: 'Az üzemanyag ára $25\\%$-kal emelkedett. Hány százalékkal kell csökkenteni a megtett távolságot (változatlan fogyasztásnál), hogy az üzemanyagköltség ne nőjön?',
      options: ['$25\\%$-kal', '$20\\%$-kal', '$16{,}7\\%$-kal', '$33{,}3\\%$-kal'],
      correctAnswer: 1,
      explanation: 'A szorzat megőrzéséhez $1{,}25 \\cdot q = 1 \\implies q = \\dfrac{1}{1{,}25} = 0{,}80$, azaz $20\\%$-os csökkentés kell.',
      questionTypeBadge: 'Állandó szorzat',
      figure: (
        <QuizProductChangePrompt
          factor1Name="Egységár"
          factor1Change="+25%"
          factor2Name="Távolság"
          factor2Change="?"
          productName="Költség"
          productChange="0%"
        />
      ),
    },
    {
      id: 'sza-e-m-4',
      question: 'Egy cég árbevételének $70\\%$-a hazai, $30\\%$-a export eladás. A hazai forgalom $10\\%$-kal csökkent, az export $20\\%$-kal nőtt. Hány százalékkal változott a teljes árbevétel?',
      options: ['$+5\\%$', '$-1\\%$', '$+1\\%$', '$-2\\%$'],
      correctAnswer: 1,
      explanation: 'Súlyozott szorzó: $0{,}70 \\cdot 0{,}90 + 0{,}30 \\cdot 1{,}20 = 0{,}63 + 0{,}36 = 0{,}99$, tehát $1\\%$-kal csökkent.',
      questionTypeBadge: 'Súlyozott változás',
      figure: <QuizWeightedSplitPrompt weight1="70%" change1="−10%" weight2="30%" change2="+20%" w1Fraction={0.7} />,
    },
    {
      id: 'sza-e-m-5',
      question: 'Egy termék beszerzési ára nettó $12\\,000\\text{ Ft}$. Mekkora nettó eladási árat kell megszabni ahhoz, hogy az árrés pontosan $40\\%$ legyen?',
      options: ['$16\\,800\\text{ Ft}$', '$20\\,000\\text{ Ft}$', '$18\\,000\\text{ Ft}$', '$19\\,200\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: 'Ha az árrés $40\\%$, akkor a beszerzési ár az eladási ár $60\\%$-a: $E = \\dfrac{12\\,000}{0{,}60} = 20\\,000\\text{ Ft}$.',
      questionTypeBadge: 'Árrésből ár',
      figure: <QuizMarginMarkupPrompt cost="12 000 Ft" profit="40% · E" sell="?" />,
    },
    {
      id: 'sza-e-m-6',
      question: 'Hány százalékos nominális béremelés szükséges $12\\%$-os infláció mellett ahhoz, hogy a reálbér pontosan $5\\%$-kal nőjön?',
      options: ['$17\\%$', '$17{,}6\\%$', '$18\\%$', '$16{,}8\\%$'],
      correctAnswer: 1,
      explanation: '$1 + r_{\\text{nom}} = 1{,}05 \\cdot 1{,}12 = 1{,}176$, tehát $17{,}6\\%$-os nominális emelés szükséges.',
      questionTypeBadge: 'Célzott reálbér',
    },
    {
      id: 'sza-e-m-7',
      question: 'Egy kocka élhosszát $10\\%$-kal megnöveljük. Hány százalékkal nő a kocka térfogata?',
      options: ['$30\\%$', '$33{,}1\\%$', '$21\\%$', '$31\\%$'],
      correctAnswer: 1,
      explanation: 'A térfogat szorzója $1{,}10^3 = 1{,}331$, tehát $33{,}1\\%$-kal nő.',
      questionTypeBadge: 'Térfogat-változás',
    },
    {
      id: 'sza-e-m-8',
      question: 'Egy $27\\%$-os ÁFA-körbe tartozó termék nettó beszerzési ára $20\\,000\\text{ Ft}$, a haszonkulcs $50\\%$. Mennyi a termék bruttó eladási ára?',
      options: ['$35\\,400\\text{ Ft}$', '$38\\,100\\text{ Ft}$', '$37\\,700\\text{ Ft}$', '$40\\,000\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: 'Nettó eladási ár: $20\\,000 \\cdot 1{,}50 = 30\\,000\\text{ Ft}$. Bruttó eladási ár: $30\\,000 \\cdot 1{,}27 = 38\\,100\\text{ Ft}$.',
      questionTypeBadge: 'Haszonkulcs + ÁFA',
    },
    {
      id: 'sza-e-m-9',
      question: 'Egy kereskedő $60\\%$-os haszonkulccsal árazott termékre $12{,}5\\%$-os engedményt ad. Körülbelül hány százalékos lesz az akciós árrése?',
      options: ['$40\\%$', '$28{,}57\\%$', '$25\\%$', '$32{,}5\\%$'],
      correctAnswer: 1,
      explanation: 'Akciós eladási ár: $1{,}60 \\cdot 0{,}875 B = 1{,}40 B$. A haszon $0{,}40 B$, így az árrés $\\dfrac{0{,}40}{1{,}40} = \\dfrac{2}{7} \\approx 28{,}57\\%$.',
      questionTypeBadge: 'Akciós árrés',
    },
    {
      id: 'sza-e-m-10',
      question: 'Egy kör sugarát $20\\%$-kal csökkentjük. Hány százalékkal csökken a kör területe?',
      options: ['$20\\%$-kal', '$36\\%$-kal', '$40\\%$-kal', '$32\\%$-kal'],
      correctAnswer: 1,
      explanation: 'A terület szorzója $0{,}80^2 = 0{,}64$, így a terület $(1 - 0{,}64) \\cdot 100\\% = 36\\%$-kal csökken.',
      questionTypeBadge: 'Geometriai arány',
    },
  ],

  hard: [
    {
      id: 'sza-e-h-1',
      question: 'Egy kereskedő $40\\%$-os haszonkulccsal áraz be egy árut, majd $10\\%$-os akciót hirdet. Körülbelül hány százalékos a tényleges árrése az akciós eladási árra vetítve?',
      options: ['$26\\%$', '$20{,}63\\%$', '$21{,}43\\%$', '$18{,}57\\%$'],
      correctAnswer: 1,
      explanation: 'Akciós nettó ár: $1{,}40 \\cdot 0{,}90 B = 1{,}26 B$. Az árrés $\\dfrac{0{,}26}{1{,}26} = \\dfrac{13}{63} \\approx 20{,}63\\%$.',
      questionTypeBadge: 'Akciós árrés',
    },
    {
      id: 'sza-e-h-2',
      question: 'Egy cég termékeit $50\\%$-os haszonkulccsal adja el. Ha a nettó eladási árat $10\\%$-kal csökkentik, legalább hány százalékkal kell nőnie az eladott darabszámnak, hogy az össznyereség ne csökkenjen?',
      options: ['$11{,}11\\%$-kal', '$42{,}86\\%$-kal', '$30\\%$-kal', '$35\\%$-kal'],
      correctAnswer: 1,
      explanation: 'Eredeti darabhaszon $0{,}50 B$; új eladási ár $1{,}50 \\cdot 0{,}90 B = 1{,}35 B$, új darabhaszon $0{,}35 B$. Szükséges darabszám-szorzó: $\\dfrac{0{,}50}{0{,}35} = \\dfrac{10}{7} \\approx 1{,}4286$, tehát $+42{,}86\\%$.',
      questionTypeBadge: 'Nyereségmegőrzés',
    },
    {
      id: 'sza-e-h-3',
      question: 'Két egymást követő évben az infláció $10\\%$, illetve $5\\%$ volt. Egy dolgozó nominálbére a két év alatt összesen $20\\%$-kal nőtt. Körülbelül hány százalékkal változott a reálbére a két év alatt?',
      options: ['$+5\\%$', '$+3{,}90\\%$', '$+4{,}35\\%$', '$+4{,}50\\%$'],
      correctAnswer: 1,
      explanation: 'Kétéves inflációs szorzó: $1{,}10 \\cdot 1{,}05 = 1{,}155$. Reálbér-szorzó: $\\dfrac{1{,}20}{1{,}155} = \\dfrac{80}{77} \\approx 1{,}0390$, azaz $+3{,}90\\%$.',
      questionTypeBadge: 'Kétéves reálbér',
    },
    {
      id: 'sza-e-h-4',
      question: 'Egy vállalat két termékcsoportja közül az A bevétele $20\\%$-kal nőtt, a B bevétele $10\\%$-kal csökkent, a teljes cég bevétele pedig $8\\%$-kal nőtt. Az eredeti összbevétel hány százalékát adta az A termék?',
      options: ['$50\\%$-át', '$60\\%$-át', '$65\\%$-át', '$70\\%$-át'],
      correctAnswer: 1,
      explanation: 'Legyen $w$ az A súlya: $1{,}20 w + 0{,}90(1 - w) = 1{,}08 \\implies 0{,}30 w = 0{,}18 \\implies w = 0{,}60 = 60\\%$.',
      questionTypeBadge: 'Ismeretlen súly',
      figure: <QuizWeightedSplitPrompt weight1="w = ?" change1="+20%" weight2="1 − w" change2="−10%" w1Fraction={0.55} />,
    },
    {
      id: 'sza-e-h-5',
      question: 'Egy $27\\%$-os ÁFA-körbe tartozó termék nettó beszerzési ára $16\\,000\\text{ Ft}$, a haszonkulcs $40\\%$. Legfeljebb hány százalékos kedvezményt adhat a bolt a bruttó árból, hogy még legalább $25\\,400\\text{ Ft}$ bruttó bevételt kapjon?',
      options: ['$10{,}71\\%$', '$12{,}00\\%$', '$10{,}00\\%$', '$11{,}25\\%$'],
      correctAnswer: 0,
      explanation: 'Nettó eladási ár $16\\,000 \\cdot 1{,}40 = 22\\,400\\text{ Ft}$. A $25\\,400\\text{ Ft}$ bruttóhoz tartozó nettó ár $\\dfrac{25\\,400}{1{,}27} = 20\\,000\\text{ Ft}$. A szorzó $\\dfrac{20\\,000}{22\\,400} = \\dfrac{25}{28} \\approx 0{,}8929$, így legfeljebb $10{,}71\\%$-os engedmény adható.',
      questionTypeBadge: 'Többlépcsős árképzés',
    },
    {
      id: 'sza-e-h-6',
      question: 'Egy dolgozó bruttó béréből $33{,}5\\%$ adót vonnak le. Ha változatlan bruttó bér mellett az adókulcs $30\\%$-ra csökkenne, körülbelül hány százalékkal nőne a dolgozó nettó bére?',
      options: ['$3{,}50\\%$-kal', '$5{,}26\\%$-kal', '$5{,}00\\%$-kal', '$10{,}45\\%$-kal'],
      correctAnswer: 1,
      explanation: 'A nettó bér aránya $66{,}5\\%$-ról $70\\%$-ra nő, tehát a relatív növekedés $\\dfrac{70 - 66{,}5}{66{,}5} = \\dfrac{3{,}5}{66{,}5} = \\dfrac{1}{19} \\approx 5{,}26\\%$.',
      questionTypeBadge: 'Adókulcs-változás',
    },
    {
      id: 'sza-e-h-7',
      question: 'Egy befektetés értéke az első évben $15\\%$-kal, a második évben $20\\%$-kal nőtt, miközben az infláció mindkét évben $10\\%$ volt. Körülbelül hány százalékkal nőtt a befektetés reálértéke a két év alatt?',
      options: ['$+15\\%$', '$+14{,}05\\%$', '$+17\\%$', '$+13{,}50\\%$'],
      correctAnswer: 1,
      explanation: 'Nominális szorzó: $1{,}15 \\cdot 1{,}20 = 1{,}38$; inflációs szorzó: $1{,}10^2 = 1{,}21$. Reálszorzó: $\\dfrac{1{,}38}{1{,}21} \\approx 1{,}1405$, tehát $+14{,}05\\%$.',
      questionTypeBadge: 'Kétéves reálhozam',
    },
    {
      id: 'sza-e-h-8',
      question: 'Egy színház $x\\%$-kal emelte a jegyárat, emiatt a nézőszám $10\\%$-kal csökkent, de a jegybevétel így is $8\\%$-kal nőtt. Mennyi az $x$?',
      options: ['$18$', '$20$', '$19{,}5$', '$22$'],
      correctAnswer: 1,
      explanation: '$\\left(1 + \\dfrac{x}{100}\\right) \\cdot 0{,}90 = 1{,}08 \\implies 1 + \\dfrac{x}{100} = \\dfrac{1{,}08}{0{,}90} = 1{,}20 \\implies x = 20$.',
      questionTypeBadge: 'Inverz szorzat',
    },
    {
      id: 'sza-e-h-9',
      question: 'Egy kereskedő azt szeretné, hogy $10\\%$-os akció után is pontosan $25\\%$-os árrése maradjon. Körülbelül hány százalékos haszonkulccsal kell meghatároznia az akció előtti nettó árat?',
      options: ['$37{,}04\\%$', '$48{,}15\\%$', '$43{,}33\\%$', '$38{,}89\\%$'],
      correctAnswer: 1,
      explanation: 'A $25\\%$-os árréshez $E_{\\text{akció}} = \\dfrac{B}{0{,}75} = \\dfrac{4}{3} B$ kell. Mivel $E_{\\text{akció}} = 0{,}90 E$, ezért $E = \\dfrac{4}{2{,}7} B = \\dfrac{40}{27} B \\approx 1{,}4815 B$, azaz $48{,}15\\%$-os haszonkulcs szükséges.',
      questionTypeBadge: 'Fordított árképzés',
    },
    {
      id: 'sza-e-h-10',
      question: 'Egy henger alapkörének sugarát $20\\%$-kal növeljük, magasságát $25\\%$-kal csökkentjük. Hány százalékkal változik a henger térfogata?',
      options: ['$+5\\%$', '$+8\\%$', '$-10\\%$', '$+10\\%$'],
      correctAnswer: 1,
      explanation: 'Mivel $V = r^2 \\pi m$, a térfogat szorzója $q_V = 1{,}20^2 \\cdot 0{,}75 = 1{,}44 \\cdot 0{,}75 = 1{,}08$, vagyis $+8\\%$.',
      questionTypeBadge: 'Hatványos szorzat',
    },
  ],

  cheatSheets: [
    {
      title: 'Haszonkulcs és árrés',
      items: [
        'Haszonkulcs (beszerzési alap): $k = \\dfrac{E - B}{B}$, eladási ár: $E = B(1 + k)$',
        'Árrés (eladási alap): $m = \\dfrac{E - B}{E}$, beszerzési ár: $B = E(1 - m)$',
        'Átváltás: $m = \\dfrac{k}{1 + k}$ és $k = \\dfrac{m}{1 - m}$ (mindig $m < k$, ha $H > 0$)',
        'ÁFA-s feladatban a hasznot mindig nettó eladási és nettó beszerzési árból számold!',
      ],
    },
    {
      title: 'Infláció és reálérték',
      items: [
        'Fisher-képlet: $1 + r_{\\text{reál}} = \\dfrac{1 + r_{\\text{nom}}}{1 + i}$',
        'Célzott reálváltozáshoz szükséges nominális szorzó: $1 + r_{\\text{nom}} = (1 + r_{\\text{reál}})(1 + i)$',
        'Többéves infláció: $q_{\\text{infl}} = (1 + i_1)(1 + i_2) \\cdots (1 + i_n)$',
        'A $r_{\\text{nom}} - i$ kivonás csak kis ($1\\text{--}2\\%$) értékeknél jó közelítés!',
      ],
    },
    {
      title: 'Szorzat- és súlyozott modellek',
      items: [
        'Szorzatmennyiség ($Z = X \\cdot Y$): $q_Z = q_X \\cdot q_Y$; állandó szorzatnál $q_Y = 1 / q_X$',
        'Hányadosmennyiség ($W = X / Y$): $q_W = q_X / q_Y$',
        'Súlyozott csoportok: $q_{\\text{teljes}} = w_1 q_1 + w_2 q_2$ (ahol $w_1 + w_2 = 1$)',
        'Adókulcs-váltásnál a nettó bér aránya $(1 - t)$, így a relatív változás $\\dfrac{t_1 - t_2}{1 - t_1}$',
      ],
    },
  ],
};
