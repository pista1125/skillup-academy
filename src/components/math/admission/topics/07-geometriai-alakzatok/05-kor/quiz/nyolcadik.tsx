import type { PracticeQuizSet } from '../../../../types';
import {
  CircleAngleQuizFigure,
  CircleTangentFigure,
  ThalesTheoremFigure,
} from '../figures';

/**
 * 7.5 A kör és részei, Thalész-tétel – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * A kör részei (húr, szelő, érintő, körcikk, körszelet), érintő merőlegessége, Thalész-tétel és szögszámítás.
 */
export const korQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kor8-e-1',
      question: `Hány közös pontja van egy körnek és az **érintőjének**?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Az érintő egyenes pontosan **$1$ pontban** (az érintési pontban) találkozik a körrel.`,
      questionTypeBadge: 'Kör és egyenes',
    },
    {
      id: 'kor8-e-2',
      question: `Hogyan nevezzük a körlapnak azt a részét, amelyet **két sugár és a köztük lévő körív** határol?`,
      options: ['Körszelet', 'Körcikk', 'Szelő', 'Húr'],
      correctAnswer: 1,
      explanation: `A **körcikk** határolói két sugár és a hozzájuk tartozó körív (mint egy pizzaszelet). A húr és körív által határolt rész a körszelet.`,
      questionTypeBadge: 'Körlap részei',
    },
    {
      id: 'kor8-e-3',
      question: `Milyen szöget zár be a kör **érintője** az érintési pontba húzott **sugárral**?`,
      options: ['$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os (derék)szöget', '$180^\\circ$-os szöget'],
      correctAnswer: 2,
      explanation: `Az érintő mindig **merőleges** az érintési pontba húzott sugárra, vagyis $90^\\circ$-os szöget zárnak be ($OT \\perp e$).`,
      questionTypeBadge: 'Érintő tulajdonsága',
    },
    {
      id: 'kor8-e-4',
      question: `Az $AB$ szakasz egy kör átmérője, $C$ pedig a körvonal bármely (az $A$-tól és $B$-től különböző) pontja. Hány fokos az $ACB\\sphericalangle$ szög?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `A **Thalész-tétel** szerint a kör átmérője fölé rajzolt, harmadik csúcsával a körvonalon lévő háromszög derékszögű: $ACB\\sphericalangle = \\mathbf{90^\\circ}$.`,
      questionTypeBadge: 'Thalész-tétel',
    },
    {
      id: 'kor8-e-5',
      question: `Az ábrán az $AB$ szakasz a kör átmérője, $C$ pedig a körvonalon van. Ha $CAB\\sphericalangle = 35^\\circ$, hány fokos a $CBA\\sphericalangle$ szög?`,
      options: ['$35^\\circ$', '$55^\\circ$', '$65^\\circ$', '$145^\\circ$'],
      correctAnswer: 1,
      explanation: `A Thalész-tétel miatt $ACB\\sphericalangle = 90^\\circ$, ezért $CBA\\sphericalangle = 90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Thalész-szögszámítás',
      figure: (
        <ThalesTheoremFigure
          cAngleDeg={-124}
          showProofRadii={false}
          showRightAngle={true}
          angleLabels={{ a: '35°', b: '?' }}
          maxWidth={360}
          ariaLabel="AB átmérő fölötti ABC háromszög 35 fokos A csúcsú szöggel"
        />
      ),
    },
    {
      id: 'kor8-e-6',
      question: `Melyik egyenesnek van pontosan **két közös pontja** egy körrel?`,
      options: ['Az érintőnek', 'A szelőnek', 'A külső egyenesnek', 'Egyiknek sem'],
      correctAnswer: 1,
      explanation: `A körbe belépő és onnan kilépő **szelő** egyenes pontosan $2$ pontban metszi a körvonalat.`,
      questionTypeBadge: 'Kör és egyenes',
    },
    {
      id: 'kor8-e-7',
      question: `Az ábrán az $e$ egyenes a $T$ pontban érinti az $O$ középpontú kört. Ha $TOP\\sphericalangle = 48^\\circ$, hány fokos az $OPT\\sphericalangle$ szög?`,
      options: ['$42^\\circ$', '$48^\\circ$', '$52^\\circ$', '$90^\\circ$'],
      correctAnswer: 0,
      explanation: `Mivel $OT \\perp e$, az $OTP$ háromszög $T$-nél derékszögű: $OPT\\sphericalangle = 90^\\circ - 48^\\circ = \\mathbf{42^\\circ}$.`,
      questionTypeBadge: 'Érintő és sugár',
      figure: (
        <CircleTangentFigure
          mode="tangent"
          givenAngle="48°"
          unknownLabel="?"
          maxWidth={360}
          ariaLabel="O középpontú kör T érintési ponttal, külső P ponttal és 48 fokos TOP szöggel"
        />
      ),
    },
    {
      id: 'kor8-e-8',
      question: `Egy húr és a hozzátartozó körív által határolt körlaprész neve:`,
      options: ['Körcikk', 'Körszelet', 'Érintő', 'Szelő'],
      correctAnswer: 1,
      explanation: `A **körszeletet** egy húr és a hozzátartozó körív határolja.`,
      questionTypeBadge: 'Körlap részei',
    },
    {
      id: 'kor8-e-9',
      question: `Az $O$ középpontú kör sugara $r = 9\\text{ cm}$. Mekkora szöget zár be egymással a kör két egyenlő sugarának ($OA$ és $OB$) háromszögében az $OAB\\sphericalangle$ és az $OBA\\sphericalangle$ szög?`,
      options: [
        'Mindig $90^\\circ$-osak',
        'Mindig egyenlők egymással',
        'Mindig $60^\\circ$-osak',
        'Összegük mindig $90^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Mivel $OA = OB = r$, az $OAB$ háromszög egyenlő szárú, így az $AB$ alapon fekvő $OAB\\sphericalangle$ és $OBA\\sphericalangle$ szögek **mindig egyenlők**.`,
      questionTypeBadge: 'Sugarak egyenlősége',
    },
    {
      id: 'kor8-e-10',
      question: `Egy $ABC$ háromszögben az $AB$ oldal fölé rajzolt, $AB$ átmérőjű kör áthalad a $C$ csúcson. Hány fokos lehet a háromszög $C$ csúcsánál lévő belső szöge?`,
      options: ['Bármekkora hegyesszög', 'Biztosan $90^\\circ$', 'Biztosan $60^\\circ$', 'Biztosan $120^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $AB$ a kör átmérője és $C$ a körvonalon van, a Thalész-tétel értelmében $ACB\\sphericalangle$ **biztosan $90^\\circ$**.`,
      questionTypeBadge: 'Thalész-tétel',
    },
  ],
  medium: [
    {
      id: 'kor8-m-1',
      question: `Az $ABC$ háromszög szögei $A$-nál $42^\\circ$, $B$-nél $48^\\circ$. Ha az $AB$ szakasz mint átmérő fölé kört rajzolunk, hol helyezkedik el a $C$ pont ehhez a körhöz képest?`,
      options: [
        'Biztosan a körvonalon',
        'A kör belsejében',
        'A körön kívül',
        'Nem dönthető el az adatokból',
      ],
      correctAnswer: 0,
      explanation: `A harmadik szög $C$-nél: $180^\\circ - (42^\\circ + 48^\\circ) = 90^\\circ$. A Thalész-tétel megfordítása miatt a derékszögű háromszög $C$ csúcsa **biztosan a körvonalon** van!`,
      questionTypeBadge: 'Thalész-tétel megfordítása',
    },
    {
      id: 'kor8-m-2',
      question: `Az ábrán az $AB$ szakasz az $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. Ha $CAB\\sphericalangle = 27^\\circ$, hány fokos a $CBA\\sphericalangle$ szög?`,
      options: ['$27^\\circ$', '$54^\\circ$', '$63^\\circ$', '$73^\\circ$'],
      correctAnswer: 2,
      explanation: `A Thalész-tétel szerint $ACB\\sphericalangle = 90^\\circ$, így $CBA\\sphericalangle = 90^\\circ - 27^\\circ = \\mathbf{63^\\circ}$.`,
      questionTypeBadge: 'Thalész-szögszámítás',
      figure: (
        <CircleAngleQuizFigure
          kind="thales-right"
          label1="27°"
          label2="?"
          showRightAngle={true}
          maxWidth={360}
          ariaLabel="AB átmérő fölötti derékszögű háromszög 27 fokos CAB szöggel"
        />
      ),
    },
    {
      id: 'kor8-m-3',
      question: `Az ábrán az $O$ középpontú kör $AB$ húrja az $OA$ és $OB$ sugarakkal háromszöget alkot. Ha $AOB\\sphericalangle = 112^\\circ$, hány fokos az $OAB\\sphericalangle$ szög?`,
      options: ['$28^\\circ$', '$34^\\circ$', '$56^\\circ$', '$68^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $OA = OB = r$, az $OAB$ háromszög egyenlő szárú, alapon fekvő szögei egyenlők: $(180^\\circ - 112^\\circ) : 2 = 68^\\circ : 2 = \\mathbf{34^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög körben',
      figure: (
        <CircleTangentFigure
          mode="chord-isosceles"
          givenAngle="112°"
          unknownLabel="?"
          maxWidth={360}
          ariaLabel="OAB egyenlő szárú háromszög 112 fokos középponti szöggel"
        />
      ),
    },
    {
      id: 'kor8-m-4',
      question: `Az $O$ középpontú, $r = 7\\text{ cm}$ sugarú kör $T$ pontjában húzott érintő és egy másik egyenes párhuzamos egymással, vagyis mindkettő merőleges az $OT$ egyenesre. Hány fokos szöget zár be az érintő az $OT$ sugárral?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `Az érintő minden esetben merőleges az érintési pontba húzott sugárra, tehát a szögük pontosan **$90^\\circ$**.`,
      questionTypeBadge: 'Érintő tulajdonsága',
    },
    {
      id: 'kor8-m-5',
      question: `Az ábrán a külső $P$ pontból két érintőt húztunk az $O$ középpontú körhöz (az érintési pontok $A$ és $B$). Ha $AOB\\sphericalangle = 124^\\circ$, hány fokos az $APB\\sphericalangle$ szög?`,
      options: ['$28^\\circ$', '$56^\\circ$', '$62^\\circ$', '$124^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $OAPB$ négyszögben $OAP\\sphericalangle = OBP\\sphericalangle = 90^\\circ$. A négyszög szögeinek összege $360^\\circ$, ezért $APB\\sphericalangle = 360^\\circ - 90^\\circ - 90^\\circ - 124^\\circ = \\mathbf{56^\\circ}$.`,
      questionTypeBadge: 'Két érintő szöge',
      figure: (
        <CircleAngleQuizFigure
          kind="tangent-quad"
          label1="124°"
          label2="?"
          maxWidth={360}
          ariaLabel="Külső P pontból húzott két érintő 124 fokos AOB szöggel"
        />
      ),
    },
    {
      id: 'kor8-m-6',
      question: `Egy $O$ középpontú kör $T$ pontjában húzott érintőn kijelöljük a $P$ pontot. Ha az $OPT\\sphericalangle$ szög $33^\\circ$-os, hány fokos a $TOP\\sphericalangle$ szög?`,
      options: ['$33^\\circ$', '$57^\\circ$', '$67^\\circ$', '$147^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $OTP$ háromszög $T$-nél derékszögű ($OT \\perp PT$), ezért $TOP\\sphericalangle = 90^\\circ - 33^\\circ = \\mathbf{57^\\circ}$.`,
      questionTypeBadge: 'Érintős háromszög',
    },
    {
      id: 'kor8-m-7',
      question: `Az $AB$ szakasz egy $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. Ha az $OAC$ háromszögben $OAC\\sphericalangle = 41^\\circ$, hány fokos az $OCB\\sphericalangle$ szög?`,
      options: ['$41^\\circ$', '$49^\\circ$', '$82^\\circ$', '$98^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $OA = OC = r$, az $OCA\\sphericalangle = 41^\\circ$. A Thalész-tétel miatt $ACB\\sphericalangle = 90^\\circ$, így $OCB\\sphericalangle = 90^\\circ - 41^\\circ = \\mathbf{49^\\circ}$.`,
      questionTypeBadge: 'Thalész és egyenlő szárú háromszög',
    },
    {
      id: 'kor8-m-8',
      question: `Egy derékszögű háromszög átfogójának hossza $13\\text{ cm}$. Mekkora a sugara annak a körnek, amelynek átmérője éppen ez az átfogó (és a Thalész-tétel miatt áthalad a derékszögű csúcson)?`,
      options: ['$6{,}5\\text{ cm}$', '$13\\text{ cm}$', '$26\\text{ cm}$', '$3{,}25\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Ha a kör átmérője az átfogó ($d = 13\\text{ cm}$), akkor a kör sugara ennek fele: $r = 13 : 2 = \\mathbf{6{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Thalész-tétel',
    },
    {
      id: 'kor8-m-9',
      question: `Egy $O$ középpontú kör sugara $r = 5\\text{ cm}$. Egy $e$ egyenesnek az $O$ középponttól mért merőleges távolsága $5\\text{ cm}$. Mi ez az $e$ egyenes a körhöz képest?`,
      options: ['Szelő', 'Érintő', 'Átmérő', 'Külső egyenes közös pont nélkül'],
      correctAnswer: 1,
      explanation: `Mivel az egyenes legközelebbi pontja $O$-tól pontosan $5\\text{ cm} = r$ távolságra van (a merőleges talppontja a körvonalon fekszik), az egyenesnek pontosan egy közös pontja van a körrel: tehát **érintő**.`,
      questionTypeBadge: 'Érintő felismerése',
    },
    {
      id: 'kor8-m-10',
      question: `Az $AB$ húr egy $O$ középpontú körben akkora, mint a kör sugara ($AB = r$). Hány fokos az $AOB\\sphericalangle$ szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $OA = OB = r$ és $AB = r$, az $OAB$ háromszög mindhárom oldala egyenlő (**szabályos háromszög**), így minden belső szöge $\\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Különleges húr',
    },
  ],
  hard: [
    {
      id: 'kor8-h-1',
      question: `Az ábrán az $AB$ szakasz az $O$ középpontú kör átmérője, $C$ a körvonal pontja, és behúztuk az $OC$ sugarat. Ha $CAB\\sphericalangle = 26^\\circ$, hány fokos a $BOC\\sphericalangle$ szög?`,
      options: ['$26^\\circ$', '$52^\\circ$', '$64^\\circ$', '$128^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $OAC$ egyenlő szárú háromszögben ($OA = OC = r$) $OCA\\sphericalangle = 26^\\circ$, így $AOC\\sphericalangle = 180^\\circ - 52^\\circ = 128^\\circ$. A $BOC\\sphericalangle$ ennek mellékszöge: $180^\\circ - 128^\\circ = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Thalész és egyenlő szárú háromszög',
      figure: (
        <CircleAngleQuizFigure
          kind="thales-with-radius"
          label1="26°"
          label2="?"
          maxWidth={360}
          ariaLabel="AB átmérő, C pont a körvonalon, OC sugár, 26 fokos CAB szög"
        />
      ),
    },
    {
      id: 'kor8-h-2',
      question: `Az $AB$ szakasz az $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. Az $ABC$ háromszögben az egyik hegyesszög $18^\\circ$-kal nagyobb a másiknál. Hány fokos a **kisebbik** hegyesszög?`,
      options: ['$36^\\circ$', '$42^\\circ$', '$54^\\circ$', '$72^\\circ$'],
      correctAnswer: 0,
      explanation: `A Thalész-tétel szerint $ACB\\sphericalangle = 90^\\circ$, így a két hegyesszög összege $90^\\circ$. Ha a kisebbik $x$, akkor $x + (x + 18^\\circ) = 90^\\circ \\implies 2x = 72^\\circ \\implies x = \\mathbf{36^\\circ}$.`,
      questionTypeBadge: 'Thalész egyenlettel',
    },
    {
      id: 'kor8-h-3',
      question: `Az ábrán a külső $P$ pontból húzott $PA$ és $PB$ érintők $44^\\circ$-os szöget zárnak be egymással ($APB\\sphericalangle = 44^\\circ$). Hány fokos az $AOB\\sphericalangle$ szög?`,
      options: ['$44^\\circ$', '$88^\\circ$', '$136^\\circ$', '$146^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $OAPB$ négyszögben $OAP\\sphericalangle = OBP\\sphericalangle = 90^\\circ$. Ezért $AOB\\sphericalangle = 360^\\circ - 90^\\circ - 90^\\circ - 44^\\circ = \\mathbf{136^\\circ}$.`,
      questionTypeBadge: 'Érintők és négyszög',
      figure: (
        <CircleAngleQuizFigure
          kind="tangent-quad"
          label1="?"
          label2="44°"
          maxWidth={360}
          ariaLabel="Külső P pontból húzott két érintő, P-nél 44 fokos szöggel"
        />
      ),
    },
    {
      id: 'kor8-h-4',
      question: `Az $AB$ szakasz az $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. A kör $B$ pontjában érintőt húzunk, amely merőleges az $OB$ sugárra. Ha $CAB\\sphericalangle = 39^\\circ$, hány fokos hegyesszöget zár be az érintő a $BC$ húrral (amely az $OB$ sugár és az érintő félegyenese között halad)?`,
      options: ['$39^\\circ$', '$51^\\circ$', '$61^\\circ$', '$78^\\circ$'],
      correctAnswer: 0,
      explanation: `A Thalész-tétel miatt $CBA\\sphericalangle = 90^\\circ - 39^\\circ = 51^\\circ$. Mivel az érintő merőleges az $OB$ sugárra ($90^\\circ$), az érintő és $BC$ közti hegyesszög $90^\\circ - 51^\\circ = \\mathbf{39^\\circ}$.`,
      questionTypeBadge: 'Thalész és érintő együtt',
    },
    {
      id: 'kor8-h-5',
      question: `Az $AB$ szakasz egy kör átmérője, $C$ pedig a körvonalon lévő pont úgy, hogy a $CAB\\sphericalangle$ kétszerese a $CBA\\sphericalangle$ szögnek. Hány fokos a $CAB\\sphericalangle$?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'],
      correctAnswer: 2,
      explanation: `A két hegyesszög összege $90^\\circ$. Ha $CBA\\sphericalangle = x$, akkor $CAB\\sphericalangle = 2x$, tehát $3x = 90^\\circ \\implies x = 30^\\circ$, és $CAB\\sphericalangle = 2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Thalész aránnyal',
    },
    {
      id: 'kor8-h-6',
      question: `Az ábrán az $O$ középpontú kör $AB$ húrjára $OAB\\sphericalangle = 37^\\circ$. Hány fokos az $AOB\\sphericalangle$ szög?`,
      options: ['$74^\\circ$', '$106^\\circ$', '$116^\\circ$', '$143^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $OA = OB = r$, az $OAB$ egyenlő szárú háromszög, így $OBA\\sphericalangle = 37^\\circ$ is. Ezért $AOB\\sphericalangle = 180^\\circ - 2 \\cdot 37^\\circ = \\mathbf{106^\\circ}$.`,
      questionTypeBadge: 'Húr és sugarak szöge',
      figure: (
        <CircleTangentFigure
          mode="chord-isosceles"
          givenAngle="?"
          unknownLabel="37°"
          maxWidth={360}
          ariaLabel="OAB egyenlő szárú háromszög 37 fokos OAB szöggel"
        />
      ),
    },
    {
      id: 'kor8-h-7',
      question: `Egy $O$ középpontú körben az $AB$ szakasz átmérő, $C$ és $D$ pedig az $AB$ egyenes **két különböző oldalán** fekvő pontok a körvonalon. Ha $CAB\\sphericalangle = 40^\\circ$ és $DAB\\sphericalangle = 25^\\circ$, hány fokos az $ACBD$ négyszög $C$-nél, illetve $D$-nél lévő két belső szögének összege?`,
      options: ['$90^\\circ$', '$130^\\circ$', '$180^\\circ$', '$230^\\circ$'],
      correctAnswer: 2,
      explanation: `A Thalész-tétel szerint az $AB$ átmérő fölötti mindkét szög derékszög: $ACB\\sphericalangle = 90^\\circ$ és $ADB\\sphericalangle = 90^\\circ$. Összegük $90^\\circ + 90^\\circ = \\mathbf{180^\\circ}$.`,
      questionTypeBadge: 'Kettős Thalész-ábra',
    },
    {
      id: 'kor8-h-8',
      question: `Az $O$ középpontú kör $A$ és $B$ pontjában húzott érintők a $P$ pontban metszik egymást, és $APB\\sphericalangle = 62^\\circ$. Hány fokos az $OAB\\sphericalangle$ szög?`,
      options: ['$28^\\circ$', '$31^\\circ$', '$59^\\circ$', '$62^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $OAPB$ négyszögben $AOB\\sphericalangle = 180^\\circ - 62^\\circ = 118^\\circ$. Az $OAB$ háromszög egyenlő szárú ($OA = OB = r$), ezért $OAB\\sphericalangle = (180^\\circ - 118^\\circ) : 2 = 62^\\circ : 2 = \\mathbf{31^\\circ}$.`,
      questionTypeBadge: 'Érintők és húr szöge',
    },
    {
      id: 'kor8-h-9',
      question: `Egy $O$ középpontú körben az $AB$ átmérő egyik oldalán vesszük fel a $C$ és $D$ pontokat úgy, hogy $CAB\\sphericalangle = 24^\\circ$ és $DAB\\sphericalangle = 52^\\circ$. Hány fokos az $OC$ és $OD$ sugarak által bezárt $COD\\sphericalangle$ hegyesszög?`,
      options: ['$28^\\circ$', '$56^\\circ$', '$76^\\circ$', '$104^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $OAC$ egyenlő szárú háromszögben $AOC\\sphericalangle = 180^\\circ - 48^\\circ = 132^\\circ$, tehát $BOC\\sphericalangle = 48^\\circ$. Az $OAD$ egyenlő szárú háromszögben $AOD\\sphericalangle = 180^\\circ - 104^\\circ = 76^\\circ$, tehát $BOD\\sphericalangle = 104^\\circ$. Különbségük: $COD\\sphericalangle = 104^\\circ - 48^\\circ = \\mathbf{56^\\circ}$.`,
      questionTypeBadge: 'Összetett szögszámítás',
    },
    {
      id: 'kor8-h-10',
      question: `Egy $O$ középpontú kör $T$ pontjában húzott érintőn fekszik a $P$ pont. Az $OP$ szakasz pontosan a körvonal $M$ pontján halad át, amely az $OP$ szakasz felezőpontja ($OM = MP = r$). Hány fokos az $OPT\\sphericalangle$ szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$15^\\circ$'],
      correctAnswer: 0,
      explanation: `Az $OTP$ háromszög $T$-nél derékszögű, átfogója $OP = 2r$, egyik befogója $OT = r$ (az átfogó fele!). Ha az $M$ felezőpontot összekötjük $T$-vel, a Thalész-tétel megfordítása vagy az $OM = MT = OT = r$ miatt az $OMT$ háromszög szabályos ($MOT\\sphericalangle = 60^\\circ$), így $OPT\\sphericalangle = 90^\\circ - 60^\\circ = \\mathbf{30^\\circ}$.`,
      questionTypeBadge: 'Thalész és érintő kombinációja',
    },
  ],
  cheatSheets: [
    {
      title: 'A kör részei és a körlap',
      items: [
        '**Húr:** a körvonal két pontját összekötő szakasz (a leghosszabb húr az átmérő, $d = 2r$).',
        '**Körcikk:** két sugár és egy körív által határolt körlaprész.',
        '**Körszelet:** egy húr és a hozzátartozó körív által határolt körlaprész.',
      ],
    },
    {
      title: 'Szelő, érintő és merőlegesség',
      items: [
        '**Szelő:** $2$ pontban metszi a kört; **Érintő:** pontosan $1$ közös pontja ($T$) van a körrel.',
        '**Érintő tétele:** az érintő mindig merőleges az érintési pontba húzott sugárra ($OT \\perp e$).',
        'Külső $P$ pontból húzott két érintő ($PA, PB$) esetén az $OAPB$ négyszögben $A$-nál és $B$-nél $90^\\circ$ van, így $AOB\\sphericalangle + APB\\sphericalangle = 180^\\circ$.',
      ],
    },
    {
      title: 'Thalész-tétel és megfordítása',
      items: [
        'Ha $AB$ a kör **átmérője** és $C$ a körvonal pontja, akkor $ACB\\sphericalangle = 90^\\circ$.',
        'Derékszögű háromszögben a két hegyesszög összege $90^\\circ$.',
        '**Megfordítva:** derékszögű háromszög átfogója fölé rajzolt kör áthalad a derékszög csúcsán.',
      ],
    },
    {
      title: 'Egyenlő szárú háromszögek a körben',
      items: [
        'A középpontból húzott sugarak mindig egyenlők: $OA = OB = OC = r$.',
        'Minden $OAB$ háromszög ($A, B$ a körvonalon) **egyenlő szárú**, így az $AB$ húron fekvő szögek egyenlők.',
        'Thalész-ábrában az $OC$ sugár berajzolásával két egyenlő szárú háromszögre ($OAC$ és $OBC$) bonthatod a háromszöget.',
      ],
    },
  ],
};
