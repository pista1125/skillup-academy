import type { ExamType, LessonBlock } from '../../../types';
import { TreeDiagram } from '../../../figures/TreeDiagram';
import { SlotDiagram } from '../../../figures/SlotDiagram';
import { GluedBlock, HandshakeGraph, LetterTiles, OrderingsGrid, PeopleRow, Podium, PolygonDiagonals } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const DEFG = ['D', 'E', 'F', 'G'];

export const sorrendekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a sorrendes és kiválasztásos feladatok gyakran **több részkérdésből** állnak: az első még egyszerű sorba állítás, a későbbiekben jön a feltétel (valaki a szélén, két ember egymás mellett), vagy kiderül, hogy **nem számít a sorrend** (bizottság, kézfogás, meccsek). A pontot jellemzően a **helyes gondolatmenetért** adják: írd le a szorzatot és azt is, miért osztasz.`,
    typicalTasks: [
      'Hányféleképpen ülhetnek le / állhatnak sorba, ha két ember egymás mellett (nem egymás mellett) van?',
      'Hány mérkőzés, kézfogás, átló van?',
      'Hányféleképpen választható ki egy csapat, illetve hányféleképpen oszthatók ki a tisztségek?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a sorrendek többnyire **hétköznapi helyzetben** jönnek elő: sorban állás, könyvek a polcon, verseny dobogója, kézfogás, körmérkőzés. A legfontosabb döntés: **számít-e a sorrend**? Ha nem, ne felejts el 2-vel osztani.`,
    typicalTasks: [
      'Hányféle sorrendben állhatnak / ülhetnek?',
      'Hányféle lehet a dobogó (az első három hely)?',
      'Hány kézfogás / hány mérkőzés volt?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén gyakran kérik, hogy **írd fel az összes sorrendet** vagy az összes párt, és számold meg őket. Dolgozz rendben: először rögzítsd, ki áll elöl, a párokat pedig „előre nézve” sorold fel, így semmi sem marad ki, és semmit sem írsz fel kétszer.`,
    typicalTasks: [
      'Hányféle sorrendben állhat be 3 (vagy 4) gyerek?',
      'Hány kézfogás történt? Hány meccset játszottak?',
      'Írd fel az összes lehetőséget!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Sorban állás a büfénél',
    difficulty: 1,
    basedOn: 'Sorba állítás rendszeres felsorolással',
    problem: `**Rita (R)**, **Soma (S)** és **Tímea (T)** sorba áll a büfénél. Írd fel az összes lehetséges sorrendet! Hány sorrend van?`,
    figure: <PeopleRow people={['R', 'S', 'T']} names={['Rita', 'Soma', 'Tímea']} />,
    steps: [
      { text: `Először **Rita** áll elöl. Mögötte Soma és Tímea kétféleképpen állhat: **RST**, **RTS**.` },
      { text: `Most **Soma** áll elöl: **SRT**, **STR**.` },
      { text: `Végül **Tímea** áll elöl: **TRS**, **TSR**.` },
      {
        text: `Mindhárom gyerek lehet elöl, és mindegyikük mögött 2 sorrend van: $3 \\cdot 2 = 6$.`,
        figure: <OrderingsGrid orders={['RST', 'RTS', 'SRT', 'STR', 'TRS', 'TSR']} people={['R', 'S', 'T']} columns={3} columnTitles={['Rita elöl', 'Soma elöl', 'Tímea elöl']} />,
      },
    ],
    answer: `**6** sorrend: RST, RTS, SRT, STR, TRS, TSR.`,
  },
  {
    type: 'example',
    title: 'Kézfogások',
    difficulty: 1,
    basedOn: 'Párok: amikor a sorrend nem számít',
    problem: `**Dani**, **Emma**, **Feri** és **Gréta** az iskola kapujában találkoznak, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
    figure: <HandshakeGraph labels={DEFG} edges="none" />,
    steps: [
      { text: `Számít a sorrend? Nem: ha Dani kezet fog Emmával, az ugyanaz a kézfogás, mint ha Emma fogna kezet Danival.` },
      { text: `„Előre nézve” soroljuk fel: Dani: D–E, D–F, D–G (3). Emma: E–F, E–G (2). Feri: F–G (1). Gréta már mindenkivel kezet fogott.` },
      { text: `Rajzban: minden kézfogás egy vonal a két gyerek között.`, figure: <HandshakeGraph labels={DEFG} /> },
      { text: `Összesen $3 + 2 + 1 = 6$ kézfogás.` },
      {
        text: `*Szorzással is kijön:* mindenki 3 kezet fog meg, $4 \\cdot 3 = 12$, de így minden kézfogást kétszer számoltunk (mindkét résztvevőnél), tehát $12 : 2 = 6$.`,
      },
    ],
    answer: `**6** kézfogás.`,
  },
  {
    type: 'example',
    title: 'Négy könyv a polcon',
    difficulty: 1,
    basedOn: 'Ágrajzból szorzat: hány sorrend van?',
    problem: `Zsófi négy különböző könyvet tesz egymás mellé a polcra: egy mesekönyvet, egy atlaszt, egy szótárt és egy regényt. Hányféle sorrendben teheti őket?`,
    steps: [
      {
        text: `Kezdjük ágrajzzal! A **bal szélső** helyre 4 könyv közül választhat. Rajzoljuk le az egyik ágat, amikor a mesekönyv (M) kerül balra: mögötte a másik három (A, S, R) jön.`,
        figure: (
          <TreeDiagram
            branches={[
              {
                label: 'M',
                children: ['A', 'S', 'R'].map((a) => ({
                  label: a,
                  children: ['A', 'S', 'R'].filter((b) => b !== a).map((b) => ({
                    label: b,
                    children: ['A', 'S', 'R'].filter((c) => c !== a && c !== b).map((c) => ({ label: c })),
                  })),
                })),
              },
            ]}
            columnTitles={['1.', '2.', '3.', '4.']}
            pathSeparator=""
            showPaths={false}
          />
        ),
      },
      { text: `Ezen az egy ágon 6 ágvég van: a mesekönyv után a másik három könyv $3 \\cdot 2 \\cdot 1 = 6$-féle sorrendben jöhet.` },
      { text: `Ugyanennyi ág indul az atlaszból, a szótárból és a regényből is. Minden ágon ugyanannyi a folytatás, ezért szorozhatunk: $4 \\cdot 6 = 24$.` },
      {
        text: `Helyenként gondolva: az 1. helyre 4, a 2.-ra 3, a 3.-ra 2, a 4.-re 1 könyv jut.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '4', label: '1. hely' },
              { value: '3', label: '2. hely' },
              { value: '2', label: '3. hely' },
              { value: '1', label: '4. hely' },
            ]}
            result="24"
          />
        ),
      },
    ],
    answer: `$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ sorrendben.`,
  },
  {
    type: 'example',
    title: 'Fagyi pohárban és tölcsérben',
    difficulty: 2,
    basedOn: 'Számít-e a sorrend?',
    problem: `A fagylaltozóban vanília, csoki, eper és citrom fagyi kapható. Bori két **különböző** gombócot kér.
a) Hányféleképpen választhat, ha a két gombóc egy **pohárba** kerül egymás mellé?
b) Hányféleképpen kérheti, ha a gombócok egy **tölcsérben egymás tetejére** kerülnek, és Borinak az is számít, melyik van felül?`,
    steps: [
      {
        text: `**a)** A pohárban mindegy, melyiket teszik be előbb: a „vanília + csoki” ugyanaz, mint a „csoki + vanília”. Itt **párokat** keresünk, „előre nézve”:
- vanília: V–Cs, V–E, V–Ci
- csoki: Cs–E, Cs–Ci
- eper: E–Ci

Ez $3 + 2 + 1 = 6$ pár.`,
      },
      {
        text: `**b)** A tölcsérben **számít a sorrend**: a vanília alul és csoki felül más fagyi, mint fordítva. Minden párból tehát **két** tölcsér lesz: $6 \\cdot 2 = 12$.`,
      },
      { text: `*Másképp:* az alsó gombóc 4-féle lehet, a felső a maradék 3-féle: $4 \\cdot 3 = 12$. ✓` },
    ],
    answer: `a) **6**; b) **12**.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok', levels: FELSO },
  {
    type: 'example',
    title: 'Dobogó',
    difficulty: 2,
    basedOn: 'Részleges sorrend: dobogó',
    levels: FELSO,
    problem: `Az iskolai úszóversenyen 9 tanuló indul a döntőben (holtverseny nincs).
a) Hányféle lehet a dobogó, azaz az első három helyezett sorrendben?
b) Hányféle lehet a dobogó, ha tudjuk, hogy Olivér biztosan nyer?`,
    figure: <Podium values={['?', '?', '?']} />,
    steps: [
      {
        text: `**a)** A sorrend számít (az 1. és a 2. hely nem cserélhető fel). Az 1. helyre 9, a 2.-ra 8, a 3.-ra 7 tanuló közül kerülhet valaki. A többiek sorrendje nem érdekel, ezért 3 tényező kell.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '9', label: '1. hely' },
              { value: '8', label: '2. hely' },
              { value: '7', label: '3. hely' },
            ]}
            result="504"
          />
        ),
      },
      {
        text: `**b)** Az 1. hely már eldőlt: ott csak 1 lehetőség van (Olivér). A 2. helyre a többi 8, a 3.-ra a maradék 7 kerülhet: $1 \\cdot 8 \\cdot 7 = 56$.`,
      },
    ],
    answer: `a) $9 \\cdot 8 \\cdot 7 = 504$; b) $8 \\cdot 7 = 56$.`,
  },
  {
    type: 'example',
    title: 'Körmérkőzés',
    difficulty: 2,
    basedOn: 'Párok: amikor a sorrend nem számít',
    levels: FELSO,
    problem: `Egy kosárlabdatornán 6 csapat vesz részt, és mindenki mindenkivel pontosan egyszer játszik.
a) Hány mérkőzést játszanak összesen?
b) Hány mérkőzés lenne, ha minden csapat mindegyik ellenfelével kétszer játszana (egyszer otthon, egyszer idegenben)?
c) Egy másik tornán, ahol szintén mindenki mindenkivel egyszer játszott, összesen 21 mérkőzés volt. Hány csapat indult?`,
    steps: [
      {
        text: `**a)** Minden csapat 5 ellenféllel játszik: $6 \\cdot 5 = 30$. De így minden meccset kétszer számoltunk (mindkét csapatnál), tehát $30 : 2 = 15$.`,
        figure: <HandshakeGraph labels={['A', 'B', 'C', 'D', 'E', 'F']} edges="from" />,
      },
      { text: `**b)** Most az „A otthon, B idegenben” és a „B otthon, A idegenben” két külön meccs: a sorrend számít, nem osztunk: $6 \\cdot 5 = 30$.` },
      {
        text: `**c)** Keressük azt a csapatszámot, amelyre $\\dfrac{n \\cdot (n-1)}{2} = 21$, vagyis $n \\cdot (n-1) = 42$. Próbálgatással: $6 \\cdot 5 = 30$ (kevés), $7 \\cdot 6 = 42$. ✓`,
      },
    ],
    answer: `a) 15; b) 30; c) **7** csapat.`,
  },

  // ── Felvételi szintű feladatok ─────────────────────────────
  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'A KAKAÓ betűi',
    difficulty: 3,
    basedOn: 'Ismétlődő elemek sorrendje',
    levels: NYOLCADIK,
    problem: `A **KAKAÓ** szó betűit kártyákra írtuk. Minden kártyát felhasználva betűsorokat rakunk ki (értelmetlenek is számítanak).
a) Hány különböző betűsor rakható ki?
b) Ezek közül hány kezdődik K betűvel?`,
    figure: <LetterTiles letters={['K', 'A', 'K', 'A', 'Ó']} />,
    steps: [
      { text: `**a)** Ha mind az 5 kártya különböző lenne: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$ sor.` },
      { text: `De a két K egymással felcserélve ugyanazt a sort adja (2 sorrend), és a két A is (2 sorrend). Mindkettővel osztunk: $\\dfrac{120}{2 \\cdot 2} = 30$.` },
      { text: `**b)** Az első helyre kerül az egyik K. Marad: A, K, A, Ó. Ezek sorrendje, ha különbözők lennének: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$; a két A miatt osztunk 2-vel: $12$.` },
      { text: `*Ellenőrzés:* nézzük meg a többi kezdőbetűt is! A-val kezdődik: marad K, A, K, Ó, ez $24 : 2 = 12$ sor. Ó-val kezdődik: marad K, A, K, A, ez $24 : (2 \\cdot 2) = 6$ sor. Összesen $12 + 12 + 6 = 30$. ✓` },
    ],
    answer: `a) **30**; b) **12**.`,
  },
  {
    type: 'example',
    title: 'Tisztségek és bizottság',
    difficulty: 3,
    basedOn: 'Tisztségek vagy bizottság?',
    levels: NYOLCADIK,
    problem: `Egy 9 tagú diákönkormányzat (köztük Réka) tagjai közül választanak.
a) Hányféleképpen választható elnök, alelnök és jegyző (egy ember csak egy tisztséget kaphat)?
b) Hányféleképpen választható egy 3 fős bizottság a ballagás szervezésére?
c) Hány olyan 3 fős bizottság van, amelyben Réka is benne van?`,
    steps: [
      { text: `**a)** A tisztségek különbözők, tehát **számít a sorrend**: $9 \\cdot 8 \\cdot 7 = 504$.` },
      {
        text: `**b)** A bizottságban mindenki egyenrangú: **nem számít a sorrend**. Az $504$-ben minden bizottság annyiszor szerepel, ahányféleképpen 3 ember elosztja a 3 tisztséget: $3 \\cdot 2 \\cdot 1 = 6$-szor. Tehát $504 : 6 = 84$.`,
      },
      {
        text: `**c)** Réka biztosan bent van, így a maradék **8** tagból kell még **2**-t választani. Ez párválasztás, a sorrend nem számít: $\\dfrac{8 \\cdot 7}{2} = 28$.`,
      },
    ],
    answer: `a) 504; b) 84; c) 28.`,
  },
  {
    type: 'example',
    title: 'Hat barát a moziban',
    difficulty: 3,
    basedOn: 'Egymás mellé ültetés: az „összeragasztás”',
    levels: NYOLCADIK,
    problem: `Hat barát (köztük Ádám és Bea) egymás melletti hat helyre ül a moziban.
a) Hányféleképpen ülhetnek le?
b) Hány ültetésben ül Ádám és Bea egymás mellett?
c) Hány ültetésben **nem** ülnek egymás mellett?`,
    steps: [
      { text: `**a)** $6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$.` },
      {
        text: `**b)** „Ragasszuk össze” Ádámot és Beát! Így 5 egységet ültetünk le: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. A blokkon belül Ádám ülhet balra vagy jobbra: $\\cdot 2$. Összesen $240$.`,
        figure: <GluedBlock people={['Á', 'B', 'C', 'D', 'E', 'F']} glued={['Á', 'B']} />,
      },
      { text: `**c)** Komplementerrel: az összes ültetésből elvesszük azokat, ahol egymás mellett ülnek: $720 - 240 = 480$.` },
    ],
    answer: `a) 720; b) 240; c) 480.`,
  },
  {
    type: 'example',
    title: 'Átlók',
    difficulty: 2,
    basedOn: 'Párok: amikor a sorrend nem számít',
    levels: NYOLCADIK,
    problem: `a) Hány átlója van egy 12 oldalú sokszögnek?
b) Melyik az a sokszög, amelynek 20 átlója van?`,
    steps: [
      {
        text: `**a)** Minden csúcsból $12 - 3 = 9$ átló indul (önmagához és a két szomszédjához nem). $12 \\cdot 9 = 108$, de így minden átlót mindkét végéről számoltunk: $108 : 2 = 54$.`,
        figure: <PolygonDiagonals n={12} />,
      },
      {
        text: `**b)** $\\dfrac{n \\cdot (n-3)}{2} = 20$, vagyis $n \\cdot (n-3) = 40$. Próbálgatással: $7 \\cdot 4 = 28$ (kevés), $8 \\cdot 5 = 40$. ✓ Tehát a nyolcszög.`,
      },
    ],
    answer: `a) **54**; b) a **nyolcszögnek**.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Ugyanaz a pár kétszer',
    levels: NEGYEDIK,
    wrong: `„Kézfogások: Dani–Emma, Dani–Feri, Emma–Dani, Emma–Feri, Feri–Dani, Feri–Emma. Ez 6 kézfogás.”`,
    why: `A Dani–Emma és az Emma–Dani ugyanaz a kézfogás. Három gyereknél valójában csak 3 kézfogás van.`,
    right: `Nézz mindig „előre”: Dani–Emma, Dani–Feri, Emma–Feri. Ez **3** kézfogás.`,
  },
  {
    type: 'mistake',
    title: 'Elfelejtett osztás 2-vel',
    levels: FELSO,
    wrong: `„10 ember mindenkivel kezet fog, mindenki 9 kezet fog meg: $10 \\cdot 9 = 90$ kézfogás.”`,
    why: `Egy kézfogásban **két** ember vesz részt, így a $10 \\cdot 9$ minden kézfogást kétszer számol: egyszer az egyik, egyszer a másik résztvevőnél.`,
    right: `$\\dfrac{10 \\cdot 9}{2} = 45$ kézfogás. *Ellenőrzés kis esettel:* 3 embernél a képlet $\\dfrac{3 \\cdot 2}{2} = 3$, és tényleg 3 kézfogás van.`,
  },
  {
    type: 'mistake',
    title: 'A blokkon belüli sorrend kimarad',
    levels: NYOLCADIK,
    wrong: `„Öt ember egy padon, Kata és Lili egymás mellett: összeragasztjuk őket, 4 egység, $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$.”`,
    why: `A 24-ben a blokk mindig „Kata, Lili” sorrendben ül. De Lili is ülhet balra.`,
    right: `$24 \\cdot 2 = 48$ ültetés.`,
  },
  {
    type: 'tip',
    title: 'Tedd fel a felcserélés-kérdést!',
    body: `Mielőtt számolsz, képzeld el, hogy két kiválasztottat **felcserélsz**. Ha ugyanazt kapod (kézfogás, csapat, gombócok a pohárban), akkor nem számít a sorrend, és a sorrendes eredményt osztani kell.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd kis számokkal!',
    levels: FELSO,
    body: `Ha nem vagy biztos egy képletben, próbáld ki 3 vagy 4 szereplővel, ahol még fel tudod sorolni az eseteket. Például a sokszög átlóinál: a négyszögnek $\\dfrac{4 \\cdot 1}{2} = 2$ átlója van, és ez a rajzon is látszik.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Szervezőcsapat a kiránduláshoz',
    points: 5,
    levels: NYOLCADIK,
    problem: `Egy 7 fős baráti társaság (köztük Hanna és Gábor) kirándulni megy.
a) Hányféleképpen választhatnak maguk közül 3 főt, akik a kirándulást szervezik?
b) Hányféleképpen választhatják ki a 3 szervezőt úgy, hogy közülük az egyik főszervező legyen?
c) A vonaton egy sorban 7 egymás melletti ülésre ülnek. Hány olyan ültetés van, amelyben Hanna és Gábor egymás mellett ül?`,
    steps: [
      { text: `**a)** A sorrend nem számít: $\\dfrac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1} = \\dfrac{210}{6} = 35$.` },
      {
        text: `**b)** Minden 3 fős csapatból 3-féleképpen választható főszervező: $35 \\cdot 3 = 105$.
