import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdjacentBlock,
  CircularTable,
  PermutationSlots,
  RepetitionVariationCode,
  VariationPodium,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.2 Permutáció és variáció – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const permutacioVariacioExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Könyvek a polcon',
    difficulty: 1,
    basedOn: 'Faktoriális és ismétlés nélküli permutáció',
    levels: KOZEP,
    problem: `6 különböző regényt teszünk egymás mellé egy polcra.
a) Hányféle sorrendben helyezhetők el a könyvek?
b) Hányféle sorrend lehetséges, ha a kedvenc regényünk mindenképpen a bal szélre kerül?`,
    steps: [
      {
        text: `**a)** Mind a 6 különböző könyvet sorba rendezzük ismétlés nélkül:
$$
P_6 = 6! = 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720.
$$`,
        figure: (
          <PermutationSlots
            counts={[6, 5, 4, 3, 2, 1]}
            placeLabels={['1.', '2.', '3.', '4.', '5.', '6.']}
            resultLabel="6! = 720"
          />
        ),
      },
      {
        text: `**b)** A bal szélső (1.) hely rögzített (1 lehetőség), a maradék 5 helyre a maradék 5 könyv tetszőleges sorrendben kerülhet:
$$
1 \\cdot 5! = 120.
$$`,
      },
    ],
    answer: `a) $720$-féleképpen; b) $120$-féleképpen.`,
  },
  {
    type: 'example',
    title: 'Úszódöntő dobogója',
    difficulty: 1,
    basedOn: 'Ismétlés nélküli variáció',
    levels: KOZEP,
    problem: `Egy úszóverseny döntőjében 9 versenyző indul. Hányféleképpen alakulhat ki az 1., 2. és 3. helyezés (holtverseny nincs)?`,
    steps: [
      {
        text: `A 9 versenyzőből 3-at választunk ki úgy, hogy **a sorrend számít** (arany, ezüst, bronz különböző), és **ismétlés nincs**: ez 9 elem 3-adosztályú ismétlés nélküli variációja.`,
        figure: <VariationPodium n={9} k={3} title="9 úszóból 3 dobogós hely (ismétlés nélkül)" />,
      },
      {
        text: `A 3 tényezős csökkenő szorzattal:
$$
V_9^3 = 9 \\cdot 8 \\cdot 7 = 504.
$$`,
      },
    ],
    answer: `$504$-féle dobogó lehetséges.`,
  },
  {
    type: 'example',
    title: 'Számzáras kerékpárlakat',
    difficulty: 1,
    basedOn: 'Ismétléses variáció',
    levels: KOZEP,
    problem: `Egy kerékpárlakat kódja 4 tárcsából áll, mindegyiken a $0, 1, 2, \\dots, 9$ számjegyek szerepelnek.
a) Összesen hány különböző kód állítható be?
b) Hány olyan kód van, amelyben minden számjegy különböző?`,
    steps: [
      {
        text: `**a)** Mind a 4 helyre 10 számjegy választható, ismétlés megengedett (ismétléses variáció):
$$
10^4 = 10\\,000.
$$`,
        figure: (
          <RepetitionVariationCode
            slots={4}
            choices={10}
            label="4 tárcsás lakat (0–9, ismétléssel)"
            formula="10⁴ = 10 000"
          />
        ),
      },
      {
        text: `**b)** Ha minden számjegy különböző, akkor ismétlés nélküli variációról van szó (itt a $0$ is állhat az első helyen, mert ez kód, nem négyjegyű szám!):
$$
V_{10}^4 = 10 \\cdot 9 \\cdot 8 \\cdot 7 = 5040.
$$`,
      },
    ],
    answer: `a) $10\\,000$; b) $5040$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Jelzőzászlók egy rúdon',
    difficulty: 2,
    basedOn: 'Ismétléses permutáció',
    problem: `Egy hajón 7 jelzőzászlót húznak fel egymás alá egy kötélre: 3 egyforma pirosat, 2 egyforma kéket és 2 egyforma fehéret. Hány különböző jelzés alkotható mind a 7 zászló felhasználásával?`,
    steps: [
      {
        text: `Minden zászlót felhasználunk, a sorrend számít, de az azonos színű zászlók egymástól megkülönböztethetetlenek → **ismétléses permutáció**.`,
      },
      {
        text: `Ellenőrizzük a darabszámokat: $3 + 2 + 2 = 7$. A különböző jelzések száma:
$$
P_7^{3, 2, 2} = \\frac{7!}{3! \\cdot 2! \\cdot 2!} = \\frac{5040}{6 \\cdot 2 \\cdot 2} = \\frac{5040}{24} = 210.
$$`,
      },
    ],
    answer: `$210$ különböző jelzés alkotható.`,
  },
  {
    type: 'example',
    title: 'Képeslapok barátoknak: ismétléssel vagy anélkül?',
    difficulty: 2,
    basedOn: 'Döntési térkép: permutáció vagy variáció?',
    problem: `Nóra 4 különböző nyaralási képeslapot vett, és 6 barátja közül szeretné elküldeni őket.
a) Hányféleképpen küldheti el a 4 lapot, ha egy barát legfeljebb egy lapot kaphat?
b) Hányféleképpen küldheti el, ha egy barát akár több (vagy mind a 4) lapot is kaphat?`,
    steps: [
      {
        text: `Mivel a 4 képeslap **különböző**, mindegyik laphoz kiválasztunk egy címzettet a 6 barát közül (azaz a sorrend számít).`,
      },
      {
        text: `**a)** Egy barát legfeljebb egy lapot kaphat → **ismétlés nélküli variáció**: az 1. laphoz 6, a 2. laphoz 5, a 3.-hoz 4, a 4.-hez 3 barát választható:
