import type { PracticeQuizSet } from '../../../../types';
import {
  AngleBisectorConstructionFigure,
  AngleBisectorDefinitionFigure,
  BisectorAngleCalcFigure,
} from '../figures';

/**
 * 9.2 Szögfelező – 6. osztályos kvíz ('6-osztaly').
 */
export const szogfelezoQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'szgf6-e-1',
      question: `Mi a szög **szögfelezője**?`,
      options: [
        'A szög két szárát összekötő szakasz',
        'A szög csúcsából induló félegyenes, amely két egyenlő részre osztja a szöget',
        'A szög egyik szárára merőleges egyenes',
        'A háromszög egyik oldalát felező egyenes',
      ],
      correctAnswer: 1,
      explanation: `A szögfelező a szög csúcsából induló, a szög belsejében haladó félegyenes, amely a szöget két **egyenlő nagyságú** szögbe osztja.`,
      questionTypeBadge: 'Definíció',
    },
    {
      id: 'szgf6-e-2',
      question: `Egy szög nagysága $84^\\circ$. Mekkora az egyik keletkező félszög, ha berajzoljuk a szögfelezőjét?`,
      options: ['$21^\\circ$', '$42^\\circ$', '$84^\\circ$', '$168^\\circ$'],
      correctAnswer: 1,
      explanation: `A szögfelező két egyenlő részre osztja a szöget: $\\frac{84^\\circ}{2} = \\mathbf{42^\\circ}$.`,
      questionTypeBadge: 'Szög felezése',
      figure: (
        <AngleBisectorDefinitionFigure
          topLabel="?"
          bottomLabel="?"
          title="Adott: ∠AOB = 84°, f a szögfelező"
          footer="Mekkora az egyik félszög?"
          ariaLabel="84 fokos szög az f szögfelezővel, kérdőjelekkel"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szgf6-e-3',
      question: `Az $\\sphericalangle AOB$ szög $f$ szögfelezője egy $37^\\circ$-os szöget zár be az $OA$ szárral. Mekkora a teljes $\\sphericalangle AOB$ szög?`,
      options: ['$18{,}5^\\circ$', '$37^\\circ$', '$74^\\circ$', '$143^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel az $f$ szögfelező pontosan megfelezi a szöget, a teljes szög a félszög kétszerese: $2 \\cdot 37^\\circ = \\mathbf{74^\\circ}$.`,
      questionTypeBadge: 'Teljes szög',
    },
    {
      id: 'szgf6-e-4',
      question: `Az alábbi szerkesztési ábrán látható $P$ és $Q$ pontokat az $O$ csúcsból húzott első körív jelöli ki a szárakon. Mi igaz az $OP$ és $OQ$ szakaszokra?`,
      options: [
        '$OP$ kétszerese $OQ$-nak',
        '$OP = OQ$',
        '$OP$ merőleges $OQ$-ra',
        '$OP$ kisebb, mint $OQ$',
      ],
      correctAnswer: 1,
      explanation: `Mindkét pont ugyanarra az $O$ középpontú körívre esik, ezért távolságuk $O$-tól megegyezik a körív sugarával: **$OP = OQ$**.`,
      questionTypeBadge: 'Szerkesztés',
      figure: (
        <AngleBisectorConstructionFigure
          showBisector={false}
          title="Szögfelező szerkesztése: O-ból húzott körív"
          footer="Az O középpontú körív P és Q pontban metszi a szárakat."
          ariaLabel="Szögfelező szerkesztés első és második körívekkel, szögfelező vonal nélkül"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szgf6-e-5',
      question: `Mekkora szöget kapunk, ha egy **derékszög** szögfelezőjét szerkesztjük meg?`,
      options: ['$30^\\circ$-os szöget', '$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os szöget'],
      correctAnswer: 1,
      explanation: `A derékszög $90^\\circ$-os, fele $\\frac{90^\\circ}{2} = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Nevezetes szög',
    },
    {
      id: 'szgf6-e-6',
      question: `Mekkora szöget kapunk, ha egy **egyenesszög** ($180^\\circ$) szögfelezőjét rajzoljuk meg?`,
      options: ['$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os szöget', '$120^\\circ$-os szöget'],
      correctAnswer: 2,
      explanation: `Az egyenesszög $180^\\circ$-os, ezért szögfelezője két $\\frac{180^\\circ}{2} = \\mathbf{90^\\circ}$-os szögre (derékszögre) osztja.`,
      questionTypeBadge: 'Egyenesszög felezése',
    },
    {
      id: 'szgf6-e-7',
      question: `Egy szögnek hány szögfelezője van a szög belsejében?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Minden szögnek pontosan **egy** szögfelezője van a szög belsejében.`,
      questionTypeBadge: 'Fogalmi kérdés',
    },
    {
      id: 'szgf6-e-8',
      question: `Egy szabályos háromszög mindhárom belső szöge $60^\\circ$. Mekkora két szög között húzott **egyetlen** szögfelező által levágott egyik félszög?`,
      options: ['$20^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
      correctAnswer: 1,
      explanation: `A $60^\\circ$-os szöget a szögfelező két $\\frac{60^\\circ}{2} = \\mathbf{30^\\circ}$-os szögre bontja.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'szgf6-e-9',
      question: `Az $\\sphericalangle AOB$ szög szimmetriatengelye:`,
      options: [
        'az $OA$ szár egyenese',
        'az $OB$ szár egyenese',
        'a szög szögfelező egyenese',
        'az $O$ csúcsra állított bármely merőleges',
      ],
      correctAnswer: 2,
      explanation: `Ha a szöget a **szögfelező egyenese** mentén félbehajtjuk, a két szár pontosan fedi egymást, tehát a szögfelező egyenese a szög szimmetriatengelye.`,
      questionTypeBadge: 'Szimmetria',
    },
    {
      id: 'szgf6-e-10',
      question: `Az $f$ szögfelező egy $125^\\circ$-os szöget két egyenlő részre oszt. Mekkora az egyik félszög?`,
      options: ['$60{,}5^\\circ$', '$62^\\circ$', '$62{,}5^\\circ$', '$65^\\circ$'],
      correctAnswer: 2,
      explanation: `$125^\\circ : 2 = \\mathbf{62{,}5^\\circ}$ (azaz $62^\\circ 30'$).`,
      questionTypeBadge: 'Tizedes fokszám',
    },
  ],
  medium: [
    {
      id: 'szgf6-m-1',
      question: `Két mellékszög ($\\alpha + \\beta = 180^\\circ$) közül az egyik $112^\\circ$-os. Mekkora szöget zár be egymással a két szög szögfelezője ($f_1$ és $f_2$)?`,
      options: ['$56^\\circ$-ot', '$68^\\circ$-ot', '$90^\\circ$-ot', '$124^\\circ$-ot'],
      correctAnswer: 2,
      explanation: `A két mellékszög $112^\\circ$ és $180^\\circ - 112^\\circ = 68^\\circ$. Félszögeik összege $\\frac{112^\\circ}{2} + \\frac{68^\\circ}{2} = 56^\\circ + 34^\\circ = \\mathbf{90^\\circ}$! Két mellékszög szögfelezője mindig merőleges.`,
      questionTypeBadge: 'Mellékszögek felezői',
      figure: (
        <AngleBisectorDefinitionFigure
          mode="supplementary"
          showRightAngle={false}
          leftAngleLabel="112°"
          rightAngleLabel="68°"
          title="Mekkora szöget zár be f₁ és f₂?"
          footer="Két mellékszög (112° és 68°) szögfelezői."
          ariaLabel="112 és 68 fokos mellékszögek f1 és f2 szögfelezőkkel, derékszögjelölés nélkül"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szgf6-m-2',
      question: `Az alábbi $ABC$ háromszögben $\\alpha = 68^\\circ$, $\\gamma = 54^\\circ$, és az $AD$ szakasz az $\\alpha$ szög szögfelezője. Mekkora az $\\sphericalangle ADC$ szög?`,
      options: ['$58^\\circ$', '$88^\\circ$', '$92^\\circ$', '$102^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $AD$ felezi a $68^\\circ$-os szöget, $\\sphericalangle DAC = \\frac{68^\\circ}{2} = 34^\\circ$. Az $ACD$ háromszögben $\\sphericalangle ADC = 180^\\circ - (34^\\circ + 54^\\circ) = 180^\\circ - 88^\\circ = \\mathbf{92^\\circ}$.`,
      questionTypeBadge: 'Háromszög szögszámítás',
      figure: (
        <BisectorAngleCalcFigure
          alphaLabel="68°"
          gammaLabel="54°"
          askedLabel="?"
          askedSide="right"
          title="Adott: α = 68°, γ = 54°, AD szögfelező"
          footer="Számítsd ki az ∠ADC szög nagyságát!"
          ariaLabel="ABC háromszög AD szögfelezővel, adott 68 fok és 54 fok"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szgf6-m-3',
      question: `Egy $ABC$ háromszög $B$ csúcsánál lévő szöge $80^\\circ$, a $C$ csúcsánál lévő szöge $40^\\circ$. Az $A$ csúcsból húzott szögfelező a $D$ pontban metszi a $BC$ oldalt. Mekkora az $\\sphericalangle ADB$ szög?`,
      options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$', '$110^\\circ$'],
      correctAnswer: 2,
      explanation: `Először $\\alpha = 180^\\circ - (80^\\circ + 40^\\circ) = 60^\\circ$. A szögfelező felezi $\\alpha$-t: $\\sphericalangle DAB = 30^\\circ$. Az $ABD$ háromszögből $\\sphericalangle ADB = 180^\\circ - (30^\\circ + 80^\\circ) = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Szögfelező háromszögben',
    },
    {
      id: 'szgf6-m-4',
      question: `Egy $\\alpha$ szög mellékszöge $76^\\circ$. Mekkora az $\\alpha$ szög **szögfelezője** és az $\\alpha$ egyik szára által bezárt szög?`,
      options: ['$38^\\circ$', '$52^\\circ$', '$76^\\circ$', '$104^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $\\alpha$ szög nagysága $180^\\circ - 76^\\circ = 104^\\circ$. A szögfelező ennek a felét adja: $\\frac{104^\\circ}{2} = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Mellékszög + felezés',
    },
    {
      id: 'szgf6-m-5',
      question: `Egy $64^\\circ$-os szöget megfelezünk a szögfelezőjével, majd az egyik keletkezett félszöget **újra megfelezzük** annak szögfelezőjével. Mekkora szöget zár be ez a második szögfelező a közelebbi eredeti szárral?`,
      options: ['$8^\\circ$', '$16^\\circ$', '$32^\\circ$', '$48^\\circ$'],
      correctAnswer: 1,
      explanation: `Az első felezés $32^\\circ$-os szöget ad, a második felezés pedig $\\frac{32^\\circ}{2} = \\mathbf{16^\\circ}$-ot!`,
      questionTypeBadge: 'Többszöri felezés',
    },
    {
      id: 'szgf6-m-6',
      question: `Egy derékszögű háromszög egyik hegyesszöge $36^\\circ$. A **derékszög** szögfelezője a szemközti átfogót metszi. Mekkora szögben metszi az átfogót a szögfelező?`,
      options: ['$45^\\circ$ és $135^\\circ$', '$81^\\circ$ és $99^\\circ$', '$72^\\circ$ és $108^\\circ$', '$90^\\circ$ és $90^\\circ$'],
      correctAnswer: 1,
      explanation: `A derékszög szögfelezője két $45^\\circ$-os részre osztja a $90^\\circ$-os szöget. A $36^\\circ$-os szöget tartalmazó rész-háromszögben a harmadik szög $180^\\circ - (36^\\circ + 45^\\circ) = \\mathbf{99^\\circ}$, mellékszöge pedig $\\mathbf{81^\\circ}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'szgf6-m-7',
      question: `Mekkora egy olyan szög, amelynek a **felénél** $27^\\circ$-kal nagyobb a teljes szög?`,
      options: ['$27^\\circ$', '$45^\\circ$', '$54^\\circ$', '$81^\\circ$'],
      correctAnswer: 2,
      explanation: `A szög fele plusz $27^\\circ$ adja az egész szöget, tehát a szög fele pontosan $27^\\circ$! Így a teljes szög $2 \\cdot 27^\\circ = \\mathbf{54^\\circ}$.`,
      questionTypeBadge: 'Szöges fejtörő',
    },
    {
      id: 'szgf6-m-8',
      question: `A szögfelező szerkesztésekor az $O$ csúcsból húzott körív $P$ és $Q$ pontokban metszi a szárakat. Mikor **NEM** tudjuk megszerkeszteni az $M$ metszéspontot a $P$ és $Q$ pontokból húzott egyforma sugarú körívekkel?`,
      options: [
        'Ha a körzőnyílás nagyobb, mint a $PQ$ távolság',
        'Ha a körzőnyílás egyenlő a $PQ$ távolsággal',
        'Ha a körzőnyílás kisebb, mint a $PQ$ távolság fele',
        'Ha a szög tompaszög',
      ],
      correctAnswer: 2,
      explanation: `A $P$-ből és $Q$-ból húzott egyenlő sugarú körívek csak akkor metszik egymást két pontban, ha a körzőnyílás **nagyobb a $PQ$ távolság felénél**. Ha kisebb a felénél, a két körív nem ér össze!`,
      questionTypeBadge: 'Szerkesztési feltétel',
    },
    {
      id: 'szgf6-m-9',
      question: `Két egymás melletti szög (szomszédos szögek) együtt egy $148^\\circ$-os szöget alkotnak. Mekkora szöget zár be egymással a két szomszédos szög **szögfelezője**?`,
      options: ['$37^\\circ$', '$74^\\circ$', '$90^\\circ$', '$106^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen a két szomszédos szög $\\alpha$ és $\\beta$, ahol $\\alpha + \\beta = 148^\\circ$. A két szögfelező közötti szög $\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\frac{\\alpha + \\beta}{2} = \\frac{148^\\circ}{2} = \\mathbf{74^\\circ}$!`,
      questionTypeBadge: 'Szomszédos szögek felezői',
    },
    {
      id: 'szgf6-m-10',
      question: `Egy egyenlő szárú háromszög szárszöge $48^\\circ$. Berajzoljuk az **alapon fekvő egyik szög** szögfelezőjét. Mekkora szögben metszi ez a szögfelező a szemközti szárat? (Az egyik keletkező hegyesebb szög?)`,
      options: ['$33^\\circ$', '$66^\\circ$', '$81^\\circ$', '$99^\\circ$'],
      correctAnswer: 2,
      explanation: `Az alapon fekvő szögek egyenként $\\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ$-osak. Az egyik alapszög szögfelezője $33^\\circ$-os részre osztja azt. A szárszögnél lévő rész-háromszögben a metszésszög $180^\\circ - (48^\\circ + 33^\\circ) = 99^\\circ$, mellékszöge (a kisebbik metszésszög) $180^\\circ - 99^\\circ = \\mathbf{81^\\circ}$!`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
  ],
  hard: [
    {
      id: 'szgf6-h-1',
      question: `Egy $ABC$ háromszögben $\\alpha = 50^\\circ$ és $\\beta = 70^\\circ$. Behúzzuk az $A$ csúcsból és a $B$ csúcsból induló szögfelezőket, amelyek az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög?`,
      options: ['$60^\\circ$', '$110^\\circ$', '$120^\\circ$', '$130^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $A$-nál lévő félszög $\\frac{50^\\circ}{2} = 25^\\circ$, a $B$-nél lévő félszög $\\frac{70^\\circ}{2} = 35^\\circ$. Az $AOB$ háromszögből $\\sphericalangle AOB = 180^\\circ - (25^\\circ + 35^\\circ) = 180^\\circ - 60^\\circ = \\mathbf{120^\\circ}$.`,
      questionTypeBadge: 'Két szögfelező metszése',
    },
    {
      id: 'szgf6-h-2',
      question: `Két mellékszög közül az egyik szögfelezője a közös szárral $34^\\circ$-os szöget zár be. Mekkora a **másik** mellékszög?`,
      options: ['$34^\\circ$', '$68^\\circ$', '$112^\\circ$', '$146^\\circ$'],
      correctAnswer: 2,
      explanation: `Ha a szögfelező $34^\\circ$-os szöget zár be a közös szárral, akkor az első szög $2 \\cdot 34^\\circ = 68^\\circ$. A mellékszöge tehát $180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$.`,
      questionTypeBadge: 'Mellékszögek',
    },
    {
      id: 'szgf6-h-3',
      question: `Az $\\sphericalangle AOB$ szög nagysága $100^\\circ$. Az $OC$ félegyenes a szög belsejében van úgy, hogy $\\sphericalangle AOC = 30^\\circ$ és $\\sphericalangle COB = 70^\\circ$. Mekkora szöget zár be egymással az $\\sphericalangle AOC$ és a $\\sphericalangle COB$ szög **szögfelezője**?`,
      options: ['$20^\\circ$', '$35^\\circ$', '$50^\\circ$', '$65^\\circ$'],
      correctAnswer: 2,
      explanation: `A két szomszédos szög fele $\\frac{30^\\circ}{2} = 15^\\circ$ és $\\frac{70^\\circ}{2} = 35^\\circ$, ezért a két szögfelező közti szög $15^\\circ + 35^\\circ = \\mathbf{50^\\circ}$ (pontosan az $\\sphericalangle AOB$ fele!).`,
      questionTypeBadge: 'Szomszédos szögek',
    },
    {
      id: 'szgf6-h-4',
      question: `Az $ABC$ háromszögben $\\alpha = 44^\\circ$, és az $A$ csúcsból húzott szögfelező a $BC$ oldalt olyan $D$ pontban metszi, hogy $\\sphericalangle ADB = 82^\\circ$. Mekkora a háromszög $\\gamma = \\sphericalangle ACB$ szöge?`,
      options: ['$54^\\circ$', '$60^\\circ$', '$76^\\circ$', '$98^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $AD$ szögfelező miatt $\\sphericalangle DAB = \\frac{44^\\circ}{2} = 22^\\circ$. Az $ABD$ háromszögből $\\beta = 180^\\circ - (22^\\circ + 82^\\circ) = 76^\\circ$. Így az $ABC$ háromszögből $\\gamma = 180^\\circ - (44^\\circ + 76^\\circ) = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Visszafelé szögszámítás',
    },
    {
      id: 'szgf6-h-5',
      question: `Egy $60^\\circ$-os és egy $40^\\circ$-os szöggel rendelkező háromszög **legnagyobb** belső szögének szögfelezője milyen szöget zár be a **legkisebb** szög mellett lévő másik két szöggel — vagyis mekkora a két keletkező kisebb háromszög között a két metszésszög különbsége a szemközti oldalon?`,
      options: ['$10^\\circ$', '$20^\\circ$', '$30^\\circ$', '$40^\\circ$'],
      correctAnswer: 1,
      explanation: `A harmadik szög $180^\\circ - (60^\\circ + 40^\\circ) = 80^\\circ$ (ez a legnagyobb). A szögfelező két $40^\\circ$-os részre bontja. Az egyik rész-háromszögben a metszésszög $180^\\circ - (60^\\circ + 40^\\circ) = 80^\\circ$, a másikban $180^\\circ - 80^\\circ = 100^\\circ$. A két szög különbsége $100^\\circ - 80^\\circ = \\mathbf{20^\\circ}$!`,
      questionTypeBadge: 'Szögek különbsége',
    },
    {
      id: 'szgf6-h-6',
      question: `Egy $\\sphericalangle AOB$ szög szögfelezője $f$. Egy másik félegyenes, $g$, úgy halad az $\\sphericalangle AOB$ belsejében, hogy az $f$ szögfelezővel $14^\\circ$-os szöget zár be, és az $OA$ szárral $25^\\circ$-os szöget zár be. Mekkora a teljes $\\sphericalangle AOB$ szög?`,
      options: ['$22^\\circ$', '$39^\\circ$', '$64^\\circ$', '$78^\\circ$'],
      correctAnswer: 3,
      explanation: `Mivel $g$ a szög belsejében halad, két eset lenne lehetséges az $f$ szögfelezőhöz képest: ha $g$ az $OA$ szár és $f$ között lenne, akkor $\\sphericalangle AOf = 25^\\circ + 14^\\circ = 39^\\circ$ volna; ha $g$ az $f$ és $OB$ között lenne, akkor $\\sphericalangle AOf = 25^\\circ - 14^\\circ = 11^\\circ$ volna, amiből $\\sphericalangle AOB = 22^\\circ < 25^\\circ$ (ez lehetetlen, hiszen $g$ nem férne bele a szögbe!). Így biztosan $\\sphericalangle AOf = 39^\\circ$, tehát $\\sphericalangle AOB = 2 \\cdot 39^\\circ = \\mathbf{78^\\circ}$.`,
      questionTypeBadge: 'Logikai szögszámítás',
    },
    {
      id: 'szgf6-h-7',
      question: `Két egyenes metszi egymást, és egyik hegyesszögük $56^\\circ$. Mekkora az egyik hegyesszög és a mellette fekvő tompaszög **szögfelezői** által bezárt szög?`,
      options: ['$28^\\circ$', '$62^\\circ$', '$90^\\circ$', '$124^\\circ$'],
      correctAnswer: 2,
      explanation: `A két metsző egyenes által alkotott egymás melletti hegyes- és tompaszög mindig **mellékszögek** ($56^\\circ + 124^\\circ = 180^\\circ$), ezért a szögfelezőik mindig **$90^\\circ$-os** szöget zárnak be egymással!`,
      questionTypeBadge: 'Metsző egyenesek',
    },
    {
      id: 'szgf6-h-8',
      question: `Az $ABC$ egyenlő szárú háromszögben ($AB = AC$) az $A$ csúcsnál lévő szög feleakkora, mint az egyik alapon fekvő szög. Mekkora szöget zár be az $A$ csúcsból húzott szögfelező az $AB$ szárral?`,
      options: ['$18^\\circ$', '$36^\\circ$', '$54^\\circ$', '$72^\\circ$'],
      correctAnswer: 0,
      explanation: `Ha $\\alpha = x$, akkor az alapszögek $2x$ és $2x$. A szögösszeg: $x + 2x + 2x = 5x = 180^\\circ \\implies x = 36^\\circ$. Az $A$ csúcsból húzott szögfelező felezi a $36^\\circ$-os szöget, így a szárral bezárt szöge $\\frac{36^\\circ}{2} = \\mathbf{18^\\circ}$.`,
      questionTypeBadge: 'Egyenlet + felezés',
    },
    {
      id: 'szgf6-h-9',
      question: `Egy szög és a saját **félszögének** összege $105^\\circ$. Mekkora a szög?`,
      options: ['$35^\\circ$', '$52{,}5^\\circ$', '$70^\\circ$', '$140^\\circ$'],
      correctAnswer: 2,
      explanation: `Ha a félszög $x$, akkor a teljes szög $2x$. Így $2x + x = 3x = 105^\\circ \\implies x = 35^\\circ$. A teljes szög $2 \\cdot 35^\\circ = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Arányos szögszámítás',
    },
    {
      id: 'szgf6-h-10',
      question: `Az $ABC$ háromszögben az $A$ és a $B$ csúcsból induló szögfelezők az $O$ pontban metszik egymást. Ha $\\sphericalangle AOB = 135^\\circ$, mekkora a háromszög $C$ csúcsánál lévő szöge?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$105^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $AOB$ háromszögben a két alsó félszög összege $180^\\circ - 135^\\circ = 45^\\circ$. Ezért az $A$-nál és $B$-nél lévő teljes szögek összege $2 \\cdot 45^\\circ = 90^\\circ$. Így a $C$ csúcsnál lévő szög $180^\\circ - 90^\\circ = \\mathbf{90^\\circ}$!`,
      questionTypeBadge: 'Visszafejtés két felezővel',
    },
  ],
  cheatSheets: [
    {
      title: 'A szögfelező definíciója és tulajdonságai',
      items: [
        'A szögfelező a csúcsból induló félegyenes, amely a szöget két egyenlő ($\\frac{\\alpha}{2}$) részre osztja.',
        'A szögfelező a szög **szimmetriatengelye**.',
        'Két mellékszög szögfelezője mindig **merőleges** egymásra ($90^\\circ$-ot zár be).',
      ],
    },
    {
      title: 'Szerkesztés körzővel és vonalzóval',
      items: [
        '1. Szúrd $O$-ba a körzőt, és metszd el mindkét szárat ($P$ és $Q$).',
        '2. $P$-ből és $Q$-ból **ugyanazzal** a körzőnyílással ($> \\frac{PQ}{2}$) rajzolj íveket ($M$ metszéspont).',
        '3. Húzd meg az $OM$ félegyenest!',
      ],
    },
    {
      title: 'Szögszámítás szögfelezővel',
      items: [
        'Ha a félszög $\\varphi$, akkor a teljes szög $2\\varphi$.',
        'Szomszédos $\\alpha$ és $\\beta$ szögek szögfelezői közötti szög mindig $\\frac{\\alpha + \\beta}{2}$.',
      ],
    },
  ],
};
