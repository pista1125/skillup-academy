import type { PracticeQuizSet } from '../../../../types';
import { BarChartFigure, PictogramFigure } from '../figures';

/**
 * 11.2 Diagramok olvasása és készítése – gyakorló kvíz a 4. osztályosoknak ('8-osztaly').
 * Csak oszlop- és képdiagram (egyszerű és csoportosított), egész számokkal – nincs kördiagram, nincs százalék!
 */
export const diagramokQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'diag4-e-1',
      question: `Az alábbi képdiagramon $1$ egész alma $= 2\\text{ kg}$ alma. Hány kg almát szedett **Anna**?`,
      options: ['$4\\text{ kg}$', '$6\\text{ kg}$', '$8\\text{ kg}$', '$10\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `Anna sorában $4$ egész alma látható. Mivel $1$ alma $= 2\\text{ kg}$, ezért $4 \\cdot 2 = 8\\text{ kg}$.`,
      questionTypeBadge: 'Képdiagram',
      figure: (
        <PictogramFigure
          title="Almaszüret"
          icon="apple"
          rows={[
            { label: 'Anna', count: 4 },
            { label: 'Bence', count: 3 },
            { label: 'Csaba', count: 5 },
          ]}
          legendText="2 kg alma"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-2',
      question: `Az oszlopdiagram négy osztály könyvtári kölcsönzéseit mutatja. Hány könyvet kölcsönzött a **4.b** osztály?`,
      options: ['$12$', '$14$', '$16$', '$18$'],
      correctAnswer: 2,
      explanation: `A függőleges tengely $4$-esével halad ($0, 4, 8, 12, 16, 20$). A 4.b oszlopa pontosan a $16$-os vonalig ér.`,
      questionTypeBadge: 'Oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Könyvkölcsönzés"
          yLabel="Könyv (db)"
          categories={['4.a', '4.b', '4.c', '4.d']}
          series={[{ name: 'Könyvek', values: [12, 16, 8, 20] }]}
          yMax={20}
          yStep={4}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-3',
      question: `A fenti (könyvtári) oszlopdiagram szerint melyik osztály kölcsönzött a **legkevesebb** könyvet?`,
      options: ['4.a', '4.b', '4.c', '4.d'],
      correctAnswer: 2,
      explanation: `A legalacsonyabb oszlop a **4.c** osztályé ($8$ könyv).`,
      questionTypeBadge: 'Oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Könyvkölcsönzés"
          yLabel="Könyv (db)"
          categories={['4.a', '4.b', '4.c', '4.d']}
          series={[{ name: 'Könyvek', values: [12, 16, 8, 20] }]}
          yMax={20}
          yStep={4}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-4',
      question: `Egy képdiagramon $1$ egész csillag $= 5$ pont. Hány pontot ért el **Lili**, akinek a sorában $6$ egész csillag szerepel?`,
      options: ['$11$', '$25$', '$30$', '$35$'],
      correctAnswer: 2,
      explanation: `$6 \\cdot 5 = 30$ pont.`,
      questionTypeBadge: 'Képdiagram',
    },
    {
      id: 'diag4-e-5',
      question: `Az oszlopdiagram a kedvenc állatokat mutatja a 4.a osztályban. Mennyivel többen választották a **kutyát**, mint a **hörcsögöt**?`,
      options: ['$4$ fővel', '$6$ fővel', '$8$ fővel', '$10$ fővel'],
      correctAnswer: 1,
      explanation: `Kutyát $10$ fő, hörcsögöt $4$ fő választott. A különbség: $10 - 4 = 6$ fő.`,
      questionTypeBadge: 'Oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Kedvenc háziállatok"
          yLabel="Tanulók (fő)"
          categories={['Kutya', 'Macska', 'Nyúl', 'Hörcsög']}
          series={[{ name: 'Tanulók', values: [10, 8, 6, 4] }]}
          yMax={12}
          yStep={2}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-6',
      question: `Egy képdiagramon $1$ egész labda $= 6$ gól. Mennyit ér **egy fél labda**?`,
      options: ['$2$ gól', '$3$ gól', '$4$ gól', '$1$ gól'],
      correctAnswer: 1,
      explanation: `Egy fél ikon mindig az egész ikon értékének a felét jelenti: $6 : 2 = 3$ gól.`,
      questionTypeBadge: 'Képdiagram',
    },
    {
      id: 'diag4-e-7',
      question: `Az alábbi képdiagramon $1$ fa $= 4$ elültetett facsemete. Hány facsemetét ültetett a **Zöld** csapat?`,
      options: ['$10$', '$12$', '$14$', '$16$'],
      correctAnswer: 2,
      explanation: `A Zöld csapat sorában $3$ egész és $1$ fél fa látható: $3 \\cdot 4 + 2 = 14$ facsemete.`,
      questionTypeBadge: 'Képdiagram (fél ikon)',
      figure: (
        <PictogramFigure
          title="Faültetés"
          icon="tree"
          rows={[
            { label: 'Piros', count: 2 },
            { label: 'Zöld', count: 3.5 },
            { label: 'Kék', count: 4 },
          ]}
          legendText="4 facsemete"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-8',
      question: `Egy oszlopdiagram függőleges tengelyén a beosztások: $0, 10, 20, 30, 40$. Mennyi annak az oszlopnak az értéke, amely pontosan a $20$ és a $30$ **félútjáig** ér?`,
      options: ['$22$', '$24$', '$25$', '$28$'],
      correctAnswer: 2,
      explanation: `A $20$ és $30$ közötti rácsköz $10$, ennek a fele $5$, tehát $20 + 5 = 25$.`,
      questionTypeBadge: 'Tengelyskála',
    },
    {
      id: 'diag4-e-9',
      question: `Az alábbi oszlopdiagram szerint hány napos nap volt **összesen** júniusban és júliusban?`,
      options: ['$36$', '$40$', '$42$', '$44$'],
      correctAnswer: 2,
      explanation: `Júniusban $18$, júliusban $24$ napos nap volt: $18 + 24 = 42$.`,
      questionTypeBadge: 'Oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Napos napok száma"
          yLabel="Napok (db)"
          categories={['Május', 'Június', 'Július', 'Aug.']}
          series={[{ name: 'Napos nap', color: '#d97706', values: [15, 18, 24, 21] }]}
          yMax={27}
          yStep={3}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-e-10',
      question: `Egy képdiagramon $1$ könyv $= 5$ elolvasott könyv. Hány egész könyvikont kell rajzolni **Petra** sorába, ha $35$ könyvet olvasott el?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `$35 : 5 = 7$ egész könyvikonra van szükség.`,
      questionTypeBadge: 'Diagram készítése',
    },
  ],
  medium: [
    {
      id: 'diag4-m-1',
      question: `A képdiagramon $1$ egész labda $= 6$ kosár. Mennyivel több kosarat dobott a **Kék** csapat, mint a **Sárga**?`,
      options: ['$3$-mal', '$6$-tal', '$9$-cel', '$12$-vel'],
      correctAnswer: 2,
      explanation: `A Kék csapatnál $4$ labda ($4 \\cdot 6 = 24$), a Sárgánál $2{,}5$ labda ($2 \\cdot 6 + 3 = 15$) van. A különbség: $24 - 15 = 9$ kosár.`,
      questionTypeBadge: 'Képdiagram (fél ikon)',
      figure: (
        <PictogramFigure
          title="Dobott kosarak száma"
          icon="ball"
          rows={[
            { label: 'Kék', count: 4 },
            { label: 'Sárga', count: 2.5 },
            { label: 'Piros', count: 3.5 },
          ]}
          legendText="6 kosár"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-m-2',
      question: `A fenti (kosárdobás) képdiagram alapján hány kosarat dobott a három csapat **összesen**?`,
      options: ['$54$', '$60$', '$63$', '$66$'],
      correctAnswer: 1,
      explanation: `Kék: $24$, Sárga: $15$, Piros: $3 \\cdot 6 + 3 = 21$. Összesen: $24 + 15 + 21 = 60$ kosár. (Vagy ikonokkal: $4 + 2{,}5 + 3{,}5 = 10$ ikon, és $10 \\cdot 6 = 60$.)`,
      questionTypeBadge: 'Képdiagram (fél ikon)',
      figure: (
        <PictogramFigure
          title="Dobott kosarak száma"
          icon="ball"
          rows={[
            { label: 'Kék', count: 4 },
            { label: 'Sárga', count: 2.5 },
            { label: 'Piros', count: 3.5 },
          ]}
          legendText="6 kosár"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-m-3',
      question: `Az oszlopdiagram egy pékség reggeli eladásait mutatja. Összesen **$60$ péksüteményt** adtak el, de a **Kakaós csiga** oszlopa hiányzik! Hány kakaós csigát adtak el?`,
      options: ['$12$', '$14$', '$16$', '$18$'],
      correctAnswer: 2,
      explanation: `Az ismert oszlopok: Kifli $= 20$, Zsemle $= 16$, Pogácsa $= 8$. Összegük $20 + 16 + 8 = 44$. A hiányzó kakaós csiga: $60 - 44 = 16$ db.`,
      questionTypeBadge: 'Hiányzó oszlop',
      figure: (
        <BarChartFigure
          title="Eladott péksütemények (összesen 60 db)"
          yLabel="Darab (db)"
          categories={['Kifli', 'Zsemle', 'Csiga', 'Pogácsa']}
          series={[{ name: 'Eladás', values: [20, 16, null, 8] }]}
          yMax={24}
          yStep={4}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-m-4',
      question: `A csoportosított oszlopdiagram a 4. évfolyam sportköreit mutatja. Melyik sportágra jár **összesen** a legtöbb tanuló?`,
      options: ['Foci', 'Úszás', 'Kosár', 'Egyenlő a foci és az úszás'],
      correctAnswer: 1,
      explanation: `Foci: $16 + 6 = 22$ fő; Úszás: $12 + 14 = 26$ fő; Kosár: $10 + 12 = 22$ fő. A legtöbben az **úszásra** járnak ($26$ fő).`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Sportkörök létszáma"
          yLabel="Tanulók (fő)"
          categories={['Foci', 'Úszás', 'Kosár']}
          series={[
            { name: 'Fiúk', color: '#4f46e5', values: [16, 12, 10] },
            { name: 'Lányok', color: '#e11d48', values: [6, 14, 12] },
          ]}
          mode="grouped"
          yMax={18}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-m-5',
      question: `A fenti (sportkörös) diagram szerint hány **fiúval** több jár focira, mint kosárra?`,
      options: ['$4$-gyel', '$6$-tal', '$8$-cal', '$10$-zel'],
      correctAnswer: 1,
      explanation: `Focira $16$ fiú, kosárra $10$ fiú jár. A különbség: $16 - 10 = 6$ fiú.`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Sportkörök létszáma"
          yLabel="Tanulók (fő)"
          categories={['Foci', 'Úszás', 'Kosár']}
          series={[
            { name: 'Fiúk', color: '#4f46e5', values: [16, 12, 10] },
            { name: 'Lányok', color: '#e11d48', values: [6, 14, 12] },
          ]}
          mode="grouped"
          yMax={18}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-m-6',
      question: `Egy képdiagramon $1$ napocska $= 8$ napsütéses óra. Hány egész és hány fél napocskát kell rajzolni, ha $28$ napsütéses órát szeretnénk ábrázolni?`,
      options: [
        '3 egész és 1 fél',
        '3 egész',
        '4 egész',
        '2 egész és 1 fél',
      ],
      correctAnswer: 0,
      explanation: `$3 \\cdot 8 = 24$, és marad $4$ óra, ami pontosan fél napocska ($8 : 2 = 4$). Tehát $3$ egész és $1$ fél napocska kell.`,
      questionTypeBadge: 'Diagram készítése',
    },
    {
      id: 'diag4-m-7',
      question: `Az alábbi oszlopdiagramon a rácsvonalak $6$-osával haladnak. Hány biciklit adtak el **kedden és szerdán összesen**?`,
      options: ['$24$', '$27$', '$30$', '$33$'],
      correctAnswer: 1,
      explanation: `Kedden az oszlop a $12$ és $18$ felénél áll ($15$), szerdán pontosan $12$. Összesen: $15 + 12 = 27$ bicikli.`,
      questionTypeBadge: 'Tengelyskála',
      figure: (
        <BarChartFigure
          title="Eladott kerékpárok"
          yLabel="Darab (db)"
          categories={['Hétfő', 'Kedd', 'Szerda', 'Csüt.']}
          series={[{ name: 'Bicikli', color: '#059669', values: [9, 15, 12, 21] }]}
          yMax={24}
          yStep={6}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-m-8',
      question: `Egy képdiagram jelmagyarázata elmosódott, de tudjuk, hogy **Peti** $24$ matricát gyűjtött, és az ő sorában $3$ egész csillag van. Hány matricája van **Sárának**, akinek a sorában $4$ egész és $1$ fél csillag látható?`,
      options: ['$32$', '$34$', '$36$', '$40$'],
      correctAnswer: 2,
      explanation: `Ha $3$ csillag $= 24$ matrica, akkor $1$ egész csillag $= 24 : 3 = 8$ matrica, $1$ fél csillag $= 4$ matrica. Sára: $4 \\cdot 8 + 4 = 36$ matrica.`,
      questionTypeBadge: 'Fordított képdiagram',
    },
    {
      id: 'diag4-m-9',
      question: `Egy $30$ fős osztályban szavaztak a kedvenc fagyiról: csoki $11$, vanília $7$, eper $8$, citrom a maradék. Ha oszlopdiagramot rajzolunk, melyik fagyi oszlopa lesz a **legalacsonyabb**?`,
      options: ['Csoki', 'Vanília', 'Eper', 'Citrom'],
      correctAnswer: 3,
      explanation: `A citromra szavazók száma: $30 - (11 + 7 + 8) = 30 - 26 = 4$ fő. Mivel $4 < 7 < 8 < 11$, a **citrom** oszlopa a legalacsonyabb.`,
      questionTypeBadge: 'Táblázat és diagram',
    },
    {
      id: 'diag4-m-10',
      question: `Az alábbi oszlopdiagram négy nap alatt eladott színházjegyeket mutatja. Melyik két nap eladása **egyenlő a csütörtöki eladással**?`,
      options: [
        'Hétfő és kedd',
        'Hétfő és szerda',
        'Kedd és szerda',
        'Egyik pár sem',
      ],
      correctAnswer: 0,
      explanation: `Hétfő $= 15$, Kedd $= 25$, Szerda $= 20$, Csütörtök $= 40$. Mivel $15 + 25 = 40$, a **hétfői és keddi** eladás összege egyenlő a csütörtökivel.`,
      questionTypeBadge: 'Oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Eladott színházjegyek"
          yLabel="Jegyek (db)"
          categories={['Hétfő', 'Kedd', 'Szerda', 'Csüt.']}
          series={[{ name: 'Jegyek', color: '#7c3aed', values: [15, 25, 20, 40] }]}
          yMax={45}
          yStep={5}
          maxWidth={400}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'diag4-h-1',
      question: `Egy képdiagramon $1$ könyv $= 6$ db. A 4.a sorában $4{,}5$ könyv, a 4.b sorában $3$ könyv látható. Hány egész könyvikont kell a 4.c sorába rajzolni, hogy a három osztálynak **összesen $69$ könyve** legyen?`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation: `4.a: $4 \\cdot 6 + 3 = 27$; 4.b: $3 \\cdot 6 = 18$. Együtt: $27 + 18 = 45$ könyv. A 4.c osztályé: $69 - 45 = 24$ könyv, ami $24 : 6 = 4$ egész ikon.`,
      questionTypeBadge: 'Képdiagram',
    },
    {
      id: 'diag4-h-2',
      question: `A táborban $50$ gyerek négy csapatba oszlott. A diagramon a Sas ($16$) és a Róka ($12$) oszlopa látszik, a Medve és a Farkas hiányzik. A Medve csapatban **$4$-gyel többen** vannak, mint a Farkas csapatban. Hányan vannak a **Medve** csapatban?`,
      options: ['$9$', '$11$', '$13$', '$15$'],
      correctAnswer: 2,
      explanation: `Maradék: $50 - (16 + 12) = 22$ gyerek. Ha elvesszük a $4$ fős többletet: $22 - 4 = 18$, ennek fele $9$ (Farkas). A Medve csapat: $9 + 4 = 13$ gyerek. Ellenőrzés: $16 + 12 + 13 + 9 = 50$. ✓`,
      questionTypeBadge: 'Hiányzó oszlopok',
      figure: (
        <BarChartFigure
          title="Tábori csapatok (összesen 50 fő)"
          yLabel="Létszám (fő)"
          categories={['Sas', 'Róka', 'Medve', 'Farkas']}
          series={[{ name: 'Létszám', values: [16, 12, null, null] }]}
          yMax={20}
          yStep={4}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-h-3',
      question: `A csoportosított oszlopdiagramon a 4.a és 4.b osztályban gyűjtött papírt látjuk (kg-ban). Hány kg-mal gyűjtött **összesen többet** a 4.b, mint a 4.a a két hónap alatt?`,
      options: ['$10\\text{ kg}$-mal', '$15\\text{ kg}$-mal', '$20\\text{ kg}$-mal', '$25\\text{ kg}$-mal'],
      correctAnswer: 1,
      explanation: `4.a összesen: $35 + 40 = 75\\text{ kg}$. 4.b összesen: $45 + 45 = 90\\text{ kg}$. A különbség: $90 - 75 = 15\\text{ kg}$.`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Papírgyűjtés (kg)"
          yLabel="Tömeg (kg)"
          categories={['Október', 'Március']}
          series={[
            { name: '4.a', color: '#4f46e5', values: [35, 40] },
            { name: '4.b', color: '#059669', values: [45, 45] },
          ]}
          mode="grouped"
          yMax={50}
          yStep={10}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'diag4-h-4',
      question: `Egy képdiagram jelmagyarázata hiányzik, de tudjuk, hogy a **Piros** és a **Kék** csapat együtt **$56$ pontot** szerzett. Hány pontot szerzett a **Zöld** csapat?`,
      options: ['$24$', '$28$', '$32$', '$36$'],
      correctAnswer: 1,
      explanation: `A Pirosnál $4$, a Kéknél $3$ csillag van, együtt $7$ csillag $= 56$ pont $\\implies 1$ csillag $= 56 : 7 = 8$ pont ($1$ fél csillag $= 4$ pont). A Zöld csapatnál $3{,}5$ csillag van: $3 \\cdot 8 + 4 = 28$ pont.`,
      questionTypeBadge: 'Fordított képdiagram',
      figure: (
        <PictogramFigure
          title="Verseny pontszámai"
          icon="star"
          rows={[
            { label: 'Piros', count: 4 },
            { label: 'Kék', count: 3 },
            { label: 'Zöld', count: 3.5 },
          ]}
          legendText="? pont"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'diag4-h-5',
      question: `Egy oszlopdiagramon $4$ nap bevétele látható: Hétfő $18$, Kedd $24$, Szerda $30$, Csütörtök $12$ (ezer Ft). Ha pénteken annyit keresnek, hogy a **pénteki oszlop pontosan feleakkora** legyen, mint a hétfői és keddi együtt, mennyi lesz az $5$ nap összbevétele?`,
      options: ['$96$ ezer Ft', '$102$ ezer Ft', '$105$ ezer Ft', '$108$ ezer Ft'],
      correctAnswer: 2,
      explanation: `Hétfő + Kedd $= 18 + 24 = 42$ ezer Ft, ennek a fele a pénteki bevétel: $42 : 2 = 21$ ezer Ft. Az $5$ nap összesen: $18 + 24 + 30 + 12 + 21 = 105$ ezer Ft.`,
      questionTypeBadge: 'Összetett oszlopdiagram',
    },
    {
      id: 'diag4-h-6',
      question: `Az alábbi oszlopdiagramon a 4.c osztályba járó gyerekek születési évszakait látjuk, de a **Tél** oszlopa hiányzik. Tudjuk, hogy **nyáron kétszer annyian** születtek, mint télen. Hány tanuló jár a 4.c osztályba összesen?`,
      options: ['$24$', '$26$', '$28$', '$30$'],
      correctAnswer: 2,
      explanation: `Tavasz $= 7$, Nyár $= 10$, Ősz $= 6$. Mivel nyáron ($10$) kétszer annyian születtek, mint télen, ezért Tél $= 10 : 2 = 5$ fő. Összesen: $7 + 10 + 6 + 5 = 28$ fő.`,
      questionTypeBadge: 'Hiányzó oszlop',
      figure: (
        <BarChartFigure
          title="Születési évszakok a 4.c-ben"
          yLabel="Tanulók (fő)"
          categories={['Tavasz', 'Nyár', 'Ősz', 'Tél']}
          series={[{ name: 'Tanulók', values: [7, 10, 6, null] }]}
          yMax={12}
          yStep={2}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'diag4-h-7',
      question: `Egy képdiagramon $1$ alma $= 4\\text{ kg}$. Az 1. ládában $5$ egész alma, a 2. ládában $2{,}5$ alma van. Hány kg almát kell áttenni az 1. ládából a 2. ládába, hogy **egyforma sok** legyen bennük?`,
      options: ['$4\\text{ kg}$-ot', '$5\\text{ kg}$-ot', '$6\\text{ kg}$-ot', '$10\\text{ kg}$-ot'],
      correctAnswer: 1,
      explanation: `1. láda: $5 \\cdot 4 = 20\\text{ kg}$; 2. láda: $2 \\cdot 4 + 2 = 10\\text{ kg}$. Különbségük $10\\text{ kg}$, ennek a felét ($5\\text{ kg}$-ot) kell áttenni, hogy mindkettőben $15\\text{ kg}$ legyen.`,
      questionTypeBadge: 'Képdiagram',
    },
    {
      id: 'diag4-h-8',
      question: `Egy oszlopdiagramon $5$ oszlop van: $12, 18, 15, 9$ és egy ismeretlen. Ha az ismeretlen oszlop $3$-mal magasabb a legkisebb ismert oszlopnál, mennyi az összes oszlop összege?`,
      options: ['$63$', '$66$', '$69$', '$72$'],
      correctAnswer: 1,
      explanation: `A legkisebb ismert oszlop $9$, így az ötödik oszlop $9 + 3 = 12$. Az összeg: $12 + 18 + 15 + 9 + 12 = 66$.`,
      questionTypeBadge: 'Oszlopdiagram',
    },
    {
      id: 'diag4-h-9',
      question: `A csoportosított oszlopdiagramon a könyvtár hétfői és keddi látogatói láthatók (alsósok és felsősök). Hányszor annyi **alsós** járt a könyvtárban a két nap alatt, mint **felsős** hétfőn?`,
      options: ['$2$-szer', '$3$-szor', '$4$-szer', '$5$-ször'],
      correctAnswer: 2,
      explanation: `Alsósok a két nap alatt: $16 + 20 = 36$ fő. Felsősök hétfőn: $9$ fő. $36 : 9 = 4$-szer annyi.`,
      questionTypeBadge: 'Csoportosított oszlopdiagram',
      figure: (
        <BarChartFigure
          title="Könyvtári látogatók"
          yLabel="Látogatók (fő)"
          categories={['Hétfő', 'Kedd']}
          series={[
            { name: 'Alsósok', color: '#4f46e5', values: [16, 20] },
            { name: 'Felsősök', color: '#d97706', values: [9, 15] },
          ]}
          mode="grouped"
          yMax={24}
          yStep={4}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'diag4-h-10',
      question: `Egy piktogramon eredetileg $1$ fa $= 4$ facsemete volt, és a 4.a sorában $6$ egész fa szerepelt. Ha átrajzoljuk a diagramot úgy, hogy $1$ fa $= 8$ facsemete legyen, hány egész fát kell a 4.a sorába rajzolni?`,
      options: ['$2$', '$3$', '$4$', '$12$'],
      correctAnswer: 1,
      explanation: `A 4.a összesen $6 \\cdot 4 = 24$ facsemetét ültetett. Az új skálával ($1$ fa $= 8$ db): $24 : 8 = 3$ egész fa kell.`,
      questionTypeBadge: 'Skálaváltás',
    },
  ],
  cheatSheets: [
    {
      title: 'Képdiagram (piktogram) szabályai',
      items: [
        'Mindig a JELMAGYARÁZATOT nézd meg először: 1 egész ikon hány darabot ér!',
        '1 fél ikon = az egész ikon értékének pontosan a fele.',
        'Különbségnél számolhatsz ikonokkal is, de a végén ne felejts el szorozni az egységgel!',
      ],
    },
    {
      title: 'Oszlopdiagram leolvasása',
      items: [
        'Nézd meg a függőleges tengely beosztását: mennyivel nő egy rácsköz?',
        'Ha az oszlop teteje két rácsvonal felénél van, add hozzá a rácsköz felét az alsó vonalhoz.',
        'Csoportosított oszlopdiagramnál a jelmagyarázat színei mutatják, melyik oszlop kihez tartozik.',
      ],
    },
    {
      title: 'Hiányzó oszlop pótlása',
      items: [
        'Add össze az összes ismert oszlop értékét.',
        'Vond ki az „összesen” számból – ez lesz a hiányzó oszlop!',
        'Két hiányzó oszlopnál (pl. „4-gyel több”): vedd el a többletet a maradékból, felezd meg, majd add vissza a nagyobbnak.',
      ],
    },
  ],
};