$$
V_6^4 = 6 \\cdot 5 \\cdot 4 \\cdot 3 = 360.
$$`,
      },
      {
        text: `**b)** Egy barát több lapot is kaphat → **ismétléses variáció**: mind a 4 laphoz függetlenül 6 címzett választható:
$$
6^4 = 1296.
$$`,
      },
    ],
    answer: `a) $360$-féleképpen; b) $1296$-féleképpen.`,
  },
  {
    type: 'example',
    title: '5-tel osztható négyjegyű számok',
    difficulty: 2,
    basedOn: 'Számképzés és gyakorlati feltételek',
    problem: `Hány olyan 4-jegyű, 5-tel osztható szám képezhető a $0, 1, 2, 3, 4, 5$ számjegyekből, amelyben minden számjegy különböző?`,
    steps: [
      {
        text: `Egy szám akkor osztható $5$-tel, ha az utolsó jegye $0$ vagy $5$. Mivel a $0$ nem állhat az első helyen, és ismétlés nincs, **bontsuk két esetre** az utolsó jegy szerint!`,
      },
      {
        text: `**1. eset: az utolsó jegy $0$** ($1$ lehetőség). Ekkor a $0$ már foglalt, így az első helyre a maradék $5$ jegyből bármelyik kerülhet, a 2. helyre $4$, a 3. helyre $3$:
$$
5 \\cdot 4 \\cdot 3 \\cdot 1 = 60.
$$`,
      },
      {
        text: `**2. eset: az utolsó jegy $5$** ($1$ lehetőség). Az első helyre nem kerülhet $0$ és $5$, tehát $4$ lehetőség van. A 2. helyre a $0$ már visszajön, így $4$ marad, a 3. helyre $3$:
