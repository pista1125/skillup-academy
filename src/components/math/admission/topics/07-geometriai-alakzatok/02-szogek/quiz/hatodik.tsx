import type { PracticeQuizSet } from '../../../../types';
import {
  AngleCalculationDiagramFigure,
  ClockAngleFigure,
  IntersectingAnglesFigure,
  ProtractorFigure,
} from '../figures';

/**
 * 7.2 Szögek és szögpárok – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Szögek fajtái fokokban (0°–360°), szögmérő, óramutatók foka, csúcsszögek és mellékszögek.
 */
export const szogekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'szog6-e-1',
      question: `Hány fokos a **derékszög**?`,
      options: ['$45^\\circ$', '$90^\\circ$', '$180^\\circ$', '$360^\\circ$'],
      correctAnswer: 1,
      explanation: `A derékszög a teljes szög negyede: $\\frac{360^\\circ}{4} = \\mathbf{90^\\circ}$.`,
      questionTypeBadge: 'Alapérték',
    },
    {
      id: 'szog6-e-2',
      question: `Milyen fajta szög az, amelynek nagysága $180^\\circ$?`,
      options: ['Derékszög', 'Tompaszög', 'Egyenesszög', 'Teljesszög'],
      correctAnswer: 2,
      explanation: `A $180^\\circ$-os szög két szára egy egyenest alkot — ez az **egyenesszög**.`,
      questionTypeBadge: 'Szögfajták',
    },
    {
      id: 'szog6-e-3',
      question: `Olvasd le a szögmérőről, hány fokos a piros szárak által bezárt szög!`,
      options: ['$50^\\circ$', '$60^\\circ$', '$120^\\circ$', '$130^\\circ$'],
      correctAnswer: 1,
      explanation: `Az egyik szár a $0^\\circ$-on áll, a másik a $60^\\circ$-os beosztáson (és szemre is hegyesszög), tehát a szög **$60^\\circ$**.`,
      questionTypeBadge: 'Szögmérő',
      figure: (
        <ProtractorFigure
          ray1Deg={0}
          ray2Deg={60}
          hideValue={true}
          ariaText="Szögmérőn ábrázolt ismeretlen szög piros szárakkal"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog6-e-4',
      question: `Melyik szögfajta tartozik a $215^\\circ$-os szöghöz?`,
      options: ['Tompaszög', 'Egyenesszög', 'Homorúszög', 'Teljesszög'],
      correctAnswer: 2,
      explanation: `Mivel $180^\\circ < 215^\\circ < 360^\\circ$, a $215^\\circ$-os szög **homorúszög**.`,
      questionTypeBadge: 'Szögfajták',
    },
    {
      id: 'szog6-e-5',
      question: `Két **mellékszög** közül az egyik $70^\\circ$-os. Hány fokos a másik?`,
      options: ['$20^\\circ$', '$90^\\circ$', '$110^\\circ$', '$290^\\circ$'],
      correctAnswer: 2,
      explanation: `A mellékszögek egy egyenesszöget alkotnak, így összegük $180^\\circ$: $180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      questionTypeBadge: 'Mellékszögek',
    },
    {
      id: 'szog6-e-6',
      question: `Két egyenes metszi egymást. Az egyik szög $42^\\circ$. Hány fokos a vele szemben fekvő **csúcsszöge**?`,
      options: ['$42^\\circ$', '$48^\\circ$', '$138^\\circ$', '$318^\\circ$'],
      correctAnswer: 0,
      explanation: `Két metsző egyenesnél a szemközti **csúcsszögek mindig egyenlők**, ezért a csúcsszög is **$42^\\circ$**.`,
      questionTypeBadge: 'Csúcsszögek',
    },
    {
      id: 'szog6-e-7',
      question: `Hány fokot fordul el a nagymutató az óralapon, ha az időpont pontosan **$15$ percet** halad előre (például $12:00$-tól $12:15$-ig)?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `$15$ perc egy negyed óra, így a nagymutató egy teljes kör ($360^\\circ$) negyedét, vagyis **$90^\\circ$-ot** fordul el.`,
      questionTypeBadge: 'Óralap fokban',
    },
    {
      id: 'szog6-e-8',
      question: `Mekkora egy **teljesszög**?`,
      options: ['$90^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
      correctAnswer: 3,
      explanation: `A teljes körülfordulás **$360^\\circ$**.`,
      questionTypeBadge: 'Alapérték',
    },
    {
      id: 'szog6-e-9',
      question: `Az alábbi szögek közül melyik **hegyesszög**?`,
      options: ['$0^\\circ$', '$89^\\circ$', '$90^\\circ$', '$95^\\circ$'],
      correctAnswer: 1,
      explanation: `A hegyesszög $0^\\circ$-nál nagyobb és $90^\\circ$-nál kisebb ($0^\\circ < \\alpha < 90^\\circ$), így a felsoroltak közül csak a **$89^\\circ$** hegyesszög.`,
      questionTypeBadge: 'Szögfajták',
    },
    {
      id: 'szog6-e-10',
      question: `Hány fokos kisebbik szöget zár be a két mutató az óralapon pontosan **$2$ órakor**?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Két szomszédos óraszám között $\\frac{360^\\circ}{12} = 30^\\circ$ van. $2$ órakor $2$ óraköz választja el a mutatókat: $2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Óralap fokban',
    },
  ],
  medium: [
    {
      id: 'szog6-m-1',
      question: `Olvasd le az ábrán látható szögmérőről a két szár által bezárt szög nagyságát!`,
      options: ['$45^\\circ$', '$55^\\circ$', '$125^\\circ$', '$135^\\circ$'],
      correctAnswer: 2,
      explanation: `Az egyik szár a jobb oldali $0^\\circ$-on áll, a szög pedig **tompaszög** (túlnyúlik a $90^\\circ$-on). A másik szár a $120^\\circ$ és $130^\\circ$ közötti felezővonalon áll: **$125^\\circ$**.`,
      questionTypeBadge: 'Szögmérő',
      figure: (
        <ProtractorFigure
          ray1Deg={0}
          ray2Deg={125}
          hideValue={true}
          ariaText="Szögmérőn ábrázolt ismeretlen szög piros szárakkal és kérdőjellel"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog6-m-2',
      question: `Az ábrán látható két metsző egyenesnél az egyik hegyesszög $55^\\circ$. Hány fokos a kérdőjellel jelölt mellékszöge?`,
      options: ['$35^\\circ$', '$55^\\circ$', '$125^\\circ$', '$135^\\circ$'],
      correctAnswer: 2,
      explanation: `A kérdőjeles szög a $55^\\circ$-os szög mellékszöge: $180^\\circ - 55^\\circ = \\mathbf{125^\\circ}$.`,
      questionTypeBadge: 'Mellékszögek',
      figure: (
        <IntersectingAnglesFigure
          mode="cross"
          acuteDeg={55}
          labels={{ right: '55°', top: '?' }}
          ariaText="Metsző egyenesek 55 fokos szöggel és kérdőjeles mellékszöggel"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'szog6-m-3',
      question: `Hány fokos a kisebbik szög az óra két mutatója között pontosan **$5$ órakor**?`,
      options: ['$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$210^\\circ$'],
      correctAnswer: 2,
      explanation: `$5$ órakor a két mutató között $5$ óraköz van: $5 \\cdot 30^\\circ = \\mathbf{150^\\circ}$.`,
      questionTypeBadge: 'Óralap fokban',
      figure: (
        <ClockAngleFigure
          hour={5}
          minute={0}
          arcLabel="?"
          ariaText="Óralap 5 órakor kérdőjeles szögívvel"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog6-m-4',
      question: `Az ábrán a szögmérő egyik szára a $30^\\circ$-nál, a másik szára a $105^\\circ$-nál áll. Hány fokos ez a szög?`,
      options: ['$65^\\circ$', '$75^\\circ$', '$105^\\circ$', '$135^\\circ$'],
      correctAnswer: 1,
      explanation: `Ha egyik szár sem $0^\\circ$-on áll, a két skálaérték különbségét vesszük: $105^\\circ - 30^\\circ = \\mathbf{75^\\circ}$.`,
      questionTypeBadge: 'Szögmérő',
      figure: (
        <ProtractorFigure
          ray1Deg={30}
          ray2Deg={105}
          hideValue={true}
          ariaText="Szögmérő 30 és 105 fok között"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog6-m-5',
      question: `Egy $O$ pontból négy félegyenes indul ki. Három szög nagysága $85^\\circ$, $90^\\circ$ és $110^\\circ$. Hány fokos a negyedik, $?$-lel jelölt szög?`,
      options: ['$65^\\circ$', '$75^\\circ$', '$85^\\circ$', '$95^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $O$ pont körüli szögek összege $360^\\circ$. A három ismert szög összege: $85^\\circ + 90^\\circ + 110^\\circ = 285^\\circ$, így a hiányzó szög $360^\\circ - 285^\\circ = \\mathbf{75^\\circ}$.`,
      questionTypeBadge: 'Teljesszög',
      figure: (
        <AngleCalculationDiagramFigure
          raysDeg={[0, 85, 175, 285]}
          sectors={[
            { startDeg: 0, endDeg: 85, label: '85°', color: '#059669' },
            { startDeg: 85, endDeg: 175, isRight: true, color: '#4f46e5' },
            { startDeg: 175, endDeg: 285, label: '110°', color: '#d97706' },
            { startDeg: 285, endDeg: 360, label: '?', color: '#e11d48', doubleArc: true },
          ]}
          ariaText="Közös csúcs körüli négy szög, köztük egy derékszög és egy kérdőjel"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'szog6-m-6',
      question: `Egy egyenes ugyanazon oldalán három szög sorakozik egymás mellett: $40^\\circ$, $65^\\circ$ és $\\alpha$. Hány fokos az $\\alpha$ szög?`,
      options: ['$65^\\circ$', '$75^\\circ$', '$85^\\circ$', '$255^\\circ$'],
      correctAnswer: 1,
      explanation: `Egy egyenes egyik oldalán a szögek egy egyenesszöget ($180^\\circ$) alkotnak: $\\alpha = 180^\\circ - (40^\\circ + 65^\\circ) = 180^\\circ - 105^\\circ = \\mathbf{75^\\circ}$.`,
      questionTypeBadge: 'Egyenesszög',
    },
    {
      id: 'szog6-m-7',
      question: `Hány fokos szöget fordul el az **óramutató** (a kismutató) pontosan **$4$ óra** leforgása alatt?`,
      options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$150^\\circ$'],
      correctAnswer: 2,
      explanation: `A kismutató $1$ óra alatt $30^\\circ$-ot tesz meg, ezért $4$ óra alatt $4 \\cdot 30^\\circ = \\mathbf{120^\\circ}$-ot fordul el.`,
      questionTypeBadge: 'Óramutató mozgása',
    },
    {
      id: 'szog6-m-8',
      question: `Mekkora egy $128^\\circ$-os szög **mellékszögének** a fele?`,
      options: ['$26^\\circ$', '$52^\\circ$', '$64^\\circ$', '$32^\\circ$'],
      correctAnswer: 0,
      explanation: `A $128^\\circ$ mellékszöge $180^\\circ - 128^\\circ = 52^\\circ$. Ennek a fele $\\frac{52^\\circ}{2} = \\mathbf{26^\\circ}$.`,
      questionTypeBadge: 'Mellékszögek',
    },
    {
      id: 'szog6-m-9',
      question: `Melyik állítás **HAMIS** a két metsző egyenesnél létrejövő négy szögre?`,
      options: [
        'A szemközti csúcsszögek mindig egyenlők.',
        'Bármely két szomszédos szög összege $180^\\circ$.',
        'A négy szög összege mindig $360^\\circ$.',
        'Mind a négy szög mindig egyenlő egymással.',
      ],
      correctAnswer: 3,
      explanation: `Csak akkor egyenlő mind a négy szög ($90^\\circ$-os), ha a két egyenes merőleges egymásra. Általánosan két egyenlő hegyes- és két egyenlő tompaszög keletkezik.`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'szog6-m-10',
      question: `Az ábrán egy $138^\\circ$-os tompaszöghöz tartozó külső (homorú) szög látható: hány fokos a $360^\\circ$-ból fennmaradó **homorúszög**?`,
      options: ['$42^\\circ$', '$180^\\circ$', '$222^\\circ$', '$232^\\circ$'],
      correctAnswer: 2,
      explanation: `A két szög együtt teljesszöget alkot, így a homorúszög: $360^\\circ - 138^\\circ = \\mathbf{222^\\circ}$.`,
      questionTypeBadge: 'Homorúszög',
      figure: (
        <AngleCalculationDiagramFigure
          raysDeg={[0, 138]}
          sectors={[
            { startDeg: 0, endDeg: 138, label: '138°', color: '#4f46e5' },
            { startDeg: 138, endDeg: 360, label: '?', color: '#e11d48', doubleArc: true, r: 34 },
          ]}
          ariaText="Közös pontból induló két félegyenes: 138 fokos szög és kérdőjellel jelölt külső szög"
          maxWidth={300}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'szog6-h-1',
      question: `Hány fokos a kisebbik szög a kis- és a nagymutató között pontosan **$2:30$-kor**?`,
      options: ['$90^\\circ$', '$105^\\circ$', '$115^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `$2:30$-kor a nagymutató a $6$-oson áll, a kismutató pedig félúton a $2$-es és a $3$-as között ($15^\\circ$-kal a $2$-es után). A $2$-estől a $6$-osig $4 \\cdot 30^\\circ = 120^\\circ$ van, ebből levonva $15^\\circ$-ot: $120^\\circ - 15^\\circ = \\mathbf{105^\\circ}$.`,
      questionTypeBadge: 'Óralap fél órakor',
      figure: (
        <ClockAngleFigure
          hour={2}
          minute={30}
          arcLabel="?"
          ariaText="Óralap 2:30 állásban kérdőjellel"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog6-h-2',
      question: `Két mellékszög közül a nagyobbik pontosan **$40^\\circ$-kal nagyobb** a kisebbiknél. Hány fokos a **kisebbik** szög?`,
      options: ['$50^\\circ$', '$65^\\circ$', '$70^\\circ$', '$110^\\circ$'],
      correctAnswer: 2,
      explanation: `A két mellékszög összege $180^\\circ$, különbsége $40^\\circ$. Ha levonjuk a $40^\\circ$-ot, marad $140^\\circ$, ami a kisebbik szög kétszerese: $\\frac{140^\\circ}{2} = \\mathbf{70^\\circ}$ (a másik $110^\\circ$).`,
      questionTypeBadge: 'Szöges szöveges feladat',
    },
    {
      id: 'szog6-h-3',
      question: `Az ábrán egy egyenesszög három részre van osztva. A jobb oldali két szög $35^\\circ$ és egy derékszög ($90^\\circ$). Mennyi a bal oldali $?$ szög és a $35^\\circ$-os szög összege?`,
      options: ['$90^\\circ$', '$115^\\circ$', '$125^\\circ$', '$55^\\circ$'],
      correctAnswer: 0,
      explanation: `Mivel a három szög együtt $180^\\circ$, és a középső szög derékszög ($90^\\circ$), a bal oldali $?$ szög $180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$. Így a kérdezett összeg $55^\\circ + 35^\\circ = \\mathbf{90^\\circ}$!`,
      questionTypeBadge: 'Egyenesszög',
      figure: (
        <AngleCalculationDiagramFigure
          raysDeg={[0, 35, 125, 180]}
          sectors={[
            { startDeg: 0, endDeg: 35, label: '35°', color: '#059669' },
            { startDeg: 35, endDeg: 125, isRight: true, color: '#4f46e5' },
            { startDeg: 125, endDeg: 180, label: '?', color: '#e11d48', doubleArc: true },
          ]}
          straightBaseline={true}
          ariaText="Egyenesszög felosztva 35 fokra, derékszögre és egy kérdőjeles szögre"
          maxWidth={320}
        />
      ),
    },
    {
      id: 'szog6-h-4',
      question: `Két metsző egyenesnél keletkező két egymás melletti szög közül az egyik **kétszer akkora**, mint a másik. Hány fokos a két egyenes közötti **hegyesszög**?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `A két szomszédos szög mellékszög, összegük $180^\\circ$. A nagyobbik kétszerese a kisebbiknek, így együtt $1 + 2 = 3$ egyenlő részből állnak: a kisebbik szög $\\frac{180^\\circ}{3} = \\mathbf{60^\\circ}$ (a nagyobbik $120^\\circ$).`,
      questionTypeBadge: 'Mellékszögek aránya',
    },
    {
      id: 'szog6-h-5',
      question: `Hány fokos a **nagyobbik (homorú)** szög az óra két mutatója között pontosan **$4$ órakor**?`,
      options: ['$120^\\circ$', '$210^\\circ$', '$240^\\circ$', '$270^\\circ$'],
      correctAnswer: 2,
      explanation: `$4$ órakor a kisebbik szög $4 \\cdot 30^\\circ = 120^\\circ$. A külső, nagyobbik (homorú) szög ehhez $360^\\circ$-ra egészíti ki: $360^\\circ - 120^\\circ = \\mathbf{240^\\circ}$.`,
      questionTypeBadge: 'Óralap homorúszöge',
      figure: (
        <ClockAngleFigure
          hour={4}
          minute={0}
          reflexArc={true}
          arcLabel="?"
          ariaText="Óralap 4 órakor a külső homorúszög jelölésével"
          maxWidth={220}
        />
      ),
    },
    {
      id: 'szog6-h-6',
      question: `Az ábrán a szögmérőn egy hegyesszög egyik szára a $145^\\circ$-os (felső/balról induló) skálán áll, a másik szár pedig a $0^\\circ$-tól $180^\\circ$-ig tartó skálán pontosan a $180^\\circ$-nál (bal oldalon) fekszik. Hány fokos ez a szög?`,
      options: ['$35^\\circ$', '$45^\\circ$', '$135^\\circ$', '$145^\\circ$'],
      correctAnswer: 0,
      explanation: `A két szár a bal oldali $180^\\circ$-os és a $145^\\circ$-os vonalon áll, így a köztük lévő szög: $180^\\circ - 145^\\circ = \\mathbf{35^\\circ}$.`,
      questionTypeBadge: 'Szögmérő',
      figure: (
        <ProtractorFigure
          ray1Deg={145}
          ray2Deg={180}
          hideValue={true}
          ariaText="Szögmérő 145 és 180 fok között"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'szog6-h-7',
      question: `Hány fokot fordul el a **percmutató** $20$ perc alatt?`,
      options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `A percmutató $1$ perc alatt $\\frac{360^\\circ}{60} = 6^\\circ$-ot fordul, ezért $20$ perc alatt $20 \\cdot 6^\\circ = \\mathbf{120^\\circ}$-ot tesz meg.`,
      questionTypeBadge: 'Óramutató mozgása',
    },
    {
      id: 'szog6-h-8',
      question: `Két metsző egyenes négy szöget alkot. A két egyenlő hegyesszög összege $108^\\circ$. Hány fokos a metszéspontnál keletkező egyik **tompaszög**?`,
      options: ['$54^\\circ$', '$72^\\circ$', '$126^\\circ$', '$144^\\circ$'],
      correctAnswer: 2,
      explanation: `A két csúcsszög egyenlő, így egy hegyesszög $\\frac{108^\\circ}{2} = 54^\\circ$. A mellette lévő tompaszög a mellékszöge: $180^\\circ - 54^\\circ = \\mathbf{126^\\circ}$.`,
      questionTypeBadge: 'Csúcs- és mellékszög',
    },
    {
      id: 'szog6-h-9',
      question: `Egy pont körül három szög helyezkedik el hézagmentesen. Az egyik szög $130^\\circ$, a másik kettő pedig **egyenlő**. Hány fokos egy-egy ismeretlen szög?`,
      options: ['$105^\\circ$', '$115^\\circ$', '$125^\\circ$', '$230^\\circ$'],
      correctAnswer: 1,
      explanation: `A három szög összege $360^\\circ$. A két egyenlő szög együtt $360^\\circ - 130^\\circ = 230^\\circ$, így egyenként $\\frac{230^\\circ}{2} = \\mathbf{115^\\circ}$-osak.`,
      questionTypeBadge: 'Teljesszög',
    },
    {
      id: 'szog6-h-10',
      question: `Mennyi a kisebbik szög az óra két mutatója között pontosan **$8:30$-kor**?`,
      options: ['$60^\\circ$', '$75^\\circ$', '$90^\\circ$', '$105^\\circ$'],
      correctAnswer: 1,
      explanation: `$8:30$-kor a nagymutató a $6$-oson áll, a kismutató pedig félúton a $8$-as és a $9$-es között ($15^\\circ$-kal a $8$-as felett). A $6$-ostól a $8$-asig $2 \\cdot 30^\\circ = 60^\\circ$ van, ehhez hozzáadódik $15^\\circ$: $60^\\circ + 15^\\circ = \\mathbf{75^\\circ}$.`,
      questionTypeBadge: 'Óralap fél órakor',
    },
  ],
  cheatSheets: [
    {
      title: 'Szögek fajtái fokmértékkel',
      items: [
        'Nullszög: $0^\\circ$, Hegyesszög: $0^\\circ < \\alpha < 90^\\circ$',
        'Derékszög: $90^\\circ$, Tompaszög: $90^\\circ < \\alpha < 180^\\circ$',
        'Egyenesszög: $180^\\circ$, Homorúszög: $180^\\circ < \\alpha < 360^\\circ$, Teljesszög: $360^\\circ$',
      ],
    },
    {
      title: 'Mellékszögek, csúcsszögek, teljesszög',
      items: [
        '**Mellékszögek:** összege mindig **$180^\\circ$** (egyenesszöget alkotnak).',
        '**Csúcsszögek:** két metsző egyenesnél a szemközti szögek **egyenlők**.',
        '**Egy pont körüli szögek:** összegük mindig **$360^\\circ$**.',
      ],
    },
    {
      title: 'Szögmérő és óramutatók',
      items: [
        'Szögmérőnél ellenőrizd szemre (hegyes vagy tompa?), és nem-nullás száraknál vond ki a két értéket!',
        'Óralapon $1$ óraköz $= 30^\\circ$. Percmutató: $6^\\circ/\\text{perc}$, kismutató: $0{,}5^\\circ/\\text{perc}$.',
        'Fél órakor a kismutató pontosan **félúton ($15^\\circ$)** jár két szám között!',
      ],
    },
  ],
};