*Másképp:* a főszervező 7-féle lehet, mellé a maradék 6-ból 2 egyenrangú társ: $7 \\cdot \\dfrac{6 \\cdot 5}{2} = 7 \\cdot 15 = 105$. ✓`,
      },
      {
        text: `**c)** Hannát és Gábort összeragasztjuk: 6 egység, $6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$ sorrend; a blokkon belül 2 sorrend: $720 \\cdot 2 = 1440$.`,
        figure: <GluedBlock people={['H', 'G', 'C', 'D', 'E', 'F', 'I']} glued={['H', 'G']} showInside={false} />,
      },
    ],
    answer: `a) 35; b) 105; c) 1440.`,
    scoring: [
      `a) 1 pont: a 6-tal való osztás (vagy helyes felsorolásos indoklás) és az eredmény.`,
      `b) 2 pont: 1 pont a gondolatmenetért (csapat · főszervező, vagy főszervező · társak), 1 pont az eredményért.`,
      `c) 2 pont: 1 pont az összeragasztásért (6 egység sorrendje), 1 pont a blokkon belüli $\\cdot 2$-ért és az eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Asztalitenisz-bajnokság',
    points: 4,
    levels: HATODIK,
    problem: `Az iskolai asztalitenisz-bajnokságon 7 játékos indul, és mindenki mindenkivel egyszer játszik.
a) Hány mérkőzést játszanak összesen?
b) A végén az első három helyezett érmet kap (arany, ezüst, bronz). Hányféleképpen alakulhat az éremosztás?
c) Jövőre 2 újabb játékos is jelentkezik. Hány mérkőzéssel lesz több a bajnokság?`,
    steps: [
      { text: `**a)** Mindenki 6 meccset játszik: $7 \\cdot 6 = 42$, de minden meccset kétszer számoltunk: $42 : 2 = 21$.` },
      { text: `**b)** Az érmeknél számít a sorrend: $7 \\cdot 6 \\cdot 5 = 210$.` },
      { text: `**c)** 9 játékos: $\\dfrac{9 \\cdot 8}{2} = 36$ meccs. A különbség: $36 - 21 = 15$.` },
    ],
    answer: `a) 21; b) 210; c) 15-tel több.`,
    scoring: [
      `a) 1 pont: a 2-vel osztás és a helyes eredmény.`,
      `b) 1 pont.`,
      `c) 2 pont: 1 pont a 9 játékos meccsszámáért (36), 1 pont a különbségért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Testvérek a fényképen',
    points: 3,
    levels: NEGYEDIK,
    problem: `Ági (A), Bálint (B) és Cili (C) testvérek. Egy fényképhez egymás mellé állnak.
a) Írd fel az összes sorrendet, ahogy egymás mellé állhatnak! Hány ilyen sorrend van?
b) Hány olyan sorrend van, amelyben Ági áll középen?
c) A fotós minden testvérpárról is készít egy kétszemélyes képet. Hány kétszemélyes kép készül?`,
    figure: <PeopleRow people={['A', 'B', 'C']} names={['Ági', 'Bálint', 'Cili']} />,
    steps: [
      {
        text: `**a)** Rendben, először azt rögzítve, ki áll a bal szélen: ABC, ACB, BAC, BCA, CAB, CBA. Ez **6** sorrend.`,
        figure: (
          <OrderingsGrid
            orders={['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']}
            people={['A', 'B', 'C']}
            columns={3}
            columnTitles={['Ági balra', 'Bálint balra', 'Cili balra']}
            highlight={['BAC', 'CAB']}
          />
        ),
      },
      { text: `**b)** Kikeressük, ahol az A középen van: **BAC** és **CAB**. Ez **2** sorrend.` },
      { text: `**c)** Itt csak az számít, kik vannak a képen: Ági–Bálint, Ági–Cili, Bálint–Cili. Ez **3** kép.` },
    ],
    answer: `a) 6; b) 2; c) 3.`,
    scoring: [`a) 1 pont: a teljes, ismétlés nélküli felsorolás.`, `b) 1 pont.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
