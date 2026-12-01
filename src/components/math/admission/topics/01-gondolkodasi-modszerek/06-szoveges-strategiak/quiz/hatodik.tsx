import type { PracticeQuizSet } from '../../../../types';
import { BackwardChain, LogicGrid, TapeDiagram, TrialTable, grid } from '../figures';

/**
 * 1.6 Szöveges feladatok stratégiái – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Szint: visszafelé következtetés (törtrésszel is, a maradékból), szakaszos ábra (több/kevesebb, -szor annyi,
 * különbség), szalag törtrészekkel („a maradék harmada”), próbálgatás ugrással, logikai táblázat rejtett kizárással.
 * Egyenlet nélkül.
 */
export const szovegesQuizHatodik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'szv6-e-1',
      question: `Gondoltam egy számra. Hozzáadtam 6-ot, az összeget elosztottam 5-tel, és 4-et kaptam. Melyik számra gondoltam?`,
      options: ['14', '26', '2', '20'],
      correctAnswer: 0,
      explanation: `Hátulról, fordított műveletekkel: $4 \\cdot 5 = 20$, majd $20 - 6 = 14$. Ellenőrzés: $(14 + 6) : 5 = 4$. A 20 csak a közbülső szám.`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '', '4']} ops={['+ 6', ': 5']} />,
    },
    {
      id: 'szv6-e-2',
      question: `Tamásnak háromszor annyi bélyege van, mint Vincének. Együtt 48 bélyegük van. Hány bélyege van **Vincének**?`,
      options: ['16', '12', '36', '24'],
      correctAnswer: 1,
      explanation: `Vince 1 egység, Tamás 3 egység, együtt 4 egység: $48 : 4 = 12$. Tamásnak 36 bélyege van. A 16 akkor jön ki, ha csak 3 részre osztasz.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          rows={[
            { label: 'Vince', segs: [{ w: 1, text: '?' }] },
            { label: 'Tamás', segs: [{ w: 1 }, { w: 1 }, { w: 1 }] },
          ]}
          total="együtt 48"
        />
      ),
    },
    {
      id: 'szv6-e-3',
      question: `Réka elköltötte a pénze negyedét. A pénzének hányad része maradt meg?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{3}{4}$', '$\\frac{2}{4}$'],
      correctAnswer: 2,
      explanation: `Az egész 4 negyed; egy negyedet elköltött, tehát $\\frac{3}{4}$ része maradt. Visszafelé számolásnál mindig ebből, a maradékból indulunk.`,
      questionTypeBadge: 'Maradék',
    },
    {
      id: 'szv6-e-4',
      question: `A piros toll 120 Ft-tal drágább, mint a kék. A piros toll 380 Ft-ba kerül. Mennyibe kerül a kék?`,
      options: ['500 Ft', '240 Ft', '380 Ft', '260 Ft'],
      correctAnswer: 3,
      explanation: `A piros a drágább, tehát a kék a kisebb szám: $380 - 120 = 260$ Ft. A „drágább” szó miatt sokan összeadnak (500 Ft).`,
      questionTypeBadge: 'Kulcsszó-csapda',
    },
    {
      id: 'szv6-e-5',
      question: `Egy logikai feladatban ez áll: „**A kutyás** idősebb Rékánál.” Mit írhatsz be biztosan a táblázatba?`,
      options: ['Réka a kutyás', 'Réka nem a kutyás', 'Réka a legfiatalabb', 'Réka a macskás'],
      correctAnswer: 1,
      explanation: `A mondat két különböző emberről szól (senki sem idősebb önmagánál), ezért Réka nem lehet a kutyás: ez egy **rejtett kizárás**, ✗ kerül a Réka–kutya mezőbe. A többi nem következik a mondatból.`,
      questionTypeBadge: 'Rejtett kizárás',
    },
    {
      id: 'szv6-e-6',
      question: `„Gondoltam egy számra, megszoroztam 4-gyel, elvettem belőle 7-et, és 53-at kaptam.” Melyik stratégia a legalkalmasabb?`,
      options: ['visszafelé következtetés', 'logikai táblázat', 'szalag törtrészekkel', 'fejek és lábak'],
      correctAnswer: 0,
      explanation: `A végeredmény (53) ismert, a kezdőszám a kérdés: ez a visszafelé következtetés tipikus esete. ($53 + 7 = 60$, $60 : 4 = 15$.)`,
      questionTypeBadge: 'Stratégiaválasztás',
    },
    {
      id: 'szv6-e-7',
      question: `Egy 240 oldalas könyvből Zsuzsi az első napon az egész könyv harmadát olvasta el. Hány oldal van még hátra?`,
      options: ['80', '120', '180', '160'],
      correctAnswer: 3,
      explanation: `A könyv harmada $240 : 3 = 80$ oldal, ezt elolvasta, hátra van $240 - 80 = 160$ oldal (a könyv $\\frac{2}{3}$ része). A 80 az elolvasott rész.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'szv6-e-8',
      question: `Két szám összege 30, a nagyobbik 6-tal nagyobb a kisebbiknél. Mennyi a **kisebbik** szám?`,
      options: ['18', '15', '12', '24'],
      correctAnswer: 2,
      explanation: `A többletet levágva két egyforma szakasz marad: $30 - 6 = 24$, $24 : 2 = 12$. A nagyobbik 18. Ellenőrzés: $12 + 18 = 30$.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          unit={100}
          labelWidth={80}
          rows={[
            { label: 'kisebbik', segs: [{ w: 1, text: '?' }] },
            { label: 'nagyobbik', segs: [{ w: 1 }, { w: 0.45, text: '6', tone: 'extra' }] },
          ]}
          total="összeg 30"
        />
      ),
    },
    {
      id: 'szv6-e-9',
      question: `Három gyerek, három különböző állat. Soma sorába a macskához ✓ került. Ennek alapján **hány ✗-et** írhatsz be a táblázatba?`,
      options: ['4', '2', '3', '6'],
      correctAnswer: 0,
      explanation: `A ✓ után Soma sorának többi 2 mezőjébe és a macska oszlopának többi 2 mezőjébe is ✗ kerül: összesen 4. Aki csak a sort tölti ki, 2-t kap.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: <LogicGrid rowLabels={['Réka', 'Soma', 'Teó']} colLabels={['kutya', 'macska', 'hal']} cells={grid('...', '.v.', '...')} />,
    },
    {
      id: 'szv6-e-10',
      question: `Ervin elköltötte a pénze felét, és 650 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['325 Ft', '1300 Ft', '1950 Ft', '650 Ft'],
      correctAnswer: 1,
      explanation: `A fele elment, tehát a maradék 650 Ft is a pénze fele. Az egész $650 \\cdot 2 = 1300$ Ft. A 325 Ft akkor jön ki, ha visszafelé is felezel.`,
      questionTypeBadge: 'Visszafelé',
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'szv6-m-1',
      question: `Dani elköltötte a pénze harmadát, és 840 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['2520 Ft', '1260 Ft', '1680 Ft', '420 Ft'],
      correctAnswer: 1,
      explanation: `A harmad után $\\frac{2}{3}$ rész maradt: ez 840 Ft. Egy harmad $840 : 2 = 420$ Ft, az egész $3 \\cdot 420 = 1260$ Ft. A 2520 Ft akkor jön ki, ha a 840-et tekinted egy harmadnak.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv6-m-2',
      question: `Egy túrán az első órában az út negyedét, a második órában a **maradék** harmadát tették meg. A teljes út hányad része van még hátra?`,
      options: ['$\\frac{5}{12}$', '$\\frac{1}{4}$', '$\\frac{7}{12}$', '$\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `A negyed után 3 egység marad, ennek harmada 1 egység. Hátra van $4 - 1 - 1 = 2$ egység, vagyis $\\frac{2}{4} = \\frac{1}{2}$. Az $\\frac{5}{12}$ akkor jön ki, ha a harmadot az egész útra érted.`,
      questionTypeBadge: 'Szalag törtrésszel',
      figure: (
        <TapeDiagram
          unit={80}
          labelWidth={44}
          rows={[
            {
              label: 'út',
              segs: [{ w: 1, text: '1. óra', tone: 'used' }, { w: 1 }, { w: 1 }, { w: 1 }],
            },
          ]}
          braces={[
            { row: 0, from: 0, to: 1, text: 'negyede', side: 'top' },
            { row: 0, from: 1, to: 4, text: 'maradék', side: 'top' },
          ]}
        />
      ),
    },
    {
      id: 'szv6-m-3',
      question: `Egy dobozban pókok (8 lábúak) és bogarak (6 lábúak) vannak: összesen 7 állat és 48 láb. Hány **pók** van a dobozban?`,
      options: ['4', '3', '6', '8'],
      correctAnswer: 1,
      explanation: `Csupa bogárral $7 \\cdot 6 = 42$ láb lenne, hiányzik 6. Egy bogár → pók csere 2 lábat ad: $6 : 2 = 3$ pók (és 4 bogár). Ellenőrzés: $3 \\cdot 8 + 4 \\cdot 6 = 48$.`,
      questionTypeBadge: 'Fejek és lábak',
      figure: (
        <TrialTable
          headers={['bogár', 'pók', 'állat', 'lábak']}
          rows={[
            ['7', '0', '7', '42'],
            ['6', '1', '7', '44'],
            ['?', '?', '7', '48'],
          ]}
        />
      ),
    },
    {
      id: 'szv6-m-4',
      question: `Egy szám ötszöröse 36-tal nagyobb, mint maga a szám. Melyik ez a szám?`,
      options: ['36', '7,2', '12', '9'],
      correctAnswer: 3,
      explanation: `Az ötszörös 5 egység, a szám 1 egység, a különbség 4 egység $= 36$, tehát egy egység $36 : 4 = 9$. Ellenőrzés: $45 - 9 = 36$. A 7,2 akkor jön ki, ha 5 egységgel osztasz.`,
      questionTypeBadge: 'Különbség',
      figure: (
        <TapeDiagram
          unit={56}
          labelWidth={82}
          rows={[
            { label: 'szám', segs: [{ w: 1, text: '?' }] },
            { label: 'ötszöröse', segs: [{ w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }, { w: 1 }] },
          ]}
          braces={[{ row: 1, from: 1, to: 5, text: '36' }]}
        />
      ),
    },
    {
      id: 'szv6-m-5',
      question: `Petra, Rozi, Szandra és Tímea négy különböző hangszeren játszik: hegedű, zongora, fuvola, gitár. A hegedűs fiatalabb Petránál is és Tímeánál is. Szandra nem hegedül. Petra nem zongorázik és nem gitározik. Tímea nem zongorázik. **Ki zongorázik?**`,
      options: ['Petra', 'Rozi', 'Szandra', 'Tímea'],
      correctAnswer: 2,
      explanation: `Rejtett kizárás: a hegedűs nem Petra és nem Tímea, Szandra sem, tehát Rozi. Petrának a fuvola marad, Tímeának a gitár (zongora, hegedű, fuvola kizárva), így Szandra zongorázik.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Petra', 'Rozi', 'Szandra', 'Tímea']}
          colLabels={['hegedű', 'zongora', 'fuvola', 'gitár']}
          cells={grid('....', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv6-m-6',
      question: `Egy tesztben 20 kérdés volt. Jó válaszért 5 pont jár, rossz válaszért 2 pontot levonnak. Mira minden kérdésre válaszolt, és 65 pontot ért el. Hány kérdésre válaszolt **jól**?`,
      options: ['5', '13', '15', '17'],
      correctAnswer: 2,
      explanation: `Csupa jó válasszal 100 pont lenne. Egy jó → rossz csere $5 + 2 = 7$ pontot visz el. Hiányzik 35 pont: $35 : 7 = 5$ rossz, tehát 15 jó. Ellenőrzés: $15 \\cdot 5 - 5 \\cdot 2 = 65$. Az 5 a rossz válaszok száma.`,
      questionTypeBadge: 'Ugrás a jó sorhoz',
    },
    {
      id: 'szv6-m-7',
      question: `Egy szám kétharmadához hozzáadtam 5-öt, és 21-et kaptam. Melyik ez a szám?`,
      options: ['24', '39', '16', '32'],
      correctAnswer: 0,
      explanation: `Visszafelé: $21 - 5 = 16$, ez a szám $\\frac{2}{3}$ része. Egy harmad $16 : 2 = 8$, az egész $3 \\cdot 8 = 24$. Ellenőrzés: 24 kétharmada 16, $16 + 5 = 21$. A 16 csak a kétharmad.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv6-m-8',
      question: `Ági, Bea és Cili együtt 60 gesztenyét gyűjtött. Bea kétszer annyit, Cili háromszor annyit gyűjtött, mint Ági. Hány gesztenyét gyűjtött **Cili**?`,
      options: ['20', '10', '36', '30'],
      correctAnswer: 3,
      explanation: `Ági 1, Bea 2, Cili 3 egység, összesen 6 egység: $60 : 6 = 10$. Cili $3 \\cdot 10 = 30$ gesztenyét gyűjtött. Ellenőrzés: $10 + 20 + 30 = 60$.`,
      questionTypeBadge: '-szor annyi',
    },
    {
      id: 'szv6-m-9',
      question: `Anya 28 évvel idősebb Gézánál, és most éppen háromszor annyi idős, mint Géza. Hány éves **anya**?`,
      options: ['14', '42', '56', '36'],
      correctAnswer: 1,
      explanation: `Géza 1 egység, anya 3 egység; a különbség 2 egység $= 28$ év, így Géza 14, anya 42 éves. Ellenőrzés: $42 - 14 = 28$ és $42 = 3 \\cdot 14$. A 14 Géza kora.`,
      questionTypeBadge: 'Életkor',
    },
    {
      id: 'szv6-m-10',
      question: `Egy kétjegyű szám osztható 7-tel, a jegyeinek összege 10, és a szám páratlan. Melyik ez a szám?`,
      options: ['91', '28', '73', '19'],
      correctAnswer: 0,
      explanation: `A 7 kétjegyű többszörösei közül csak a 28 és a 91 jegyösszege 10. Ebből páratlan a 91. A 73 és a 19 jegyösszege is 10, de nem oszthatók 7-tel.`,
      questionTypeBadge: 'Több feltétel',
    },
  ],
  // ── Nehéz: felvételi szint (6. osztály) ────────────────────
  hard: [
    {
      id: 'szv6-h-1',
      question: `Kristóf a pénze negyedét könyvre költötte, a **maradék** harmadát moziba vitte, és így 1800 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['4320 Ft', '2700 Ft', '3600 Ft', '7200 Ft'],
      correctAnswer: 2,
      explanation: `A pénz 4 egység: 1 a könyv, a maradék 3 egység harmada (1 egység) a mozi, marad 2 egység $= 1800$ Ft. Egy egység 900 Ft, az egész $4 \\cdot 900 = 3600$ Ft. A 4320 Ft akkor jön ki, ha a harmadot az egész pénzre érted.`,
      questionTypeBadge: 'Szalag törtrésszel',
    },
    {
      id: 'szv6-h-2',
      question: `Az első vevő elvitte a tojások felét és még 1 tojást. A második vevő a megmaradt tojások felét és még 1 tojást vitte el. Így 5 tojás maradt. Hány tojás volt eredetileg?`,
      options: ['22', '24', '12', '26'],
      correctAnswer: 3,
      explanation: `Visszafelé, minden lépésnél előbb $+1$, aztán $\\cdot 2$: $(5 + 1) \\cdot 2 = 12$, majd $(12 + 1) \\cdot 2 = 26$. Ellenőrzés: 26 fele 13, és még 1: 14 ment el, maradt 12; 12 fele 6, és még 1: 7 ment el, maradt 5. A 22 a rossz sorrend eredménye.`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '', '', '', '5']} ops={[': 2', '− 1', ': 2', '− 1']} />,
    },
    {
      id: 'szv6-h-3',
      question: `Egy kerékpártúrán az első napon a táv harmadát, a második napon a **maradék** $\\frac{3}{5}$ részét tették meg, a harmadik napon pedig a hátralévő 24 km-t. Milyen hosszú volt a túra?`,
      options: ['60 km', '72 km', '120 km', '90 km'],
      correctAnswer: 3,
      explanation: `Az első nap után $\\frac{2}{3}$ maradt; ennek $\\frac{2}{5}$ része maradt a harmadik napra: $\\frac{2}{5} \\cdot \\frac{2}{3} = \\frac{4}{15}$ rész $= 24$ km. Egy tizenötöd 6 km, a teljes táv 90 km. Ellenőrzés: 30 km, aztán 60-ból 36 km, marad 24 km.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv6-h-4',
      question: `Egy perselyben csak 50 és 20 forintos érmék vannak: összesen 24 darab, 780 Ft értékben. Hány **20 forintos** van a perselyben?`,
      options: ['10', '14', '12', '16'],
      correctAnswer: 1,
      explanation: `Csupa 20-assal $24 \\cdot 20 = 480$ Ft lenne, hiányzik 300 Ft. Egy 20-as → 50-es csere 30 Ft-ot ad: $300 : 30 = 10$ db 50-es, tehát $24 - 10 = 14$ db 20-as. Ellenőrzés: $500 + 280 = 780$. A 10 az 50-esek száma.`,
      questionTypeBadge: 'Ugrás a jó sorhoz',
      figure: (
        <TrialTable
          headers={['50-es', '20-as', 'érmék', 'érték (Ft)']}
          rows={[
            ['0', '24', '24', '480'],
            ['1', '23', '24', '510'],
            ['?', '?', '24', '780'],
          ]}
        />
      ),
    },
    {
      id: 'szv6-h-5',
      question: `Bálint kétszer annyi pénzt gyűjtött, mint Csenge. Ha Bálint adna Csengének 600 Ft-ot, egyforma lenne a pénzük. Mennyi pénzt gyűjtött **Bálint**?`,
      options: ['1200 Ft', '2400 Ft', '1800 Ft', '600 Ft'],
      correctAnswer: 1,
      explanation: `A különbség 1 egység. Ha Bálint 600 Ft-ot ad, a különbség $2 \\cdot 600 = 1200$ Ft-tal csökken, és eltűnik: 1 egység $= 1200$ Ft. Csenge 1200 Ft, Bálint 2400 Ft. Ellenőrzés: $2400 - 600 = 1200 + 600 = 1800$.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          unit={90}
          labelWidth={64}
          rows={[
            { label: 'Csenge', segs: [{ w: 1, text: '?' }] },
            { label: 'Bálint', segs: [{ w: 1 }, { w: 1, tone: 'extra' }] },
          ]}
        />
      ),
    },
    {
      id: 'szv6-h-6',
      question: `Ábel, Bori, Csongor és Dorka egy négyemeletes ház négy különböző emeletén lakik. Ábel lakik a legmagasabban. Dorka a 2. emeleten lakik. Bori magasabban lakik, mint Csongor. **Hányadik emeleten lakik Bori?**`,
      options: ['1.', '2.', '4.', '3.'],
      correctAnswer: 3,
      explanation: `Ábel a 4., Dorka a 2. emeleten lakik, így Borinak és Csongornak az 1. és a 3. marad. Bori lakik magasabban, tehát Bori a 3., Csongor az 1. emeleten.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Ábel', 'Bori', 'Csongor', 'Dorka']}
          colLabels={['1. em.', '2. em.', '3. em.', '4. em.']}
          cells={grid('....', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv6-h-7',
      question: `Anya most 36, a lánya 8 éves. Hány év múlva lesz anya éppen háromszor annyi idős, mint a lánya?`,
      options: ['6', '4', '12', '14'],
      correctAnswer: 0,
      explanation: `A korkülönbség mindig 28 év. Amikor anya háromszor annyi idős, a különbség 2 egység $= 28$, a lánya 14 éves. Ez $14 - 8 = 6$ év múlva lesz (anya akkor 42). A 14 a lány akkori kora.`,
      questionTypeBadge: 'Életkor',
    },
    {
      id: 'szv6-h-8',
      question: `Egy osztály tanulóinak $\\frac{3}{7}$ része fiú. A lányok 8-cal többen vannak, mint a fiúk. Hányan járnak az osztályba?`,
      options: ['24', '32', '56', '40'],
      correctAnswer: 2,
      explanation: `Az osztály 7 egység: 3 fiú, 4 lány. A különbség 1 egység $= 8$ tanuló, így az osztály $7 \\cdot 8 = 56$ fős (24 fiú, 32 lány). A 24 és a 32 csak a fiúk, illetve a lányok száma.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'szv6-h-9',
      question: `Gondoltam egy számra. Elvettem belőle a harmadát, a maradékhoz hozzáadtam 8-at, és 30-at kaptam. Melyik számra gondoltam?`,
      options: ['33', '44', '57', '22'],
      correctAnswer: 0,
      explanation: `Visszafelé: $30 - 8 = 22$. Ez a maradék, vagyis a szám $\\frac{2}{3}$ része, egy harmad 11, a szám 33. Ellenőrzés: $33 - 11 = 22$, $22 + 8 = 30$. A 44 akkor jön ki, ha a 22-t a szám felének veszed.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv6-h-10',
      question: `Egy téglalap kerülete 34 cm, a területe 60 cm². Milyen hosszú a téglalap **hosszabb** oldala?`,
      options: ['15 cm', '12 cm', '10 cm', '17 cm'],
      correctAnswer: 1,
      explanation: `A két szomszédos oldal összege a kerület fele, 17 cm, a szorzatuk 60. Próbálgatva: $2 \\cdot 15 = 30$, $3 \\cdot 14 = 42$, $4 \\cdot 13 = 52$, $5 \\cdot 12 = 60$. Az oldalak 5 cm és 12 cm. A 17 cm a két oldal összege.`,
      questionTypeBadge: 'Próbálgatás',
    },
  ],
  cheatSheets: [
    {
      title: 'Visszafelé következtetés',
      items: [
        'A végeredményből indulj, fordított műveletekkel: + ↔ −, · ↔ :',
        'A sorrend is megfordul: az utolsó lépés jön először.',
        '„Elköltötte a harmadát” → a maradék a 2/3 rész; ebből: egy rész, majd az egész.',
        '„A felét és még 2-t” visszafelé: előbb + 2, aztán · 2.',
      ],
    },
    {
      title: 'Szakaszos ábra',
      items: [
        'Együtt − többlet = egyforma szakaszok.',
        '„Háromszor annyi” és „egyszer annyi” különbsége 2 egység.',
        'Életkornál a különbség sosem változik.',
        'Ha valaki ad a másiknak x-et, a különbség 2 · x-szel csökken.',
      ],
    },
    {
      title: 'Törtrészek a szalagon',
      items: [
        'Minek a része? „A maradék fele” nem az egész fele!',
        'Az első tört nevezője: ennyi részre vágd a szalagot.',
        'Ha a maradék nem osztható, finomítsd az egységeket.',
      ],
    },
    {
      title: 'Táblázatok',
      items: [
        'Kétféle dolog, két összeg: indulj „csupa egyformával”.',
        'Cserék száma = ami hiányzik : egy csere hatása.',
        'Logikai táblázat: ✓ után a sor és az oszlop többi mezője ✗.',
        'Rejtett kizárás: „a kutyás idősebb Rékánál” → Réka nem a kutyás.',
      ],
    },
  ],
};
