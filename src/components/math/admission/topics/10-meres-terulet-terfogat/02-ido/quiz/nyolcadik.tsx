import type { PracticeQuizSet } from '../../../../types';
import {
  FractionDecimalHourBarFigure,
  TimeConversionLadderFigure,
  TimelineJumpFigure,
} from '../figures';

/**
 * 10.2 Idő: időpont, időtartam – 8. osztályos kvíz ('9-osztaly').
 */
export const idoQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ido8-e-1',
      question: `Hány óra és hány perc $1{,}25\\text{ óra}$?`,
      options: [
        '$1\\text{ óra } 25\\text{ perc}$',
        '$1\\text{ óra } 15\\text{ perc}$',
        '$1\\text{ óra } 20\\text{ perc}$',
        '$1\\text{ óra } 30\\text{ perc}$',
      ],
      correctAnswer: 1,
      explanation: `A $0{,}25\\text{ óra} = 0{,}25 \\cdot 60 = 15\\text{ perc}$, tehát $1{,}25\\text{ óra} = \\mathbf{1\\text{ óra } 15\\text{ perc}}$.`,
      questionTypeBadge: 'Tizedes óra',
      figure: (
        <FractionDecimalHourBarFigure
          mode="decimal"
          showSummaryRow={false}
          title="Mennyi 1,25 óra órában és percben?"
          footer="Olvasd le a 0,25 órás részt a sávról, majd add hozzá az 1 egész órához!"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'ido8-e-2',
      question: `Hány óra tizedes törtként $2\\text{ óra } 30\\text{ perc}$?`,
      options: ['$2{,}3\\text{ óra}$', '$2{,}5\\text{ óra}$', '$2{,}35\\text{ óra}$', '$2{,}15\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `A $30\\text{ perc}$ pontosan fél óra ($\\frac{30}{60} = 0{,}5\\text{ óra}$), így $\\mathbf{2{,}5\\text{ óra}}$.`,
      questionTypeBadge: 'Vegyesből tizedes',
    },
    {
      id: 'ido8-e-3',
      question: `Hány perc és másodperc $2{,}4\\text{ perc}$?`,
      options: [
        '$2\\text{ perc } 4\\text{ mp}$',
        '$2\\text{ perc } 24\\text{ mp}$',
        '$2\\text{ perc } 40\\text{ mp}$',
        '$2\\text{ perc } 15\\text{ mp}$',
      ],
      correctAnswer: 1,
      explanation: `A $0{,}4\\text{ perc} = 0{,}4 \\cdot 60 = 24\\text{ mp}$, tehát $\\mathbf{2\\text{ perc } 24\\text{ mp}}$.`,
      questionTypeBadge: 'Tizedes perc',
    },
    {
      id: 'ido8-e-4',
      question: `Hány perc $1{,}40\\text{ óra}$?`,
      options: ['$84\\text{ perc}$', '$100\\text{ perc}$', '$104\\text{ perc}$', '$140\\text{ perc}$'],
      correctAnswer: 0,
      explanation: `Vigyázz a klasszikus csapdára: $1{,}40\\text{ óra} = 1{,}4 \\cdot 60 = \\mathbf{84\\text{ perc}}$ (azaz $1\\text{ óra } 24\\text{ perc}$, nem $1\\text{ óra } 40\\text{ perc}$)!`,
      questionTypeBadge: 'Klasszikus csapda',
    },
    {
      id: 'ido8-e-5',
      question: `Amikor Budapesten $15:00$ óra van, Londonban $14:00$ óra ($-1$ óra időeltolódás). Hány óra van Londonban, amikor Budapesten $09:20$ van?`,
      options: ['$08:20$', '$10:20$', '$07:20$', '$09:00$'],
      correctAnswer: 0,
      explanation: `Londonban $1$ órával kevesebb van, így $09:20 - 1\\text{ óra} = \\mathbf{08:20}$.`,
      questionTypeBadge: 'Időzóna',
    },
    {
      id: 'ido8-e-6',
      question: `Hány óra tizedes tört alakban $1\\text{ óra } 12\\text{ perc}$?`,
      options: ['$1{,}12\\text{ óra}$', '$1{,}2\\text{ óra}$', '$1{,}25\\text{ óra}$', '$1{,}5\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `A $12\\text{ perc}$ az óra ötöde: $\\frac{12}{60} = \\frac{1}{5} = 0{,}2\\text{ óra}$, így $\\mathbf{1{,}2\\text{ óra}}$.`,
      questionTypeBadge: 'Vegyesből tizedes',
    },
    {
      id: 'ido8-e-7',
      question: `Egy autó $1{,}5\\text{ óra}$ alatt $90\\text{ km}$-t tesz meg. Hány percig tartott az útja?`,
      options: ['$75\\text{ percig}$', '$90\\text{ percig}$', '$105\\text{ percig}$', '$150\\text{ percig}$'],
      correctAnswer: 1,
      explanation: `$1{,}5\\text{ óra} = 1{,}5 \\cdot 60 = \\mathbf{90\\text{ perc}}$.`,
      questionTypeBadge: 'Mozgásos idő',
    },
    {
      id: 'ido8-e-8',
      question: `Melyik egyenlőség **IGAZ** az alábbiak közül?`,
      options: [
        '$0{,}3\\text{ óra} = 30\\text{ perc}$',
        '$0{,}75\\text{ óra} = 45\\text{ perc}$',
        '$1{,}15\\text{ óra} = 1\\text{ óra } 15\\text{ perc}$',
        '$2{,}5\\text{ perc} = 2\\text{ perc } 50\\text{ mp}$',
      ],
      correctAnswer: 1,
      explanation: `$0{,}75\\text{ óra} = 0{,}75 \\cdot 60 = \\mathbf{45\\text{ perc}}$ igaz! (A többi helyesen: $0{,}3\\text{ óra} = 18\\text{ p}$; $1{,}15\\text{ óra} = 1\\text{ óra } 9\\text{ p}$; $2{,}5\\text{ p} = 2\\text{ p } 30\\text{ mp}$.)`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'ido8-e-9',
      question: `Hány óra $0{,}1\\text{ nap}$ órában és percben?`,
      options: ['$1\\text{ óra } 00\\text{ perc}$', '$2\\text{ óra } 24\\text{ perc}$', '$2\\text{ óra } 40\\text{ perc}$', '$3\\text{ óra } 00\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$0{,}1\\text{ nap} = 0{,}1 \\cdot 24 = 2{,}4\\text{ óra}$. Mivel $0{,}4 \\cdot 60 = 24\\text{ perc}$, ez $\\mathbf{2\\text{ óra } 24\\text{ perc}}$.`,
      questionTypeBadge: 'Tizedes nap',
      figure: (
        <TimeConversionLadderFigure
          showWeek={false}
          title="Napból órára: × 24, órából percre: × 60"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'ido8-e-10',
      question: `Mennyi $1{,}75\\text{ óra} + 45\\text{ perc}$ órában?`,
      options: ['$2{,}2\\text{ óra}$', '$2{,}25\\text{ óra}$', '$2{,}5\\text{ óra}$', '$2{,}75\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `$45\\text{ perc} = 0{,}75\\text{ óra}$, így $1{,}75 + 0{,}75 = \\mathbf{2{,}5\\text{ óra}}$.`,
      questionTypeBadge: 'Tizedes művelet',
    },
  ],
  medium: [
    {
      id: 'ido8-m-1',
      question: `Tedd igazzá az egyenlőséget: $3{,}6\\text{ óra} - 1\\text{ óra } 48\\text{ perc} = \\square\\text{ óra}$`,
      options: ['$1{,}6$', '$1{,}8$', '$2{,}12$', '$2{,}2$'],
      correctAnswer: 1,
      explanation: `$1\\text{ óra } 48\\text{ perc} = 1 + \\frac{48}{60} = 1{,}8\\text{ óra}$. Így $3{,}6 - 1{,}8 = \\mathbf{1{,}8\\text{ óra}}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'ido8-m-2',
      question: `Egy repülőgép budapesti idő szerint $11:25$-kor indul, és $3{,}25\\text{ óra}$ múlva száll le Madridban (ugyanabban az időzónában). Hány órakor ér földet?`,
      options: ['$14:40$-kor', '$14:50$-kor', '$15:00$-kor', '$14:30$-kor'],
      correctAnswer: 0,
      explanation: `$3{,}25\\text{ óra} = 3\\text{ óra } 15\\text{ perc}$. Érkezés: $11:25 + 3\\text{ óra } 15\\text{ perc} = \\mathbf{14:40}$.`,
      questionTypeBadge: 'Tizedes repülési idő',
      figure: (
        <TimelineJumpFigure
          points={['11:25', '14:25', '?']}
          jumps={['+3 óra', '+0,25 óra']}
          highlightMidnightIndex={-1}
          totalLabel="3,25 óra"
          title="Érkezési idő kiszámítása tizedes órával"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'ido8-m-3',
      question: `Budapesten $13:45$ van, amikor New Yorkban $07:45$ ($-6$ óra az időeltolódás). Ha egy repülő helyi idő szerint $09:30$-kor indul Budapestről, és $9\\text{ óra } 20\\text{ percet}$ repül, hány órakor száll le New Yorkban helyi idő szerint?`,
      options: ['$12:50$-kor', '$13:50$-kor', '$18:50$-kor', '$14:10$-kor'],
      correctAnswer: 0,
      explanation: `Budapesti idő szerint érkezés: $09:30 + 9\\text{ óra } 20\\text{ perc} = 18:50$. New Yorki helyi idő ($-6$ óra): $18:50 - 6\\text{ óra} = \\mathbf{12:50}$.`,
      questionTypeBadge: 'Időzóna + repülés',
    },
    {
      id: 'ido8-m-4',
      question: `Egy kerékpáros $18\\text{ km/óra}$ sebességgel teker $27\\text{ km}$-t. Hány óra és hány perc alatt teszi meg az utat?`,
      options: ['$1\\text{ óra } 20\\text{ perc}$', '$1\\text{ óra } 30\\text{ perc}$', '$1\\text{ óra } 45\\text{ perc}$', '$1\\text{ óra } 50\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Az idő: $t = \\frac{27}{18} = \\frac{3}{2} = 1{,}5\\text{ óra} = \\mathbf{1\\text{ óra } 30\\text{ perc}}$.`,
      questionTypeBadge: 'Mozgásos idő',
    },
    {
      id: 'ido8-m-5',
      question: `Melyik időtartam a **legnagyobb** az alábbiak közül?`,
      options: ['$1{,}35\\text{ óra}$', '$1\\text{ óra } 25\\text{ perc}$', '$80\\text{ perc}$', '$5000\\text{ mp}$'],
      correctAnswer: 1,
      explanation: `Váltsunk percre: $1{,}35\\text{ óra} = 60 + 21 = 81\\text{ perc}$; $1\\text{ óra } 25\\text{ perc} = \\mathbf{85\\text{ perc}}$; $80\\text{ perc}$; $5000\\text{ mp} = 83\\text{ perc } 20\\text{ mp}$. A legnagyobb az $1\\text{ óra } 25\\text{ perc}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'ido8-m-6',
      question: `Tedd igazzá az egyenlőséget: $2\\text{ óra } 15\\text{ perc} + \\square\\text{ perc} = 2{,}85\\text{ óra}$`,
      options: ['$36$', '$42$', '$48$', '$70$'],
      correctAnswer: 0,
      explanation: `$2{,}85\\text{ óra} = 2\\text{ óra} + 0{,}85 \\cdot 60\\text{ perc} = 2\\text{ óra } 51\\text{ perc}$. A különbség: $51 - 15 = \\mathbf{36\\text{ perc}}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'ido8-m-7',
      question: `Egy gyorsvonat $80\\text{ km/óra}$ sebességgel halad $36\\text{ percig}$. Hány kilométert tesz meg ezalatt?`,
      options: ['$42\\text{ km}$-t', '$45\\text{ km}$-t', '$48\\text{ km}$-t', '$54\\text{ km}$-t'],
      correctAnswer: 2,
      explanation: `$36\\text{ perc} = \\frac{36}{60} = 0{,}6\\text{ óra}$. A megtett út: $s = 80 \\cdot 0{,}6 = \\mathbf{48\\text{ km}}$.`,
      questionTypeBadge: 'Percből tizedes óra',
    },
    {
      id: 'ido8-m-8',
      question: `Amikor Budapesten $10:00$ van, Tokióban télen $18:00$ ($+8$ óra az eltérés). Ha valaki tokiói idő szerint $14:30$-kor telefonál Budapestre, hány óra van ekkor Budapesten?`,
      options: ['$06:30$', '$08:30$', '$22:30$', '$05:30$'],
      correctAnswer: 0,
      explanation: `Budapesten $8$ órával kevesebb van, mint Tokióban: $14:30 - 8\\text{ óra} = \\mathbf{06:30}$.`,
      questionTypeBadge: 'Időzóna visszafelé',
    },
    {
      id: 'ido8-m-9',
      question: `Mennyi $4{,}15\\text{ perc} - 129\\text{ mp}$ másodpercben?`,
      options: ['$110\\text{ mp}$', '$120\\text{ mp}$', '$126\\text{ mp}$', '$130\\text{ mp}$'],
      correctAnswer: 1,
      explanation: `$4{,}15\\text{ perc} = 4{,}15 \\cdot 60 = 249\\text{ mp}$. Ebből kivonunk $129\\text{ mp}$-et: $249 - 129 = \\mathbf{120\\text{ mp}}$.`,
      questionTypeBadge: 'Tizedes perc',
    },
    {
      id: 'ido8-m-10',
      question: `Egy túrázó $1{,}8\\text{ óra}$ alatt tette meg az út első felét, majd $1\\text{ óra } 18\\text{ perc}$ alatt a második felét. Mennyi ideig tartott a teljes túra?`,
      options: ['$2\\text{ óra } 58\\text{ perc}$', '$3\\text{ óra } 06\\text{ perc}$', '$3\\text{ óra } 12\\text{ perc}$', '$3\\text{ óra } 18\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$1{,}8\\text{ óra} = 1\\text{ óra } 48\\text{ perc}$. Összesen: $1\\text{ óra } 48\\text{ perc} + 1\\text{ óra } 18\\text{ perc} = 2\\text{ óra } 66\\text{ perc} = \\mathbf{3\\text{ óra } 06\\text{ perc}}$.`,
      questionTypeBadge: 'Vegyes összeadás',
    },
  ],
  hard: [
    {
      id: 'ido8-h-1',
      question: `Tedd igazzá az egyenlőséget: $2{,}45\\text{ óra} - \\square\\text{ mp} = 2\\text{ óra } 15\\text{ perc}$`,
      options: ['$720$', '$900$', '$1080$', '$1800$'],
      correctAnswer: 0,
      explanation: `$2{,}45\\text{ óra} = 2\\text{ óra} + 0{,}45 \\cdot 60\\text{ perc} = 2\\text{ óra } 27\\text{ perc}$. A különbség: $27 - 15 = 12\\text{ perc}$. Másodpercben: $12 \\cdot 60 = \\mathbf{720\\text{ mp}}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'ido8-h-2',
      question: `Egy repülőgép New Yorkból (időeltolódás Budapesthez képest $-6$ óra) helyi idő szerint $19:40$-kor száll fel, és $8\\text{ óra } 50\\text{ perc}$ repülés után leszáll Budapesten. Melyik napszakban és pontosan hány órakor ér földet budapesti helyi idő szerint?`,
      options: [
        'Másnap $04:30$-kor',
        'Másnap $10:30$-kor',
        'Aznap $22:30$-kor',
        'Másnap $09:30$-kor',
      ],
      correctAnswer: 1,
      explanation: `New Yorki idő szerint érkezés: $19:40 + 8\\text{ óra } 50\\text{ perc} = 28:30$, azaz másnap $04:30$. Budapesten $6$ órával **több** van ($+6$ óra): $04:30 + 6\\text{ óra} =$ **másnap $10:30$**.`,
      questionTypeBadge: 'Időzóna éjfélen át',
    },
    {
      id: 'ido8-h-3',
      question: `Egy autó $09:12$-kor elindul egy $162\\text{ km}$-es útra. Az út első $90\\text{ km}$-ét $75\\text{ km/óra}$, a maradék szakaszt $60\\text{ km/óra}$ sebességgel teszi meg (megállás nélkül). Hány órakor érkezik célba?`,
      options: ['$11:24$-kor', '$11:36$-kor', '$11:48$-kor', '$12:00$-kor'],
      correctAnswer: 1,
      explanation: `Első szakasz: $90 : 75 = 1{,}2\\text{ óra} = 1\\text{ óra } 12\\text{ perc}$. Második szakasz: $(162 - 90) : 60 = 72 : 60 = 1{,}2\\text{ óra} = 1\\text{ óra } 12\\text{ perc}$. Összesen $2\\text{ óra } 24\\text{ perc}$. Érkezés: $09:12 + 2\\text{ óra } 24\\text{ perc} = \\mathbf{11:36}$.`,
      questionTypeBadge: 'Kétszakaszos mozgás',
    },
    {
      id: 'ido8-h-4',
      question: `Egy falióra naponta $4{,}5\\text{ percet}$ késik. Hétfőn délben ($12:00$-kor) pontosan beállítják. Mennyi időt fog mutatni szombaton délben ($12:00$-kor)?`,
      options: ['$11:33$-at', '$11:37\\text{ p } 30\\text{ mp}$-et', '$11:42$-t', '$12:22\\text{ p } 30\\text{ mp}$-et'],
      correctAnswer: 1,
      explanation: `Hétfő $12:00$-tól szombat $12:00$-ig pontosan $5\\text{ nap}$ telik el. A késés: $5 \\cdot 4{,}5 = 22{,}5\\text{ perc} = 22\\text{ perc } 30\\text{ mp}$. Így az óra $12:00 - 22\\text{ p } 30\\text{ mp} = \\mathbf{11:37\\text{ p } 30\\text{ mp}}$-et mutat.`,
      questionTypeBadge: 'Késő óra tizedessel',
    },
    {
      id: 'ido8-h-5',
      question: `Két város között a személyvonat $2{,}75\\text{ óra}$ alatt teszi meg az utat, a gyorsvonat pedig $20\\%$-kal kevesebb idő alatt ér célba. Hány óra és hány perc a gyorsvonat menetideje?`,
      options: ['$2\\text{ óra } 06\\text{ perc}$', '$2\\text{ óra } 12\\text{ perc}$', '$2\\text{ óra } 18\\text{ perc}$', '$2\\text{ óra } 20\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$2{,}75\\text{ óra} = 165\\text{ perc}$. Ennek $80\\%$-a ($20\\%$ csökkentés után): $165 \\cdot 0{,}8 = 132\\text{ perc} = \\mathbf{2\\text{ óra } 12\\text{ perc}}$.`,
      questionTypeBadge: 'Százalék és idő',
    },
    {
      id: 'ido8-h-6',
      question: `Egy digitális stopper $00:00:00$-ról indulva $1{,}05\\text{ órát}$ és még $270\\text{ másodpercet}$ mér összesen. Mit mutat a stopper?`,
      options: ['$01:06:30$', '$01:07:30$', '$01:09:30$', '$01:12:00$'],
      correctAnswer: 1,
      explanation: `$1{,}05\\text{ óra} = 1\\text{ óra} + 0{,}05 \\cdot 60\\text{ perc} = 1\\text{ óra } 3\\text{ perc}$. A $270\\text{ mp} = 4\\text{ perc } 30\\text{ mp}$. Összesen: $\\mathbf{01:07:30}$.`,
      questionTypeBadge: 'Stopper-számítás',
    },
    {
      id: 'ido8-h-7',
      question: `Budapest ($+1$) és Chicago ($-6$) között $7$ óra az időeltolódás (Chicagóban $7$ órával kevesebb van). Egy üzletember budapesti idő szerint péntek $16:15$-kor videohívást kezdeményez, amely $1{,}4\\text{ óráig}$ tart. Hány órakor fejeződik be a hívás chicagói helyi idő szerint?`,
      options: ['$09:39$-kor', '$10:39$-kor', '$11:15$-kor', '$17:39$-kor'],
      correctAnswer: 1,
      explanation: `A hívás hossza $1{,}4\\text{ óra} = 1\\text{ óra } 24\\text{ perc}$. Budapesti befejezés: $16:15 + 1\\text{ óra } 24\\text{ perc} = 17:39$. Chicagóban $7$ órával kevesebb van: $17:39 - 7\\text{ óra} = \\mathbf{10:39}$.`,
      questionTypeBadge: 'Időzóna és tizedes idő',
    },
    {
      id: 'ido8-h-8',
      question: `Egy gépkocsi $100\\text{ km/óra}$ sebességgel halad $0{,}45\\text{ órán}$ át, majd $60\\text{ km/óra}$ sebességgel $25\\text{ percig}$. Mekkora a teljes megtett út?`,
      options: ['$65\\text{ km}$', '$70\\text{ km}$', '$72\\text{ km}$', '$75\\text{ km}$'],
      correctAnswer: 1,
      explanation: `Első szakasz: $100 \\cdot 0{,}45 = 45\\text{ km}$. Második szakasz: $25\\text{ perc} = \\frac{25}{60} = \\frac{5}{12}\\text{ óra}$, így $60 \\cdot \\frac{5}{12} = 25\\text{ km}$. Összesen: $45 + 25 = \\mathbf{70\\text{ km}}$.`,
      questionTypeBadge: 'Mozgásos összeg',
    },
    {
      id: 'ido8-h-9',
      question: `Mennyi idő telik el az alábbi időegyenesen $18:45$-től másnap $02:09$-ig **tizedes órában** kifejezve?`,
      options: ['$7{,}2\\text{ óra}$', '$7{,}4\\text{ óra}$', '$7{,}5\\text{ óra}$', '$7{,}6\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Éjfélig: $15\\text{ p} + 5\\text{ óra} = 5\\text{ óra } 15\\text{ perc}$. Éjfél után: $2\\text{ óra } 9\\text{ perc}$. Összesen: $7\\text{ óra } 24\\text{ perc}$. Mivel $\\frac{24}{60} = 0{,}4$, ez pontosan $\\mathbf{7{,}4\\text{ óra}}$.`,
      questionTypeBadge: 'Időegyenes tizedesben',
      figure: (
        <TimelineJumpFigure
          points={['18:45', '19:00', '00:00', '02:09']}
          jumps={['+15 p', '+5 óra', '+2 óra 9 p']}
          highlightMidnightIndex={2}
          totalLabel="? óra"
          title="Fejezd ki a teljes időtartamot tizedes órában!"
          maxWidth={450}
        />
      ),
    },
    {
      id: 'ido8-h-10',
      question: `Egy futóversenyen az első versenyző $2\\text{ óra } 18\\text{ perc}$ alatt ért célba, a második ideje pedig $2{,}45\\text{ óra}$ volt. Hány másodperccel volt gyorsabb az első futó?`,
      options: ['$420\\text{ mp}$-cel', '$540\\text{ mp}$-cel', '$600\\text{ mp}$-cel', '$720\\text{ mp}$-cel'],
      correctAnswer: 1,
      explanation: `$2{,}45\\text{ óra} = 2\\text{ óra} + 0{,}45 \\cdot 60\\text{ perc} = 2\\text{ óra } 27\\text{ perc}$. Különbség: $27 - 18 = 9\\text{ perc}$. Másodpercben: $9 \\cdot 60 = \\mathbf{540\\text{ mp}}$.`,
      questionTypeBadge: 'Különbség másodpercben',
    },
  ],
  cheatSheets: [
    {
      title: 'Tizedes óra és perc átszámítása',
      items: [
        '**Tizedesből percre:** szorozd a törtrészt **$60$-nal**! ($0{,}25\\text{ óra} = 15\\text{ p}$, $0{,}2\\text{ óra} = 12\\text{ p}$, $0{,}4\\text{ óra} = 24\\text{ p}$).',
        '**Percből tizedes órára:** oszd a perceket **$60$-nal**! ($18\\text{ perc} = \\frac{18}{60} = 0{,}3\\text{ óra}$).',
        '**SOHA NE FELEDD:** $1{,}40\\text{ óra} \\neq 1\\text{ óra } 40\\text{ perc}$! ($1{,}40\\text{ óra} = 1\\text{ óra } 24\\text{ perc}$.)',
      ],
    },
    {
      title: 'Időzónás feladatok 2 lépésben',
      items: [
        '1. Előbb számold ki az érkezési időt az **indulási város** órája szerint!',
        '2. A végén állítsd át a **célváros** helyi idejére (kelet felé $+$, nyugat felé $-$).',
      ],
    },
    {
      title: 'Idő a mozgásos feladatokban',
      items: [
        '$s = v \\cdot t$ képletben ha $v$ egysége $\\text{km/óra}$, az időt **órában** add meg!',
        'Gyakori váltások: $15\\text{ p} = 0{,}25\\text{ óra}$, $20\\text{ p} = \\frac{1}{3}\\text{ óra}$, $36\\text{ p} = 0{,}6\\text{ óra}$, $45\\text{ p} = 0{,}75\\text{ óra}$.',
      ],
    },
  ],
};
