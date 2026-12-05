import type { PracticeQuizSet } from '../../../../types';
import {
  AuxiliaryLineAngleFigure,
  BisectorAndAltitudeAngleFigure,
  ChainedIsoscelesFigure,
  ComplexAngleQuizFigure,
  ParallelZigzagFigure,
  TriangleExteriorChainFigure,
} from '../figures';

/**
 * 7.6 Szögszámítás összetett ábrákon – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Prefix: szsz8- (10 könnyű + 10 közepes + 10 nehéz = 30 kérdés).
 */
export const szogszamitasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szsz8-e-1',
      question: `Az ábrán az $A\\text{–}O\\text{–}B$ egyenes $O$ pontjából induló $OC$ és $OD$ félegyenesek merőlegesek egymásra ($OC \\perp OD$). Ha $\\sphericalangle AOC = 42^\\circ$, hány fokos a $\\sphericalangle DOB$ szög?`,
      options: ['$38^\\circ$', '$42^\\circ$', '$48^\\circ$', '$52^\\circ$'],
      correctAnswer: 2,
      explanation: `Az egyenes mentén a három szög összege $180^\\circ$. Mivel $\\sphericalangle COD = 90^\\circ$, ezért $\\sphericalangle DOB = 180^\\circ - 90^\\circ - 42^\\circ = \\mathbf{48^\\circ}$.`,
      questionTypeBadge: 'Mellékszögek és derékszög',
      figure: (
        <ComplexAngleQuizFigure
          mode="perp-rays"
          label1="42°"
          labelTarget="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-2',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 34^\\circ$ és $\\sphericalangle ABC = 50^\\circ$. A $BC$ oldalt $C$-n túl meghosszabbítjuk a $D$ pontig úgy, hogy $AC = CD$. Hány fokos az $\\sphericalangle ADC$ szög?`,
      options: ['$42^\\circ$', '$48^\\circ$', '$84^\\circ$', '$96^\\circ$'],
      correctAnswer: 1,
      explanation: `A $\\triangle ABC$ háromszög $C$-nél lévő külső szöge $\\sphericalangle ACD = 34^\\circ + 50^\\circ = 84^\\circ$. Az $\\triangle ACD$ egyenlő szárú ($AC = CD$), így $\\sphericalangle ADC = \\frac{180^\\circ - 84^\\circ}{2} = \\mathbf{48^\\circ}$.`,
      questionTypeBadge: 'Külső szög és egyenlő szárú',
      figure: (
        <TriangleExteriorChainFigure
          variant="isosceles-ext"
          angleA="34°"
          angleB="50°"
          angleD="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-3',
      question: `Az ábrán az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$). A felső szög $32^\\circ$, az alsó szög $45^\\circ$ (mindkettő jobbra nyílik). Hány fokos a középső töréspontnál lévő $\\sphericalangle ABC$ szög?`,
      options: ['$13^\\circ$', '$64^\\circ$', '$77^\\circ$', '$103^\\circ$'],
      correctAnswer: 2,
      explanation: `A $B$ ponton át húzott segédpárhuzamos váltószögekkel $32^\\circ$-os és $45^\\circ$-os részekre osztja a szöget, így $\\sphericalangle ABC = 32^\\circ + 45^\\circ = \\mathbf{77^\\circ}$.`,
      questionTypeBadge: 'Párhuzamosok közötti törés',
      figure: (
        <ParallelZigzagFigure
          variant="v-bend"
          showAuxiliary={false}
          topAngle="32°"
          bottomAngle="45°"
          middleAngle="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-4',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 54^\\circ$ és $\\sphericalangle ABC = 68^\\circ$. A $CD$ szakasz az $\\sphericalangle ACB$ szög szögfelezője. Hány fokos az $\\sphericalangle ACD$ szög?`,
      options: ['$27^\\circ$', '$29^\\circ$', '$34^\\circ$', '$58^\\circ$'],
      correctAnswer: 1,
      explanation: `Először $\\sphericalangle ACB = 180^\\circ - 54^\\circ - 68^\\circ = 58^\\circ$. A szögfelező megfelezi ezt a szöget: $\\sphericalangle ACD = 58^\\circ : 2 = \\mathbf{29^\\circ}$.`,
      questionTypeBadge: 'Szögfelező háromszögben',
    },
    {
      id: 'szsz8-e-5',
      question: `Az $\\triangle ABC$ derékszögű háromszögben az $A$ csúcsnál derékszög van, $\\sphericalangle ACB = 36^\\circ$, és a $BD$ szakasz az $\\sphericalangle ABC$ szög felezője. Hány fokos a $\\sphericalangle BDC$ szög?`,
      options: ['$63^\\circ$', '$108^\\circ$', '$117^\\circ$', '$126^\\circ$'],
      correctAnswer: 2,
      explanation: `$\\sphericalangle ABC = 90^\\circ - 36^\\circ = 54^\\circ$, fele $\\sphericalangle DBC = 27^\\circ$. A $\\triangle DBC$ háromszögből $\\sphericalangle BDC = 180^\\circ - 36^\\circ - 27^\\circ = \\mathbf{117^\\circ}$.`,
      questionTypeBadge: 'Derékszögű háromszög + szögfelező',
      figure: (
        <ComplexAngleQuizFigure
          mode="right-bisector"
          label1="36°"
          labelTarget="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-6',
      question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$ és $\\sphericalangle BAC = 48^\\circ$. Hány fokos a $C$ csúcsnál lévő külső szög (az $\\sphericalangle ACB$ mellékszöge)?`,
      options: ['$66^\\circ$', '$114^\\circ$', '$124^\\circ$', '$132^\\circ$'],
      correctAnswer: 1,
      explanation: `Az alapon fekvő szög $\\sphericalangle ACB = \\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ$. Ennek mellékszöge (a külső szög) $180^\\circ - 66^\\circ = \\mathbf{114^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú külső szöge',
    },
    {
      id: 'szsz8-e-7',
      question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$ és $\\sphericalangle BAC = 44^\\circ$. A $D$ pont az $AC$ oldalon úgy helyezkedik el, hogy $BD = BC$. Hány fokos az $\\sphericalangle ABD$ szög?`,
      options: ['$22^\\circ$', '$24^\\circ$', '$44^\\circ$', '$68^\\circ$'],
      correctAnswer: 1,
      explanation: `$\\sphericalangle ABC = \\sphericalangle ACB = \\frac{180^\\circ - 44^\\circ}{2} = 68^\\circ$. A $\\triangle BCD$-ben $BD = BC$ miatt $\\sphericalangle BDC = 68^\\circ$, így $\\sphericalangle DBC = 180^\\circ - 136^\\circ = 44^\\circ$. Ezért $\\sphericalangle ABD = 68^\\circ - 44^\\circ = \\mathbf{24^\\circ}$.`,
      questionTypeBadge: 'Egymásba írt egyenlő szárúak',
      figure: (
        <ChainedIsoscelesFigure
          variant="nested"
          apexDeg={44}
          angleA="44°"
          angleABD="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-8',
      question: `Két párhuzamos egyenest ($e \\parallel f$) egy szelő metsz. Az egyik keletkezett szög $63^\\circ$-os. Hány fokos a szelő azonos oldalán, a két párhuzamos között fekvő társszöge (kiegészítő szöge)?`,
      options: ['$27^\\circ$', '$63^\\circ$', '$117^\\circ$', '$127^\\circ$'],
      correctAnswer: 2,
      explanation: `A párhuzamos egyenesek között, a szelő azonos oldalán fekvő társszögek összege $180^\\circ$, ezért a keresett szög $180^\\circ - 63^\\circ = \\mathbf{117^\\circ}$.`,
      questionTypeBadge: 'Párhuzamosok szögpárjai',
    },
    {
      id: 'szsz8-e-9',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 46^\\circ$ és $\\sphericalangle ABC = 58^\\circ$. A $BC$ oldalt meghosszabbítjuk $C$-n túl $E$-ig, a $CD$ félegyenes pedig felezi az $\\sphericalangle ACE$ külső szöget. Hány fokos a $\\sphericalangle DCE$ szög?`,
      options: ['$46^\\circ$', '$52^\\circ$', '$76^\\circ$', '$104^\\circ$'],
      correctAnswer: 1,
      explanation: `A külső szög $\\sphericalangle ACE = 46^\\circ + 58^\\circ = 104^\\circ$. Mivel $CD$ felezi ezt a külső szöget, $\\sphericalangle DCE = 104^\\circ : 2 = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Külső szög felezője',
      figure: (
        <TriangleExteriorChainFigure
          variant="bisector-ext"
          angleA="46°"
          angleB="58°"
          angleD="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-e-10',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 70^\\circ$ és $\\sphericalangle ABC = 40^\\circ$. A $C$ csúcsból az $AB$ oldalra bocsátott merőleges talppontja $T$. Hány fokos a $\\sphericalangle BCT$ szög?`,
      options: ['$20^\\circ$', '$40^\\circ$', '$50^\\circ$', '$70^\\circ$'],
      correctAnswer: 2,
      explanation: `A $\\triangle BTC$ derékszögű háromszögben $\\sphericalangle BTC = 90^\\circ$ és $\\sphericalangle TBC = 40^\\circ$, ezért $\\sphericalangle BCT = 90^\\circ - 40^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Derékszögű rész-háromszög',
    },
  ],

  medium: [
    {
      id: 'szsz8-m-1',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 54^\\circ$ és $\\sphericalangle ABC = 78^\\circ$. A $CD$ szakasz felezi az $\\sphericalangle ACB$ szöget, a $CT$ szakasz pedig merőleges az $AB$ oldalra ($CT \\perp AB$). Hány fokos a $\\sphericalangle DCT$ szög?`,
      options: ['$10^\\circ$', '$12^\\circ$', '$14^\\circ$', '$24^\\circ$'],
      correctAnswer: 1,
      explanation: `$\\sphericalangle ACB = 180^\\circ - 54^\\circ - 78^\\circ = 48^\\circ$, tehát $\\sphericalangle ACD = 24^\\circ$. A $\\triangle ATC$ derékszögű háromszögben $\\sphericalangle ACT = 90^\\circ - 54^\\circ = 36^\\circ$, így $\\sphericalangle DCT = 36^\\circ - 24^\\circ = \\mathbf{12^\\circ}$.`,
      questionTypeBadge: 'Szögfelező és merőleges',
      figure: (
        <BisectorAndAltitudeAngleFigure
          alphaDeg={54}
          betaDeg={78}
          labelA="54°"
          labelB="78°"
          labelDCT="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-2',
      question: `Egy $O$ csúcsú szög két szárán váltakozva helyezkednek el az $A, B, C$ pontok úgy, hogy $OA = AB = BC$. Ha $\\sphericalangle AOB = 22^\\circ$, hány fokos az ábrán jelölt $\\sphericalangle CBD$ külső szög?`,
      options: ['$44^\\circ$', '$56^\\circ$', '$66^\\circ$', '$88^\\circ$'],
      correctAnswer: 2,
      explanation: `$\\triangle OAB$-ben $OA = AB$ miatt $\\sphericalangle OBA = 22^\\circ$, így a külső szög $\\sphericalangle BAC = 44^\\circ$. $\\triangle ABC$-ben $AB = BC$ miatt $\\sphericalangle BCA = 44^\\circ$. A $\\triangle OBC$ háromszög $B$-nél lévő külső szöge $\\sphericalangle CBD = 22^\\circ + 44^\\circ = \\mathbf{66^\\circ}$.`,
      questionTypeBadge: 'Cikkcakk szöglánc',
      figure: (
        <ChainedIsoscelesFigure
          variant="zigzag"
          chainCount={3}
          rayDeg={22}
          angleO="22°"
          angleCBD="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-3',
      question: `Az ábrán látható $ABCD$ konkáv négyszögben $\\sphericalangle BAD = 38^\\circ$, $\\sphericalangle ABC = 35^\\circ$ és $\\sphericalangle ADC = 27^\\circ$. Hány fokos a $C$ csúcsnál lévő (lefelé néző) bemetszési szög?`,
      options: ['$73^\\circ$', '$90^\\circ$', '$100^\\circ$', '$110^\\circ$'],
      correctAnswer: 2,
      explanation: `Hosszabbítsuk meg a $BC$ oldalt $C$-n túl az $AD$ oldal $E$ pontjáig! A $\\triangle ABE$ külső szöge $\\sphericalangle CED = 38^\\circ + 35^\\circ = 73^\\circ$. Ezután a $\\triangle CDE$ külső szöge $C$-nél $73^\\circ + 27^\\circ = \\mathbf{100^\\circ}$.`,
      questionTypeBadge: 'Segédvonal konkáv négyszögben',
      figure: (
        <AuxiliaryLineAngleFigure
          showAuxiliary={false}
          angleA="38°"
          angleB="35°"
          angleD="27°"
          angleC="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-4',
      question: `Az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$). Az $\\triangle ABC$ háromszög $A, B$ csúcsai az $f$-en, a $C$ csúcsa az $e$-n van. A $C$-nél jelölt váltószög $64^\\circ$, $\\sphericalangle ABC = 70^\\circ$, és az $AD$ szakasz felezi a $\\sphericalangle BAC$ szöget. Hány fokos az $\\sphericalangle ADB$ szög?`,
      options: ['$64^\\circ$', '$76^\\circ$', '$78^\\circ$', '$102^\\circ$'],
      correctAnswer: 2,
      explanation: `Váltószögek miatt $\\sphericalangle BAC = 64^\\circ$, az $AD$ szögfelező miatt $\\sphericalangle BAD = 32^\\circ$. Az $\\triangle ABD$ háromszögből $\\sphericalangle ADB = 180^\\circ - 32^\\circ - 70^\\circ = \\mathbf{78^\\circ}$.`,
      questionTypeBadge: 'Párhuzamosok és szögfelező',
      figure: (
        <ParallelZigzagFigure
          variant="triangle-bisector"
          topAngle="64°"
          bottomAngle="70°"
          middleAngle="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-5',
      question: `Az $\\triangle ABC$ háromszögben a $\\sphericalangle BAC$ szög $18^\\circ$-kal nagyobb a $\\sphericalangle ABC$ szögnél, a harmadik szög pedig $\\sphericalangle ACB = 66^\\circ$. Hány fokos a $\\sphericalangle BAC$ szög?`,
      options: ['$48^\\circ$', '$57^\\circ$', '$66^\\circ$', '$74^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen $\\sphericalangle ABC = x$, ekkor $\\sphericalangle BAC = x + 18^\\circ$. A szögösszeg: $x + (x + 18^\\circ) + 66^\\circ = 180^\\circ \\implies 2x = 96^\\circ \\implies x = 48^\\circ$. Tehát $\\sphericalangle BAC = 48^\\circ + 18^\\circ = \\mathbf{66^\\circ}$.`,
      questionTypeBadge: 'Egyenlet felállítása',
    },
    {
      id: 'szsz8-m-6',
      question: `Az ábrán $e \\parallel f$, továbbá $AC = BC$, $\\sphericalangle CAB = 70^\\circ$ és $\\sphericalangle CDB = 34^\\circ$. Hány fokos a $\\sphericalangle CBD$ szög?`,
      options: ['$40^\\circ$', '$70^\\circ$', '$76^\\circ$', '$104^\\circ$'],
      correctAnswer: 2,
      explanation: `$AC = BC$ miatt $\\sphericalangle CBA = 70^\\circ$. Mivel $e \\parallel f$, a váltószög $\\sphericalangle BCD = 70^\\circ$. A $\\triangle BCD$ háromszögben $\\sphericalangle CBD = 180^\\circ - 70^\\circ - 34^\\circ = \\mathbf{76^\\circ}$.`,
      questionTypeBadge: 'Párhuzamos és egyenlő szárú',
      figure: (
        <ComplexAngleQuizFigure
          mode="parallel-chain"
          label1="70°"
          label2="34°"
          labelTarget="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-7',
      question: `Az $\\triangle ABC$ háromszög $C$ csúcsánál lévő külső szög $124^\\circ$-os, és tudjuk, hogy $\\sphericalangle BAC = 3 \\cdot \\sphericalangle ABC$. Hány fokos a $\\sphericalangle BAC$ szög?`,
      options: ['$31^\\circ$', '$56^\\circ$', '$84^\\circ$', '$93^\\circ$'],
      correctAnswer: 3,
      explanation: `A külső szög tételéből $\\sphericalangle BAC + \\sphericalangle ABC = 124^\\circ$. Ha $\\sphericalangle ABC = x$, akkor $3x + x = 124^\\circ \\implies 4x = 124^\\circ \\implies x = 31^\\circ$, így $\\sphericalangle BAC = 3 \\cdot 31^\\circ = \\mathbf{93^\\circ}$.`,
      questionTypeBadge: 'Külső szög aránnyal',
    },
    {
      id: 'szsz8-m-8',
      question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$. Az $AC$ oldal $D$ pontjára $BD = BC$. Ha $\\sphericalangle ADB = 116^\\circ$, hány fokos a $\\sphericalangle BAC$ szög?`,
      options: ['$48^\\circ$', '$52^\\circ$', '$58^\\circ$', '$64^\\circ$'],
      correctAnswer: 1,
      explanation: `Mellékszöggel $\\sphericalangle BDC = 180^\\circ - 116^\\circ = 64^\\circ$. Mivel $BD = BC$, $\\sphericalangle BCD = 64^\\circ$. Végül $AB = AC$ miatt $\\sphericalangle ABC = 64^\\circ$, így $\\sphericalangle BAC = 180^\\circ - 2 \\cdot 64^\\circ = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Visszafelé haladó szöglánc',
      figure: (
        <ChainedIsoscelesFigure
          variant="nested"
          apexDeg={52}
          angleADB="116°"
          angleA="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-m-9',
      question: `Két párhuzamos egyenes ($e \\parallel f$) között egy kétszer megtört $A\\text{–}B\\text{–}C\\text{–}D$ szakasz halad ($A \\in e$, $D \\in f$). Az $A$-nál $e$-vel bezárt jobbra nyíló hegyesszög $35^\\circ$, a $B$-nél balra nyíló szög $82^\\circ$, a $C$-nél jobbra nyíló szög $75^\\circ$. Hány fokos a $D$-nél $f$-fel bezárt balra nyíló hegyesszög?`,
      options: ['$28^\\circ$', '$35^\\circ$', '$47^\\circ$', '$54^\\circ$'],
      correctAnswer: 0,
      explanation: `Segédpárhuzamossal $B$-nél: a felső rész $35^\\circ$, az alsó $82^\\circ - 35^\\circ = 47^\\circ$. Segédpárhuzamossal $C$-nél: a felső rész $47^\\circ$, az alsó $75^\\circ - 47^\\circ = 28^\\circ$, ami váltószöge a $D$-nél lévő szögnek: $\\mathbf{28^\\circ}$.`,
      questionTypeBadge: 'Többszörös cikkcakk párhuzamosok közt',
    },
    {
      id: 'szsz8-m-10',
      question: `Az $\\triangle ABC$ háromszögben az $A$ és a $B$ csúcsoknál lévő belső szögek szögfelezői a $P$ pontban metszik egymást. Ha $\\sphericalangle ACB = 68^\\circ$, hány fokos az $\\sphericalangle APB$ szög?`,
      options: ['$112^\\circ$', '$124^\\circ$', '$134^\\circ$', '$146^\\circ$'],
      correctAnswer: 1,
      explanation: `$\\sphericalangle CAB + \\sphericalangle CBA = 180^\\circ - 68^\\circ = 112^\\circ$. A két szögfelező ezek felét veszi fel, így az $\\triangle ABP$ háromszögben $\\sphericalangle PAB + \\sphericalangle PBA = 112^\\circ : 2 = 56^\\circ$. Ezért $\\sphericalangle APB = 180^\\circ - 56^\\circ = \\mathbf{124^\\circ}$.`,
      questionTypeBadge: 'Két szögfelező metszéspontja',
    },
  ],

  hard: [
    {
      id: 'szsz8-h-1',
      question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$. Az $AC$ oldal $D$ pontjára teljesül, hogy $AD = BD = BC$. Hány fokos az $\\sphericalangle ADB$ szög?`,
      options: ['$72^\\circ$', '$96^\\circ$', '$108^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `Legyen $\\sphericalangle BAC = x$. $AD = BD \\implies \\sphericalangle ABD = x$, így a külső szög $\\sphericalangle BDC = 2x$. $BD = BC \\implies \\sphericalangle BCD = 2x$, és $AB = AC$ miatt $\\sphericalangle ABC = 2x$. Így $x + 2x + 2x = 180^\\circ \\implies x = 36^\\circ$, és $\\sphericalangle ADB = 180^\\circ - 2 \\cdot 36^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Egyenletes egyenlő szárú lánc',
      figure: (
        <ChainedIsoscelesFigure
          variant="nested"
          apexDeg={36}
          nestedEqualMode="ad-bd-bc"
          angleADB="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-2',
      question: `Egy $\\alpha$ nyílásszögű, $O$ csúcsú szög szárai között $OA = AB = BC = CD$ szakaszok haladnak (váltakozva a két száron). Ha $\\sphericalangle BDC = 60^\\circ$, hány fokos az $O$-nál lévő $\\alpha$ szög?`,
      options: ['$15^\\circ$', '$18^\\circ$', '$20^\\circ$', '$24^\\circ$'],
      correctAnswer: 2,
      explanation: `Fejezzük ki a szögeket $\\alpha$-val: $\\sphericalangle OBA = \\alpha \\implies \\sphericalangle BAC = 2\\alpha = \\sphericalangle BCA$. A $\\triangle OBC$ külső szöge $\\sphericalangle CBD = \\alpha + 2\\alpha = 3\\alpha$. Mivel $BC = CD$, $\\sphericalangle BDC = 3\\alpha = 60^\\circ \\implies \\alpha = \\mathbf{20^\\circ}$.`,
      questionTypeBadge: 'Négytagú cikkcakk egyenlettel',
      figure: (
        <ChainedIsoscelesFigure
          variant="zigzag"
          chainCount={4}
          rayDeg={20}
          angleO="α"
          angleD="60°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-3',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 50^\\circ$ és $\\sphericalangle ABC > 50^\\circ$. A $CD$ szakasz felezi az $\\sphericalangle ACB$ szöget, a $CT$ szakasz merőleges $AB$-re ($D$ az $A$ és $T$ között van), és $\\sphericalangle DCT = 12^\\circ$. Hány fokos az $\\sphericalangle ADC$ szög?`,
      options: ['$92^\\circ$', '$98^\\circ$', '$102^\\circ$', '$112^\\circ$'],
      correctAnswer: 2,
      explanation: `A $\\triangle ATC$ derékszögű háromszögben $\\sphericalangle ACT = 90^\\circ - 50^\\circ = 40^\\circ$. Mivel $D$ az $A$ és $T$ között van, $\\sphericalangle ACD = 40^\\circ - 12^\\circ = 28^\\circ$. Így az $\\triangle ADC$ háromszögből $\\sphericalangle ADC = 180^\\circ - 50^\\circ - 28^\\circ = \\mathbf{102^\\circ}$.`,
      questionTypeBadge: 'Fordított szögfelezős feladat',
      figure: (
        <BisectorAndAltitudeAngleFigure
          alphaDeg={50}
          betaDeg={74}
          labelA="50°"
          labelDCT="12°"
          labelADC="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-4',
      question: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$ és $\\sphericalangle BAC = 48^\\circ$. A $BC$ oldalt meghosszabbítjuk $C$-n túl $E$-ig, és a $CD$ félegyenes felezi az $\\sphericalangle ACE$ külső szöget. Hány fokos az $\\sphericalangle ACD$ szög?`,
      options: ['$48^\\circ$', '$57^\\circ$', '$66^\\circ$', '$114^\\circ$'],
      correctAnswer: 1,
      explanation: `$AB = AC$ miatt $\\sphericalangle ABC = \\sphericalangle ACB = \\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ$. A külső szög $\\sphericalangle ACE = 180^\\circ - 66^\\circ = 114^\\circ$. Ennek fele $\\sphericalangle ACD = 114^\\circ : 2 = \\mathbf{57^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú + külső szögfelező',
      figure: (
        <TriangleExteriorChainFigure
          variant="bisector-ext"
          angleA="48°"
          angleACD="?"
          equalAB_AC
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-5',
      question: `Az $\\triangle ABC$ háromszögben a $D$ pont a $BC$ oldalon, az $E$ pont az $AC$ oldalon úgy helyezkedik el, hogy $AB = AD = DE = EC$. Ha $\\sphericalangle ABC = 72^\\circ$, hány fokos az $\\sphericalangle ACB$ szög?`,
      options: ['$18^\\circ$', '$24^\\circ$', '$36^\\circ$', '$48^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen $\\sphericalangle ACB = x$. $DE = EC \\implies \\sphericalangle EDC = x$, így a külső szög $\\sphericalangle AED = 2x$. $AD = DE \\implies \\sphericalangle DAE = 2x$. A $\\triangle ADC$ külső szöge $D$-nél $\\sphericalangle ADB = 2x + x = 3x$. $AB = AD$ miatt $\\sphericalangle ABC = 3x = 72^\\circ \\implies x = \\mathbf{24^\\circ}$.`,
      questionTypeBadge: 'Belső szakaszlánc egyenlettel',
    },
    {
      id: 'szsz8-h-6',
      question: `Az ábrán $e \\parallel f$, a felső szög $2x + 10^\\circ$, az alsó szög $x + 15^\\circ$, a középső szög pedig $100^\\circ$. Hány fokos a felső szög?`,
      options: ['$25^\\circ$', '$40^\\circ$', '$50^\\circ$', '$60^\\circ$'],
      correctAnswer: 3,
      explanation: `Segédpárhuzamossal $(2x + 10^\\circ) + (x + 15^\\circ) = 100^\\circ \\implies 3x + 25^\\circ = 100^\\circ \\implies 3x = 75^\\circ \\implies x = 25^\\circ$. A felső szög tehát $2 \\cdot 25^\\circ + 10^\\circ = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Párhuzamosok algebrai egyenlettel',
      figure: (
        <ParallelZigzagFigure
          variant="v-bend"
          showAuxiliary={false}
          topAngle="2x + 10°"
          bottomAngle="x + 15°"
          middleAngle="100°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-7',
      question: `Egy konvex $ABCD$ négyszögben az $A$ és $B$ csúcsoknál lévő belső szögek szögfelezői a $P$ pontban metszik egymást. Ha $\\sphericalangle ADC = 112^\\circ$ és $\\sphericalangle BCD = 94^\\circ$, hány fokos az $\\sphericalangle APB$ szög?`,
      options: ['$77^\\circ$', '$94^\\circ$', '$103^\\circ$', '$154^\\circ$'],
      correctAnswer: 2,
      explanation: `A négyszög belső szögeinek összege $360^\\circ$, így $\\sphericalangle DAB + \\sphericalangle ABC = 360^\\circ - 112^\\circ - 94^\\circ = 154^\\circ$. Az $\\triangle ABP$ háromszögben $\\sphericalangle PAB + \\sphericalangle PBA = 154^\\circ : 2 = 77^\\circ$, tehát $\\sphericalangle APB = 180^\\circ - 77^\\circ = \\mathbf{103^\\circ}$.`,
      questionTypeBadge: 'Négyszög szögfelezői',
    },
    {
      id: 'szsz8-h-8',
      question: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 56^\\circ$. A $\\sphericalangle ABC$ belső szög felezője és a $C$ csúcsnál lévő (a $BC$ oldal $C$-n túli meghosszabbításánál fekvő) külső szög felezője a $P$ pontban metszi egymást. Hány fokos a $\\sphericalangle BPC$ szög?`,
      options: ['$28^\\circ$', '$34^\\circ$', '$56^\\circ$', '$62^\\circ$'],
      correctAnswer: 0,
      explanation: `Legyen $\\sphericalangle ABC = 2\\beta$. Ekkor a $C$-nél lévő külső szög $56^\\circ + 2\\beta$, ennek fele $28^\\circ + \\beta$. A $\\triangle PBC$ háromszög külső szöge $C$-nél éppen $28^\\circ + \\beta = \\beta + \\sphericalangle BPC$, amiből $\\sphericalangle BPC = \\mathbf{28^\\circ}$.`,
      questionTypeBadge: 'Belső és külső szögfelező',
    },
    {
      id: 'szsz8-h-9',
      question: `Az ábrán látható $ABCD$ konkáv négyszögben $\\sphericalangle BAD = x$, $\\sphericalangle ABC = x - 10^\\circ$, $\\sphericalangle ADC = x + 5^\\circ$, a $C$-nél lévő bemetszési szög pedig $115^\\circ$. Hány fokos az $\\sphericalangle ADC$ szög?`,
      options: ['$30^\\circ$', '$35^\\circ$', '$40^\\circ$', '$45^\\circ$'],
      correctAnswer: 3,
      explanation: `A nyílhegy bemetszési szöge a három hegyes szög összege: $x + (x - 10^\\circ) + (x + 5^\\circ) = 115^\\circ \\implies 3x - 5^\\circ = 115^\\circ \\implies 3x = 120^\\circ \\implies x = 40^\\circ$. A kérdés az $\\sphericalangle ADC$ volt: $40^\\circ + 5^\\circ = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Konkáv négyszög egyenlettel',
      figure: (
        <AuxiliaryLineAngleFigure
          showAuxiliary={false}
          angleA="x"
          angleB="x − 10°"
          angleD="x + 5°"
          angleC="115°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'szsz8-h-10',
      question: `Az $\\triangle ABC$ háromszög $BC$ oldalán úgy vesszük fel a $D$ pontot, hogy $AB = AD = DC$. Ha $\\sphericalangle BAC = 105^\\circ$, hány fokos az $\\sphericalangle ACB$ szög?`,
      options: ['$20^\\circ$', '$25^\\circ$', '$35^\\circ$', '$50^\\circ$'],
      correctAnswer: 1,
      explanation: `Legyen $\\sphericalangle ACB = x$. $AD = DC$ miatt $\\sphericalangle DAC = x$, így a $\\triangle ADC$ külső szöge $\\sphericalangle ADB = 2x$. $AB = AD$ miatt $\\sphericalangle ABD = 2x$, tehát $\\sphericalangle BAD = 180^\\circ - 4x$. Mivel $\\sphericalangle BAC = (180^\\circ - 4x) + x = 105^\\circ$, ezért $180^\\circ - 3x = 105^\\circ \\implies 3x = 75^\\circ \\implies x = \\mathbf{25^\\circ}$.`,
      questionTypeBadge: 'Összetett egyenletes szögvadászat',
    },
  ],

  cheatSheets: [
    {
      title: 'Szögszámítási eszköztár és alapösszefüggések',
      items: [
        'Mellékszögek összege $180^\\circ$, csúcsszögek egyenlők.',
        'Háromszög belső szögeinek összege $180^\\circ$; külső szög tétele: $\\gamma\' = \\alpha + \\beta$.',
        'Derékszögű háromszög két hegyesszögének összege $90^\\circ$.',
        'Egyenlő szárú háromszögben az egyenlő szárakkal **szemközti** szögek egyenlők.',
      ],
    },
    {
      title: 'Láncolt egyenlő szárú háromszögek',
      items: [
        'Mindig jelöld egyforma vonással az egyenlő szakaszokat, így azonnal látod, melyik csúcsnál van a szárszög!',
        'A külső szög tételével ($\\gamma\' = \\alpha + \\beta$) egy lépésben átléphetsz a szomszédos háromszögbe.',
        'Cikkcakk láncnál ($OA = AB = BC = CD$): a szögek rendre $\\alpha$, $2\\alpha$, $3\\alpha$ lépésekben nőnek.',
      ],
    },
    {
      title: 'Párhuzamosok, szögfelező és segédvonalak',
      items: [
        'Párhuzamosoknál ($e \\parallel f$) a váltó- és egyállású szögek egyenlők, a társszögek összege $180^\\circ$.',
        'Megtört szár esetén húzz **segédpárhuzamost** a törésponton át!',
        'Szögfelező + merőleges ($CT \\perp AB$) ugyanabból a csúcsból: számold ki a teljes $\\sphericalangle ACB$ felét, majd a derékszögű $\\triangle ATC$-ből $\\sphericalangle ACT$-t, és vond ki őket!',
      ],
    },
    {
      title: 'Egyenletes szögszámítás és ellenőrzés',
      items: [
        'Ha nincs elég fokérték, jelöld $x$-szel a kiinduló szöget, írd fel a többit $x$-szel, és oldd meg a $180^\\circ$-os egyenletet!',
        'A végén mindig ellenőrizd, hogy $x$-et kérdeztek-e, vagy például $2x$-et / $180^\\circ - 2x$-et!',
        'Az ábra csak tájékoztató jellegű vázlat: kizárólag a megadott egyenlőségekre és jelölésekre támaszkodj!',
      ],
    },
  ],
};
