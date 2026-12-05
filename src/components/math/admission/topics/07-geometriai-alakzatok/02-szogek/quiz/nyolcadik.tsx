import type { PracticeQuizSet } from '../../../../types';
import {
  AngleCalculationDiagramFigure,
  ClockAngleFigure,
  IntersectingAnglesFigure,
  ParallelTransversalAnglesFigure,
} from '../figures';

/**
 * 7.2 Szögek és szögpárok – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Csúcs-, mellék- és pótszögek; párhuzamos egyeneseket metsző szelő
 * (egyállású, váltó- és kiegészítő szögek); szögszámítás arányokkal és egyenletekkel.
 */
export const szogekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szog8-e-1',
      question: `Két **pótszög** közül az egyik $38^\\circ$-os. Hány fokos a másik?`,
      options: ['$52^\\circ$', '$62^\\circ$', '$142^\\circ$', '$322^\\circ$'],
      correctAnswer: 0,
      explanation: `Két pótszög összege pontosan egy derékszög ($90^\\circ$): $90^\\circ - 38^\\circ = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Pótszögek',
    },
    {
      id: 'szog8-e-2',
      question: `Az ábrán az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$). Milyen szögpárt alkot a két bejelölt kék szög ($62^\\circ$ és $\\alpha$), és hány fokos $\\alpha$?`,
      options: [
        'Egyállású szögek, $\\alpha = 62^\\circ$',
        'Váltószögek, $\\alpha = 118^\\circ$',
        'Mellékszögek, $\\alpha = 118^\\circ$',
        'Kiegészítő szögek, $\\alpha = 62^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `Mindkét szög a saját metszéspontjában a jobb felső sarokban helyezkedik el (F-alak), tehát **egyállású szögek**, és párhuzamos egyeneseknél egyenlők: $\\alpha = \\mathbf{62^\\circ}$.`,
      questionTypeBadge: 'Egyállású szögek',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={62}
          topLabels={{ tr: '62°' }}
          bottomLabels={{ tr: 'α' }}
          ariaText="Két párhuzamos egyenest metsző szelő két kijelölt kék szöggel: 62 fok és α"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog8-e-3',
      question: `Két párhuzamos egyenest metsz egy harmadik egyenes. Hány fokos az egyik $74^\\circ$-os szög **váltószöge**?`,
      options: ['$16^\\circ$', '$74^\\circ$', '$106^\\circ$', '$148^\\circ$'],
      correctAnswer: 1,
      explanation: `Párhuzamos egyeneseket metsző szelőnél a **váltószögek egyenlők**, ezért a váltószög szintén **$74^\\circ$**.`,
      questionTypeBadge: 'Váltószögek',
    },
    {
      id: 'szog8-e-4',
      question: `Az ábrán $e \\parallel f$. Hány fokos a kérdőjellel jelölt tompaszög, ha a belső társ- (kiegészítő) szögével egy oldalon fekvő hegyesszög $58^\\circ$?`,
      options: ['$58^\\circ$', '$112^\\circ$', '$122^\\circ$', '$32^\\circ$'],
      correctAnswer: 2,
      explanation: `Két párhuzamos egyenesnél a szelő ugyanazon oldalán lévő belső **kiegészítő (társ-) szögek** összege $180^\\circ$: $180^\\circ - 58^\\circ = \\mathbf{122^\\circ}$.`,
      questionTypeBadge: 'Kiegészítő szögek',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={58}
          topLabels={{ br: '?' }}
          bottomLabels={{ tr: '58°' }}
          ariaText="Párhuzamos egyenesek belső kiegészítő szögekkel: 58 fok és kérdőjel"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog8-e-5',
      question: `Két metsző egyenes egyik szöge $113^\\circ$. Hány fokos a mellette lévő **mellékszög** és a vele szemközti **csúcsszög** összege?`,
      options: ['$134^\\circ$', '$180^\\circ$', '$226^\\circ$', '$247^\\circ$'],
      correctAnswer: 1,
      explanation: `A mellékszög $180^\\circ - 113^\\circ = 67^\\circ$, a csúcsszög pedig $113^\\circ$. Összegük $67^\\circ + 113^\\circ = \\mathbf{180^\\circ}$ (mert a csúcsszög és a mellékszög is mellékszögpárt alkot!).`,
      questionTypeBadge: 'Szögpárok',
    },
    {
      id: 'szog8-e-6',
      question: `Melyik állítás **IGAZ** mindig két metsző egyenes és egy tetszőleges harmadik egyenes metszéspontjaira?`,
      options: [
        'Az egyállású szögek mindig egyenlők.',
        'A váltószögek mindig kiegészítik egymást $180^\\circ$-ra.',
        'A csúcsszögek minden metszéspontban egyenlők.',
        'A két metszéspont összes hegyesszöge egyforma.',
      ],
      correctAnswer: 2,
      explanation: `Az egyállású és váltószögek csak párhuzamos egyeneseknél egyenlők, a **csúcsszögek** viszont **minden** metszéspontban mindig egyenlők.`,
      questionTypeBadge: 'Elméleti igaz-hamis',
    },
    {
      id: 'szog8-e-7',
      question: `Egy egyenes ugyanazon oldalán két szög $3x$ és $2x$ nagyságú. Hány fokos az $x$?`,
      options: ['$18^\\circ$', '$30^\\circ$', '$36^\\circ$', '$72^\\circ$'],
      correctAnswer: 2,
      explanation: `A két szög mellékszög: $3x + 2x = 180^\\circ \\Rightarrow 5x = 180^\\circ \\Rightarrow x = \\mathbf{36^\\circ}$.`,
      questionTypeBadge: 'Szögegyenlet',
    },
    {
      id: 'szog8-e-8',
      question: `Két párhuzamos egyenest metsz egy rájuk **merőleges** szelő. Hány darab derékszög jön létre összesen a két metszéspontnál?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 3,
      explanation: `Mindkét metszéspontnál $4$-$4$ derékszög keletkezik, így összesen **$8$ derékszög** jön létre.`,
      questionTypeBadge: 'Merőleges szelő',
    },
    {
      id: 'szog8-e-9',
      question: `Egy szög és a pótszöge egyenlő egymással. Hány fokos ez a szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `A két pótszög összege $90^\\circ$. Ha egyenlők, akkor mindkettő $\\frac{90^\\circ}{2} = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Pótszögek',
    },
    {
      id: 'szog8-e-10',
      question: `Az ábrán két párhuzamos egyenest ($e \\parallel f$) metsz egy szelő. A jobb alsó tompaszög $132^\\circ$. Hány fokos a felső egyenesnél lévő **bal felső** tompaszög ($\\beta$)?`,
      options: ['$48^\\circ$', '$122^\\circ$', '$132^\\circ$', '$148^\\circ$'],
      correctAnswer: 2,
      explanation: `A bal felső és a jobb alsó tompaszög külső **váltószögek** ($e \\parallel f$), ezért egyenlők: $\\beta = \\mathbf{132^\\circ}$.`,
      questionTypeBadge: 'Váltószögek',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={48}
          topLabels={{ tl: 'β' }}
          bottomLabels={{ br: '132°' }}
          ariaText="Két párhuzamos egyenest metsző szelő: 132 fokos és β jelölésű szögek"
          maxWidth={340}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'szog8-m-1',
      question: `Két mellékszög aránya **$4 : 5$**. Hány fokos a **kisebbik** szög?`,
      options: ['$72^\\circ$', '$80^\\circ$', '$90^\\circ$', '$100^\\circ$'],
      correctAnswer: 1,
      explanation: `A két mellékszög összege $180^\\circ$, összesen $4 + 5 = 9$ részből áll: $1$ rész $= \\frac{180^\\circ}{9} = 20^\\circ$. A kisebbik szög $4 \\cdot 20^\\circ = \\mathbf{80^\\circ}$.`,
      questionTypeBadge: 'Arányos szögek',
    },
    {
      id: 'szog8-m-2',
      question: `Két pótszög aránya **$2 : 3$**. Hány fokos a **nagyobbik** szög?`,
      options: ['$18^\\circ$', '$36^\\circ$', '$54^\\circ$', '$72^\\circ$'],
      correctAnswer: 2,
      explanation: `A két pótszög összege $90^\\circ$, összesen $2 + 3 = 5$ rész: $1$ rész $= \\frac{90^\\circ}{5} = 18^\\circ$. A nagyobbik szög $3 \\cdot 18^\\circ = \\mathbf{54^\\circ}$.`,
      questionTypeBadge: 'Pótszögek aránya',
    },
    {
      id: 'szog8-m-3',
      question: `Az ábrán $e \\parallel f$. A bal felső szög $\\alpha = 2x + 10^\\circ$, a bal alsó egyállású szöge pedig $130^\\circ$. Hány fokos az $x$?`,
      options: ['$55^\\circ$', '$60^\\circ$', '$65^\\circ$', '$70^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $e \\parallel f$, az egyállású szögek egyenlők: $2x + 10^\\circ = 130^\\circ \\Rightarrow 2x = 120^\\circ \\Rightarrow x = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Szögegyenlet párhuzamosoknál',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={50}
          topLabels={{ tl: '2x+10°' }}
          bottomLabels={{ tl: '130°' }}
          ariaText="Párhuzamos egyenesek egyállású szögekkel: 2x+10 fok és 130 fok"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog8-m-4',
      question: `Egy $O$ pontból négy félegyenes indul ki, és az egyik szög derékszög ($90^\\circ$). A másik három szög nagysága $x$, $2x$ és $3x$. Mekkora a **legnagyobb** szög az ábrán?`,
      options: ['$45^\\circ$', '$90^\\circ$', '$135^\\circ$', '$150^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $O$ pont körül: $90^\\circ + x + 2x + 3x = 360^\\circ \\Rightarrow 6x = 270^\\circ \\Rightarrow x = 45^\\circ$. A négy szög tehát $90^\\circ, 45^\\circ, 90^\\circ$ és $3 \\cdot 45^\\circ = \\mathbf{135^\\circ}$ — a legnagyobb **$135^\\circ$**.`,
      questionTypeBadge: 'Teljesszög egyenlettel',
      figure: (
        <AngleCalculationDiagramFigure
          raysDeg={[0, 45, 135, 225]}
          sectors={[
            { startDeg: 0, endDeg: 45, label: 'x', color: '#059669' },
            { startDeg: 45, endDeg: 135, isRight: true, color: '#4f46e5' },
            { startDeg: 135, endDeg: 225, label: '2x', color: '#d97706' },
            { startDeg: 225, endDeg: 360, label: '3x', color: '#e11d48', doubleArc: true },
          ]}
          ariaText="Közös pont körüli négy szög: x, derékszög, 2x és 3x"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'szog8-m-5',
      question: `Két metsző egyenesnél az egyik szög **$36^\\circ$-kal nagyobb**, mint a mellékszögének a kétszerese. Hány fokos a **kisebbik** szög?`,
      options: ['$42^\\circ$', '$48^\\circ$', '$52^\\circ$', '$132^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a kisebbik szög $\\alpha$, ekkor a másik $2\\alpha + 36^\\circ$. Összegük $180^\\circ$: $\\alpha + 2\\alpha + 36^\\circ = 180^\\circ \\Rightarrow 3\\alpha = 144^\\circ \\Rightarrow \\alpha = \\mathbf{48^\\circ}$.`,
      questionTypeBadge: 'Szöges szöveges feladat',
    },
    {
      id: 'szog8-m-6',
      question: `Az ábrán $e \\parallel f$. A két párhuzamos közötti belső kiegészítő (társ-) szögek aránya $2 : 3$. Hány fokos a két párhuzamosnál megjelenő **hegyesszög**?`,
      options: ['$36^\\circ$', '$54^\\circ$', '$72^\\circ$', '$108^\\circ$'],
      correctAnswer: 2,
      explanation: `A szelő azonos oldalán fekvő belső kiegészítő szögek összege $180^\\circ$. Az $5$ rész együttesen $180^\\circ$, így $1$ rész $= 36^\\circ$. A kisebbik (hegyes) szög $2 \\cdot 36^\\circ = \\mathbf{72^\\circ}$.`,
      questionTypeBadge: 'Párhuzamos szögpárok',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={72}
          topLabels={{ br: '3x' }}
          bottomLabels={{ tr: '2x' }}
          ariaText="Párhuzamos egyenesek belső társszögekkel: 3x és 2x"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog8-m-7',
      question: `Hány fokos a kisebbik szög a kis- és a nagymutató között az óralapon pontosan **$2:20$-kor**?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$70^\\circ$'],
      correctAnswer: 1,
      explanation: `$2:20$-kor a nagymutató a $4$-esen ($4 \\cdot 30^\\circ = 120^\\circ$ a $12$-estől), a kismutató pedig a $2$-estől ($60^\\circ$) továbbment $20 \\cdot 0{,}5^\\circ = 10^\\circ$-ot ($70^\\circ$-nál áll). A közrezárt szög: $120^\\circ - 70^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Óralap perc-pontossággal',
      figure: (
        <ClockAngleFigure
          hour={2}
          minute={20}
          arcLabel="?"
          ariaText="Óralap 2:20 állásban kérdőjeles szöggel"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog8-m-8',
      question: `Egy egyenes egy pontjából ugyanazon oldalra induló félegyenesek három szöget zárnak be: $(x + 15^\\circ)$, $2x$ és $(x + 25^\\circ)$. Hány fokos a **legnagyobb** szög?`,
      options: ['$35^\\circ$', '$50^\\circ$', '$60^\\circ$', '$70^\\circ$'],
      correctAnswer: 3,
      explanation: `Egyenesszög: $(x + 15^\\circ) + 2x + (x + 25^\\circ) = 180^\\circ \\Rightarrow 4x + 40^\\circ = 180^\\circ \\Rightarrow 4x = 140^\\circ \\Rightarrow x = 35^\\circ$. A három szög: $50^\\circ$, $70^\\circ$ és $60^\\circ$, tehát a legnagyobb **$70^\\circ$**.`,
      questionTypeBadge: 'Egyenesszög egyenlettel',
    },
    {
      id: 'szog8-m-9',
      question: `Két egyenest metsz egy harmadik. A két metszéspontban az egyik pár egyállású szög $64^\\circ$ és $68^\\circ$. Mit állíthatunk a két egyenesről?`,
      options: [
        'A két egyenes biztosan párhuzamos.',
        'A két egyenes biztosan merőleges egymásra.',
        'A két egyenes biztosan metszi egymást (nem párhuzamosak).',
        'A szelő biztosan egybeesik az egyik egyenessel.',
      ],
      correctAnswer: 2,
      explanation: `Ha a két egyenes párhuzamos lenne, az egyállású szögeknek pontosan egyenlőknek kellene lenniük. Mivel $64^\\circ \\ne 68^\\circ$, a két egyenes **nem párhuzamos**, hanem metszi egymást!`,
      questionTypeBadge: 'Párhuzamosság feltétele',
    },
    {
      id: 'szog8-m-10',
      question: `Egy szög mellékszöge pontosan háromszorosa a szög pótszögének. Hány fokos ez a szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a szög $\\alpha$. Mellékszöge $180^\\circ - \\alpha$, pótszöge $90^\\circ - \\alpha$. Egyenlet: $180^\\circ - \\alpha = 3(90^\\circ - \\alpha) = 270^\\circ - 3\\alpha \\Rightarrow 2\\alpha = 90^\\circ \\Rightarrow \\alpha = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Pót- és mellékszög',
    },
  ],
  hard: [
    {
      id: 'szog8-h-1',
      question: `Két párhuzamos egyenest ($e \\parallel f$) metsz egy szelő. Az ugyanazon oldalon fekvő két belső kiegészítő (társ-) szög különbsége $44^\\circ$. Hány fokos a **kisebbik** szög?`,
      options: ['$44^\\circ$', '$68^\\circ$', '$72^\\circ$', '$112^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a két belső kiegészítő szög $\\alpha$ és $\\beta$ ($\\beta > \\alpha$). Tudjuk, hogy $\\alpha + \\beta = 180^\\circ$ és $\\beta - \\alpha = 44^\\circ$. Összeadva vagy kivonva: $2\\alpha = 180^\\circ - 44^\\circ = 136^\\circ \\Rightarrow \\alpha = \\mathbf{68^\\circ}$.`,
      questionTypeBadge: 'Egyenletrendszer szögekkel',
    },
    {
      id: 'szog8-h-2',
      question: `Az ábrán látható két metsző egyenes egyik szöge $\\alpha$, a vele szemközti csúcsszöge $(3x - 20^\\circ)$, a szomszédos mellékszöge pedig $(5x + 40^\\circ)$. Hány fokos az $\\alpha$?`,
      options: ['$20^\\circ$', '$40^\\circ$', '$60^\\circ$', '$140^\\circ$'],
      correctAnswer: 1,
      explanation: `A csúcsszögek egyenlők ($\\alpha = 3x - 20^\\circ$), a mellékszögével pedig $180^\\circ$-ot ad ki: $(3x - 20^\\circ) + (5x + 40^\\circ) = 180^\\circ \\Rightarrow 8x + 20^\\circ = 180^\\circ \\Rightarrow 8x = 160^\\circ \\Rightarrow x = 20^\\circ$. Innen $\\alpha = 3 \\cdot 20^\\circ - 20^\\circ = \\mathbf{40^\\circ}$.`,
      questionTypeBadge: 'Csúcs- és mellékszög',
      figure: (
        <IntersectingAnglesFigure
          mode="cross"
          acuteDeg={40}
          labels={{ right: 'α', left: '3x−20°', top: '5x+40°' }}
          ariaText="Metsző egyenesek α, 3x-20 fok és 5x+40 fok szögekkel"
          maxWidth={320}
        />
      ),
    },
    {
      id: 'szog8-h-3',
      question: `Hány fokos kisebbik szöget zár be a két óramutató pontosan **$5:10$-kor**?`,
      options: ['$90^\\circ$', '$95^\\circ$', '$100^\\circ$', '$105^\\circ$'],
      correctAnswer: 1,
      explanation: `$5:10$-kor a nagymutató a $2$-esen áll ($2 \\cdot 30^\\circ = 60^\\circ$ a $12$-estől). A kismutató az $5$-östől ($5 \\cdot 30^\\circ = 150^\\circ$) még $10 \\cdot 0{,}5^\\circ = 5^\\circ$-ot mozdult el, tehát $155^\\circ$-nál jár. A különbségük: $155^\\circ - 60^\\circ = \\mathbf{95^\\circ}$.`,
      questionTypeBadge: 'Óralap perc-pontossággal',
    },
    {
      id: 'szog8-h-4',
      question: `Egy szögnek a **mellékszöge** és a **pótszöge** együtt pontosan $194^\\circ$-ot ad ki. Hány fokos az eredeti szög?`,
      options: ['$32^\\circ$', '$38^\\circ$', '$42^\\circ$', '$52^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a szög $\\alpha$. A mellékszöge $180^\\circ - \\alpha$, a pótszöge $90^\\circ - \\alpha$. Összegük: $(180^\\circ - \\alpha) + (90^\\circ - \\alpha) = 270^\\circ - 2\\alpha = 194^\\circ \\Rightarrow 2\\alpha = 76^\\circ \\Rightarrow \\alpha = \\mathbf{38^\\circ}$.`,
      questionTypeBadge: 'Szögegyenlet',
    },
    {
      id: 'szog8-h-5',
      question: `Két párhuzamos egyenest ($e \\parallel f$) metsz egy szelő. A létrejövő egyik hegyesszög kétszeresét és az egyik tompaszög felét összeadva $150^\\circ$-ot kapunk. Hány fokos a **hegyesszög**?`,
      options: ['$30^\\circ$', '$40^\\circ$', '$50^\\circ$', '$60^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a hegyesszög $\\alpha$, ekkor a tompaszög $180^\\circ - \\alpha$. Egyenlet: $2\\alpha + \\frac{180^\\circ - \\alpha}{2} = 150^\\circ$. Szorozzunk $2$-vel: $4\\alpha + 180^\\circ - \\alpha = 300^\\circ \\Rightarrow 3\\alpha = 120^\\circ \\Rightarrow \\alpha = \\mathbf{40^\\circ}$.`,
      questionTypeBadge: 'Összetett egyenlet',
    },
    {
      id: 'szog8-h-6',
      question: `Egy $O$ pontból öt félegyenes indul ki. Az egymás melletti szögek aránya $1 : 2 : 3 : 4 : 5$. Hány fokos a **második legkisebb** és a **legnagyobb** szög különbsége?`,
      options: ['$48^\\circ$', '$72^\\circ$', '$84^\\circ$', '$96^\\circ$'],
      correctAnswer: 1,
      explanation: `Az öt szög összege $360^\\circ$. Összesen $1 + 2 + 3 + 4 + 5 = 15$ egyenlő rész van, így $1$ rész $= \\frac{360^\\circ}{15} = 24^\\circ$. A második legkisebb $2$ rész, a legnagyobb $5$ rész, a különbségük $5 - 2 = 3$ rész $= 3 \\cdot 24^\\circ = \\mathbf{72^\\circ}$.`,
      questionTypeBadge: 'Teljesszög aránnyal',
    },
    {
      id: 'szog8-h-7',
      question: `Az ábrán az $e \\parallel f$ párhuzamosokat az $m$ szelő metszi. Az alsó metszéspont négy szögéből hármat jelölünk: $\\beta_1, \\beta_2, \\beta_3$, és tudjuk, hogy a $\\beta_1$ és $\\beta_3$ csúcsszögek összege megegyezik a felső metszéspont egyik tompaszögével. Hány fokos az ábra **hegyesszöge**?`,
      options: ['$36^\\circ$', '$45^\\circ$', '$60^\\circ$', '$72^\\circ$'],
      correctAnswer: 2,
      explanation: `Ha $\\beta_1 = \\beta_3 = \\alpha$ (a hegyesszögek), akkor összegük $2\\alpha$. A felső tompaszög $180^\\circ - \\alpha$. Tehát $2\\alpha = 180^\\circ - \\alpha \\Rightarrow 3\\alpha = 180^\\circ \\Rightarrow \\alpha = \\mathbf{60^\\circ}$. (Ha két tompaszögről lenne szó, $2\\beta > 180^\\circ$, ami nem lehet egyenlő egy tompaszöggel.)`,
      questionTypeBadge: 'Párhuzamos szöglánc',
      figure: (
        <ParallelTransversalAnglesFigure
          transversalDeg={60}
          topLabels={{ tl: '180°−α' }}
          bottomLabels={{ tr: 'α', bl: 'α' }}
          ariaText="Párhuzamos egyenesek és szelő az α és 180-α összefüggéssel"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog8-h-8',
      question: `Hány perc telik el $12:00$-tól addig az első pillanatig, amikor a percmutató pontosan **derékszöggel ($90^\\circ$-kal)** előzi meg az óramutatót?`,
      options: [
        '$15$ perc',
        '$\\frac{180}{11}$ perc ($16\\frac{4}{11}$ perc)',
        '$16\\frac{1}{2}$ perc',
        '$17\\frac{3}{11}$ perc',
      ],
      correctAnswer: 1,
      explanation: `$1$ perc alatt a percmutató $6^\\circ$-ot, a kismutató $0{,}5^\\circ$-ot megy előre, így a percmutató percenként $6^\\circ - 0{,}5^\\circ = 5{,}5^\\circ = \\frac{11}{2}^\\circ$-kal növeli az előnyét. A $90^\\circ$-os előnyhöz $t = \\frac{90}{11/2} = \\frac{180}{11} = \\mathbf{16\\frac{4}{11}}$ perc kell.`,
      questionTypeBadge: 'Mutatók utolérése',
    },
    {
      id: 'szog8-h-9',
      question: `Egy egyenes egy pontjából induló félegyenesek négy szöget zárnak be az egyenes egyik oldalán. A szögek sorban egy számtani sorozat tagjai: mindegyik $12^\\circ$-kal nagyobb az előzőnél. Hány fokos a **legkisebb** szög?`,
      options: ['$18^\\circ$', '$24^\\circ$', '$27^\\circ$', '$33^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen a legkisebb szög $x$. Ekkor a négy szög: $x$, $x + 12^\\circ$, $x + 24^\\circ$ és $x + 36^\\circ$. Összegük $180^\\circ$: $4x + 72^\\circ = 180^\\circ \\Rightarrow 4x = 108^\\circ \\Rightarrow x = \\mathbf{27^\\circ}$.`,
      questionTypeBadge: 'Egyenesszög sorozattal',
    },
    {
      id: 'szog8-h-10',
      question: `Két metsző egyenesnél az egyik hegyesszög pótszöge és ugyanennek a szögnek a mellékszöge aránya $1 : 4$. Hány fokos a hegyesszög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$72^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen a szög $\\alpha$. Pótszöge $90^\\circ - \\alpha$, mellékszöge $180^\\circ - \\alpha$. Mivel az arány $1 : 4$, a mellékszög négyszerese a pótszögnek: $180^\\circ - \\alpha = 4(90^\\circ - \\alpha) = 360^\\circ - 4\\alpha \\Rightarrow 3\\alpha = 180^\\circ \\Rightarrow \\alpha = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Arány és egyenlet',
    },
  ],
  cheatSheets: [
    {
      title: 'Alapvető szögpárok',
      items: [
        '**Pótszögek:** összegük **$90^\\circ$** ($\\alpha + \\beta = 90^\\circ$).',
        '**Mellékszögek:** összegük **$180^\\circ$** ($\\alpha + \\beta = 180^\\circ$).',
        '**Csúcsszögek:** szemközti szögek két metsző egyenesnél, mindig **egyenlők**.',
      ],
    },
    {
      title: 'Párhuzamos egyenesek szögpárjai',
      items: [
        'Ha $e \\parallel f$ és egy szelő metszi őket, csak $\\alpha$ és $180^\\circ - \\alpha$ fordul elő!',
        '**Egyállású szögek** (F-alak) és **váltószögek** (Z-alak): **egyenlők**.',
        '**Kiegészítő / társszögek** (C-alak): összegük **$180^\\circ$**.',
      ],
    },
    {
      title: 'Egyenletírás és óramutatók',
      items: [
        'Arányos szögeknél (pl. $a : b$) oszd el a $180^\\circ$-ot (vagy $90^\\circ$-ot, $360^\\circ$-ot) az $(a + b)$ résszel!',
        'Óramutatók sebessége: nagymutató $6^\\circ/\\text{perc}$, kismutató $0{,}5^\\circ/\\text{perc}$, különbségük $5{,}5^\\circ/\\text{perc}$.',
        'Mindig ellenőrizd: párhuzamos-e a két egyenes, mielőtt váltó- vagy egyállású szögeket egyenlővé teszel!',
      ],
    },
  ],
};
