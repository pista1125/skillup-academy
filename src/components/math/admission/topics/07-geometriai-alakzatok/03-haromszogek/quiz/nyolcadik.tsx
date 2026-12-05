import type { PracticeQuizSet } from '../../../../types';
import {
  TriangleExteriorAngleFigure,
  TriangleInequalityFigure,
  TriangleQuizDiagramFigure,
} from '../figures';

/**
 * 7.3 Háromszögek – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Témakörök: belső és külső szögek, külsőszög-tétel, háromszög-egyenlőtlenség,
 * oldalak és szögek kapcsolata, 30°–60°–90°-os háromszög, egyenletes szögszámítás.
 */
export const haromszogekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'har8-e-1',
      question: `Hány fokos a háromszög három (csúcsonként egy-egy) **külső szögének** összege?`,
      options: ['$180^\\circ$', '$270^\\circ$', '$360^\\circ$', '$540^\\circ$'],
      correctAnswer: 2,
      explanation: `Minden konvex sokszög — így a háromszög — csúcsonként egy-egy külső szögének összege mindig **$360^\\circ$**.`,
      questionTypeBadge: 'Külső szögek',
    },
    {
      id: 'har8-e-2',
      question: `Egy háromszög egyik csúcsánál lévő belső szög $68^\\circ$. Hány fokos az ugyanennél a csúcsnál lévő **külső szög**?`,
      options: ['$22^\\circ$', '$112^\\circ$', '$136^\\circ$', '$292^\\circ$'],
      correctAnswer: 1,
      explanation: `A belső és a hozzá tartozó külső szög mellékszögek, összegük $180^\\circ$: $180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$.`,
      questionTypeBadge: 'Külső szög',
    },
    {
      id: 'har8-e-3',
      question: `Az ábrán látható $ABC$ háromszögben $\\alpha = 47^\\circ$ és $\\gamma = 61^\\circ$. Hány fokos a $B$ csúcsnál lévő **külső szög**?`,
      options: ['$72^\\circ$', '$108^\\circ$', '$119^\\circ$', '$133^\\circ$'],
      correctAnswer: 1,
      explanation: `A külsőszög-tétel szerint a $B$-nél lévő külső szög egyenlő a két nem mellette fekvő belső szög összegével: $47^\\circ + 61^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Külsőszög-tétel',
      figure: (
        <TriangleQuizDiagramFigure
          kind="exterior"
          angles={['47°', '', '61°']}
          exteriorLabel="?"
          title="Két nem mellette fekvő belső szög adott"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'har8-e-4',
      question: `Melyik három hosszúságú szakaszból **ALKOTHATÓ** háromszög?`,
      options: [
        '$3\\text{ cm},\\ 4\\text{ cm},\\ 8\\text{ cm}$',
        '$5\\text{ cm},\\ 5\\text{ cm},\\ 10\\text{ cm}$',
        '$6\\text{ cm},\\ 7\\text{ cm},\\ 12\\text{ cm}$',
        '$2\\text{ cm},\\ 9\\text{ cm},\\ 12\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `A háromszög-egyenlőtlenség szerint a két rövidebb oldal összegének szigorúan nagyobbnak kell lennie a leghosszabbnál: $6 + 7 = 13 > 12$. A többinél $3 + 4 < 8$, $5 + 5 = 10$ és $2 + 9 < 12$.`,
      questionTypeBadge: 'Háromszög-egyenlőtlenség',
      figure: <TriangleInequalityFigure maxWidth={420} />,
    },
    {
      id: 'har8-e-5',
      question: `Egy $ABC$ háromszögben $\\alpha = 38^\\circ$, $\\beta = 84^\\circ$ és $\\gamma = 58^\\circ$. Melyik a háromszög **leghosszabb** oldala?`,
      options: ['$AB$', '$BC$', '$AC$', 'Mindegyik egyenlő hosszú'],
      correctAnswer: 2,
      explanation: `Nagyobb szöggel szemben nagyobb oldal fekszik! A legnagyobb szög a $\\beta = 84^\\circ$ (a $B$ csúcsnál), ezzel szemben pedig az **$AC$** oldal áll.`,
      questionTypeBadge: 'Oldal–szög viszony',
    },
    {
      id: 'har8-e-6',
      question: `Egy derékszögű háromszög szögei $30^\\circ, 60^\\circ$ és $90^\\circ$. Ha a $30^\\circ$-os szöggel szemközti befogó $5\\text{ cm}$, mekkora az átfogó?`,
      options: ['$7{,}5\\text{ cm}$', '$10\\text{ cm}$', '$15\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszög a szabályos háromszög fele, ezért a $30^\\circ$-os szöggel szemközti befogó pontosan az átfogó fele: $c = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Fél szabályos háromszög',
    },
    {
      id: 'har8-e-7',
      question: `Egy háromszög oldalai $a = 5\\text{ cm}$, $b = 9\\text{ cm}$ és $c = 7\\text{ cm}$. Melyik szög a **legkisebb**?`,
      options: [
        'Az $a$ oldallal szemközti $\\alpha$',
        'A $b$ oldallal szemközti $\\beta$',
        'A $c$ oldallal szemközti $\\gamma$',
        'Nem dönthető el az oldalakból',
      ],
      correctAnswer: 0,
      explanation: `A legrövidebb oldallal szemben fekszik a legkisebb szög! A legrövidebb oldal az $a = 5\\text{ cm}$, így az **$a$-val szemközti $\\alpha$** a legkisebb.`,
      questionTypeBadge: 'Oldal–szög viszony',
    },
    {
      id: 'har8-e-8',
      question: `Melyik egyenlőség foglalja össze helyesen az ábrán látható külsőszög-tételt?`,
      options: ["$\\beta' = \\alpha + \\beta$", "$\\beta' = \\alpha + \\gamma$", "$\\beta' = 180^\\circ + \\beta$", "$\\alpha + \\gamma + \\beta' = 180^\\circ$"],
      correctAnswer: 1,
      explanation: `A külső szög egyenlő a két **nem mellette fekvő** belső szög összegével: $\\beta' = \\alpha + \\gamma$.`,
      questionTypeBadge: 'Külsőszög-tétel',
      figure: (
        <TriangleExteriorAngleFigure
          hideFormula={true}
          ariaText="Háromszög belső szögeivel és meghosszabbított oldalánál lévő külső szöggel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'har8-e-9',
      question: `Egy egyenlő szárú háromszög egyik külső szöge a szárszög mellett $70^\\circ$. Hány fokos az egyik alapon fekvő belső szöge?`,
      options: ['$35^\\circ$', '$55^\\circ$', '$70^\\circ$', '$110^\\circ$'],
      correctAnswer: 0,
      explanation: `A külsőszög-tétel szerint a szárszög melletti $70^\\circ$-os külső szög pontosan egyenlő a két egyenlő alapszög összegével! Így egy alapszög: $70^\\circ : 2 = \\mathbf{35^\\circ}$.`,
      questionTypeBadge: 'Külsőszög-tétel',
    },
    {
      id: 'har8-e-10',
      question: `Egy háromszög egyik külső szöge $115^\\circ$, a két nem mellette fekvő belső szög egyike pedig $48^\\circ$. Hány fokos a másik nem mellette fekvő belső szög?`,
      options: ['$57^\\circ$', '$65^\\circ$', '$67^\\circ$', '$77^\\circ$'],
      correctAnswer: 2,
      explanation: `A külsőszög-tétel alapján $48^\\circ + \\gamma = 115^\\circ \\implies \\gamma = 115^\\circ - 48^\\circ = \\mathbf{67^\\circ}$.`,
      questionTypeBadge: 'Külsőszög-tétel',
    },
  ],
  medium: [
    {
      id: 'har8-m-1',
      question: `Egy háromszög két oldalának hossza $7\\text{ cm}$ és $12\\text{ cm}$. Melyik **NEM** lehet a harmadik oldal hossza?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A harmadik $c$ oldalra teljesülnie kell: $12 - 7 < c < 12 + 7$, vagyis $5 < c < 19$. Az $5\\text{ cm}$ nem szigorúan nagyobb $5$-nél ($5 + 7 = 12$), ezért nem lehet $5\\text{ cm}$!`,
      questionTypeBadge: 'Háromszög-egyenlőtlenség',
    },
    {
      id: 'har8-m-2',
      question: `Egy háromszög két külső szöge $110^\\circ$ és $135^\\circ$. Hány fokos a harmadik külső szöge?`,
      options: ['$65^\\circ$', '$105^\\circ$', '$115^\\circ$', '$125^\\circ$'],
      correctAnswer: 2,
      explanation: `A három külső szög összege $360^\\circ$: $360^\\circ - (110^\\circ + 135^\\circ) = 360^\\circ - 245^\\circ = \\mathbf{115^\\circ}$.`,
      questionTypeBadge: 'Külső szögek összege',
    },
    {
      id: 'har8-m-3',
      question: `Egy egyenlő szárú háromszög két oldala $4\\text{ cm}$ és $10\\text{ cm}$. Hány centiméter a **harmadik** oldala?`,
      options: ['$4\\text{ cm}$', '$10\\text{ cm}$', '$4\\text{ cm}$ vagy $10\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha a harmadik oldal $4\\text{ cm}$ lenne, akkor $4 + 4 = 8 < 10$, ami sérti a háromszög-egyenlőtlenséget! Így csak a **$10\\text{ cm}$** lehetséges ($10 + 4 = 14 > 10$).`,
      questionTypeBadge: 'Egyenlő szárú + egyenlőtlenség',
    },
    {
      id: 'har8-m-4',
      question: `Egy háromszög két belső szöge $(2x + 10)^\\circ$ és $(3x - 5)^\\circ$, a harmadik csúcsnál lévő külső szög pedig $125^\\circ$. Mennyi $x$ értéke?`,
      options: ['$20$', '$24$', '$26$', '$30$'],
      correctAnswer: 1,
      explanation: `A külsőszög-tétel alapján a két nem mellette fekvő belső szög összege $125^\\circ$: $(2x + 10) + (3x - 5) = 125 \\implies 5x + 5 = 125 \\implies 5x = 120 \\implies x = \\mathbf{24}$.`,
      questionTypeBadge: 'Egyenletes szögszámítás',
    },
    {
      id: 'har8-m-5',
      question: `Egy háromszög oldalai $4\\text{ cm}$ és $9\\text{ cm}$. Hányféle **egész centiméter** hosszúságú lehet a harmadik oldal?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `A háromszög-egyenlőtlenség szerint $9 - 4 < c < 9 + 4$, azaz $5 < c < 13$. Az egész számok: $6, 7, 8, 9, 10, 11, 12$ — ez pontosan **$7$** különböző érték ($13 - 5 - 1 = 7$).`,
      questionTypeBadge: 'Egész oldalak száma',
    },
    {
      id: 'har8-m-6',
      question: `Egy háromszög egyik csúcsánál lévő külső szög pontosan **kétszerese** a mellette lévő belső szögnek. Hány fokos a belső szög?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `Ha a belső szög $\\alpha$, akkor a külső szög $2\\alpha$. Összegük $180^\\circ$: $\\alpha + 2\\alpha = 180^\\circ \\implies 3\\alpha = 180^\\circ \\implies \\alpha = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Külső és belső szög',
    },
    {
      id: 'har8-m-7',
      question: `Egy derékszögű háromszög átfogója $18\\text{ cm}$, az egyik befogója pedig $9\\text{ cm}$. Hány fokosak a háromszög hegyesszögei?`,
      options: ['$15^\\circ$ és $75^\\circ$', '$30^\\circ$ és $60^\\circ$', '$45^\\circ$ és $45^\\circ$', '$20^\\circ$ és $70^\\circ$'],
      correctAnswer: 1,
      explanation: `Ha a derékszögű háromszög egyik befogója pontosan az átfogó fele ($9 = 18 : 2$), akkor az a fél szabályos háromszög, így a szögei **$30^\\circ$ és $60^\\circ$**!`,
      questionTypeBadge: 'Fél szabályos háromszög',
    },
    {
      id: 'har8-m-8',
      question: `Az ábrán látható $ABC$ háromszög $B$ csúcsánál lévő külső szög $132^\\circ$, a $C$ csúcsnál lévő belső szög pedig kétszer akkora, mint az $A$ csúcsnál lévő ($\\gamma = 2\\alpha$). Hány fokos $\\alpha$?`,
      options: ['$33^\\circ$', '$44^\\circ$', '$48^\\circ$', '$66^\\circ$'],
      correctAnswer: 1,
      explanation: `A külsőszög-tétel szerint $\\alpha + \\gamma = 132^\\circ$, vagyis $\\alpha + 2\\alpha = 3\\alpha = 132^\\circ \\implies \\alpha = 132^\\circ : 3 = \\mathbf{44^\\circ}$.`,
      questionTypeBadge: 'Külsőszög-tétel',
      figure: (
        <TriangleQuizDiagramFigure
          kind="exterior"
          angles={['α', '', '2α']}
          exteriorLabel="132°"
          title="Külső szög 132°, és γ = 2α"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'har8-m-9',
      question: `Egy háromszög egyik külső szöge **hegyesszög**. Mit állíthatunk biztosan magáról a háromszögről?`,
      options: [
        'Hegyesszögű háromszög',
        'Derékszögű háromszög',
        'Tompaszögű háromszög',
        'Egyenlő szárú háromszög',
      ],
      correctAnswer: 2,
      explanation: `Ha egy külső szög kisebb $90^\\circ$-nál (hegyesszög), akkor a mellette lévő belső szög $180^\\circ - (\\text{hegyesszög}) > 90^\\circ$, vagyis **tompaszög**! Tehát a háromszög biztosan tompaszögű.`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'har8-m-10',
      question: `Egy egyenlő szárú háromszög két külső szöge $140^\\circ$ és $140^\\circ$. Hány fokosak a háromszög belső szögei?`,
      options: [
        '$40^\\circ, 40^\\circ, 100^\\circ$',
        '$40^\\circ, 70^\\circ, 70^\\circ$',
        '$50^\\circ, 50^\\circ, 80^\\circ$',
        '$70^\\circ, 70^\\circ, 40^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `Mindkét $140^\\circ$-os külső szög melletti belső szög $180^\\circ - 140^\\circ = 40^\\circ$. A harmadik belső szög: $180^\\circ - 2 \\cdot 40^\\circ = 100^\\circ$. Tehát **$40^\\circ, 40^\\circ, 100^\\circ$**.`,
      questionTypeBadge: 'Külső és belső szögek',
    },
  ],
  hard: [
    {
      id: 'har8-h-1',
      question: `Egy háromszög belső szögeinek aránya $2 : 5 : 5$. Mennyi a háromszög **külső** szögeinek aránya (nagyságrendben, a legkisebbtől a legnagyobbig)?`,
      options: ['$2 : 5 : 5$', '$7 : 7 : 10$', '$7 : 10 : 10$', '$5 : 5 : 2$'],
      correctAnswer: 1,
      explanation: `A belső szögek összege $2 + 5 + 5 = 12$ rész ($1$ rész $= 15^\\circ$), így a belső szögek $30^\\circ, 75^\\circ, 75^\\circ$. A külső szögek: $150^\\circ, 105^\\circ, 105^\\circ$. Egyszerűsítve $15^\\circ$-kal és rendezve: $105 : 105 : 150 = \\mathbf{7 : 7 : 10}$!`,
      questionTypeBadge: 'Szögarányok',
    },
    {
      id: 'har8-h-2',
      question: `Egy egyenlő szárú háromszög egyik külső szöge **$110^\\circ$** (nem tudjuk, hogy a szárszög vagy az alapszög mellett van-e). Mekkora lehet a háromszög szárszöge?`,
      options: [
        'Csak $70^\\circ$',
        'Csak $40^\\circ$',
        '$70^\\circ$ vagy $40^\\circ$',
        '$70^\\circ$ vagy $55^\\circ$',
      ],
      correctAnswer: 2,
      explanation: `Ha a $110^\\circ$ a szárszög melletti külső szög, akkor a szárszög $180^\\circ - 110^\\circ = 70^\\circ$. Ha az alapszög melletti külső szög, akkor az alapszög $180^\\circ - 110^\\circ = 70^\\circ$, és a szárszög $180^\\circ - 2 \\cdot 70^\\circ = 40^\\circ$. Mindkettő jó!`,
      questionTypeBadge: 'Két megoldás',
    },
    {
      id: 'har8-h-3',
      question: `Hány olyan különböző háromszög van, amelynek minden oldala **egész** cm hosszú, két oldala $6\\text{ cm}$ és $10\\text{ cm}$, és a harmadik oldal a **leghosszabb** (szigorúan hosszabb $10\\text{ cm}$-nél)?`,
      options: ['$4$', '$5$', '$6$', '$11$'],
      correctAnswer: 1,
      explanation: `A háromszög-egyenlőtlenség szerint $c < 6 + 10 = 16$. Mivel $c$ szigorúan nagyobb $10$-nél és egész szám, a lehetséges értékek: $11, 12, 13, 14, 15$ — ez pontosan **$5$** háromszög.`,
      questionTypeBadge: 'Oldalszámlálás',
    },
    {
      id: 'har8-h-4',
      question: `Egy háromszög oldalai egymást követő egész számok ($n,\\ n+1,\\ n+2$), és a két rövidebb oldal összege $5\\text{ cm}$-rel nagyobb a leghosszabbnál. Mekkora a **leghosszabb** oldal?`,
      options: ['$6\\text{ cm}$', '$7\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A két rövidebb oldal összege $n + (n + 1) = 2n + 1$. Ez $5$-tel nagyobb a leghosszabb $(n + 2)$-nél: $2n + 1 = (n + 2) + 5 \\implies 2n + 1 = n + 7 \\implies n = 6$. A három oldal $6, 7, 8\\text{ cm}$, a leghosszabb **$8\\text{ cm}$**.`,
      questionTypeBadge: 'Egyenlet oldalakra',
    },
    {
      id: 'har8-h-5',
      question: `Az $ABC$ háromszögben a $B$ csúcsnál lévő külső szög $105^\\circ$, a $C$ csúcsnál lévő belső szög pedig $15^\\circ$-kal nagyobb az $A$-nál lévő belső szögnél ($\\gamma = \\alpha + 15^\\circ$). Hány fokos az $A$ csúcsnál lévő szög ($\\alpha$)?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'],
      correctAnswer: 1,
      explanation: `A külsőszög-tétel szerint a $B$-nél lévő külső szög egyenlő $\\alpha + \\gamma$-val: $\\alpha + (\\alpha + 15^\\circ) = 105^\\circ \\implies 2\\alpha = 90^\\circ \\implies \\alpha = \\mathbf{45^\\circ}$ (ekkor $\\gamma = 60^\\circ$ és $\\beta = 75^\\circ$).`,
      questionTypeBadge: 'Egyenletes szögszámítás',
    },
    {
      id: 'har8-h-6',
      question: `Egy $ABC$ háromszög külső szögeinek aránya $3 : 4 : 5$. Hány fokos a háromszög **legkisebb belső** szöge?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 0,
      explanation: `A külső szögek összege $360^\\circ$. $3 + 4 + 5 = 12$ rész $\\implies 1$ rész $= 360^\\circ : 12 = 30^\\circ$. A külső szögek $90^\\circ, 120^\\circ, 150^\\circ$. A legkisebb belső szög a legnagyobb külső ($150^\\circ$) mellett van: $180^\\circ - 150^\\circ = \\mathbf{30^\\circ}$.`,
      questionTypeBadge: 'Külső szögek aránya',
    },
    {
      id: 'har8-h-7',
      question: `Hány olyan egyenlő szárú háromszög létezik, amelynek minden oldala **egész** cm, az egyik oldala $4\\text{ cm}$, és a három oldal hosszának összege **$18\\text{ cm}$**?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 1,
      explanation: `Két eset van: ha a $4\\text{ cm}$ az alap, a szárak $(18 - 4) : 2 = 7\\text{ cm}$ ($7, 7, 4$ — teljesül: $4 + 7 > 7$, JÓ!). Ha a $4\\text{ cm}$ a szár, akkor az alap $18 - 4 - 4 = 10\\text{ cm}$ ($4, 4, 10$ — de $4 + 4 = 8 < 10$, NEM alkothat háromszöget!). Így pontosan **$1$** ilyen háromszög létezik.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'har8-h-8',
      question: `Egy $ABC$ háromszögben az $A$ csúcsnál lévő szög $30^\\circ$, a $C$ csúcsnál lévő pedig $90^\\circ$. Az $AB$ oldal hossza $16\\text{ cm}$. Mennyi a $BC$ oldal hossza?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $C$-nél $90^\\circ$ és $A$-nál $30^\\circ$ van, $B$-nél $60^\\circ$ van. Az átfogó a $90^\\circ$-kal szemközti $AB = 16\\text{ cm}$, a $30^\\circ$-os szöggel szemközti befogó pedig a $BC$ oldal, ami pontosan az átfogó fele: $16 : 2 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Fél szabályos háromszög',
    },
    {
      id: 'har8-h-9',
      question: `Egy háromszög belső szögeire igaz, hogy $\\beta = \\alpha + 20^\\circ$ és $\\gamma = 2\\alpha$. Melyik a háromszög **legrövidebb** és melyik a **leghosszabb** oldala (ha $\\alpha$ az $a$ oldallal, $\\beta$ a $b$-vel, $\\gamma$ a $c$-vel szemben van)?`,
      options: [
        'Legrövidebb $a$, leghosszabb $b$',
        'Legrövidebb $a$, leghosszabb $c$',
        'Legrövidebb $b$, leghosszabb $c$',
        'Legrövidebb $c$, leghosszabb $a$',
      ],
      correctAnswer: 1,
      explanation: `Írjuk fel a szögösszeget: $\\alpha + (\\alpha + 20^\\circ) + 2\\alpha = 180^\\circ \\implies 4\\alpha = 160^\\circ \\implies \\alpha = 40^\\circ$. Tehát $\\alpha = 40^\\circ$, $\\beta = 60^\\circ$, $\\gamma = 80^\\circ$. Mivel $\\alpha < \\beta < \\gamma$, ezért $a < b < c$: legrövidebb az **$a$**, leghosszabb a **$c$**.`,
      questionTypeBadge: 'Egyenlet + oldalrend',
    },
    {
      id: 'har8-h-10',
      question: `Egy háromszög egyik külső szöge $100^\\circ$, egy másik külső szöge pedig $135^\\circ$. Milyen fajta ez a háromszög a szögei szerint?`,
      options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű', 'Szabályos'],
      correctAnswer: 0,
      explanation: `A harmadik külső szög $360^\\circ - (100^\\circ + 135^\\circ) = 125^\\circ$. A három belső szög tehát $180^\\circ - 100^\\circ = 80^\\circ$, $180^\\circ - 135^\\circ = 45^\\circ$ és $180^\\circ - 125^\\circ = 55^\\circ$. Mindhárom kisebb $90^\\circ$-nál, ezért **hegyesszögű**!`,
      questionTypeBadge: 'Külső szögekből típus',
    },
  ],
  cheatSheets: [
    {
      title: 'Belső és külső szögek',
      items: [
        'Belső szögek összege: $\\alpha + \\beta + \\gamma = 180^\\circ$.',
        'Külső és belső szög együtt: $\\alpha + \\alpha\' = 180^\\circ$.',
        'Külsőszög-tétel: $\\beta\' = \\alpha + \\gamma$ (a két nem mellette fekvő belső szög összege).',
        'Külső szögek összege: $\\alpha\' + \\beta\' + \\gamma\' = 360^\\circ$.',
      ],
    },
    {
      title: 'Háromszög-egyenlőtlenség',
      items: [
        'Három szakaszból ($a \\le b \\le c$) akkor lesz háromszög, ha $a + b > c$ (szigorúan nagyobb!).',
        'Két adott oldal ($a, b$) mellett a harmadik $c$ oldalra: $\\lvert a - b \\rvert < c < a + b$.',
      ],
    },
    {
      title: 'Oldalak és szögek kapcsolata',
      items: [
        'Nagyobb szöggel szemben nagyobb oldal fekszik (és fordítva).',
        'Egyenlő szárú háromszögben a szárak és az alapszögek egyenlők.',
        '$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszögben a $30^\\circ$-kal szemközti befogó az átfogó fele ($a = \\frac{c}{2}$).',
      ],
    },
  ],
};