$$
4 \\cdot 4 \\cdot 3 \\cdot 1 = 48.
$$`,
      },
      {
        text: `A két eset kizárja egymást: $60 + 48 = 108$.`,
      },
    ],
    answer: `$108$ ilyen négyjegyű szám van.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: '4000-nél nagyobb páros számok',
    difficulty: 3,
    basedOn: 'Számképzés és gyakorlati feltételek',
    problem: `Hány 4000-nél nagyobb, páros, 4-jegyű szám képezhető az $1, 2, 3, 4, 5, 6$ számjegyekből ismétlés nélkül?`,
    steps: [
      {
        text: `Az első jegy $4$, $5$ vagy $6$ lehet (hogy a szám $4000$-nél nagyobb legyen), az utolsó jegy pedig $2$, $4$ vagy $6$ (hogy páros legyen). Mivel a $4$ és a $6$ mindkét feltételben szerepel, bontsunk esetekre az **első jegy** szerint.`,
      },
      {
        text: `**1. eset: az első jegy $5$** ($1$ lehetőség, páratlan). Ekkor mindhárom páros jegy ($2, 4, 6$) szabad az utolsó helyre ($3$ lehetőség). A két középső helyre a maradék $4$ jegyből választunk sorrendben ($4 \\cdot 3 = 12$):
$$
1 \\cdot 4 \\cdot 3 \\cdot 3 = 36.
$$`,
      },
      {
        text: `**2. eset: az első jegy $4$ vagy $6$** ($2$ lehetőség, páros). Ekkor az utolsó helyre csak a maradék $2$ páros jegy kerülhet ($2$ lehetőség). A két középső helyre ismét $4 \\cdot 3 = 12$:
$$
2 \\cdot 4 \\cdot 3 \\cdot 2 = 48.
$$`,
      },
      {
        text: `Összesen: $36 + 48 = 84$.`,
      },
    ],
    answer: `$84$ ilyen szám képezhető.`,
  },
  {
    type: 'example',
    title: 'Hatjegyű szám ismétlődő számjegyekből (nullával)',
    difficulty: 3,
    basedOn: 'Ismétléses permutáció',
    problem: `Hány különböző 6-jegyű szám képezhető a $0, 1, 1, 2, 2, 2$ számjegyek mindegyikének pontosan egyszeri felhasználásával?`,
    steps: [
      {
        text: `**1. út (komplementerrel):** Az összes 6-elemű sorrend (a $0$-val kezdődőket is beleértve):
$$
P_6^{1, 2, 3} = \\frac{6!}{1! \\cdot 2! \\cdot 3!} = \\frac{720}{12} = 60.
$$`,
      },
      {
        text: `Vonjuk ki a $0$-val kezdődő sorrendeket! Ha az első helyen $0$ áll, a maradék 5 helyre a $1, 1, 2, 2, 2$ jegyek kerülnek:
$$
P_5^{2, 3} = \\frac{5!}{2! \\cdot 3!} = \\frac{120}{12} = 10.
$$`,
      },
      {
        text: `Az érvényes 6-jegyű számok száma: $60 - 10 = 50$.
*(Ellenőrzés esetszétválasztással: $1$-gyel kezdődik $\\frac{5!}{3!} = 20$, $2$-vel kezdődik $\\frac{5!}{2!\\cdot 2!} = 30$, összesen $50$ ✓.)*`,
      },
    ],
    answer: `$50$ különböző hatjegyű szám képezhető.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Tantárgyanként rendezett könyvek',
    difficulty: 3,
    basedOn: 'Szomszédos elemek: az összekötözés módszere',
    levels: EMELT,
    problem: `Egy polcon 4 különböző magyar-, 3 különböző történelem- és 2 különböző földrajzkönyv áll.
a) Hányféleképpen rendezhetők sorba úgy, hogy az azonos tantárgyú könyvek egymás mellett legyenek?
b) Hányféleképpen rendezhetők sorba úgy, hogy a 2 földrajzkönyv NE kerüljön egymás mellé?`,
    steps: [
      {
        text: `**a)** Kötözzük össze az egyes tantárgyak könyveit 1-1 blokká! Így 3 blokkunk van, amelyek külső sorrendje $3! = 6$. A blokkok belső sorrendjei rendre $4! = 24$, $3! = 6$ és $2! = 2$:
