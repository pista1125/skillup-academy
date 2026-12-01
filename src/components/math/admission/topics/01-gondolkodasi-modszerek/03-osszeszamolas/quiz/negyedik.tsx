import type { PracticeQuizSet } from '../../../../types';
import { TreeDiagram, uniformTree } from '../../../../figures/TreeDiagram';
import { ColorGrid2x2, DiceSumGrid, NumberCards } from '../figures';

/**
 * 1.3 Összeszámolás – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Felsorolás (szótársorrend), ágrajz, táblázat, egyszerű szorzás („minden ágon ugyanannyi”), „és”/„vagy”.
 * Képlet és „helyek” rajz nélkül.
 */
export const osszeszamolasQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'osz4-e-1',
      question: `Egy fagyizóban **4-féle** fagyi és **2-féle** tölcsér van. Hányféleképpen kérhetünk egy gombóc fagyit egy tölcsérbe?`,
      options: ['6', '8', '4', '16'],
      correctAnswer: 1,
      explanation: `Mind a 4 fagyihoz 2-féle tölcsér választható, minden ágon ugyanannyi a folytatás: $4 \\cdot 2 = 8$. A 6 akkor jön ki, ha összeadsz.`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'osz4-e-2',
      question: `Hány kétjegyű számot rakhatunk ki a **3** és a **8** számkártyával, ha mindkét kártyát felhasználjuk?`,
      options: ['2', '1', '4', '6'],
      correctAnswer: 0,
      explanation: `Két ilyen szám van: **38** és **83**. Számoknál a sorrend számít, ezért ez két külön eset.`,
      questionTypeBadge: 'Felsorolás',
      figure: <NumberCards digits={[3, 8]} />,
    },
    {
      id: 'osz4-e-3',
      question: `Az ágrajz Dóra lehetséges uzsonnáit mutatja: először italt, aztán ételt választ. Hány különböző uzsonna közül választhat?`,
      options: ['8', '5', '6', '3'],
      correctAnswer: 2,
      explanation: `Megszámoljuk az ágvégeket: mindkét italhoz 3 étel tartozik, összesen $3 + 3 = 6$ ágvég, vagyis 6 uzsonna. Az 5 akkor jön ki, ha a két italt és a három ételt adod össze.`,
      questionTypeBadge: 'Ágrajz',
      figure: (
        <TreeDiagram
          branches={uniformTree([
            ['tea', 'kakaó'],
            ['kifli', 'alma', 'pogácsa'],
          ])}
          columnTitles={['ital', 'étel']}
          showPaths={false}
        />
      ),
    },
    {
      id: 'osz4-e-4',
      question: `Katinak **3** szoknyája és **5** blúza van. Hányféle öltözetet állíthat össze egy szoknyából **és** egy blúzból?`,
      options: ['8', '10', '20', '15'],
      correctAnswer: 3,
      explanation: `Minden szoknyához 5 blúz választható: $3 \\cdot 5 = 15$. A 8 hibás, mert Kati mindkét ruhadarabot felveszi, ezért szorzunk, nem összeadunk.`,
      questionTypeBadge: '„És”: szorzás',
    },
    {
      id: 'osz4-e-5',
      question: `Egy pénzérmével kétszer dobunk; mindegyik dobás fej (F) vagy írás (I). Hány különböző dobássorozat lehet?`,
      options: ['2', '3', '4', '6'],
      correctAnswer: 2,
      explanation: `Rendben felsorolva: FF, FI, IF, II, vagyis 4 sorozat. Az FI és az IF különbözik, mert más sorrendben jöttek.`,
      questionTypeBadge: 'Felsorolás',
    },
    {
      id: 'osz4-e-6',
      question: `Lili, Marci és Noel egy fényképhez egymás mellé áll. Hányféle sorrendben állhatnak?`,
      options: ['3', '9', '4', '6'],
      correctAnswer: 3,
      explanation: `Ha Lili áll elöl: LMN, LNM. Ha Marci: MLN, MNL. Ha Noel: NLM, NML. Ez 3 csoport, mindegyikben 2 sorrend: összesen 6.`,
      questionTypeBadge: 'Sorrend',
    },
    {
      id: 'osz4-e-7',
      question: `Egy kosárban **5 alma** és **3 körte** van. **Egy** gyümölcsöt veszek ki. Hányféleképpen tehetem meg?`,
      options: ['8', '15', '5', '2'],
      correctAnswer: 0,
      explanation: `Almát **vagy** körtét veszek ki, csak egyet: $5 + 3 = 8$ lehetőség. A 15 akkor lenne jó, ha egy almát **és** egy körtét is kivennék.`,
      questionTypeBadge: '„Vagy”: összeadás',
    },
    {
      id: 'osz4-e-8',
      question: `Az **1, 2, 3** számjegyekből háromjegyű számokat írunk, minden jegyet pontosan egyszer használva. Melyik a **negyedik** szám növekvő sorrendben?`,
      options: ['213', '231', '312', '321'],
      correctAnswer: 1,
      explanation: `Szótársorrendben: 123, 132, 213, **231**, 312, 321. A negyedik a 231.`,
      questionTypeBadge: 'Szótársorrend',
    },
    {
      id: 'osz4-e-9',
      question: `Hány kétjegyű szám írható az **5** és a **6** számjegyekből, ha egy számjegy **kétszer is** szerepelhet?`,
      options: ['4', '2', '3', '6'],
      correctAnswer: 0,
      explanation: `Rendben felsorolva: 55, 56, 65, 66, vagyis 4 szám. A 2 akkor jön ki, ha elfelejted, hogy a jegyek ismétlődhetnek.`,
      questionTypeBadge: 'Ismétléssel',
    },
    {
      id: 'osz4-e-10',
      question: `Egy piros és egy kék dobókockával dobunk egyszerre. Hány különböző eredmény lehetséges? (A „piros 2, kék 5” más, mint a „piros 5, kék 2”.)`,
      options: ['12', '36', '21', '6'],
      correctAnswer: 1,
      explanation: `A táblázatnak 6 sora (piros kocka) és 6 oszlopa (kék kocka) van, minden mező egy eredmény: $6 \\cdot 6 = 36$. A 12 akkor jön ki, ha összeadod a két kocka lehetőségeit.`,
      questionTypeBadge: 'Táblázat',
    },
  ],
  medium: [
    {
      id: 'osz4-m-1',
      question: `Az **1, 6, 8** számkártyákból kétjegyű számokat rakunk ki (egy számban egy kártyát csak egyszer használunk). Hány ilyen szám **nagyobb 60-nál**?`,
      options: ['3', '4', '6', '2'],
      correctAnswer: 1,
      explanation: `Az összes szám rendben: 16, 18, 61, 68, 81, 86. Ezek közül 60-nál nagyobb: 61, 68, 81, 86, vagyis 4. A 6 az összes szám, a feltétel nélkül.`,
      questionTypeBadge: 'Felsorolás feltétellel',
      figure: <NumberCards digits={[1, 6, 8]} />,
    },
    {
      id: 'osz4-m-2',
      question: `Egy piros és egy kék dobókockával dobunk. Hányféleképpen lehet a dobott számok **összege 7**?`,
      options: ['3', '5', '7', '6'],
      correctAnswer: 3,
      explanation: `Piros–kék párok: 1–6, 2–5, 3–4, 4–3, 5–2, 6–1, vagyis 6 eset. A 3 akkor jön ki, ha a „2–5” és az „5–2” párt egynek veszed, pedig a két kocka különböző.`,
      questionTypeBadge: 'Táblázat',
      figure: <DiceSumGrid showSums={false} />,
    },
    {
      id: 'osz4-m-3',
      question: `Egy háromhelyes kódzár minden helyére csak **A** vagy **B** betű állítható. Hány különböző kód van?`,
      options: ['8', '6', '9', '3'],
      correctAnswer: 0,
      explanation: `Rendben: AAA, AAB, ABA, ABB, BAA, BAB, BBA, BBB, vagyis 8 kód. Minden lépésnél kétfelé ágazik az ágrajz: $2 \\cdot 2 \\cdot 2 = 8$.`,
      questionTypeBadge: 'Kód',
    },
    {
      id: 'osz4-m-4',
      question: `Egy pizzériában **3-féle** tészta és **4-féle** feltét közül lehet választani. Egy pizzára 1 tészta és 1 feltét kerül. Hányféle pizza rendelhető?`,
      options: ['7', '9', '16', '12'],
      correctAnswer: 3,
      explanation: `Minden tésztához 4 feltét választható: $3 \\cdot 4 = 12$. A 7 akkor jön ki, ha szorzás helyett összeadsz.`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'osz4-m-5',
      question: `Hány olyan kétjegyű szám van, amelynek számjegyeinek **összege 5**?`,
      options: ['4', '6', '3', '5'],
      correctAnswer: 3,
      explanation: `Az első jegy szerint haladva: 14, 23, 32, 41, 50, vagyis 5 szám. Az 50-et könnyű kihagyni!`,
      questionTypeBadge: 'Szótársorrend',
    },
    {
      id: 'osz4-m-6',
      question: `A faluból **3** turistaút vezet fel a kilátóhoz. Hányféleképpen mehetünk fel és jöhetünk le, ha lefelé **másik** úton jövünk, mint amelyiken felmentünk?`,
      options: ['9', '5', '6', '3'],
      correctAnswer: 2,
      explanation: `Mindhárom felfelé vezető úthoz 2 másik út tartozik lefelé: $3 \\cdot 2 = 6$. A 9 akkor jön ki, ha ugyanazon az úton is lejöhetnénk.`,
      questionTypeBadge: 'Ágrajz',
    },
    {
      id: 'osz4-m-7',
      question: `Ági egy sorba ültet egy piros, egy sárga és egy fehér tulipánt. Hányféle sorrendben ültetheti el őket, ha a piros **nem kerülhet a szélére**?`,
      options: ['2', '4', '6', '3'],
      correctAnswer: 0,
      explanation: `A piros csak középre kerülhet. A két szélre a sárga és a fehér kétféle sorrendben: S–P–F és F–P–S. Ez 2 lehetőség.`,
      questionTypeBadge: 'Sorrend feltétellel',
    },
    {
      id: 'osz4-m-8',
      question: `Mesi a könyvtárban **4 mesekönyv** és **3 képregény** közül választ. Pontosan **egy** könyvet vihet haza. Hány lehetősége van?`,
      options: ['12', '7', '4', '1'],
      correctAnswer: 1,
      explanation: `Egy könyvet visz: mesekönyvet **vagy** képregényt. Ezért összeadunk: $4 + 3 = 7$. A 12 akkor lenne jó, ha egy mesekönyvet **és** egy képregényt is vihetne.`,
      questionTypeBadge: '„Vagy”: összeadás',
    },
    {
      id: 'osz4-m-9',
      question: `Bálint egy pólót és egy nadrágot vesz fel. Az ágrajz a lehetőségeit mutatja. A **piros** pólóhoz azonban **nem** veszi fel a **fekete** nadrágot. Hányféleképpen öltözhet fel?`,
      options: ['6', '4', '5', '3'],
      correctAnswer: 2,
      explanation: `Az ágrajzon $3 \\cdot 2 = 6$ ágvég van. Ebből egyet áthúzunk (piros + fekete): $6 - 1 = 5$ öltözet marad.`,
      questionTypeBadge: 'Áthúzott ág',
      figure: (
        <TreeDiagram
          branches={uniformTree([
            ['piros', 'zöld', 'sárga'],
            ['kék', 'fekete'],
          ])}
          columnTitles={['póló', 'nadrág']}
          showPaths={false}
        />
      ),
    },
    {
      id: 'osz4-m-10',
      question: `Az **A, B, C, D** betűkből kétbetűs „szavakat” írunk; egy szóban egy betű csak egyszer szerepelhet. Hány ilyen szó van?`,
      options: ['16', '8', '12', '6'],
      correctAnswer: 2,
      explanation: `Szótársorrendben 4 csoport van (A-val, B-vel, C-vel, D-vel kezdődők), mindegyikben 3 szó (pl. AB, AC, AD): $4 \\cdot 3 = 12$. A 6 akkor jön ki, ha az AB-t és a BA-t egynek veszed.`,
      questionTypeBadge: 'Szótársorrend',
      figure: <NumberCards digits={['A', 'B', 'C', 'D']} />,
    },
  ],
  hard: [
    {
      id: 'osz4-h-1',
      question: `Hány olyan **háromjegyű** szám van, amelynek számjegyeinek **összege 4**?`,
      options: ['8', '9', '10', '12'],
      correctAnswer: 2,
      explanation: `Az első jegy szerint: 103, 112, 121, 130 (4 db); 202, 211, 220 (3 db); 301, 310 (2 db); 400 (1 db). Összesen $4 + 3 + 2 + 1 = 10$.`,
      questionTypeBadge: 'Szótársorrend',
    },
    {
      id: 'osz4-h-2',
      question: `A pénztárcámban egy **10**, egy **20** és egy **50** forintos érme van. Hány **különböző összeget** tudok pontosan kifizetni, ha legalább egy érmét felhasználok?`,
      options: ['6', '7', '8', '3'],
      correctAnswer: 1,
      explanation: `Egy érme: 10, 20, 50. Két érme: 30, 60, 70. Három érme: 80. Mind különböző, összesen 7 összeg.`,
      questionTypeBadge: 'Felsorolás',
    },
    {
      id: 'osz4-h-3',
      question: `Ancsa, Bori, Cili és Dani párokba áll, így két pár lesz. Hányféleképpen alakulhatnak a párok?`,
      options: ['3', '6', '4', '2'],
      correctAnswer: 0,
      explanation: `Nézzük, ki lesz Ancsa párja: Bori, Cili vagy Dani. A maradék két gyerek a másik pár. Tehát 3 lehetőség: AB–CD, AC–BD, AD–BC.`,
      questionTypeBadge: 'Párosítás',
    },
    {
      id: 'osz4-h-4',
      question: `Egy **4 fokos** lépcsőn egy lépéssel 1 vagy 2 fokot léphetünk. Hányféleképpen juthatunk fel a lépcső tetejére?`,
      options: ['4', '6', '8', '5'],
      correctAnswer: 3,
      explanation: `Két 2-es lépés: 2+2 (1 mód). Egy 2-es lépés: 2+1+1, 1+2+1, 1+1+2 (3 mód). Nincs 2-es lépés: 1+1+1+1 (1 mód). Összesen 5.`,
      questionTypeBadge: 'Felsorolás',
    },
    {
      id: 'osz4-h-5',
      question: `Egy 2×2-es táblázat mind a 4 mezőjét kiszínezzük pirosra vagy kékre. Hányféle színezés lehetséges? (A táblázatot nem forgatjuk el.)`,
      options: ['8', '16', '4', '12'],
      correctAnswer: 1,
      explanation: `Mind a 4 mezőnél 2 választásunk van, és minden ágon ugyanannyi a folytatás: $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$. A 8 csak 3 mezőhöz lenne elég.`,
      questionTypeBadge: 'Színezés',
      figure: <ColorGrid2x2 />,
    },
    {
      id: 'osz4-h-6',
      question: `Az **1, 2, 3, 4** számkártyákból kétjegyű számokat rakunk ki (egy számban egy kártyát egyszer). Hány **páratlan** szám rakható ki?`,
      options: ['4', '8', '6', '12'],
      correctAnswer: 2,
      explanation: `A szám végére 1 vagy 3 kerülhet. 1-re végződők: 21, 31, 41; 3-ra végződők: 13, 23, 43. Összesen 6.`,
      questionTypeBadge: 'Felsorolás feltétellel',
      figure: <NumberCards digits={[1, 2, 3, 4]} />,
    },
    {
      id: 'osz4-h-7',
      question: `Négy barát találkozik, és **mindenki mindenkivel egyszer** kezet fog. Hány kézfogás történik?`,
      options: ['12', '6', '16', '8'],
      correctAnswer: 1,
      explanation: `Itt a sorrend nem számít: az „A fog kezet B-vel” ugyanaz, mint a „B fog kezet A-val”. Párok: AB, AC, AD, BC, BD, CD, vagyis 6. A 12 akkor jön ki, ha minden kézfogást kétszer számolsz.`,
      questionTypeBadge: 'Sorrend nem számít',
    },
    {
      id: 'osz4-h-8',
      question: `A **0, 3, 5** számkártyákból háromjegyű számokat rakunk ki, mindhárom kártyát felhasználva. Hány ilyen szám van?`,
      options: ['6', '3', '5', '4'],
      correctAnswer: 3,
      explanation: `A 0 nem állhat elöl, mert akkor nem háromjegyű a szám. Marad: 305, 350, 503, 530, vagyis 4 szám. A 6 akkor jön ki, ha a 035-öt és az 053-at is beszámolod.`,
      questionTypeBadge: '0 nem állhat elöl',
      figure: <NumberCards digits={[0, 3, 5]} />,
    },
    {
      id: 'osz4-h-9',
      question: `Anna, Bea, Csaba és Dani egy padon ül egymás mellett. Anna mindig a **bal szélen** ül. Hányféle ülésrend lehetséges?`,
      options: ['6', '24', '3', '4'],
      correctAnswer: 0,
      explanation: `Anna helye biztos. A többi 3 gyerek a maradék 3 helyen ül: BCD, BDC, CBD, CDB, DBC, DCB, vagyis 6 sorrend.`,
      questionTypeBadge: 'Sorrend feltétellel',
    },
    {
      id: 'osz4-h-10',
      question: `Egy piros és egy kék dobókockával dobunk. Hányféleképpen lehet a dobott számok összege **legalább 10**?`,
      options: ['3', '5', '4', '6'],
      correctAnswer: 3,
      explanation: `Összeg 10: 4–6, 5–5, 6–4 (3 eset). Összeg 11: 5–6, 6–5 (2 eset). Összeg 12: 6–6 (1 eset). Összesen $3 + 2 + 1 = 6$. A „legalább 10” a 10-et is jelenti!`,
      questionTypeBadge: 'Táblázat',
      figure: <DiceSumGrid showSums={false} />,
    },
  ],
  cheatSheets: [
    {
      title: 'Mielőtt számolsz',
      items: [
        'Számít a sorrend? A 12 és a 21 két különböző szám.',
        'Ismétlődhet valami? Kódban igen (pl. 553), számkártyából nem.',
        'Egy eset = egy teljes választás (pl. póló + nadrág).',
      ],
    },
    {
      title: 'Felsorolás, ágrajz, táblázat',
      items: [
        'Szótársorrend: rögzítsd az első helyet, és sorold fel hozzá az összes folytatást.',
        'Ágrajz: minden ágvég egy eset.',
        'Két kocka: 6 sor · 6 oszlop = 36 mező, mindegyik egy dobáspár.',
        'A kizárt esetet húzd át az ágrajzon.',
      ],
    },
    {
      title: 'Szorzás vagy összeadás?',
      items: [
        '„És” (mindkettőt választom) → szorzás: 3 szoknya és 5 blúz → 15 öltözet.',
        '„Vagy” (csak egyet választok) → összeadás: 5 alma vagy 3 körte → 8 lehetőség.',
        'Szorozni akkor lehet, ha minden ágon ugyanannyi a folytatás.',
        'A 0 nem állhat egy szám elején.',
      ],
    },
  ],
};
