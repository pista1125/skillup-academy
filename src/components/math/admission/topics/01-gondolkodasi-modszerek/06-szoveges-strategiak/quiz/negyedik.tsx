import type { PracticeQuizSet } from '../../../../types';
import { BackwardChain, LogicGrid, TapeDiagram, TrialTable, grid } from '../figures';

/**
 * 1.6 Szöveges feladatok stratégiái – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Szint: a négy lépés, visszafelé következtetés (+, −, ·, :), szakaszos ábra (több/kevesebb, -szor annyi, együtt),
 * rendszeres próbálgatás táblázatban (fejek és lábak), logikai táblázat kizárással, ellenőrzés a szöveg alapján.
 * Törtrészes szalag és egyenlet nélkül.
 */
export const szovegesQuizNegyedik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'szv4-e-1',
      question: `Gondoltam egy számra. Hozzáadtam 8-at, és 20-at kaptam. Melyik számra gondoltam?`,
      options: ['28', '12', '20', '8'],
      correctAnswer: 1,
      explanation: `Visszafelé a fordított művelettel: a $+8$ helyett $-8$, tehát $20 - 8 = 12$. Ellenőrzés: $12 + 8 = 20$. A 28 akkor jön ki, ha visszafelé is hozzáadsz.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'szv4-e-2',
      question: `Gondoltam egy számra. Megszoroztam 3-mal, és 27-et kaptam. Melyik számra gondoltam?`,
      options: ['81', '24', '9', '30'],
      correctAnswer: 2,
      explanation: `A szorzás fordítottja az osztás: $27 : 3 = 9$. Ellenőrzés: $9 \\cdot 3 = 27$.`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '27']} ops={['· 3']} />,
    },
    {
      id: 'szv4-e-3',
      question: `Kata 5 évvel idősebb Dorkánál. Kata 14 éves. Hány éves Dorka?`,
      options: ['19', '14', '5', '9'],
      correctAnswer: 3,
      explanation: `Kata az idősebb, tehát Dorka a kisebb szám: $14 - 5 = 9$. Az „idősebb” szó miatt sokan összeadnak (19), pedig nem a szó dönti el a műveletet, hanem az, hogy ki a több.`,
      questionTypeBadge: 'Kulcsszó-csapda',
    },
    {
      id: 'szv4-e-4',
      question: `Bencének 4 golyóval több van, mint Ádámnak. Ádámnak 11 golyója van. Hány golyója van Bencének?`,
      options: ['15', '7', '11', '44'],
      correctAnswer: 0,
      explanation: `Bence a több, ezért Ádám számához hozzáadjuk a többletet: $11 + 4 = 15$.`,
      questionTypeBadge: 'Több, kevesebb',
    },
    {
      id: 'szv4-e-5',
      question: `Zolinak kétszer annyi cukorkája van, mint Julinak. Együtt 18 cukorkájuk van. Az ábrán a szakaszok egyformák. Hány cukorkát ér **egy** szakasz?`,
      options: ['9', '6', '12', '3'],
      correctAnswer: 1,
      explanation: `Az ábrán összesen 3 egyforma szakasz van (Julié 1, Zolié 2), ezek együtt 18-at érnek: $18 : 3 = 6$. A 9 akkor jön ki, ha csak 2 részre osztasz.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          rows={[
            { label: 'Juli', segs: [{ w: 1, text: '?' }] },
            { label: 'Zoli', segs: [{ w: 1 }, { w: 1 }] },
          ]}
          total="együtt 18"
        />
      ),
    },
    {
      id: 'szv4-e-6',
      question: `Négy gyereknek négy különböző állata van. A táblázatba beírtuk, amit Daniról tudunk: **nem** kutyás, **nem** halas és **nem** nyulas. Melyik állat Danié?`,
      options: ['kutya', 'hal', 'macska', 'nyúl'],
      correctAnswer: 2,
      explanation: `Dani sorában három mező ✗, csak a macska maradt üresen, tehát Dani a macskás.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Dani', 'Emma', 'Feri', 'Gabi']}
          colLabels={['kutya', 'macska', 'hal', 'nyúl']}
          cells={grid('x.xx', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv4-e-7',
      question: `Két szám összege 12, a különbségük 4. Próbálgass a táblázat szerint! Mennyi a **nagyobbik** szám?`,
      options: ['6', '4', '10', '8'],
      correctAnswer: 3,
      explanation: `Az összeget megtartva a különbség soronként 2-vel csökken: 10 és 2 (különbség 8), 9 és 3 (6), 8 és 4 (4). A nagyobbik szám a 8. Ellenőrzés: $8 + 4 = 12$, $8 - 4 = 4$.`,
      questionTypeBadge: 'Próbálgatás',
      figure: (
        <TrialTable
          headers={['nagyobb', 'kisebb', 'összeg', 'különbség']}
          rows={[
            ['10', '2', '12', '8'],
            ['9', '3', '12', '6'],
            ['?', '?', '12', '4'],
          ]}
        />
      ),
    },
    {
      id: 'szv4-e-8',
      question: `Zsófinak volt valamennyi cukorkája. 6-ot odaadott az öccsének, és 15 maradt neki. Hány cukorkája volt Zsófinak?`,
      options: ['21', '9', '15', '27'],
      correctAnswer: 0,
      explanation: `Visszafelé: amit odaadott, azt visszaadjuk, $15 + 6 = 21$. A 9 akkor jön ki, ha visszafelé is elveszed a 6-ot.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'szv4-e-9',
      question: `Melyik a szöveges feladat megoldásának **utolsó** lépése?`,
      options: ['megértés', 'terv', 'végrehajtás', 'ellenőrzés és szöveges válasz'],
      correctAnswer: 3,
      explanation: `A négy lépés: megértés → terv → végrehajtás → **ellenőrzés**. A végén a szövegbe helyettesítve ellenőrzünk, és szöveges választ írunk.`,
      questionTypeBadge: 'Négy lépés',
    },
    {
      id: 'szv4-e-10',
      question: `Az udvaron 4 tyúk és 3 nyúl van. Hány lábuk van összesen?`,
      options: ['14', '28', '20', '7'],
      correctAnswer: 2,
      explanation: `Egy tyúknak 2, egy nyúlnak 4 lába van: $4 \\cdot 2 + 3 \\cdot 4 = 8 + 12 = 20$. A 7 a fejek száma, nem a lábaké.`,
      questionTypeBadge: 'Fejek és lábak',
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'szv4-m-1',
      question: `Gondoltam egy számra. Hozzáadtam 5-öt, az eredményt megszoroztam 2-vel, és 30-at kaptam. Melyik számra gondoltam?`,
      options: ['65', '20', '10', '25'],
      correctAnswer: 2,
      explanation: `Hátulról, fordított műveletekkel: $30 : 2 = 15$, majd $15 - 5 = 10$. Ellenőrzés: $(10 + 5) \\cdot 2 = 30$. A 20 akkor jön ki, ha a végén hozzáadod az 5-öt elvétel helyett.`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '', '30']} ops={['+ 5', '· 2']} />,
    },
    {
      id: 'szv4-m-2',
      question: `Robinak és Gergőnek együtt 40 kártyája van. Robinak 6-tal több van, mint Gergőnek. Hány kártyája van **Robinak**?`,
      options: ['17', '23', '20', '34'],
      correctAnswer: 1,
      explanation: `A többletet levágva két egyforma szakasz marad: $40 - 6 = 34$, egy szakasz $34 : 2 = 17$ (Gergő). Robi: $17 + 6 = 23$. Ellenőrzés: $17 + 23 = 40$.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          unit={100}
          rows={[
            { label: 'Gergő', segs: [{ w: 1, text: '?' }] },
            { label: 'Robi', segs: [{ w: 1, text: '?' }, { w: 0.45, text: '6', tone: 'extra' }] },
          ]}
          total="együtt 40"
        />
      ),
    },
    {
      id: 'szv4-m-3',
      question: `Egy udvaron tyúkok és nyulak vannak: összesen 8 fej és 22 láb. Hány **nyúl** van az udvaron?`,
      options: ['3', '5', '11', '6'],
      correctAnswer: 0,
      explanation: `Ha mind a 8 állat tyúk lenne, 16 lábuk lenne. Hiányzik $22 - 16 = 6$ láb, és minden tyúk → nyúl csere 2 lábat ad: $6 : 2 = 3$ nyúl (és 5 tyúk). Ellenőrzés: $5 \\cdot 2 + 3 \\cdot 4 = 22$.`,
      questionTypeBadge: 'Fejek és lábak',
      figure: (
        <TrialTable
          headers={['tyúk', 'nyúl', 'fejek', 'lábak']}
          rows={[
            ['8', '0', '8', '16'],
            ['7', '1', '8', '18'],
            ['?', '?', '8', '22'],
          ]}
        />
      ),
    },
    {
      id: 'szv4-m-4',
      question: `Egy kosárban háromszor annyi alma van, mint körte. Összesen 32 gyümölcs van a kosárban. Hány **alma** van?`,
      options: ['8', '11', '16', '24'],
      correctAnswer: 3,
      explanation: `A körte 1 egység, az alma 3 egység, együtt 4 egyforma egység: $32 : 4 = 8$ körte, az alma $3 \\cdot 8 = 24$. A 8 a körték száma, a 16 akkor jön ki, ha csak 2 részre osztasz.`,
      questionTypeBadge: '-szor annyi',
    },
    {
      id: 'szv4-m-5',
      question: `Hanna, Iván, Jázmin és Kornél négyféle fagyit eszik (mindenki másfélét). Iván citromosat eszik. Hanna nem csokisat és nem vaníliásat. Kornél nem csokisat. **Ki eszik csokifagyit?**`,
      options: ['Hanna', 'Iván', 'Jázmin', 'Kornél'],
      correctAnswer: 2,
      explanation: `Iván citromos, így Hannának csak az eper marad (csoki, vanília, citrom kizárva). Kornél nem csokis, a citrom és az eper foglalt, tehát vaníliás. A csoki Jázminé.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Hanna', 'Iván', 'Jázmin', 'Kornél']}
          colLabels={['csoki', 'eper', 'vanília', 'citrom']}
          cells={grid('....', '...v', '....', '....')}
        />
      ),
    },
    {
      id: 'szv4-m-6',
      question: `Bori elköltötte a pénze felét, aztán még 200 Ft-ot, és 300 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['1000 Ft', '800 Ft', '700 Ft', '500 Ft'],
      correctAnswer: 0,
      explanation: `Visszafelé, fordított sorrendben: előbb a 200 Ft-ot adjuk vissza, $300 + 200 = 500$, ez volt a pénze fele, tehát $500 \\cdot 2 = 1000$ Ft. A 800 Ft a rossz sorrend eredménye ($300 \\cdot 2 + 200$).`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'szv4-m-7',
      question: `Egy könyv 450 Ft-tal olcsóbb, mint egy társasjáték. A könyv 1850 Ft-ba kerül. Mennyibe kerül a társasjáték?`,
      options: ['1400 Ft', '2300 Ft', '1850 Ft', '2750 Ft'],
      correctAnswer: 1,
      explanation: `A könyv az olcsóbb, tehát a társasjáték a drágább: $1850 + 450 = 2300$ Ft. Az „olcsóbb” szó miatt sokan kivonnak (1400 Ft).`,
      questionTypeBadge: 'Kulcsszó-csapda',
    },
    {
      id: 'szv4-m-8',
      question: `Két szám összege 20, a szorzatuk 96. Mennyi a **kisebbik** szám?`,
      options: ['6', '10', '8', '4'],
      correctAnswer: 2,
      explanation: `Rendszeresen próbálgatunk, az összeg mindig 20: $5 \\cdot 15 = 75$, $6 \\cdot 14 = 84$, $7 \\cdot 13 = 91$, $8 \\cdot 12 = 96$. A két szám a 8 és a 12, a kisebbik a 8.`,
      questionTypeBadge: 'Próbálgatás',
    },
    {
      id: 'szv4-m-9',
      question: `„Nórinak 3-mal több matricája van, mint Lacinak, és együtt 21 matricájuk van.” Melyik válasz teljesíti **mindkét** feltételt?`,
      options: ['Laci 12, Nóri 9', 'Laci 8, Nóri 13', 'Laci 10, Nóri 11', 'Laci 9, Nóri 12'],
      correctAnswer: 3,
      explanation: `Ellenőrizz a szöveg alapján! $9 + 12 = 21$ és $12 - 9 = 3$, és Nórinak van több. A „Laci 8, Nóri 13” összege jó, de a különbség 5; a „Laci 12, Nóri 9”-nél Lacinak van több.`,
      questionTypeBadge: 'Ellenőrzés',
    },
    {
      id: 'szv4-m-10',
      question: `Egy parkolóban kerékpárok és autók állnak: összesen 10 jármű, 28 kerékkel. Hány **kerékpár** van a parkolóban?`,
      options: ['4', '6', '14', '8'],
      correctAnswer: 1,
      explanation: `Ha mind a 10 kerékpár lenne, 20 kerék lenne. Hiányzik 8, és egy kerékpár → autó csere 2 kereket ad: $8 : 2 = 4$ autó, tehát $10 - 4 = 6$ kerékpár. Ellenőrzés: $6 \\cdot 2 + 4 \\cdot 4 = 28$. A 4 az autók száma.`,
      questionTypeBadge: 'Fejek és lábak',
    },
  ],
  // ── Nehéz: felvételi szint (4. osztály) ────────────────────
  hard: [
    {
      id: 'szv4-h-1',
      question: `Gondoltam egy számra. Elosztottam 3-mal, hozzáadtam 7-et, végül megszoroztam 2-vel, és 30-at kaptam. Melyik számra gondoltam?`,
      options: ['8', '24', '69', '15'],
      correctAnswer: 1,
      explanation: `Hátulról: $30 : 2 = 15$, $15 - 7 = 8$, $8 \\cdot 3 = 24$. Ellenőrzés: $24 : 3 = 8$, $8 + 7 = 15$, $15 \\cdot 2 = 30$. A 8 csak egy közbülső szám, ott még nem álltunk meg.`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '', '', '30']} ops={[': 3', '+ 7', '· 2']} />,
    },
    {
      id: 'szv4-h-2',
      question: `Három testvér együtt 35 diót szedett. Ancsa 4-gyel többet szedett, mint Bence, Csabi pedig 3-mal többet, mint Ancsa. Hány diót szedett **Csabi**?`,
      options: ['8', '12', '11', '15'],
      correctAnswer: 3,
      explanation: `A többleteket levágva: $35 - 4 - 4 - 3 = 24$, ez 3 egyforma szakasz, egy szakasz 8 (Bence). Ancsa $8 + 4 = 12$, Csabi $12 + 3 = 15$. Ellenőrzés: $8 + 12 + 15 = 35$.`,
      questionTypeBadge: 'Szakaszos ábra',
      figure: (
        <TapeDiagram
          unit={100}
          rows={[
            { label: 'Bence', segs: [{ w: 1, text: '?' }] },
            { label: 'Ancsa', segs: [{ w: 1, text: '?' }, { w: 0.4, text: '4', tone: 'extra' }] },
            { label: 'Csabi', segs: [{ w: 1, text: '?' }, { w: 0.4, text: '4', tone: 'extra' }, { w: 0.3, text: '3', tone: 'extra' }] },
          ]}
          total="együtt 35"
        />
      ),
    },
    {
      id: 'szv4-h-3',
      question: `Egy tanyán kacsák és bárányok vannak: összesen 14 fej és 40 láb. Hány **kacsa** van a tanyán?`,
      options: ['6', '8', '10', '20'],
      correctAnswer: 1,
      explanation: `Csupa kacsával $14 \\cdot 2 = 28$ láb lenne, hiányzik 12. Egy kacsa → bárány csere 2 lábat ad: $12 : 2 = 6$ bárány, tehát $14 - 6 = 8$ kacsa. Ellenőrzés: $8 \\cdot 2 + 6 \\cdot 4 = 40$. A 6 a bárányok száma.`,
      questionTypeBadge: 'Fejek és lábak',
    },
    {
      id: 'szv4-h-4',
      question: `Ákos, Bea, Cili és Dani négy különböző dolgot csinál szívesen: sakk, tánc, foci, rajz. Bea táncol. Ákos nem focizik és nem rajzol. Dani nem focizik. **Ki focizik?**`,
      options: ['Ákos', 'Bea', 'Cili', 'Dani'],
      correctAnswer: 2,
      explanation: `Bea a táncos, így Ákosnak a sakk marad (foci, rajz kizárva). Dani nem focizik, a tánc és a sakk foglalt, tehát rajzol. A foci Cilié.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Ákos', 'Bea', 'Cili', 'Dani']}
          colLabels={['sakk', 'tánc', 'foci', 'rajz']}
          cells={grid('....', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv4-h-5',
      question: `Anya pogácsát sütött. Reggel megettük a felét, délben még 6 darabot, és estére 10 pogácsa maradt. Hány pogácsát sütött anya?`,
      options: ['32', '26', '22', '16'],
      correctAnswer: 0,
      explanation: `Visszafelé, fordított sorrendben: $10 + 6 = 16$, ez volt a fele, tehát $16 \\cdot 2 = 32$. A 26 a rossz sorrend: $10 \\cdot 2 + 6$. Ellenőrzés: 32 fele 16, ebből 6-ot megettünk, marad 10.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'szv4-h-6',
      question: `Egy versenyen 12 kérdés volt. Jó válaszért 4 pont jár, rossz válaszért 1 pontot levonnak. Ádám minden kérdésre válaszolt, és 33 pontot szerzett. Hány kérdésre válaszolt **jól**?`,
      options: ['3', '8', '9', '11'],
      correctAnswer: 2,
      explanation: `Csupa jó válasszal 48 pont lenne. Egy jó → rossz csere 5 pontot visz el (4-et elveszít, 1-et levonnak). Hiányzik $48 - 33 = 15$ pont, ez $15 : 5 = 3$ rossz válasz, tehát 9 jó. Ellenőrzés: $9 \\cdot 4 - 3 = 33$.`,
      questionTypeBadge: 'Próbálgatás',
      figure: (
        <TrialTable
          headers={['jó', 'rossz', 'pontok']}
          rows={[
            ['12', '0', '48'],
            ['11', '1', '43'],
            ['?', '?', '33'],
          ]}
        />
      ),
    },
    {
      id: 'szv4-h-7',
      question: `Két polcon együtt 50 könyv van. A felső polcon 8-cal kevesebb könyv van, mint az alsón. Hány könyv van a **felső** polcon?`,
      options: ['29', '21', '25', '42'],
      correctAnswer: 1,
      explanation: `Az alsó polc többletét levágva két egyforma szakasz marad: $50 - 8 = 42$, $42 : 2 = 21$ a felső polcon, az alsón 29. Ellenőrzés: $21 + 29 = 50$, $29 - 21 = 8$.`,
      questionTypeBadge: 'Szakaszos ábra',
    },
    {
      id: 'szv4-h-8',
      question: `Apa 30 évvel idősebb Lillánál. 5 év múlva apa éppen négyszer annyi idős lesz, mint Lilla. Hány éves most Lilla?`,
      options: ['10', '15', '35', '5'],
      correctAnswer: 3,
      explanation: `A korkülönbség mindig 30 év. 5 év múlva Lilla 1 szakasz, apa 4 szakasz, a különbség 3 szakasz $= 30$ év, egy szakasz 10 év. Ennyi lesz Lilla 5 év múlva, tehát most 5 éves. A 10 a „5 év múlva” kor.`,
      questionTypeBadge: 'Életkor',
    },
    {
      id: 'szv4-h-9',
      question: `Egy kétjegyű szám páros, a jegyeinek összege 10, és 60 és 70 között van. Melyik ez a szám?`,
      options: ['64', '46', '73', '28'],
      correctAnswer: 0,
      explanation: `60 és 70 között a jegyösszeg 10 csak a 64-nél teljesül ($6 + 4 = 10$), és 64 páros. A 46 és a 28 páros, jegyösszegük 10, de nincsenek 60 és 70 között.`,
      questionTypeBadge: 'Több feltétel',
    },
    {
      id: 'szv4-h-10',
      question: `Marci a zsebpénzéből vett egy 350 Ft-os ceruzát. Utána a nagymamájától kapott 500 Ft-ot, majd 600 Ft-ért könyvet vett. Így 400 Ft-ja maradt. Mennyi pénze volt Marcinak az elején?`,
      options: ['1850 Ft', '150 Ft', '850 Ft', '1150 Ft'],
      correctAnswer: 2,
      explanation: `Hátulról, fordított műveletekkel: $400 + 600 = 1000$, $1000 - 500 = 500$, $500 + 350 = 850$ Ft. Az 1850 Ft akkor jön ki, ha mindent hozzáadsz, a kapott 500 Ft-ot is.`,
      questionTypeBadge: 'Visszafelé',
    },
  ],
  cheatSheets: [
    {
      title: 'A négy lépés',
      items: [
        '1. Megértés: mit tudunk, mit kérdeznek?',
        '2. Terv: rajz, táblázat, stratégia.',
        '3. Végrehajtás: lépésenként, mindegyik szám mellé, mit jelent.',
        '4. Ellenőrzés a szövegbe helyettesítve + szöveges válasz.',
      ],
    },
    {
      title: 'Visszafelé következtetés',
      items: [
        'A végeredményből indulj, hátulról előre haladj.',
        'Fordított művelet: + ↔ −, · ↔ :',
        '„A felét, aztán még 6-ot” visszafelé: előbb + 6, aztán · 2.',
        'Ellenőrizz előre: a kapott számmal végezd el a szöveg lépéseit.',
      ],
    },
    {
      title: 'Szakaszos ábra',
      items: [
        'A kisebb mennyiség kapja az alapszakaszt.',
        '„Kétszer annyi” = 2 ugyanolyan szakasz; „5-tel több” = szakasz + kis toldalék.',
        'Együtt − többlet = egyforma szakaszok; ezeket oszd el.',
        'Nem a szó (több, idősebb) dönti el a műveletet, hanem hogy ki a több!',
      ],
    },
    {
      title: 'Táblázatok',
      items: [
        'Próbálgatás sorban: egy oszlopban a próbált szám, a többiben a feltételek.',
        'Fejek és lábak: kezdd csupa tyúkkal; egy csere 2 lábat ad.',
        'Logikai táblázat: ✓ után a sor és az oszlop többi mezőjébe ✗.',
        'Ha egy sorban csak egy üres mező maradt, oda ✓ kerül.',
      ],
    },
  ],
};