$$
3! \\cdot 4! \\cdot 3! \\cdot 2! = 6 \\cdot 24 \\cdot 6 \\cdot 2 = 1728.
$$`,
        figure: (
          <AdjacentBlock
            blockItems={['F₁', 'F₂']}
            otherItems={['M', 'T', '…']}
            summary="b) komplementer: 9! − 8! · 2! = 282 240"
          />
        ),
      },
      {
        text: `**b)** Összesen $4 + 3 + 2 = 9$ könyv van, az összes sorrend $9! = 362\\,880$. Ha a 2 földrajzkönyv **egymás mellett** van, akkor $8$ egységet rendezünk sorba ($8!$) és a blokkon belül $2!$ a sorrend, ez $8! \\cdot 2! = 80\\,640$.`,
      },
      {
        text: `Kivonással: $9! - 8! \\cdot 2! = 8!(9 - 2) = 7 \\cdot 40\\,320 = 282\\,240$.`,
      },
    ],
    answer: `a) $1728$; b) $282\\,240$.`,
  },
  {
    type: 'example',
    title: 'Osztályfotó: nem szomszédos és pontosan két szomszédos lány',
    difficulty: 3,
    basedOn: 'Nem szomszédos elemek: a résekbe ültetés',
    levels: EMELT,
    problem: `5 fiú és 3 lány egy sorba áll egy fényképhez.
a) Hányféleképpen állhatnak sorba úgy, hogy semelyik két lány ne álljon egymás mellett?
b) Hányféleképpen állhatnak sorba úgy, hogy pontosan két lány álljon egymás mellett (a harmadik külön)?`,
    steps: [
      {
        text: `**a)** Állítsuk fel előbb az 5 fiút ($5! = 120$). Közöttük és a két szélen $5 + 1 = 6$ rés keletkezik. A 3 lányt ebbe a 6 résbe helyezzük (minden résbe legfeljebb egyet) sorrendben:
$$
5! \\cdot V_6^3 = 120 \\cdot 6 \\cdot 5 \\cdot 4 = 120 \\cdot 120 = 14\\,400.
$$`,
      },
      {
        text: `**b)** Válasszuk ki sorrendben a 2 egymás mellett álló lányt: $V_3^2 = 3 \\cdot 2 = 6$ (a 3. lány automatikusan a különálló lesz). Most 2 különböző „lány-egységünk” van (a pár és az egyedüli lány), amelyeket az 5 fiú által képzett 6 résből 2 különböző résbe teszünk sorrendben: $V_6^2 = 6 \\cdot 5 = 30$.`,
      },
      {
        text: `Így a kedvező sorrendek száma:
$$
5! \\cdot V_3^2 \\cdot V_6^2 = 120 \\cdot 6 \\cdot 30 = 21\\,600.
$$
*(Ellenőrzés: $3$ lány egyben $6!\\cdot 3! = 4320$; $4320 + 21\\,600 + 14\\,400 = 40\\,320 = 8!$ ✓.)*`,
      },
    ],
    answer: `a) $14\\,400$; b) $21\\,600$.`,
  },
  {
    type: 'example',
    title: 'Nyolc barát a körasztalnál',
    difficulty: 3,
    basedOn: 'Körben ülés (körpermutáció)',
    levels: EMELT,
    problem: `8 barát – köztük Anna és Béla – egy körasztal köré ül (csak a relatív elhelyezkedés számít).
a) Hányféle ülésrend lehetséges feltétel nélkül?
b) Hányféleképpen ülhetnek le, ha Anna és Béla egymás mellett ül?
c) Hányféleképpen ülhetnek le, ha Anna és Béla pontosan egymással szemben ül?`,
    steps: [
      {
        text: `**a)** 8 fő körasztalnál: $(8 - 1)! = 7! = 5040$.`,
        figure: (
          <CircularTable
            seats={['A (fix)', 'B', 'C', 'D', 'E', 'F', 'G', 'H']}
            captionText="8 fő körben: (8 − 1)! = 7! = 5040"
          />
        ),
      },
      {
        text: `**b)** Kötözzük össze Annát és Bélát 1 blokká! Így 7 egység ül körbe: $(7 - 1)! = 6! = 720$. A blokkon belül Anna és Béla 2-féleképpen ülhet ($2! = 2$):
