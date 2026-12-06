import type { PracticeQuizSet } from '../../../../types';
import {
  AnnulusAndTrackFigure,
  CircleInSquareFigure,
  CircleRadiusDiameterFigure,
  CompositeRoundedFigure,
  SemicircleQuarterFigure,
} from '../figures';

/**
 * 10.6 A kör kerülete és területe – 8. osztályos gyakorló kvíz ('9-osztaly').
 */
export const korKeruleteQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kork8-e-1',
      question: `Egy kör sugara $r = 7\\text{ cm}$. Mennyi a kör **kerülete** $\\pi$-vel kifejezve?`,
      options: ['$7\\pi\\text{ cm}$', '$14\\pi\\text{ cm}$', '$49\\pi\\text{ cm}$', '$28\\pi\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$K = 2r\\pi = 2 \\cdot 7 \\cdot \\pi = \\mathbf{14\\pi\\text{ cm}}$.`,
      questionTypeBadge: 'Kör kerülete',
      figure: (
        <CircleRadiusDiameterFigure
          mode="quiz-radius"
          rLabel="r = 7 cm"
          title="Mekkora a kör kerülete?"
          footer="Számolj az ábrán megadott méretekkel (π-vel kifejezve)!"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kork8-e-2',
      question: `Egy kör sugara $r = 5\\text{ cm}$. Mennyi a kör **területe** ($\\pi \\approx 3{,}14$)?`,
      options: ['$15{,}7\\text{ cm}^2$', '$31{,}4\\text{ cm}^2$', '$78{,}5\\text{ cm}^2$', '$157\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = r^2\\pi \\approx 5^2 \\cdot 3{,}14 = 25 \\cdot 3{,}14 = \\mathbf{78{,}5\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kör területe',
    },
    {
      id: 'kork8-e-3',
      question: `Egy kör átmérője $d = 12\\text{ cm}$. Mennyi a kör **területe** $\\pi$-vel kifejezve?`,
      options: ['$12\\pi\\text{ cm}^2$', '$24\\pi\\text{ cm}^2$', '$36\\pi\\text{ cm}^2$', '$144\\pi\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A sugár $r = \\frac{d}{2} = 6\\text{ cm}$, így a terület $T = 6^2\\pi = \\mathbf{36\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Átmérőből terület',
      figure: (
        <CircleRadiusDiameterFigure
          mode="quiz-diameter"
          dLabel="d = 12 cm"
          title="Mekkora a kör területe?"
          footer="Számolj az ábrán megadott méretekkel (π-vel kifejezve)!"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kork8-e-4',
      question: `Egy kör kerülete $20\\pi\\text{ cm}$. Mekkora a kör **sugara**?`,
      options: ['$5\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$K = 2r\\pi = 20\\pi \\implies 2r = 20 \\implies r = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Sugár keresése',
    },
    {
      id: 'kork8-e-5',
      question: `Egy kör területe $49\\pi\\text{ cm}^2$. Mekkora a kör **átmérője**?`,
      options: ['$7\\text{ cm}$', '$14\\text{ cm}$', '$21\\text{ cm}$', '$24{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$r^2\\pi = 49\\pi \\implies r = 7\\text{ cm}$, így az átmérő $d = 2r = \\mathbf{14\\text{ cm}}$.`,
      questionTypeBadge: 'Átmérő keresése',
    },
    {
      id: 'kork8-e-6',
      question: `Egy kör átmérője $10\\text{ cm}$. Mennyi a kör **kerülete** ($\\pi \\approx 3{,}14$)?`,
      options: ['$15{,}7\\text{ cm}$', '$31{,}4\\text{ cm}$', '$62{,}8\\text{ cm}$', '$78{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$K = d\\pi \\approx 10 \\cdot 3{,}14 = \\mathbf{31{,}4\\text{ cm}}$.`,
      questionTypeBadge: 'Kör kerülete',
    },
    {
      id: 'kork8-e-7',
      question: `Egy $r = 4\\text{ cm}$ sugarú **félkörlap** területe mennyi $\\pi$-vel kifejezve?`,
      options: ['$4\\pi\\text{ cm}^2$', '$8\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$', '$32\\pi\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A félkör területe a teljes kör fele: $T = \\frac{4^2\\pi}{2} = \\frac{16\\pi}{2} = \\mathbf{8\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Félkör területe',
    },
    {
      id: 'kork8-e-8',
      question: `Egy $r = 14\\text{ cm}$ sugarú kör kerületét számoljuk ki a $\\pi \\approx \\frac{22}{7}$ közelítéssel! Mennyit kapunk?`,
      options: ['$44\\text{ cm}$', '$66\\text{ cm}$', '$88\\text{ cm}$', '$154\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$K = 2 \\cdot 14 \\cdot \\frac{22}{7} = 2 \\cdot 2 \\cdot 22 = \\mathbf{88\\text{ cm}}$.`,
      questionTypeBadge: 'Közelítés törttel',
    },
    {
      id: 'kork8-e-9',
      question: `Egy körgyűrű külső sugara $R = 6\\text{ cm}$, belső sugara $r = 2\\text{ cm}$. Mennyi a körgyűrű **területe** $\\pi$-vel kifejezve?`,
      options: ['$4\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$', '$32\\pi\\text{ cm}^2$', '$40\\pi\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = (R^2 - r^2)\\pi = (36 - 4)\\pi = \\mathbf{32\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Körgyűrű',
    },
    {
      id: 'kork8-e-10',
      question: `Mekkora középponti szöge van egy **negyedkörnek**?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `A teljes szög ($360^\\circ$) negyede: $360^\\circ : 4 = \\mathbf{90^\\circ}$ (derékszög).`,
      questionTypeBadge: 'Negyedkör',
    },
  ],
  medium: [
    {
      id: 'kork8-m-1',
      question: `Az alábbi $r = 6\\text{ cm}$ sugarú **negyedkör** teljes **kerülete** mennyi $\\pi$-vel kifejezve?`,
      options: ['$3\\pi\\text{ cm}$', '$(3\\pi + 6)\\text{ cm}$', '$(3\\pi + 12)\\text{ cm}$', '$(6\\pi + 12)\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A negyed körív hossza $\\frac{2 \\cdot 6\\pi}{4} = 3\\pi\\text{ cm}$, ehhez hozzáadjuk a két egyenes sugarat ($6 + 6 = 12\\text{ cm}$): $\\mathbf{(3\\pi + 12)\\text{ cm}}$.`,
      questionTypeBadge: 'Negyedkör kerülete',
      figure: (
        <SemicircleQuarterFigure
          mode="quarter-only"
          rLabel="r = 6 cm"
          title="Mekkora a negyedkör teljes kerülete?"
          footer="A középponti szög 90°."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-2',
      question: `Egy félkörlap átmérője $d = 12\\text{ cm}$. Mennyi a félkörlap **teljes kerülete** ($\\pi \\approx 3{,}14$)?`,
      options: ['$18{,}84\\text{ cm}$', '$30{,}84\\text{ cm}$', '$37{,}68\\text{ cm}$', '$49{,}68\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A fél körív hossza $\\frac{12 \\cdot 3{,}14}{2} = 18{,}84\\text{ cm}$, plusz az egyenes átmérő ($12\\text{ cm}$): $18{,}84 + 12 = \\mathbf{30{,}84\\text{ cm}}$.`,
      questionTypeBadge: 'Félkör kerülete',
      figure: (
        <SemicircleQuarterFigure
          mode="semi-only"
          rLabel="d = 12 cm"
          title="Mekkora a félkörlap teljes kerülete?"
          footer="Számolj az ábrán megadott méretekkel (π ≈ 3,14)!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-3',
      question: `Egy kör kerülete $62{,}8\\text{ cm}$ ($\\pi \\approx 3{,}14$). Mennyi a kör **területe**?`,
      options: ['$157\\text{ cm}^2$', '$314\\text{ cm}^2$', '$628\\text{ cm}^2$', '$1256\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A kerületből az átmérő $d = \\frac{62{,}8}{3{,}14} = 20\\text{ cm}$, így a sugár $r = 10\\text{ cm}$. A terület $T = 10^2 \\cdot 3{,}14 = \\mathbf{314\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kerületből terület',
    },
    {
      id: 'kork8-m-4',
      question: `Egy $10\\text{ cm}$ oldalú négyzetbe beírjuk a lehető legnagyobb kört. Mennyi a négy sarokban maradó sárga hulladék területe ($\\pi \\approx 3{,}14$)?`,
      options: ['$21{,}5\\text{ cm}^2$', '$28{,}5\\text{ cm}^2$', '$31{,}4\\text{ cm}^2$', '$78{,}5\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Négyzet területe $10^2 = 100\\text{ cm}^2$. A kör sugara $5\\text{ cm}$, területe $25 \\cdot 3{,}14 = 78{,}5\\text{ cm}^2$. Maradék: $100 - 78{,}5 = \\mathbf{21{,}5\\text{ cm}^2}$.`,
      questionTypeBadge: 'Négyzet és kör',
      figure: (
        <CircleInSquareFigure
          mode="inscribed-quiz"
          sideLabel="a = 10 cm"
          title="Mekkora a sárga hulladék területe?"
          footer="A kör érinti a négyzet mind a négy oldalát."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-5',
      question: `Egy $9\\text{ cm}$ sugarú körből kivágunk egy $60^\\circ$-os középponti szögű körcikket. Mennyi a körcikk **területe** $\\pi$-vel kifejezve?`,
      options: ['$9\\pi\\text{ cm}^2$', '$13{,}5\\pi\\text{ cm}^2$', '$27\\pi\\text{ cm}^2$', '$54\\pi\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A $60^\\circ$-os körcikk a teljes kör hatoda ($\\frac{60}{360} = \\frac{1}{6}$): $T = \\frac{9^2\\pi}{6} = \\frac{81\\pi}{6} = \\mathbf{13{,}5\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Körcikk',
      figure: (
        <SemicircleQuarterFigure
          mode="sector"
          rLabel="r = 9 cm"
          angleLabel="60°"
          title="60°-os körcikk területe"
          footer="Számolj az ábrán megadott méretekkel (π-vel kifejezve)!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-6',
      question: `Ha egy kör sugarát **háromszorosára** növeljük, hányszorosára nő a kör **területe**?`,
      options: ['$3$-szorosára', '$6$-szorosára', '$9$-szeresére', '$12$-szeresére'],
      correctAnswer: 2,
      explanation: `$T' = (3r)^2\\pi = 9r^2\\pi = 9T$, tehát a terület **$9$-szeresére** nő.`,
      questionTypeBadge: 'Arányosság',
    },
    {
      id: 'kork8-m-7',
      question: `Egy $60\\text{ cm}$ átmérőjű kerékpárgumi pontosan $50$-et fordul meg. Hány métert haladt előre a kerékpár ($\\pi \\approx 3{,}14$)?`,
      options: ['$47{,}1\\text{ m}$', '$94{,}2\\text{ m}$', '$188{,}4\\text{ m}$', '$942\\text{ m}$'],
      correctAnswer: 1,
      explanation: `Egy fordulat $K = d\\pi = 0{,}6\\text{ m} \\cdot 3{,}14 = 1{,}884\\text{ m}$. Ötven fordulat: $50 \\cdot 1{,}884 = \\mathbf{94{,}2\\text{ m}}$.`,
      questionTypeBadge: 'Gyakorlati feladat',
    },
    {
      id: 'kork8-m-8',
      question: `Az alábbi ábrán egy $8\\text{ cm}$ oldalú négyzet négy sarkából vágtak ki egy-egy $4\\text{ cm}$ sugarú negyedkört. Mennyi a középen maradó kék rész **területe** $\\pi$-vel kifejezve?`,
      options: ['$(64 - 4\\pi)\\text{ cm}^2$', '$(64 - 8\\pi)\\text{ cm}^2$', '$(64 - 16\\pi)\\text{ cm}^2$', '$(64 - 64\\pi)\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A $4$ negyedkör együtt pontosan $1$ darab $r = 4\\text{ cm}$ sugarú teljes kört ad ($16\\pi\\text{ cm}^2$). A négyzet területe $8^2 = 64\\text{ cm}^2$, így a maradék $\\mathbf{(64 - 16\\pi)\\text{ cm}^2}$.`,
      questionTypeBadge: 'Négy saroknegyedkör',
      figure: (
        <CircleInSquareFigure
          mode="four-quarters-quiz"
          sideLabel="a = 8 cm"
          title="Mekkora a középső kék rész területe?"
          footer="A négy sarokba egy-egy 4 cm sugarú negyedkört rajzoltunk."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-9',
      question: `Egy futópálya középső téglalapja $80\\text{ m}$ hosszú és $50\\text{ m}$ széles, két végén egy-egy félkörrel. Mennyi a pálya külső **kerülete** $\\pi$-vel kifejezve?`,
      options: ['$(80 + 50\\pi)\\text{ m}$', '$(160 + 25\\pi)\\text{ m}$', '$(160 + 50\\pi)\\text{ m}$', '$(160 + 100\\pi)\\text{ m}$'],
      correctAnswer: 2,
      explanation: `Két egyenes szakasz: $2 \\cdot 80 = 160\\text{ m}$. A két $50\\text{ m}$ átmérőjű félkörív együtt egy teljes kör kerületét adja: $50\\pi\\text{ m}$. Összesen: $\\mathbf{(160 + 50\\pi)\\text{ m}}$.`,
      questionTypeBadge: 'Futópálya',
      figure: (
        <AnnulusAndTrackFigure
          mode="track-only"
          trackLenLabel="80 m"
          trackWLabel="50 m"
          title="Mekkora a futópálya külső kerülete?"
          footer="A pálya két végén egy-egy félkör csatlakozik a téglalaphoz."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-m-10',
      question: `Egy $120^\\circ$-os középponti szögű körcikk ívhossza $4\\pi\\text{ cm}$. Mekkora a kör **sugara**?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $120^\\circ$-os körcikk a teljes kör harmada ($\\frac{120}{360} = \\frac{1}{3}$), így a teljes kör kerülete $3 \\cdot 4\\pi = 12\\pi\\text{ cm}$, ahonnan $2r = 12 \\implies r = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Körcikk visszaszámítás',
    },
  ],
  hard: [
    {
      id: 'kork8-h-1',
      question: `Az alábbi ablakív egy $8\\text{ cm}$ oldalú négyzetből és a tetején lévő félkörből áll. Mennyi az alakzat **teljes külső kerülete** ($\\pi \\approx 3{,}14$)?`,
      options: ['$32\\text{ cm}$', '$36{,}56\\text{ cm}$', '$44{,}56\\text{ cm}$', '$49{,}12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Külső határon $3$ négyzetoldal ($3 \\cdot 8 = 24\\text{ cm}$) és $1$ félkörív ($\\frac{8 \\cdot 3{,}14}{2} = 12{,}56\\text{ cm}$) található: $24 + 12{,}56 = \\mathbf{36{,}56\\text{ cm}}$.`,
      questionTypeBadge: 'Ablakív kerülete',
      figure: (
        <CompositeRoundedFigure
          sideLabel="8 cm"
          title="Mekkora az ablakív külső kerülete?"
          footer="Az alsó rész 8 cm oldalú négyzet, tetején félkörrel."
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kork8-h-2',
      question: `Egy körgyűrű területe $55\\pi\\text{ cm}^2$, a belső kör sugara $r = 3\\text{ cm}$. Mekkora a gyűrű **szélessége** ($R - r$)?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$(R^2 - 3^2)\\pi = 55\\pi \\implies R^2 - 9 = 55 \\implies R^2 = 64 \\implies R = 8\\text{ cm}$. Így a gyűrű szélessége $8 - 3 = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Körgyűrű szélessége',
    },
    {
      id: 'kork8-h-3',
      question: `Egy kör területének és kerületének mérőszáma (ha mindkettőt centiméterben és négyzetcentiméterben mérjük) pontosan egyenlő. Mekkora a kör **átmérője**?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$r^2\\pi = 2r\\pi \\implies r = 2\\text{ cm}$, tehát az átmérő $d = 2r = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlet körrel',
    },
    {
      id: 'kork8-h-4',
      question: `Egy futópálya középső téglalapja $90\\text{ m}$ hosszú és $40\\text{ m}$ széles, két végén egy-egy félkörrel. Mennyi a teljes pálya **területe** ($\\pi \\approx 3{,}14$)?`,
      options: ['$4228\\text{ m}^2$', '$4856\\text{ m}^2$', '$5456\\text{ m}^2$', '$6112\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `Téglalap: $90 \\cdot 40 = 3600\\text{ m}^2$. A két félkör együtt egy $r = 20\\text{ m}$ sugarú kör: $20^2 \\cdot 3{,}14 = 1256\\text{ m}^2$. Összesen: $3600 + 1256 = \\mathbf{4856\\text{ m}^2}$.`,
      questionTypeBadge: 'Futópálya területe',
    },
    {
      id: 'kork8-h-5',
      question: `Egy $8\\text{ cm}$ oldalú négyzetből és a tetején ülő $8\\text{ cm}$ átmérőjű félkörből álló ablakív **területe** hány négyzetcentiméter $\\pi$-vel kifejezve?`,
      options: ['$(64 + 4\\pi)\\text{ cm}^2$', '$(64 + 8\\pi)\\text{ cm}^2$', '$(64 + 16\\pi)\\text{ cm}^2$', '$(64 + 32\\pi)\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A négyzet területe $8^2 = 64\\text{ cm}^2$. A félkör sugara $4\\text{ cm}$, területe $\\frac{4^2\\pi}{2} = 8\\pi\\text{ cm}^2$. Összesen: $\\mathbf{(64 + 8\\pi)\\text{ cm}^2}$.`,
      questionTypeBadge: 'Ablakív területe',
    },
    {
      id: 'kork8-h-6',
      question: `Ha egy kör sugarát $20\\%$-kal növeljük, hány százalékkal nő a kör **területe**?`,
      options: ['$20\\%$-kal', '$40\\%$-kal', '$44\\%$-kal', '$64\\%$-kal'],
      correctAnswer: 2,
      explanation: `$T' = (1{,}2r)^2\\pi = 1{,}44r^2\\pi$, tehát a terület **$44\\%$-kal** nő.`,
      questionTypeBadge: 'Százalékos növekedés',
    },
    {
      id: 'kork8-h-7',
      question: `Az alábbi $a = 8\\text{ cm}$ oldalú négyzet négy sarkából kivágott negyedkörök között maradó kék rész **kerülete** mennyi $\\pi$-vel kifejezve?`,
      options: ['$4\\pi\\text{ cm}$', '$8\\pi\\text{ cm}$', '$16\\pi\\text{ cm}$', '$(32 - 8\\pi)\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $4$ negyedkörív a teljes kör kerületét adja ($r = 4\\text{ cm} \\implies 2 \\cdot 4\\pi = \\mathbf{8\\pi\\text{ cm}}$), és a négyzet oldalainak semmilyen egyenes darabja nem maradt meg, mert a $4\\text{ cm} + 4\\text{ cm} = 8\\text{ cm}$ pont kitölti az oldalt!`,
      questionTypeBadge: 'Összetett kerület',
      figure: (
        <CircleInSquareFigure
          mode="four-quarters-quiz"
          sideLabel="a = 8 cm"
          title="Mekkora a középső kék idom kerülete?"
          footer="A négy sarokból egy-egy 4 cm sugarú negyedkört vágtunk ki."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kork8-h-8',
      question: `Egy $20\\text{ cm}$ átmérőjű pizzát $8$ egyforma szeletre vágnak fel. Mennyi egyetlen szelet **területe** $\\pi$-vel kifejezve?`,
      options: ['$10\\pi\\text{ cm}^2$', '$12{,}5\\pi\\text{ cm}^2$', '$25\\pi\\text{ cm}^2$', '$50\\pi\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A pizza sugara $r = 10\\text{ cm}$, teljes területe $100\\pi\\text{ cm}^2$. Egy szelet ennek nyolcada: $\\frac{100\\pi}{8} = \\mathbf{12{,}5\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Körcikk',
    },
    {
      id: 'kork8-h-9',
      question: `Egy $4\\text{ cm}$ sugarú kört és egy $8\\text{ cm}$ oldalú négyzetet hasonlítunk össze. Hány százaléka a kör területe a négyzet területének ($\\pi \\approx 3{,}14$)?`,
      options: ['$64\\%$-a', '$78{,}5\\%$-a', '$82{,}5\\%$-a', '$88\\%$-a'],
      correctAnswer: 1,
      explanation: `A kör területe $4^2 \\cdot 3{,}14 = 16 \\cdot 3{,}14 = 50{,}24\\text{ cm}^2$. A négyzeté $8^2 = 64\\text{ cm}^2$. Az arány: $\\frac{50{,}24}{64} = 0{,}785 = \\mathbf{78{,}5\\%}$ (ez minden négyzetbe írt körnél $\\frac{\\pi}{4} \\approx 78{,}5\\%$!).`,
      questionTypeBadge: 'Százalékarány',
    },
    {
      id: 'kork8-h-10',
      question: `Egy körgyűrű két körének kerülete $18\\pi\\text{ cm}$ és $10\\pi\\text{ cm}$. Mennyi a körgyűrű **területe** $\\pi$-vel kifejezve?`,
      options: ['$8\\pi\\text{ cm}^2$', '$56\\pi\\text{ cm}^2$', '$64\\pi\\text{ cm}^2$', '$224\\pi\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A kerületekből a két sugár $R = 9\\text{ cm}$ és $r = 5\\text{ cm}$. A gyűrű területe $(9^2 - 5^2)\\pi = (81 - 25)\\pi = \\mathbf{56\\pi\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kétlépéses körgyűrű',
    },
  ],
  cheatSheets: [
    {
      title: 'A kör, félkör és negyedkör képletei',
      items: [
        '**Teljes kör:** $K = 2r\\pi = d\\pi$, $T = r^2\\pi$ ($d = 2r$, $\\pi \\approx 3{,}14$).',
        '**Félkör:** $T = \\frac{r^2\\pi}{2}$, teljes kerület $K = r\\pi + 2r$.',
        '**Negyedkör:** $T = \\frac{r^2\\pi}{4}$, teljes kerület $K = \\frac{r\\pi}{2} + 2r$.',
      ],
    },
    {
      title: 'Körcikk és körgyűrű',
      items: [
        '**Körcikk ($\\alpha^\\circ$):** ív $= \\frac{\\alpha}{360^\\circ}\\cdot 2r\\pi$, $T = \\frac{\\alpha}{360^\\circ}\\cdot r^2\\pi$.',
        '**Körgyűrű:** $T = (R^2 - r^2)\\pi$ (először négyzetre emelj, csak utána vonj ki!).',
      ],
    },
    {
      title: 'Összetett körös alakzatok',
      items: [
        '**Négyzetbe írt kör:** $r = \\frac{a}{2}$, maradék sarokterület $= a^2 - r^2\\pi$ (a négyzet $\\approx 21{,}5\\%$-a).',
        '**Futópálya:** $2$ félkör $= 1$ teljes kör ($K = 2a + d\\pi$, $T = a\\cdot d + (\\frac{d}{2})^2\\pi$).',
      ],
    },
  ],
};
