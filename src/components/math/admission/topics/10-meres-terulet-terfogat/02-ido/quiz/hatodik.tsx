import type { PracticeQuizSet } from '../../../../types';
import {
  FractionDecimalHourBarFigure,
  TimeConversionLadderFigure,
  TimelineJumpFigure,
} from '../figures';

/**
 * 10.2 Idő: időpont, időtartam – 6. osztályos kvíz ('6-osztaly').
 */
export const idoQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ido6-e-1',
      question: `Hány perc $\\frac{3}{4}\\text{ óra}$?`,
      options: ['$15\\text{ perc}$', '$30\\text{ perc}$', '$45\\text{ perc}$', '$75\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Egy óra $60$ perc. Ennek negyede $15\\text{ perc}$, háromnegyede $3 \\cdot 15 = \\mathbf{45\\text{ perc}}$.`,
      questionTypeBadge: 'Óra törtrésze',
      figure: (
        <FractionDecimalHourBarFigure
          mode="fraction"
          showSummaryRow={false}
          title="Mennyi 3/4 óra percben?"
          footer="Egy óra négy egyenlő része egyenként 15 perc; mennyi a 3 kék rész együtt?"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'ido6-e-2',
      question: `Hány másodperc $1$ óra?`,
      options: ['$60\\text{ mp}$', '$600\\text{ mp}$', '$3600\\text{ mp}$', '$6000\\text{ mp}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ óra} = 60\\text{ perc}$, és minden perc $60\\text{ másodperc}$, így $60 \\cdot 60 = \\mathbf{3600\\text{ mp}}$.`,
      questionTypeBadge: '60-as váltószám',
      figure: (
        <TimeConversionLadderFigure
          showWeek={false}
          hideFactorIndex={1}
          title="Váltás órából másodpercre"
          maxWidth={440}
        />
      ),
    },
    {
      id: 'ido6-e-3',
      question: `Hány perc $\\frac{2}{3}\\text{ óra}$?`,
      options: ['$20\\text{ perc}$', '$30\\text{ perc}$', '$40\\text{ perc}$', '$50\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `$60 : 3 = 20\\text{ perc}$, tehát kétharmad óra $2 \\cdot 20 = \\mathbf{40\\text{ perc}}$.`,
      questionTypeBadge: 'Óra törtrésze',
    },
    {
      id: 'ido6-e-4',
      question: `Egy este $23:15$-kor induló műszak másnap hajnali $02:30$-kor ér véget. Mennyi ideig tart?`,
      options: ['$2\\text{ óra } 45\\text{ perc}$', '$3\\text{ óra } 15\\text{ perc}$', '$3\\text{ óra } 45\\text{ perc}$', '$4\\text{ óra } 15\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Éjfélig ($23:60 - 23:15$) $45\\text{ perc}$, éjfél után $2\\text{ óra } 30\\text{ perc}$. Összesen: $2\\text{ óra } 75\\text{ perc} = \\mathbf{3\\text{ óra } 15\\text{ perc}}$.`,
      questionTypeBadge: 'Éjfélen át',
    },
    {
      id: 'ido6-e-5',
      question: `Hány másodperc $\\frac{1}{5}\\text{ perc}$?`,
      options: ['$5\\text{ mp}$', '$12\\text{ mp}$', '$15\\text{ mp}$', '$20\\text{ mp}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ perc} = 60\\text{ mp}$, ennek ötöde $60 : 5 = \\mathbf{12\\text{ mp}}$.`,
      questionTypeBadge: 'Perc törtrésze',
    },
    {
      id: 'ido6-e-6',
      question: `Pótold a hiányzó számot: $5\\text{ perc } 42\\text{ mp} = \\square\\text{ mp}$`,
      options: ['$92$', '$342$', '$542$', '$3042$'],
      correctAnswer: 1,
      explanation: `$5\\text{ perc} = 5 \\cdot 60 = 300\\text{ mp}$, ehhez jön $42\\text{ mp}$: $300 + 42 = \\mathbf{342\\text{ mp}}$.`,
      questionTypeBadge: '60-as váltószám',
    },
    {
      id: 'ido6-e-7',
      question: `Egy csillagászati megfigyelés este $21:40$-kor kezdődött és éjjel $00:15$-kor fejeződött be. Hány percig tartott?`,
      options: ['$135\\text{ percig}$', '$155\\text{ percig}$', '$175\\text{ percig}$', '$215\\text{ percig}$'],
      correctAnswer: 1,
      explanation: `Éjfélig: $23:60 - 21:40 = 2\\text{ óra } 20\\text{ perc} = 140\\text{ perc}$. Éjfél után még $15\\text{ perc}$: $140 + 15 = \\mathbf{155\\text{ perc}}$.`,
      questionTypeBadge: 'Éjfélen át',
    },
    {
      id: 'ido6-e-8',
      question: `Hány óra $3$ nap és $7$ óra összesen?`,
      options: ['$37\\text{ óra}$', '$72\\text{ óra}$', '$79\\text{ óra}$', '$97\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `$3\\text{ nap} = 3 \\cdot 24 = 72\\text{ óra}$. Ehhez jön $7\\text{ óra}$: $72 + 7 = \\mathbf{79\\text{ óra}}$.`,
      questionTypeBadge: 'Nap–óra váltás',
    },
    {
      id: 'ido6-e-9',
      question: `Melyik állítás **IGAZ**?`,
      options: [
        '$\\frac{1}{4}\\text{ óra} = 25\\text{ perc}$',
        '$\\frac{2}{5}\\text{ óra} = 24\\text{ perc}$',
        '$\\frac{1}{6}\\text{ óra} = 6\\text{ perc}$',
        '$\\frac{3}{10}\\text{ óra} = 30\\text{ perc}$',
      ],
      correctAnswer: 1,
      explanation: `$\\frac{2}{5}\\text{ óra} = (60 : 5) \\cdot 2 = 12 \\cdot 2 = \\mathbf{24\\text{ perc}}$ igaz! (A többi helyesen: $15\\text{ p}$, $10\\text{ p}$, $18\\text{ p}$.)`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'ido6-e-10',
      question: `Hány perc és másodperc összesen $400\\text{ mp}$?`,
      options: ['$4\\text{ perc } 0\\text{ mp}$', '$6\\text{ perc } 40\\text{ mp}$', '$6\\text{ perc } 20\\text{ mp}$', '$7\\text{ perc } 20\\text{ mp}$'],
      correctAnswer: 1,
      explanation: `$6 \\cdot 60 = 360\\text{ mp}$, a maradék $400 - 360 = 40\\text{ mp}$, tehát $\\mathbf{6\\text{ perc } 40\\text{ mp}}$.`,
      questionTypeBadge: 'Maradékos osztás',
    },
  ],
  medium: [
    {
      id: 'ido6-m-1',
      question: `Mennyi idő telik el az alábbi éjszakai út során $20:50$-től másnap reggel $06:35$-ig?`,
      options: ['$9\\text{ óra } 15\\text{ perc}$', '$9\\text{ óra } 45\\text{ perc}$', '$10\\text{ óra } 15\\text{ perc}$', '$10\\text{ óra } 45\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Éjfélig: $10\\text{ p} + 3\\text{ óra} = 3\\text{ óra } 10\\text{ perc}$. Éjfél után: $6\\text{ óra } 35\\text{ perc}$. Összesen: $\\mathbf{9\\text{ óra } 45\\text{ perc}}$.`,
      questionTypeBadge: 'Éjfélen át',
      figure: (
        <TimelineJumpFigure
          points={['20:50', '21:00', '00:00', '06:35']}
          jumps={['+10 p', '+3 óra', '+6 óra 35 p']}
          highlightMidnightIndex={2}
          totalLabel="?"
          title="Éjszakai vonatút: 20:50 → másnap 06:35"
          maxWidth={450}
        />
      ),
    },
    {
      id: 'ido6-m-2',
      question: `Mennyi $\\frac{5}{6}\\text{ óra} + \\frac{3}{4}\\text{ óra}$ órában és percben?`,
      options: ['$1\\text{ óra } 25\\text{ perc}$', '$1\\text{ óra } 35\\text{ perc}$', '$1\\text{ óra } 45\\text{ perc}$', '$1\\text{ óra } 55\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$\\frac{5}{6}\\text{ óra} = 50\\text{ perc}$, $\\frac{3}{4}\\text{ óra} = 45\\text{ perc}$. Összesen $50 + 45 = 95\\text{ perc} = \\mathbf{1\\text{ óra } 35\\text{ perc}}$.`,
      questionTypeBadge: 'Törtidők összege',
    },
    {
      id: 'ido6-m-3',
      question: `Egy vonat $23:25$-kor indul, és az útja $6\\text{ óra } 50\\text{ percig}$ tart. Mikor érkezik meg másnap reggel?`,
      options: ['$05:15$-kor', '$06:05$-kor', '$06:15$-kor', '$06:25$-kor'],
      correctAnswer: 2,
      explanation: `Éjfélig $35\\text{ perc}$ telik el. A maradék idő $6\\text{ óra } 50\\text{ perc} - 35\\text{ perc} = 6\\text{ óra } 15\\text{ perc}$, így másnap $\\mathbf{06:15}$-kor érkezik.`,
      questionTypeBadge: 'Érkezés éjfélen át',
    },
    {
      id: 'ido6-m-4',
      question: `Melyik relációs jel kerül a két időtartam közé: $\\frac{7}{12}\\text{ óra} \\;\\square\\; 2100\\text{ mp}$?`,
      options: ['$<$', '$=$', '$>$', 'Nem hasonlítható össze'],
      correctAnswer: 1,
      explanation: `$\\frac{7}{12}\\text{ óra} = (60 : 12) \\cdot 7 = 35\\text{ perc}$. Másodpercben: $35 \\cdot 60 = 2100\\text{ mp}$. A két érték pontosan egyenlő (**$=$**)!`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'ido6-m-5',
      question: `Dávid $18:40$-kor felszállt egy buszra, amely $19:22$-kor ért a pályaudvarra. Ott $18\\text{ percet}$ várt a vonatra, majd $1\\text{ óra } 35\\text{ percig}$ vonatozott. Hány órakor érkezett meg?`,
      options: ['$21:05$-kor', '$21:15$-kor', '$21:25$-kor', '$21:35$-kor'],
      correctAnswer: 1,
      explanation: `Vonat indulása: $19:22 + 18\\text{ p} = 19:40$. Érkezés: $19:40 + 1\\text{ óra } 35\\text{ p} = 20:75 = \\mathbf{21:15}$.`,
      questionTypeBadge: 'Átszállásos út',
    },
    {
      id: 'ido6-m-6',
      question: `Hány óra és hány perc telt el akkor, amikor a másodpercmutató pontosan $5400\\text{ mp}$-et mért?`,
      options: ['$1\\text{ óra } 15\\text{ perc}$', '$1\\text{ óra } 30\\text{ perc}$', '$1\\text{ óra } 45\\text{ perc}$', '$2\\text{ óra } 00\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Percben: $5400 : 60 = 90\\text{ perc}$, ami pontosan $\\mathbf{1\\text{ óra } 30\\text{ perc}}$.`,
      questionTypeBadge: 'Másodpercből óra',
    },
    {
      id: 'ido6-m-7',
      question: `Egy pékség éjszakai műszakja este $21:15$-től reggel $04:45$-ig tart. Ha ebben van egy félórás pihenő is, ténylegesen hány órát dolgoznak a pékek?`,
      options: ['$6\\text{ óra } 30\\text{ percet}$', '$7\\text{ órát}$', '$7\\text{ óra } 30\\text{ percet}$', '$8\\text{ órát}$'],
      correctAnswer: 1,
      explanation: `A teljes időtartam $21:15 \\to 24:00$ ($2\\text{ óra } 45\\text{ p}$) $+$ $4\\text{ óra } 45\\text{ p} = 7\\text{ óra } 30\\text{ perc}$. A félórás ($30\\text{ p}$) pihenőt levonva pontosan **$7\\text{ órát}$** dolgoznak.`,
      questionTypeBadge: 'Munkaidő',
    },
    {
      id: 'ido6-m-8',
      question: `Egy film pontosan $\\frac{7}{4}\\text{ óráig}$ tartott. Ha $20:30$-kor kezdődött, mikor lett vége?`,
      options: ['$21:45$-kor', '$22:05$-kor', '$22:15$-kor', '$22:25$-kor'],
      correctAnswer: 2,
      explanation: `$\\frac{7}{4}\\text{ óra} = 1\\text{ óra} + \\frac{3}{4}\\text{ óra} = 1\\text{ óra } 45\\text{ perc}$. Így $20:30 + 1\\text{ óra } 45\\text{ p} = 21:75 = \\mathbf{22:15}$.`,
      questionTypeBadge: 'Vegyes törtszám',
    },
    {
      id: 'ido6-m-9',
      question: `Hány perc $\\frac{1}{3}\\text{ nap}$?`,
      options: ['$360\\text{ perc}$', '$480\\text{ perc}$', '$540\\text{ perc}$', '$720\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ nap} = 24\\text{ óra}$, ennek harmada $24 : 3 = 8\\text{ óra}$. Percben: $8 \\cdot 60 = \\mathbf{480\\text{ perc}}$.`,
      questionTypeBadge: 'Nap törtrésze',
    },
    {
      id: 'ido6-m-10',
      question: `Pótold a hiányzó számot: $2\\text{ óra } 15\\text{ perc } 30\\text{ mp} - 50\\text{ perc } 45\\text{ mp} = 1\\text{ óra } \\square\\text{ perc } 45\\text{ mp}$`,
      options: ['$24$', '$25$', '$34$', '$35$'],
      correctAnswer: 0,
      explanation: `Kérjünk kölcsön $1$ percet ($60\\text{ mp}$) a $15$ perctől: $2\\text{ óra } 14\\text{ p } 90\\text{ mp} - 50\\text{ p } 45\\text{ mp}$. A másodperc $90 - 45 = 45\\text{ mp}$. Most kérjünk kölcsön $1$ órát ($60\\text{ p}$): $1\\text{ óra } 74\\text{ p} - 50\\text{ p} = 1\\text{ óra } \\mathbf{24\\text{ p}}$.`,
      questionTypeBadge: '60-as kivonás',
    },
  ],
  hard: [
    {
      id: 'ido6-h-1',
      question: `Egy vonat másnap reggel $06:18$-kor érkezett meg a célállomásra. Ha a teljes menetideje $8\\text{ óra } 45\\text{ perc}$ volt, mikor indult el előző este?`,
      options: ['$21:23$-kor', '$21:33$-kor', '$21:43$-kor', '$22:33$-kor'],
      correctAnswer: 1,
      explanation: `Éjfél után $6\\text{ óra } 18\\text{ perc}$ telt el. Ebből az előző estére eső idő: $8\\text{ óra } 45\\text{ p} - 6\\text{ óra } 18\\text{ p} = 2\\text{ óra } 27\\text{ perc}$. Számoljuk vissza $23:60$-ból: $23:60 - 2:27 = \\mathbf{21:33}$.`,
      questionTypeBadge: 'Visszaszámolás éjfélen át',
    },
    {
      id: 'ido6-h-2',
      question: `Egy horgászverseny pontosan $3\\text{ nap } 6\\text{ óráig}$ tart. Hány percig tart ez a verseny?`,
      options: ['$4320\\text{ perc}$', '$4560\\text{ perc}$', '$4680\\text{ perc}$', '$4800\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `$3\\text{ nap } 6\\text{ óra} = 3 \\cdot 24 + 6 = 78\\text{ óra}$. Percben: $78 \\cdot 60 = \\mathbf{4680\\text{ perc}}$.`,
      questionTypeBadge: 'Többnapos átváltás',
    },
    {
      id: 'ido6-h-3',
      question: `A távolsági buszok óránként indulnak (egész óra $10$ perckor: $07:10, 08:10, \\dots$), és $52\\text{ perc}$ alatt érnek be a pályaudvarra. A vonatok $08:00$-kor, $08:45$-kor, $09:30$-kor és $10:15$-kor indulnak tovább ($45\\text{ percenként}$). Ha Anna a $08:10$-es busszal indul és legalább $15\\text{ perc}$ átszállási időre van szüksége, melyik vonattal jut tovább a leghamarabb, és hány percet vár az állomáson?`,
      options: [
        'A $09:30$-as vonattal, $28\\text{ perc}$ várakozással',
        'A $09:30$-as vonattal, $38\\text{ perc}$ várakozással',
        'A $10:15$-ös vonattal, $73\\text{ perc}$ várakozással',
        'A $08:45$-ös vonattal, $15\\text{ perc}$ várakozással',
      ],
      correctAnswer: 0,
      explanation: `Busz érkezése: $08:10 + 52\\text{ perc} = 09:02$. Minimum $15\\text{ perc}$ átszállással csak $09:17$ utáni vonat jó $\\Rightarrow$ a **$09:30$-as vonat**. Várakozás: $09:30 - 09:02 = \\mathbf{28\\text{ perc}}$.`,
      questionTypeBadge: 'Menetrendi tervezés',
    },
    {
      id: 'ido6-h-4',
      question: `Egy digitális órán a másodpercszámláló percenként $1$-et ugrik, és egy $2\\text{ óra } 15\\text{ perces}$ koncert közepén egy $\\frac{1}{4}\\text{ órás}$ szünetet tartanak. A koncert teljes idejének hányad része a szünet?`,
      options: ['$\\frac{1}{6}$ része', '$\\frac{1}{8}$ része', '$\\frac{1}{9}$ része', '$\\frac{1}{10}$ része'],
      correctAnswer: 2,
      explanation: `A koncert teljes ideje $2\\text{ óra } 15\\text{ perc} = 135\\text{ perc}$. A szünet $\\frac{1}{4}\\text{ óra} = 15\\text{ perc}$. Az arány: $\\frac{15}{135} = \\mathbf{\\frac{1}{9}}$.`,
      questionTypeBadge: 'Időarány',
    },
    {
      id: 'ido6-h-5',
      question: `Két város között a vonat $\\frac{5}{3}\\text{ óra}$ alatt teszi meg az utat, míg az autóbusznak ugyanez $\\frac{11}{5}\\text{ órába}$ telik. Hány perccel gyorsabb a vonat?`,
      options: ['$28\\text{ perccel}$', '$32\\text{ perccel}$', '$36\\text{ perccel}$', '$40\\text{ perccel}$'],
      correctAnswer: 1,
      explanation: `Vonat: $\\frac{5}{3} \\cdot 60 = 100\\text{ perc}$. Busz: $\\frac{11}{5} \\cdot 60 = 11 \\cdot 12 = 132\\text{ perc}$. Különbség: $132 - 100 = \\mathbf{32\\text{ perc}}$.`,
      questionTypeBadge: 'Törtidők különbsége',
    },
    {
      id: 'ido6-h-6',
      question: `Egy munkás reggel $07:45$-től $12:15$-ig dolgozik, majd ebédszünet után $13:00$-tól $16:30$-ig. Hány perc munkaidőt teljesített aznap összesen?`,
      options: ['$450\\text{ perc}$', '$480\\text{ perc}$', '$510\\text{ perc}$', '$525\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Délelőtt: $07:45 \\to 12:15 = 4\\text{ óra } 30\\text{ perc}$. Délután: $13:00 \\to 16:30 = 3\\text{ óra } 30\\text{ perc}$. Összesen: $8\\text{ óra} = 8 \\cdot 60 = \\mathbf{480\\text{ perc}}$.`,
      questionTypeBadge: 'Két szakasz összege',
    },
    {
      id: 'ido6-h-7',
      question: `Egy gép percenként $15$ darab csavart gyárt. Hány darab csavart gyárt el $\\frac{5}{6}\\text{ óra}$ és még $20\\text{ másodperc}$ alatt?`,
      options: ['$750$ darabot', '$755$ darabot', '$760$ darabot', '$780$ darabot'],
      correctAnswer: 1,
      explanation: `$\\frac{5}{6}\\text{ óra} = 50\\text{ perc}$, ami $50 \\cdot 15 = 750$ csavar. A $20\\text{ másodperc}$ egy perc harmada ($\\frac{1}{3}$), így alatta $15 : 3 = 5$ csavar készül. Összesen: $750 + 5 = \\mathbf{755}$ darab.`,
      questionTypeBadge: 'Teljesítmény és idő',
    },
    {
      id: 'ido6-h-8',
      question: `Egy hajó hétfőn $22:30$-kor kifut a kikötőből, és pontosan $52\\text{ órával}$ később ér vissza. Melyik napon és hány órakor köt ki?`,
      options: [
        'Szerda $02:30$-kor',
        'Csütörtök $00:30$-kor',
        'Csütörtök $02:30$-kor',
        'Csütörtök $04:30$-kor',
      ],
      correctAnswer: 2,
      explanation: `$52\\text{ óra} = 48\\text{ óra} + 4\\text{ óra} = 2\\text{ nap } + 4\\text{ óra}$. Hétfő $22:30 + 2\\text{ nap} =$ szerda $22:30$. Ehhez még $4\\text{ óra}$: **csütörtök $02:30$**.`,
      questionTypeBadge: 'Többnapos éjféli átlépés',
    },
    {
      id: 'ido6-h-9',
      question: `Egy futóversenyen Barnabás $1\\text{ óra } 18\\text{ perc } 42\\text{ mp}$ alatt ért célba, míg Csaba $4\\text{ perc } 55\\text{ mp}$-cel hamarabb futott be nála. Mennyi volt Csaba ideje?`,
      options: [
        '$1\\text{ óra } 13\\text{ perc } 47\\text{ mp}$',
        '$1\\text{ óra } 13\\text{ perc } 57\\text{ mp}$',
        '$1\\text{ óra } 14\\text{ perc } 47\\text{ mp}$',
        '$1\\text{ óra } 23\\text{ perc } 37\\text{ mp}$',
      ],
      correctAnswer: 0,
      explanation: `Kérjünk kölcsön $1$ percet ($60\\text{ mp}$): $1\\text{ óra } 17\\text{ perc } 102\\text{ mp} - 4\\text{ perc } 55\\text{ mp} = \\mathbf{1\\text{ óra } 13\\text{ perc } 47\\text{ mp}}$.`,
      questionTypeBadge: '60-as kivonás',
    },
    {
      id: 'ido6-h-10',
      question: `Melyik időpont van pontosan **félúton** este $21:50$ és másnap reggel $05:10$ között?`,
      options: ['$01:20$', '$01:30$', '$01:40$', '$02:00$'],
      correctAnswer: 1,
      explanation: `A teljes időtartam $21:50 \\to 05:10$: éjfélig $2\\text{ óra } 10\\text{ perc}$, éjfél után $5\\text{ óra } 10\\text{ perc}$, összesen $7\\text{ óra } 20\\text{ perc}$. Ennek a fele $3\\text{ óra } 40\\text{ perc}$. $21:50 + 3\\text{ óra } 40\\text{ perc} = 24:90 = 25:30 = \\mathbf{01:30}$!`,
      questionTypeBadge: 'Középső időpont',
    },
  ],
  cheatSheets: [
    {
      title: '60-as váltószám és törtrészek',
      items: [
        '$1\\text{ óra} = 60\\text{ perc} = 3600\\text{ mp}$, $1\\text{ perc} = 60\\text{ mp}$.',
        '$\\frac{1}{4}\\text{ óra} = 15\\text{ p}$, $\\frac{3}{4}\\text{ óra} = 45\\text{ p}$, $\\frac{1}{3}\\text{ óra} = 20\\text{ p}$, $\\frac{1}{5}\\text{ óra} = 12\\text{ p}$, $\\frac{1}{6}\\text{ óra} = 10\\text{ p}$.',
        'Kivonásnál ha a másodperc vagy perc kevés, **1 nagyobb egység = 60 kisebb egység**!',
      ],
    },
    {
      title: 'Éjfél átlépése biztosan',
      items: [
        'Bontsd két részre: **éjfélig ($24:00$)** és **éjféltől ($00:00$)**!',
        'Használd a **$23:60$** trükköt: pl. $23:60 - 21:45 = 2\\text{ óra } 15\\text{ perc}$.',
        'Végül add hozzá a másnapi időt, és ha a perc $\\ge 60$, válts át $1$ órát!',
      ],
    },
    {
      title: 'Menetrendek és átszállások',
      items: [
        'Mindig ellenőrizd a **minimum átszállási időt** az érkezés és a továbbindulás között!',
        'Teljes utazási idő $= \\text{végső érkezés} - \\text{első indulás}$ (a várakozás is benne van).',
      ],
    },
  ],
};