$$
6! \\cdot 2! = 720 \\cdot 2 = 1440.
$$`,
      },
      {
        text: `**c)** Rögzítsük Anna helyét ($1$ lehetőség). Ekkor Béla helye egyértelműen meghatározott (pontosan Annával szemben: $1$ lehetőség). A maradék 6 szék mind megkülönböztetett Annához képest, így a maradék 6 főt $6! = 720$-féleképpen ültethetjük le.`,
      },
    ],
    answer: `a) $5040$; b) $1440$; c) $720$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Az alap és a kitevő felcserélése (nᵏ vs. kⁿ)',
    wrong: `„5 különböző levelet dobunk be 3 postaládába. Ez $5^3 = 125$-féleképpen lehetséges.”`,
    why: `A kitevő mindig a **döntések (helyek) száma**, az alap pedig az **egy döntéshez tartozó lehetőségek száma**. Itt minden egyes *levélről* döntjük el, melyik postaládába kerül (5 döntés, mindegyiknél 3 választás).`,
    right: `Minden levél 3 postaládába kerülhet: $3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3 = 3^5 = 243$.`,
  },
  {
    type: 'mistake',
    title: 'Ismétléses permutáció nevezője: összeadás vagy faktoriális nélkül',
    wrong: `„Az ALMAFA szó anagrammáinak száma $\\frac{6!}{3} = 240$ (vagy a MAMA szónál $\\frac{4!}{2! + 2!} = 6$).”`,
    why: `Az azonos elemek egymás közti cseréinek száma $k_i!$, és a különböző betűfajták cseréi **egymástól függetlenek**, ezért a nevezőben a faktoriálisokat **összeszorozzuk**! A MAMA példában csak véletlen egybeesés, hogy $2! + 2! = 2! \\cdot 2! = 4$; például 3 db A és 2 db B esetén $3! + 2! = 8 \\ne 3! \\cdot 2! = 12$.`,
    right: `ALMAFA: $\\frac{6!}{3!} = \\frac{720}{6} = 120$. Általánosan: $\\frac{n!}{k_1! \\cdot k_2! \\cdots k_m!}$.`,
  },
  {
    type: 'mistake',
    title: 'Az összekötözött blokk belső sorrendjének elfelejtése',
    levels: EMELT,
    wrong: `„6 könyv közül 3 matekkönyv egymás mellett áll: összekötjük őket, így 4 egység van, a válasz $4! = 24$.”`,
    why: `A $4!$ csak a blokk és a többi könyv **külső sorrendjét** adja meg, de a 3 különböző matekkönyv a blokkon belül is $3! = 6$-féleképpen cserélheti fel magát.`,
    right: `Mindig szorozz a blokk belső sorrendjével: $4! \\cdot 3! = 24 \\cdot 6 = 144$.`,
  },
  {
    type: 'mistake',
    title: 'Körben ülésnél n! használata (n − 1)! helyett',
    levels: EMELT,
    wrong: `„7 barát egy körasztal köré ül (csak a szomszédság számít). Ez $7! = 5040$-féleképpen lehetséges.”`,
    why: `A körasztalnál nincs „első” szék: a kör elforgatásával $7$ különböző lineáris sorrend ugyanazt a relatív ülésrendet adja.`,
    right: `1 embert rögzítünk (vagy elosztunk $7$-tel): $(7 - 1)! = 6! = 720$.`,
  },
  {
    type: 'mistake',
    title: 'Három nem szomszédos elem rossz komplementere',
    levels: EMELT,
    wrong: `„4 fiú és 3 lány sorba áll, semelyik két lány ne legyen egymás mellett: $7! - 5! \\cdot 3! = 5040 - 720 = 4320$.”`,
    why: `Az $5! \\cdot 3!$ csak azokat az eseteket vonja le, amikor **mindhárom** lány egyben áll. Benne maradnak azok az esetek, ahol *pontosan két* lány áll egymás mellett!`,
    right: `3 vagy több elemnél használd a **résekbe ültetést**: 4 fiú között 5 rés van, így $4! \\cdot V_5^3 = 24 \\cdot 60 = 1440$.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Ötjegyű belépőkód (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `Egy raktár 5-jegyű belépőkódját az $1, 2, 3, 4, 5, 6, 7$ számjegyekből állítják össze.
a) Hány különböző kód alkotható, ha egy számjegy többször is szerepelhet? (1 pont)
b) Hány különböző kód alkotható, ha minden számjegy különböző? (1 pont)
c) Hány olyan különböző számjegyekből álló kód van, amely páros számjegyre végződik? (2 pont)`,
    steps: [
      { text: `**a)** Mind az 5 helyre 7 számjegy választható: $7^5 = 16\\,807$.` },
      { text: `**b)** Ismétlés nélküli variáció: $V_7^5 = 7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 = 2520$.` },
      {
        text: `**c)** Az utolsó helyre páros számjegy kerül ($2, 4$ vagy $6$: $3$ lehetőség). Az első négy helyre a maradék $6$ számjegyből választunk ismétlés nélkül: $V_6^4 = 6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$. Összesen $3 \\cdot 360 = 1080$.`,
      },
    ],
    answer: `a) $16\\,807$; b) $2520$; c) $1080$.`,
    scoring: [
      `a) 1 pont: $7^5 = 16\\,807$ (a hatványalak is elfogadható, ha a feladat nem kér pontos értéket, de a kiszámítás ajánlott).`,
      `b) 1 pont: $7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 = 2520$.`,
      `c) 2 pont: 1 pont a helyes esetszám-szorzat felírásáért ($3 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3$), 1 pont az $1080$-as végeredményért. *Akkor is jár a 2 pont, ha a vizsgázó szimmetriával ($\\frac{3}{7} \\cdot 2520 = 1080$) számol.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Sportnap és jelzőzászlók (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Egy iskolai sportnapon 8 tanuló – köztük Dóra – indul a 400 méteres futás döntőjében (holtverseny nem fordul elő). A célvonalnál 6 zászlót tűznek ki függőleges sorban egy rúdra: 3 egyforma pirosat, 2 egyforma kéket és 1 sárgát.
a) Hányféle befutási sorrend lehetséges a 8 futó között? (2 pont)
b) Hányféleképpen alakulhat ki az 1., 2. és 3. helyezés? (3 pont)
c) Hány olyan dobogós sorrend lehetséges, amelyben Dóra az 1. helyen végez? (3 pont)
d) Hány különböző sorrendben tűzhető ki a 6 zászló a rúdra? (4 pont)`,
    steps: [
      { text: `**a)** 8 különböző versenyző teljes sorba rendezése: $8! = 40\\,320$.` },
      { text: `**b)** 8 versenyzőből 3 dobogós hely sorrendben, ismétlés nélkül: $V_8^3 = 8 \\cdot 7 \\cdot 6 = 336$.` },
      { text: `**c)** Dóra rögzítve van az 1. helyen ($1$ eset). A 2. helyre a maradék $7$, a 3. helyre a maradék $6$ futó érhet be: $1 \\cdot 7 \\cdot 6 = 42$.` },
      { text: `**d)** Ismétléses permutáció $3$ piros, $2$ kék és $1$ sárga zászlóval: $\\frac{6!}{3! \\cdot 2! \\cdot 1!} = \\frac{720}{6 \\cdot 2} = 60$.` },
    ],
    answer: `a) $40\\,320$; b) $336$; c) $42$; d) $60$.`,
    scoring: [
      `a) 2 pont: 1 pont a $8!$ felismeréséért, 1 pont a $40\\,320$ értékért.`,
      `b) 3 pont: 1 pont az ismétlés nélküli variáció felismeréséért, 1 pont a $8 \\cdot 7 \\cdot 6$ felírásáért, 1 pont a $336$-os válaszért.`,
      `c) 3 pont: 1 pont Dóra rögzítéséért, 1 pont a $7 \\cdot 6$ szorzatért, 1 pont a $42$-es válaszért. *(Szimmetriával: $336 / 8 = 42$ szintén teljes pontszám.)*`,
      `d) 4 pont: 1 pont az ismétléses permutáció felismeréséért, 2 pont a $\\frac{6!}{3! \\cdot 2!}$ képlet helyes felírásáért, 1 pont a $60$-as végeredményért. *Ha a nevezőben a faktoriális elmarad ($\\frac{6!}{3 \\cdot 2}$), legfeljebb 1 pont adható.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hattagú zsűri asztalnál és körasztalnál',
    points: 14,
    levels: EMELT,
    problem: `Egy 6 tagú zsűriben 4 férfi és 2 nő van.
a) Hányféleképpen ülhetnek le egy egyenes asztal egyik oldalára úgy, hogy a két nő egymás mellett üljön? (3 pont)
b) Hányféleképpen ülhetnek le az egyenes asztalhoz úgy, hogy a két nő között pontosan két férfi üljön? (5 pont)
c) A zsűri ezután egy 6 székű körasztal köré ül (csak a relatív elhelyezkedés számít). Hányféleképpen ülhetnek le úgy, hogy a két nő NE üljön egymás mellett? (6 pont)`,
    steps: [
      { text: `**a)** A 2 nő 1 blokk: így $5$ egység sorba rendezése $5! = 120$, a blokkon belül a 2 nő sorrendje $2! = 2$, összesen $5! \\cdot 2! = 240$.` },
      {
        text: `**b)** Készítsünk 4 fős blokkot: (nő, férfi, férfi, nő). A két nő sorrendje $2! = 2$, a köztük ülő 2 férfi kiválasztása sorrendben $V_4^2 = 4 \\cdot 3 = 12$. A 4 fős blokk a maradék 2 férfival együtt $3$ egységet alkot, ezek sorrendje $3! = 6$. Összesen: $2 \\cdot 12 \\cdot 6 = 144$.
*(Másképp: a két nő helypárja $(1,4)$, $(2,5)$ vagy $(3,6)$, azaz $3$ eset; a két nő sorrendje $2!$, a 4 férfié $4! = 24$; összesen $3 \\cdot 2 \\cdot 24 = 144$.)*`,
      },
      {
        text: `**c)** 6 fő körasztalnál összesen $(6 - 1)! = 5! = 120$-féleképpen ülhet le. Ha a két nő egymás mellett ül, akkor $5$ egység ül körben ($(5 - 1)! = 4! = 24$), és a két nő belső sorrendje $2! = 2$, ez $48$ eset. Tehát nem ülnek egymás mellett: $120 - 48 = 72$ esetben.`,
      },
    ],
    answer: `a) $240$; b) $144$; c) $72$.`,
    scoring: [
      `a) 3 pont: 1 pont a blokk-módszerért ($5!$), 1 pont a belső sorrendért ($2!$), 1 pont a $240$-ért.`,
      `b) 5 pont: 1 pont a két nő helypárjainak ($3$ eset) vagy a 4 fős blokk szerkezetének felírásáért; 1 pont a két nő $2!$ sorrendjéért; 2 pont a férfiak elhelyezéséért ($4!$ vagy $V_4^2 \\cdot 3!$); 1 pont a $144$-es végeredményért.`,
      `c) 6 pont: 2 pont az összes körben ülésért ($5! = 120$); 2 pont a szomszédos esetért ($4! \\cdot 2! = 48$); 1 pont a kivonás gondolatáért; 1 pont a $72$-es végeredményért. *(Közvetlen rögzítéssel: 1. nő fix, 2. nő 3 helyre ülhet, 4 férfi $4!$ → $3 \\cdot 24 = 72$ szintén 6 pont.)*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Variációs egyenlet, 4-gyel osztható számok, házaspárok',
    points: 16,
    levels: EMELT,
    problem: `a) Oldd meg a pozitív egész számok halmazán a $V_n^3 = 6 \\cdot V_n^2$ egyenletet! (4 pont)
