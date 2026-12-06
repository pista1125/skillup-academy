import type { PracticeQuizSet } from '../../../../types';
import {
  BarChartFigure,
  LineChartFigure,
  MisleadingChartPair,
  PieChartFigure,
} from '../figures';

/**
 * 11.2 Diagramok olvasása és készítése – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 */
export const diagramokQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'diag8-e-1',
      question: `Egy kördiagramon hány fokos középponti szög tartozik a **$25\\%$**-os körcikkhez?`,
      options: ['$25^\\circ$', '$45^\\circ$', '$72^\\circ$', '$90^\\circ$'],
      correctAnswer: 3,
      explanation: `A $25\\%$ a teljes kör negyede: $360^\\circ : 4 = 90^\\circ$ (vagy $25 \\cdot 3{,}6^\\circ = 90^\\circ$).`,
      questionTypeBadge: 'Kördiagram (szög ↔ %)',
    },
    {
      id: 'diag8-e-2',
      question: `Egy kördiagramon hány **százalékot** jelent egy **$72^\\circ$-os** középponti szögű körcikk?`,
      options: ['$15\\%$', '$20\\%$', '$25\\%$', '$36\\%$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\% = 3{,}6^\\circ$, ezért $72^\\circ : 3{,}6^\\circ = 20\\%$ (vagy $\\frac{72}{360} = \\frac{1}{5} = 20\\%$).`,
      questionTypeBadge: 'Kördiagram (szög ↔ %)',
    },
    {
      id: 'diag8-e-3',
      question: `Egy $120$ fős évfolyamon a kördiagramon a „foci” körcikke $90^\\circ$-os. Hány tanuló választotta a focit?`,
      options: ['$24$', '$30$', '$36$', '$40$'],
      correctAnswer: 1,
      explanation: `$90^\\circ$ a teljes kör negyede ($\\frac{90}{360} = \\frac{1}{4}$), tehát $120 : 4 = 30$ tanuló.`,
      questionTypeBadge: 'Kördiagram',
      figure: (
        <PieChartFigure
          title="Sportágválasztás (120 fő)"
          slices={[
            { label: 'Foci', value: 90, color: '#4f46e5', displayText: '90°' },
            { label: 'Úszás', value: 120, color: '#059669', displayText: '120°' },
            { label: 'Egyéb', value: 150, color: '#94a3b8', displayText: '150°' },
          ]}
          totalNote="Összesen: 120 fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag8-e-4',
      question: `Egy kördiagramon $1\\%$ pontosan hány fokos középponti szögnek felel meg?`,
      options: ['$1^\\circ$', '$3{,}6^\\circ$', '$36^\\circ$', '$0{,}36^\\circ$'],
      correctAnswer: 1,
      explanation: `A teljes kör $360^\\circ = 100\\%$, tehát $1\\% = 360^\\circ : 100 = 3{,}6^\\circ$.`,
      questionTypeBadge: 'Kördiagram (szög ↔ %)',
    },
    {
      id: 'diag8-e-5',
      question: `Az alábbi kördiagramon három körcikk szöge ismert: $140^\\circ$, $110^\\circ$ és $65^\\circ$. Hány fokos a **negyedik** körcikk?`,
      options: ['$35^\\circ$', '$45^\\circ$', '$55^\\circ$', '$65^\\circ$'],
      correctAnswer: 1,
      explanation: `A teljes kör $360^\\circ$, így a hiányzó szög: $360^\\circ - (140^\\circ + 110^\\circ + 65^\\circ) = 360^\\circ - 315^\\circ = 45^\\circ$.`,
      questionTypeBadge: 'Kördiagram',
      figure: (
        <PieChartFigure
          title="Költségvetés megoszlása"
          slices={[
            { label: 'Utazás', value: 140, color: '#4f46e5', displayText: '140°' },
            { label: 'Szállás', value: 110, color: '#059669', displayText: '110°' },
            { label: 'Étkezés', value: 65, color: '#d97706', displayText: '65°' },
            { label: 'Program', value: 45, color: '#e11d48', displayText: '?' },
          ]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag8-e-6',
      question: `A vonaldiagram egy részvény árfolyamát mutatja hétfőtől péntekig (ezer Ft-ban). Melyik két egymást követő nap között volt a **legnagyobb emelkedés**?`,
      options: [
        'Hétfőről keddre',
        'Keddről szerdára',
        'Szerdáról csütörtökre',
        'Csütörtökről péntekre',
      ],
      correctAnswer: 2,
      explanation: `Változások: H→K: $+2$; K→Sz: $-3$; Sz→Cs: $+7$; Cs→P: $+1$. A legnagyobb emelkedés **szerdáról csütörtökre** történt ($+7$ ezer Ft).`,
      questionTypeBadge: 'Vonaldiagram',
      figure: (
        <LineChartFigure
          title="Részvényárfolyam (ezer Ft)"
          yLabel="Ezer Ft"
          xLabels={['Hétfő', 'Kedd', 'Szerda', 'Csüt.', 'Péntek']}
          series={[{ name: 'Árfolyam', color: '#4f46e5', values: [12, 14, 11, 18, 19] }]}
          yMin={8}
          yMax={20}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag8-e-7',
      question: `Miért lehet **félrevezető** egy olyan oszlopdiagram, amelynek a függőleges tengelye $0$ helyett $80$-ról indul?`,
      options: [
        'Mert nem olvashatók le róla a pontos számok',
        'Mert optikailag felnagyítja az oszlopok közötti különbségeket',
        'Mert csak százalékokat lehet rajta ábrázolni',
        'Mert megfordítja a legnagyobb és legkisebb érték sorrendjét',
      ],
      correctAnswer: 1,
      explanation: `A csonkított $y$-tengelyen az oszlopok magasságának aránya nem a valódi számok arányát mutatja, így apró különbségek is sokszorosnak tűnnek.`,
      questionTypeBadge: 'Félrevezető diagram',
    },
    {
      id: 'diag8-e-8',
      question: `A halmozott oszlopdiagramon a 8.b osztály oszlopában a fiúk kék része $0$-tól $15$-ig ér, a teljes oszlop teteje $28$-nál van. Hány **lány** jár a 8.b-be?`,
      options: ['$12$', '$13$', '$15$', '$28$'],
      correctAnswer: 1,
      explanation: `Halmozott diagramon a felső réteg értéke: $28 - 15 = 13$ lány.`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="8. évfolyam létszáma"
          yLabel="Létszám (fő)"
          categories={['8.a', '8.b', '8.c']}
          series={[
            { name: 'Fiúk', color: '#4f46e5', values: [14, 15, 12] },
            { name: 'Lányok', color: '#e11d48', values: [16, 13, 18] },
          ]}
          mode="stacked"
          yMax={35}
          yStep={5}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag8-e-9',
      question: `Egy $90$ fős felmérés adatait kördiagramon ábrázoljuk. Hány fokos középponti szög jut **egyetlen válaszadóra** ($1$ főre)?`,
      options: ['$2^\\circ$', '$3^\\circ$', '$4^\\circ$', '$6^\\circ$'],
      correctAnswer: 2,
      explanation: `$360^\\circ : 90 = 4^\\circ/\\text{fő}$.`,
      questionTypeBadge: 'Kördiagram',
    },
    {
      id: 'diag8-e-10',
      question: `Egy kördiagramon a „kerékpár” körcikke **$15\\%$**-os. Hány fokos a középponti szöge?`,
      options: ['$45^\\circ$', '$50^\\circ$', '$54^\\circ$', '$60^\\circ$'],
      correctAnswer: 2,
      explanation: `$15 \\cdot 3{,}6^\\circ = 54^\\circ$ (vagy $10\\% = 36^\\circ$ és $5\\% = 18^\\circ$, együtt $54^\\circ$).`,
      questionTypeBadge: 'Kördiagram (szög ↔ %)',
    },
  ],
  medium: [
    {
      id: 'diag8-m-1',
      question: `Egy $240$ fős iskolai szavazáson a „Balaton” körcikk középponti szöge $135^\\circ$. Hány diák szavazott a Balatonra?`,
      options: ['$75$', '$80$', '$90$', '$105$'],
      correctAnswer: 2,
      explanation: `$\\dfrac{135^\\circ}{360^\\circ} \\cdot 240 = \\dfrac{3}{8} \\cdot 240 = 90$ diák.`,
      questionTypeBadge: 'Kördiagram',
      figure: (
        <PieChartFigure
          title="Kirándulás szavazás (240 fő)"
          slices={[
            { label: 'Balaton', value: 135, color: '#0284c7', displayText: '135°' },
            { label: 'Eger', value: 105, color: '#059669', displayText: '105°' },
            { label: 'Pécs', value: 75, color: '#d97706', displayText: '75°' },
            { label: 'Sopron', value: 45, color: '#7c3aed', displayText: '45°' },
          ]}
          totalNote="Összesen: 240 fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag8-m-2',
      question: `Egy felmérésben $72$ diákból $18$ fő választotta a kémiát, $27$ fő a fizikát, a többiek a biológiát. Hány fokos a **biológia** körcikke a kördiagramon?`,
      options: ['$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$'],
      correctAnswer: 2,
      explanation: `Biológia: $72 - (18 + 27) = 27$ fő. Mivel $1\\text{ fő} = 360^\\circ : 72 = 5^\\circ$, a biológia szöge: $27 \\cdot 5^\\circ = 135^\\circ$.`,
      questionTypeBadge: 'Táblázat → kördiagram',
    },
    {
      id: 'diag8-m-3',
      question: `Egy kördiagramon a „kutya” körcikke $108^\\circ$-os, és tudjuk, hogy **$45$ diák** választotta a kutyát. Hány diákot kérdeztek meg **összesen**?`,
      options: ['$120$', '$135$', '$150$', '$180$'],
      correctAnswer: 2,
      explanation: `$108^\\circ$ az egész kör $\\dfrac{108}{360} = \\dfrac{3}{10} = 30\\%$-a. Ha a $30\\%$ az $45$ fő, akkor $10\\% = 15$ fő, így $100\\% = 150$ fő.`,
      questionTypeBadge: 'Fordított kördiagram',
    },
    {
      id: 'diag8-m-4',
      question: `A bal oldali (csonkított tengelyű) ábrán a B üzlet oszlopa kétszer olyan magasnak látszik, mint az A üzleté. Valójában hány **százalékkal** több a B üzlet eladása ($56$), mint az A üzleté ($53$)? (Kerekíts egészre!)`,
      options: ['$3\\%$', '$6\\%$', '$50\\%$', '$100\\%$'],
      correctAnswer: 1,
      explanation: `A különbség $56 - 53 = 3$. Ennek aránya az $53$-hoz: $\\dfrac{3}{53} \\approx 0{,}0566 \\approx 6\\%$. A csonkított $y$-tengely ($50$-től) azt a látszatot kelti, mintha $100\\%$-kal több lenne!`,
      questionTypeBadge: 'Félrevezető diagram',
      figure: (
        <MisleadingChartPair
          title="Havi eladás (ezer db)"
          categories={['A üzlet', 'B üzlet']}
          values={[53, 56]}
          truncatedMin={50}
          yMax={58}
          yStepLeft={2}
          yStepRight={20}
          maxWidth={480}
        />
      ),
    },
    {
      id: 'diag8-m-5',
      question: `A két sorozatos vonaldiagram két futó (Gábor és Zsófi) edzésen megtett kilométereit mutatja 4 hét alatt. Melyik héten volt a legnagyobb a különbség köztük, és mekkora?`,
      options: [
        '1. héten, 4 km',
        '2. héten, 6 km',
        '3. héten, 8 km',
        '4. héten, 6 km',
      ],
      correctAnswer: 2,
      explanation: `Különbségek: 1. hét: $|16-12|=4$; 2. hét: $|20-18|=2$; 3. hét: $|18-26|=8$; 4. hét: $|24-28|=4$. A legnagyobb a **3. héten** volt ($8\\text{ km}$).`,
      questionTypeBadge: 'Két sorozatos vonaldiagram',
      figure: (
        <LineChartFigure
          title="Heti futótáv (km)"
          yLabel="km"
          xLabels={['1. hét', '2. hét', '3. hét', '4. hét']}
          series={[
            { name: 'Gábor', color: '#4f46e5', values: [16, 20, 18, 24] },
            { name: 'Zsófi', color: '#e11d48', values: [12, 18, 26, 28], dashed: true },
          ]}
          yMin={8}
          yMax={32}
          yStep={4}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag8-m-6',
      question: `Egy kördiagramon az „angol” körcikk $162^\\circ$-os. A diákok hány **százaléka** tanul angolt?`,
      options: ['$40\\%$', '$42\\%$', '$45\\%$', '$48\\%$'],
      correctAnswer: 2,
      explanation: `$162^\\circ : 3{,}6^\\circ = 45\\%$ (ellenőrzés: $45 \\cdot 3{,}6 = 162$).`,
      questionTypeBadge: 'Kördiagram (szög ↔ %)',
    },
    {
      id: 'diag8-m-7',
      question: `A halmozott oszlopdiagram egy osztály két dolgozatának jegyeit (jeles + jó, illetve közepes vagy gyengébb) mutatja. A 2. dolgozatnál a diákok hány **százaléka** írt jelest vagy jót?`,
      options: ['$50\\%$', '$60\\%$', '$75\\%$', '$80\\%$'],
      correctAnswer: 2,
      explanation: `A 2. dolgozatot összesen $32$ diák írta, ebből az alsó (jeles+jó) sáv $24$-ig ér. $\\dfrac{24}{32} = \\dfrac{3}{4} = 75\\%$.`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Dolgozatok eredménye (halmozott)"
          yLabel="Diákok (fő)"
          categories={['1. dolgozat', '2. dolgozat']}
          series={[
            { name: 'Jeles vagy jó', color: '#059669', values: [18, 24] },
            { name: 'Közepes vagy gyengébb', color: '#d97706', values: [12, 8] },
          ]}
          mode="stacked"
          yMax={36}
          yStep={6}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'diag8-m-8',
      question: `Egy csonkított $y$-tengelyes oszlopdiagram $120$-ról indul. Az X oszlop $126$-ig, az Y oszlop $138$-ig ér. Hányszor olyan magas a rajzon az Y oszlop, mint az X oszlop?`,
      options: ['$2$-szer', '$3$-szor', '$4$-szer', '$1{,}1$-szer'],
      correctAnswer: 1,
      explanation: `Az X rajzolt magassága $126 - 120 = 6$ egység, az Y rajzolt magassága $138 - 120 = 18$ egység. $18 : 6 = 3$-szor olyan magas (pedig $138$ alig $10\\%$-kal nagyobb $126$-nál!).`,
      questionTypeBadge: 'Félrevezető diagram',
    },
    {
      id: 'diag8-m-9',
      question: `Egy kördiagramon a három körcikk aránya $2 : 3 : 4$. Hány fokos a **legnagyobb** körcikk középponti szöge?`,
      options: ['$120^\\circ$', '$140^\\circ$', '$160^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `Összesen $2 + 3 + 4 = 9$ egyenlő rész van. $1$ rész $= 360^\\circ : 9 = 40^\\circ$, a legnagyobb $4$ rész $= 4 \\cdot 40^\\circ = 160^\\circ$.`,
      questionTypeBadge: 'Kördiagram (arányok)',
    },
    {
      id: 'diag8-m-10',
      question: `Egy $5$ napos vonaldiagramon a napi bevételek: $40, 52, 48, 60, 50$ (ezer Ft). Mennyi a **legnagyobb napi növekedés** és a **heti átlag** különbsége?`,
      options: ['$36$ ezer Ft', '$38$ ezer Ft', '$40$ ezer Ft', '$42$ ezer Ft'],
      correctAnswer: 1,
      explanation: `Növekedések: $+12$ (1→2), $-4$ (2→3), $+12$ (3→4), $-10$ (4→5) $\\implies$ max növekedés $= 12$ ezer Ft. Átlag: $(40+52+48+60+50):5 = 250:5 = 50$ ezer Ft. Különbség: $50 - 12 = 38$ ezer Ft.`,
      questionTypeBadge: 'Vonaldiagram + átlag',
    },
  ],
  hard: [
    {
      id: 'diag8-h-1',
      question: `Az Árpád iskolában $200$ diákból a szemüvegesek körcikke $126^\\circ$-os. A Hunyadi iskolában $360$ diákból a szemüvegesek körcikke $90^\\circ$-os. Melyik iskolában van **több szemüveges diák**, és mennyivel?`,
      options: [
        'Az Árpád iskolában, 20 fővel',
        'A Hunyadi iskolában, 20 fővel',
        'A Hunyadi iskolában, 15 fővel',
        'Mindkettőben ugyanannyi van',
      ],
      correctAnswer: 1,
      explanation: `Árpád: $\\dfrac{126}{360} \\cdot 200 = 0{,}35 \\cdot 200 = 70$ fő. Hunyadi: $\\dfrac{90}{360} \\cdot 360 = 90$ fő. A Hunyadiban **$90 - 70 = 20$ fővel több** a szemüveges, hiába kisebb a körcikk szöge!`,
      questionTypeBadge: 'Két kördiagram összevetése',
    },
    {
      id: 'diag8-h-2',
      question: `Egy kördiagramon az A körcikk $120^\\circ$, a B körcikk $35\\%$, a C és D körcikkek pedig egyenlők. Hány fokos a **C** körcikk?`,
      options: ['$54^\\circ$', '$57^\\circ$', '$60^\\circ$', '$63^\\circ$'],
      correctAnswer: 1,
      explanation: `B körcikk szöge: $35 \\cdot 3{,}6^\\circ = 126^\\circ$. A + B $= 120^\\circ + 126^\\circ = 246^\\circ$. A maradék C + D $= 360^\\circ - 246^\\circ = 114^\\circ$. Mivel egyenlők, C $= 114^\\circ : 2 = 57^\\circ$.`,
      questionTypeBadge: 'Kördiagram (szög + %)',
      figure: (
        <PieChartFigure
          title="Kategóriák megoszlása"
          slices={[
            { label: 'A', value: 120, color: '#4f46e5', displayText: '120°' },
            { label: 'B', value: 126, color: '#059669', displayText: '35%' },
            { label: 'C', value: 57, color: '#d97706', displayText: '?' },
            { label: 'D', value: 57, color: '#e11d48', displayText: '?' },
          ]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag8-h-3',
      question: `Egy kördiagramon a „kék” körcikk $108^\\circ$, a „zöld” körcikk $72^\\circ$. Tudjuk, hogy a kéket **$18$ fővel többen** választották, mint a zöldet. Hányan vettek részt a felmérésben **összesen**?`,
      options: ['$120$', '$150$', '$180$', '$216$'],
      correctAnswer: 2,
      explanation: `A két körcikk szögkülönbsége $108^\\circ - 72^\\circ = 36^\\circ$, ami a teljes kör $\\dfrac{36}{360} = \\dfrac{1}{10}$ része ($10\\%$). Ha a $10\\%$ az $18$ fő, akkor az összlétszám $18 \\cdot 10 = 180$ fő.`,
      questionTypeBadge: 'Fordított kördiagram',
    },
    {
      id: 'diag8-h-4',
      question: `Egy $40$ fős osztályban készítettek egy kördiagramot, ahol a „jeles” körcikke $108^\\circ$-os volt. Később $5$ új tanuló érkezett az osztályba, és mind az $5$ jeles lett. Hány fokos lesz az új kördiagramon a „jeles” körcikk?`,
      options: ['$120^\\circ$', '$126^\\circ$', '$136^\\circ$', '$144^\\circ$'],
      correctAnswer: 2,
      explanation: `Eredetileg jeles: $\\dfrac{108}{360} \\cdot 40 = 0{,}3 \\cdot 40 = 12$ fő. Az $5$ új tanulóval együtt $12 + 5 = 17$ jeles lesz a $40 + 5 = 45$ főből. Az új szög: $\\dfrac{17}{45} \\cdot 360^\\circ = 17 \\cdot 8^\\circ = 136^\\circ$.`,
      questionTypeBadge: 'Változó kördiagram',
    },
    {
      id: 'diag8-h-5',
      question: `A halmozott oszlopdiagram két bolt (Alfa és Béta) eladott laptopjait és tabletjeit mutatja. Melyik állítás **IGAZ**?`,
      options: [
        'Az Alfa több tabletet adott el, mint a Béta',
        'A Béta eladásainak pontosan 50%-a volt tablet',
        'Az Alfa eladásainak pontosan 40%-a volt tablet',
        'A két bolt együtt 100 laptopot adott el',
      ],
      correctAnswer: 2,
      explanation: `Alfa: $30$ laptop, $50 - 30 = 20$ tablet $\\implies \\dfrac{20}{50} = 40\\%$ tablet! (Béta: $35$ laptop, $60 - 35 = 25$ tablet $\\implies \\frac{25}{60} \\approx 41{,}7\\%$; összes laptop $30+35=65$.)`,
      questionTypeBadge: 'Halmozott oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Eladott eszközök (db)"
          yLabel="Darab (db)"
          categories={['Alfa bolt', 'Béta bolt']}
          series={[
            { name: 'Laptop', color: '#4f46e5', values: [30, 35] },
            { name: 'Tablet', color: '#059669', values: [20, 25] },
          ]}
          mode="stacked"
          yMax={65}
          yStep={10}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'diag8-h-6',
      question: `Egy vonaldiagramon 4 hónap eladásai: Január $80$, Február $100$, Március $120$, Április $150$. Melyik hónapról a következőre volt a **legnagyobb a százalékos növekedés**?`,
      options: [
        'Januárról februárra és márciusról áprilisra egyformán (25%)',
        'Csak márciusról áprilisra (30%)',
        'Februárról márciusra (20%)',
        'Mindhárom lépésben egyforma (25%)',
      ],
      correctAnswer: 0,
      explanation: `Jan→Febr: $+20$ a $80$-hoz képest $= \\frac{20}{80} = 25\\%$. Febr→Márc: $+20$ a $100$-hoz képest $= 20\\%$. Márc→Ápr: $+30$ a $120$-hoz képest $= \\frac{30}{120} = 25\\%$. Tehát Jan→Febr és Márc→Ápr egyaránt $25\\%$!`,
      questionTypeBadge: 'Vonaldiagram + százalék',
    },
    {
      id: 'diag8-h-7',
      question: `Egy csonkított $y$-tengelyű diagramon az A oszlop értéke $210$, a B oszlop értéke $230$. Honnan indul a csonkított $y$-tengely, ha a rajzon a B oszlop pontosan **$5$-ször olyan magas**, mint az A oszlop?`,
      options: ['$190$-ről', '$200$-ról', '$205$-ről', '$208$-ról'],
      correctAnswer: 2,
      explanation: `Legyen a tengely alja $m$. Ekkor $230 - m = 5 \\cdot (210 - m) \\implies 230 - m = 1050 - 5m \\implies 4m = 820 \\implies m = 205$. Ellenőrzés: $210 - 205 = 5$, $230 - 205 = 25$, és $25 = 5 \\cdot 5$. ✓`,
      questionTypeBadge: 'Félrevezető diagram',
    },
    {
      id: 'diag8-h-8',
      question: `Egy kördiagramon 4 kategória szerepel: A ($15\\%$), B ($90^\\circ$), C és D. Tudjuk, hogy C-nek kétszer annyi eleme van, mint D-nek. Hány fokos a **C** körcikk?`,
      options: ['$72^\\circ$', '$108^\\circ$', '$144^\\circ$', '$156^\\circ$'],
      correctAnswer: 2,
      explanation: `A $= 15 \\cdot 3{,}6^\\circ = 54^\\circ$, B $= 90^\\circ$. Együtt $144^\\circ$. Marad C + D $= 360^\\circ - 144^\\circ = 216^\\circ$. Mivel $C = 2D$, $3D = 216^\\circ \\implies D = 72^\\circ$, $C = 144^\\circ$.`,
      questionTypeBadge: 'Kördiagram (egyenlet)',
    },
    {
      id: 'diag8-h-9',
      question: `Egy $300$ fős tábor adatait ábrázoló oszlopdiagramon $4$ oszlop van: $85$, $70$, és két hiányzó (Zöld, Sárga). A kördiagramról tudjuk, hogy a Zöld körcikke $108^\\circ$-os. Mekkora a **Sárga** oszlop értéke?`,
      options: ['$45$', '$55$', '$65$', '$90$'],
      correctAnswer: 1,
      explanation: `A Zöld létszáma a kördiagramból: $\\dfrac{108}{360} \\cdot 300 = 0{,}3 \\cdot 300 = 90$ fő. A Sárga oszlop: $300 - (85 + 70 + 90) = 300 - 245 = 55$ fő.`,
      questionTypeBadge: 'Két diagram összevetése',
    },
    {
      id: 'diag8-h-10',
      question: `Egy iskolai büfé 4 napi eladását oszlopdiagram mutatja (Hétfő $120$, Kedd $150$, Szerda $90$, Csütörtök $180$ db). Ha ugyanezeket az adatokat **kördiagramon** ábrázoljuk, hány fokos lesz a **Szerda** körcikke?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$72^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `Összes eladás: $120 + 150 + 90 + 180 = 540$ db. A szerdai rész: $\\dfrac{90}{540} = \\dfrac{1}{6}$, tehát a középponti szög: $360^\\circ : 6 = 60^\\circ$.`,
      questionTypeBadge: 'Oszlopdiagram → kördiagram',
    },
  ],
  cheatSheets: [
    {
      title: 'Kördiagram aranyszabálya (360° = 100%)',
      items: [
        '1% = 3,6°  |  p% = p · 3,6°  |  α° = (α : 3,6)%',
        'Barátságos értékek: 50% = 180°, 25% = 90°, 20% = 72°, 12,5% = 45°, 10% = 36°, 1/3 = 120°, 1/6 = 60°.',
        'Szögből fő: rész = (α / 360°) · összes. Ha az összes osztója 360-nak, számold ki 1 fő szögét!',
      ],
    },
    {
      title: 'Két kördiagram összevetése',
      items: [
        'Nagyobb szög / százalék NEM jelenti automatikusan, hogy többen vannak!',
        'Különböző összlétszámoknál mindig számold ki mindkét helyen a konkrét darabszámot!',
      ],
    },
    {
      title: 'Félrevezető és csonkított tengelyű diagramok',
      items: [
        'Ha az y-tengely nem 0-ról indul (csonkított), az oszlopok magasságának aránya torzít!',
        'Mindig a tengelyről leolvasott valódi értékekkel számolj, soha ne „ránézésre”!',
      ],
    },
    {
      title: 'Vonal- és halmozott oszlopdiagram',
      items: [
        'Halmozottnál a felső sáv = felső határ − alsó határ.',
        'Vonaldiagramon a legnagyobb növekedés a szomszédos pontok legnagyobb pozitív különbsége (százalékos növekedésnél mindig az előző értékhez viszonyítunk!).',
      ],
    },
  ],
};