b) Hány különböző 5-jegyű, 4-gyel osztható szám képezhető a $0, 1, 2, 3, 4, 5$ számjegyekből ismétlés nélkül? (7 pont)
c) 5 házaspár egy 10 személyes körasztal köré ül (csak a relatív elhelyezkedés számít). Hányféleképpen ülhetnek le úgy, hogy minden házaspár két tagja egymás mellett üljön? (5 pont)`,
    steps: [
      {
        text: `**a)** Értelmezési tartomány: $n \\ge 3$ egész. Írjuk fel a variációkat szorzatként: $n(n - 1)(n - 2) = 6\\,n(n - 1)$. Mivel $n(n - 1) > 0$, oszthatunk vele: $n - 2 = 6 \\Rightarrow n = 8$. Ellenőrzés: $V_8^3 = 336 = 6 \\cdot 56 = 6 \\cdot V_8^2$ ✓.`,
      },
      {
        text: `**b)** Egy szám akkor osztható $4$-gyel, ha az utolsó két jegyből alkotott szám osztható $4$-gyel. Bontsuk két esetre aszerint, hogy az utolsó két jegy között szerepel-e a $0$:
- **1. eset (van $0$ a végződésben):** $04$, $20$, $40$ ($3$ végződés). A $0$ már elment, így az első 3 helyre a maradék $4$ jegyből $V_4^3 = 4 \\cdot 3 \\cdot 2 = 24$-féleképpen választhatunk → $3 \\cdot 24 = 72$.
- **2. eset (nincs $0$ a végződésben):** $12$, $24$, $32$, $52$ ($4$ végződés). A maradék $4$ jegyben benne van a $0$: az 1. helyre $3$ jegy kerülhet (nem $0$), a 2. helyre $3$ ($0$ visszajön), a 3. helyre $2$ → $3 \\cdot 3 \\cdot 2 = 18$. Összesen $4 \\cdot 18 = 72$.
Mindösszesen: $72 + 72 = 144$.`,
      },
      {
        text: `**c)** Minden házaspárt összekötözünk 1 blokká → $5$ blokk körasztalnál: $(5 - 1)! = 4! = 24$. Mind az $5$ házaspáron belül $2! = 2$ sorrend lehetséges, ez $2^5 = 32$. Összesen: $24 \\cdot 32 = 768$.`,
      },
    ],
    answer: `a) $n = 8$; b) $144$; c) $768$.`,
    scoring: [
      `a) 4 pont: 1 pont a feltétel ($n \\ge 3$) és a variációk felírása; 2 pont az egyszerűsítés és $n = 8$; 1 pont az ellenőrzés.`,
      `b) 7 pont: 1 pont a 4-gyel való oszthatóság feltételéért; 2 pont a 7 megfelelő kétjegyű végződés hiánytalan felsorolásáért (3 db 0-val + 4 db 0 nélkül); 2 pont a két eset külön kezeléséért és a $72$ + $72$ kiszámításáért; 2 pont az összegzésért és a $144$-es válaszért.`,
      `c) 5 pont: 2 pont az 5 blokk körbe ültetéséért ($(5 - 1)! = 24$); 2 pont a blokkok belső sorrendjéért ($2^5 = 32$); 1 pont a $768$-as végeredményért. *Ha a vizsgázó $5! \\cdot 2^5$-öt ír, 2 pontot veszít.*`,
    ],
  },
];
