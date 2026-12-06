import type { ExamType, LessonBlock } from '../../../types';
import {
  DivisionLadder,
  DivisorCountMatrix,
  FactorTreeDiagram,
  PrimePowerBoxes,
  TenPowerStripDiagram,
  TrailingZerosPairs,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const felbontasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a prímtényezős felbontás sokszor önálló számolási feladatként vagy rövid logikai rejtvényként bukkan fel: bonts fel egy számot osztólétrával, keresd meg egy megadott szorzat értékét vagy hiányzó tényezőjét, döntsd el az oszthatóságot, vagy egészítsd ki a felbontást úgy, hogy **négyzetszámot** kapj.`,
    typicalTasks: [
      'Bontsd fel a 252-t prímtényezők szorzatára, és döntsd el, osztható-e 18-cal!',
      'Egy téglatest élei különböző prímszámok, térfogata $231\\ \\text{cm}^3$. Mekkorák az élei?',
      'Melyik a legkisebb pozitív egész szám, amellyel a $120$-at megszorozva négyzetszámot kapunk?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin már a **kanonikus hatványalak** magabiztos használatát várják el: hány **pozitív osztója** van egy számnak, milyen kitevők kellenek az oszthatósághoz és a hányadoshoz, hogyan lesz egy számból **négyzet- vagy köbszám**, illetve hány **nullára végződik** egy nagy szorzat.`,
    typicalTasks: [
      'Add meg az $540$ kanonikus alakját, és számítsd ki a pozitív osztói számát!',
      'Melyik a legkisebb pozitív egész szám, amelynek pontosan 12 pozitív osztója van?',
      'Hány $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 30$ szorzat?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Osztólétra és faktorfa: a 108 és a 210 felbontása',
    difficulty: 1,
    basedOn: 'Felbontás osztólétrával és faktorfával',
    problem: `Írd fel prímtényezős felbontással
a) a **108**-at osztólétrával;
b) a **210**-et faktorfával!`,
    steps: [
      {
        text: `**a)** A 108 páros, így 2-vel kezdünk: $108 : 2 = 54$, $54 : 2 = 27$. A 27 már nem páros, 3-mal osztható: $27 : 3 = 9$, $9 : 3 = 3$, $3 : 3 = 1$.`,
        figure: (
          <DivisionLadder
            rows={[
              { left: '108', right: '2' },
              { left: '54', right: '2' },
              { left: '27', right: '3' },
              { left: '9', right: '3' },
              { left: '3', right: '3' },
            ]}
            caption="108 = 2 · 2 · 3 · 3 · 3"
          />
        ),
      },
      {
        text: `**b)** A 210 végén 0 van, tehát rögtön szétbonthatjuk $21 \\cdot 10$-re, majd mindkét ágat tovább bontjuk prímekig: $21 = 3 \\cdot 7$ és $10 = 2 \\cdot 5$.`,
        figure: (
          <FactorTreeDiagram
            root={{
              label: '210',
              children: [
                {
                  label: '21',
                  children: [
                    { label: '3', isPrime: true },
                    { label: '7', isPrime: true },
                  ],
                },
                {
                  label: '10',
                  children: [
                    { label: '2', isPrime: true },
                    { label: '5', isPrime: true },
                  ],
                },
              ],
            }}
            caption="210 = 2 · 3 · 5 · 7"
          />
        ),
      },
    ],
    answer: `a) $108 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 3$ ($= 2^2 \\cdot 3^3$); b) $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$.`,
  },
  {
    type: 'example',
    title: 'Szorzat visszaállítása és nagy szorzat felbontása',
    difficulty: 1,
    basedOn: 'Szorzat visszaállítása és kanonikus hatványalak',
    problem: `a) Melyik szám prímtényezős felbontása a $2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 11$?
b) Add meg a $18 \\cdot 25$ szorzat prímtényezős felbontását anélkül, hogy kiszámolnád a szorzat értékét!`,
    steps: [
      {
        text: `**a)** Keressük meg benne a $2 \\cdot 5 = 10$ párt! A maradék tényezők szorzata: $2 \\cdot 3 \\cdot 11 = 6 \\cdot 11 = 66$. Így a keresett szám: $66 \\cdot 10 = 660$.`,
      },
      {
        text: `**b)** Bontsuk fel külön-külön a két tényezőt: $18 = 2 \\cdot 3 \\cdot 3$ és $25 = 5 \\cdot 5$.`,
      },
      {
        text: `Írjuk egymás mellé a két felbontás prímtényezőit növekvő sorrendben: $18 \\cdot 25 = 2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 5$ ($= 2 \\cdot 3^2 \\cdot 5^2$).`,
      },
    ],
    answer: `a) $660$; b) $2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 5$ ($= 2 \\cdot 3^2 \\cdot 5^2$).`,
  },
  {
    type: 'example',
    title: 'Kanonikus alak és az osztók száma',
    difficulty: 1,
    basedOn: 'Az osztók száma a felbontásból',
    levels: NYOLCADIK,
    problem: `a) Sorold fel táblázattal a $36$ összes pozitív osztóját a prímtényezős felbontása alapján!
b) Hány pozitív osztója van a $180$-nak?`,
    steps: [
      {
        text: `**a)** $36 = 4 \\cdot 9 = 2^2 \\cdot 3^2$. A $2$ kitevője $0, 1, 2$ lehet ($1, 2, 4$), a $3$ kitevője is $0, 1, 2$ ($1, 3, 9$). A szorzótáblából leolvassuk mind a $(2+1)(2+1) = 9$ osztót:`,
        figure: (
          <DivisorCountMatrix
            cornerLabel="36 osztói"
            colHeaders={['2⁰ = 1', '2¹ = 2', '2² = 4']}
            rowHeaders={['3⁰ = 1', '3¹ = 3', '3² = 9']}
            cells={[
              ['1', '2', '4'],
              ['3', '6', '12'],
              ['9', '18', '36'],
            ]}
            summaryText="(2 + 1) · (2 + 1) = 3 · 3 = 9 pozitív osztó"
          />
        ),
      },
      {
        text: `**b)** Bontsuk fel a $180$-at: $180 = 18 \\cdot 10 = (2 \\cdot 3^2) \\cdot (2 \\cdot 5) = 2^2 \\cdot 3^2 \\cdot 5^1$.`,
      },
      {
        text: `Minden kitevőhöz adjunk hozzá $1$-et (ne feledjük az $5^1$-et!), és szorozzuk össze: $(2+1) \\cdot (2+1) \\cdot (1+1) = 3 \\cdot 3 \\cdot 2 = 18$.`,
      },
    ],
    answer: `a) $9$ osztó: $1, 2, 3, 4, 6, 9, 12, 18, 36$; b) $18$ pozitív osztója van.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Oszthatóság eldöntése szorzás nélkül',
    difficulty: 2,
    basedOn: 'Oszthatóság eldöntése a felbontásból',
    problem: `Adott az $A = 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7$ szám. Döntsd el osztás nélkül, hogy osztható-e $A$
a) $14$-gyel;
b) $15$-tel;
c) $24$-gyel;
d) $35$-tel! Amelyikkel osztható, add meg a hányadost is!`,
    steps: [
      {
        text: `**a)** $14 = 2 \\cdot 7$. Mindkét prímtényező megvan $A$-ban, tehát osztható $14$-gyel. A kimaradt tényezők szorzata a hányados: $2 \\cdot 3 \\cdot 5 = 30$.`,
      },
      {
        text: `**b)** $15 = 3 \\cdot 5$. Mindkettő szerepel $A$-ban, tehát osztható $15$-tel. A hányados: $2 \\cdot 2 \\cdot 7 = 28$.`,
      },
      {
        text: `**c)** $24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$. A $24$-ben **három** darab $2$-es van, de $A$-ban csak **két** darab $2$-es szerepel, ezért $A$ **nem osztható** $24$-gyel!`,
        figure: (
          <PrimePowerBoxes
            topLabel="A = 420"
            bottomLabel="24"
            columns={[
              { prime: '2', topExp: '2 · 2', bottomExp: '2 · 2 · 2', status: 'bad' },
              { prime: '3', topExp: '3', bottomExp: '3', status: 'ok' },
              { prime: '5', topExp: '5', bottomExp: '—', status: 'ok' },
              { prime: '7', topExp: '7', bottomExp: '—', status: 'ok' },
            ]}
            note="A 24-hez három 2-es kellene, de A-ban csak kettő van."
          />
        ),
      },
      {
        text: `**d)** $35 = 5 \\cdot 7$. Mindkettő megvan $A$-ban, tehát osztható $35$-tel. A hányados: $2 \\cdot 2 \\cdot 3 = 12$.`,
      },
    ],
    answer: `a) igen, hányados $30$; b) igen, hányados $28$; c) nem; d) igen, hányados $12$.`,
  },
  {
    type: 'example',
    title: 'Kiegészítés négyzetszámmá',
    difficulty: 2,
    basedOn: 'Négyzetszámok, köbszámok és szorzat végi nullák',
    levels: HATODIK,
    problem: `a) Melyik a legkisebb pozitív egész szám, amellyel a $120$-at megszorozva négyzetszámot kapunk? Melyik szám négyzete lesz az eredmény?
b) Melyik a legkisebb pozitív egész szám, amellyel a $45$-öt elosztva négyzetszámot kapunk?`,
    steps: [
      {
        text: `**a)** Bontsuk fel a $120$-at: $120 = 12 \\cdot 10 = (2 \\cdot 2 \\cdot 3) \\cdot (2 \\cdot 5) = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 5$.`,
      },
      {
        text: `Rendezzük párba a tényezőket: van egy $(2 \\cdot 2)$ párunk, de egy $2$-es, egy $3$-as és egy $5$-ös pár nélkül maradt. Ezeket pótolni kell, így a legkisebb szorzó: $2 \\cdot 3 \\cdot 5 = 30$.`,
        figure: (
          <PrimePowerBoxes
            topLabel="120"
            bottomLabel="· 30"
            columns={[
              { prime: '2', topExp: '2 · 2 · 2', bottomExp: '+ 2', status: 'add' },
              { prime: '3', topExp: '3', bottomExp: '+ 3', status: 'add' },
              { prime: '5', topExp: '5', bottomExp: '+ 5', status: 'add' },
            ]}
            note="Minden prím páros darabszor szerepel: (2·2·3·5)² = 60² = 3600"
          />
        ),
      },
      {
        text: `Az eredmény: $120 \\cdot 30 = 3600 = (2 \\cdot 2 \\cdot 3 \\cdot 5)^2 = 60^2$.`,
      },
      {
        text: `**b)** $45 = 3 \\cdot 3 \\cdot 5$. A $3$-asok párban vannak, az egyetlen $5$-öst pedig elhagyjuk (elosztunk $5$-tel): $45 : 5 = 9 = 3^2$.`,
      },
    ],
    answer: `a) $30$-cal, az eredmény $60^2 = 3600$; b) $5$-tel ($45 : 5 = 9 = 3^2$).`,
  },
  {
    type: 'example',
    title: 'Oszthatóság és hányados kanonikus alakban',
    difficulty: 2,
    basedOn: 'Oszthatóság eldöntése a felbontásból',
    levels: NYOLCADIK,
    problem: `Legyen $M = 2^5 \\cdot 3^2 \\cdot 5^3 \\cdot 11$.
a) Osztható-e $M$ a $2^3 \\cdot 3 \\cdot 5^2$ számmal? Ha igen, írd fel a hányadost kanonikus alakban!
b) Osztható-e $M$ a $2^2 \\cdot 3^3$ számmal?
c) Osztható-e $M$ a $44$-gyel? Ha igen, mennyi a hányados számértéke?`,
    steps: [
      {
        text: `**a)** Minden prímtényező ($2, 3, 5$) szerepel $M$-ben, és a kitevői nagyobbak vagy egyenlők ($5 \\ge 3$, $2 \\ge 1$, $3 \\ge 2$). Tehát osztható! A hányadoshoz kivonjuk a kitevőket: $2^{5-3} \\cdot 3^{2-1} \\cdot 5^{3-2} \\cdot 11 = 2^2 \\cdot 3 \\cdot 5 \\cdot 11$.`,
      },
      {
        text: `**b)** A $3$ kitevője az osztóban $3$, míg $M$-ben csak $2$ ($3 > 2$). Tehát $M$ **nem osztható** $2^2 \\cdot 3^3$-nal.`,
      },
      {
        text: `**c)** Bontsuk fel az osztót: $44 = 2^2 \\cdot 11$. Mindkettő megvan $M$-ben ($5 \\ge 2$ és $1 \\ge 1$). A hányados: $2^{5-2} \\cdot 3^2 \\cdot 5^3 = 2^3 \\cdot 3^2 \\cdot 5^3 = 8 \\cdot 9 \\cdot 125 = (8 \\cdot 125) \\cdot 9 = 1000 \\cdot 9 = 9000$.`,
      },
    ],
    answer: `a) igen, $2^2 \\cdot 3 \\cdot 5 \\cdot 11$; b) nem; c) igen, $9000$.`,
  },
  {
    type: 'example',
    title: 'Négyzet- és köbszámmá alakítás szorzással vagy osztással',
    difficulty: 2,
    basedOn: 'Négyzetszámok, köbszámok és szorzat végi nullák',
    levels: NYOLCADIK,
    problem: `Adott az $N = 2^3 \\cdot 3^4 \\cdot 5$ szám. Határozd meg a legkisebb pozitív egész számot, amellyel $N$-et
a) **megszorozva** négyzetszámot;
b) **elosztva** négyzetszámot;
c) **megszorozva** köbszámot;
d) **elosztva** köbszámot kapunk!`,
    steps: [
      {
        text: `**a)** Négyzetszámhoz minden kitevőnek párosnak kell lennie. A $2^3$-ból és az $5^1$-ből hiányzik $1-1$ a páros kitevőhöz ($3^4$ már páros): $2 \\cdot 5 = 10$. (Ekkor $N \\cdot 10 = 2^4 \\cdot 3^4 \\cdot 5^2 = 180^2$.)`,
      },
      {
        text: `**b)** Osztással csökkentjük a páratlan kitevőket a legközelebbi párosra: a $2^3$-ból elveszünk egy $2$-est, az $5^1$-ből az $5$-öst ($5^0 = 1$). Így $2 \\cdot 5 = 10$. (Ekkor $N : 10 = 2^2 \\cdot 3^4 = 18^2$.)`,
      },
      {
        text: `**c)** Köbszámhoz minden kitevőnek **3-mal oszthatónak** kell lennie. A $2^3$ rendben van, a $3^4$-et $3^6$-ra ($+3^2$), az $5^1$-et $5^3$-ra ($+5^2$) egészítjük ki: $3^2 \\cdot 5^2 = 9 \\cdot 25 = 225$.`,
      },
      {
        text: `**d)** Osztással a $3^4$-et $3^3$-ra csökkentjük ($: 3$), az $5^1$-et pedig $5^0 = 1$-re ($: 5$). Így $3 \\cdot 5 = 15$. (Ellenőrzés: $N : 15 = 2^3 \\cdot 3^3 = 6^3$.)`,
      },
    ],
    answer: `a) $10$; b) $10$; c) $225$; d) $15$.`,
  },
  {
    type: 'example',
    title: 'Legkisebb szorzó négyzetszámhoz és köbszámhoz',
    difficulty: 2,
    basedOn: 'Hogyan lesz egy számból a legkisebb szorzóval négyzetszám vagy köbszám?',
    problem: `a) Melyik a legkisebb pozitív egész szám, amellyel a $360$-at megszorozva **négyzetszámot** kapunk? Melyik szám négyzete lesz az eredmény?
b) Melyik a legkisebb pozitív egész szám, amellyel a $108$-at megszorozva **köbszámot** ($k \\cdot k \\cdot k$) kapunk? Melyik szám köbe lesz az eredmény?`,
    steps: [
      {
        text: `**a)** Válasszuk le a $10$-est a $360$ végéről: $360 = 36 \\cdot 10 = (2 \\cdot 2 \\cdot 3 \\cdot 3) \\cdot (2 \\cdot 5) = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$.`,
      },
      {
        text: `Állítsuk párba a prímeket: a $(3 \\cdot 3)$ pár kész, a három $2$-esből egy $(2 \\cdot 2)$ pár mellett marad egy árva $2$-es, és az $5$-ösnek sincs párja. Pótolnunk kell egy $2$-est és egy $5$-öst: a legkisebb szorzó $2 \\cdot 5 = 10$. Az eredmény $360 \\cdot 10 = 3600 = (2 \\cdot 2 \\cdot 3 \\cdot 5)^2 = 60^2$.`,
      },
      {
        text: `**b)** Bontsuk fel a $108$-at: $108 = 4 \\cdot 27 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 3$ ($= 2^2 \\cdot 3^3$).`,
      },
      {
        text: `Köbszámhoz minden prímtényezőt **hármas csoportokba** rendezünk: a három $3$-as már egy teljes hármas csoport ($3 \\cdot 3 \\cdot 3$), a két $2$-esből viszont hiányzik még egy $2$-es, hogy meglegyen a $(2 \\cdot 2 \\cdot 2)$ hármas! Így a legkisebb szorzó a **$2$**, az eredmény pedig $108 \\cdot 2 = 216 = (2 \\cdot 3)^3 = 6^3$.`,
        figure: (
          <PrimePowerBoxes
            topLabel="108 = 2² · 3³"
            bottomLabel="· 2 = 216"
            columns={[
              { prime: '2', topExp: '2 · 2', bottomExp: '+ 2  →  2³', status: 'add' },
              { prime: '3', topExp: '3 · 3 · 3', bottomExp: 'rendben (3³)', status: 'ok' },
            ]}
            note="Minden prím hármasával áll: (2 · 3)³ = 6³ = 216"
          />
        ),
      },
    ],
    answer: `a) $10$-zel, eredmény $60^2 = 3600$; b) $2$-vel, eredmény $6^3 = 216$.`,
  },

  // ── Felvételi szintű feladatok ─────────────────────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Prím élek egy téglatestben',
    difficulty: 3,
    basedOn: 'Mi a prímtényezős felbontás?',
    levels: HATODIK,
    problem: `Egy téglatest három különböző élének hossza centiméterben mérve egy-egy **prímszám**. A téglatest térfogata $231\\ \\text{cm}^3$.
a) Mekkora a három él hossza?
b) Számítsd ki a téglatest felszínét!`,
    steps: [
      {
        text: `**a)** A téglatest térfogata a három él szorzata ($a \\cdot b \\cdot c = 231$). Mivel mindhárom él prímszám, a számelmélet alaptétele szerint pontosan egyféleképpen bontható fel prímek szorzatára!`,
        figure: (
          <DivisionLadder
            rows={[
              { left: '231', right: '3' },
              { left: '77', right: '7' },
              { left: '11', right: '11' },
            ]}
            caption="231 = 3 · 7 · 11"
          />
        ),
      },
      {
        text: `A $231$ számjegyeinek összege $2 + 3 + 1 = 6$, tehát osztható $3$-mal: $231 : 3 = 77 = 7 \\cdot 11$. Mindhárom szám ($3, 7, 11$) különböző prímszám, tehát az élek $3\\ \\text{cm}$, $7\\ \\text{cm}$ és $11\\ \\text{cm}$ hosszúak.`,
      },
      {
        text: `**b)** A téglatest felszíne: $A = 2 \\cdot (a \\cdot b + a \\cdot c + b \\cdot c) = 2 \\cdot (3 \\cdot 7 + 3 \\cdot 11 + 7 \\cdot 11) = 2 \\cdot (21 + 33 + 77) = 2 \\cdot 131 = 262\\ \\text{cm}^2$.`,
      },
    ],
    answer: `a) $3\\ \\text{cm}$, $7\\ \\text{cm}$ és $11\\ \\text{cm}$; b) $262\\ \\text{cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Legkisebb szám pontosan 12 osztóval',
    difficulty: 3,
    basedOn: 'Az osztók száma a felbontásból',
    levels: NYOLCADIK,
    problem: `Melyik a **legkisebb** olyan pozitív egész szám, amelynek pontosan **12** pozitív osztója van?`,
    steps: [
      {
        text: `Ha a szám kanonikus alakja $p_1^{k_1} \\cdot p_2^{k_2} \\cdots$, akkor az osztók száma $(k_1+1)(k_2+1)\\cdots = 12$. Írjuk fel a $12$ összes lehetséges felbontását $1$-nél nagyobb szorzótényezőkre (hogy a prímeket a lehető legkisebbre, $2, 3, 5, \\dots$-re választhassuk, a nagyobb kitevő kerüljön a kisebb prímhez!):`,
      },
      {
        text: `1. **Egy prímtényező ($12$):** $k_1 = 11 \\implies 2^{11} = 2048$.
2. **Két prímtényező ($6 \\cdot 2$):** $k_1 = 5,\\ k_2 = 1 \\implies 2^5 \\cdot 3^1 = 32 \\cdot 3 = 96$.
3. **Két prímtényező ($4 \\cdot 3$):** $k_1 = 3,\\ k_2 = 2 \\implies 2^3 \\cdot 3^2 = 8 \\cdot 9 = 72$.
4. **Három prímtényező ($3 \\cdot 2 \\cdot 2$):** $k_1 = 2,\\ k_2 = 1,\\ k_3 = 1 \\implies 2^2 \\cdot 3^1 \\cdot 5^1 = 4 \\cdot 3 \\cdot 5 = 60$.`,
      },
      {
        text: `A négy eset közül a legkisebb szám a **60**. Ellenőrzés: $60 = 2^2 \\cdot 3 \\cdot 5$, osztóinak száma $(2+1)(1+1)(1+1) = 3 \\cdot 2 \\cdot 2 = 12$. ✓`,
      },
    ],
    answer: `$60$.`,
  },
  {
    type: 'example',
    title: 'Szorzat végén lévő nullák száma',
    difficulty: 3,
    basedOn: 'Négyzetszámok, köbszámok és szorzat végi nullák',
    levels: NYOLCADIK,
    problem: `a) Hány $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 30$ szorzat?
b) Hány $0$-ra végződik a $12^4 \\cdot 15^3 \\cdot 25^2$ szorzat?`,
    steps: [
      {
        text: `**a)** Minden záró $0$ egy $2 \\cdot 5 = 10$ párból keletkezik. Az $1$-től $30$-ig tartó szorzatban $2$-es prímtényezőből legalább $15$ van (minden páros számból), az $5$-ösök száma tehát jóval kevesebb, az dönti el a nullák számát.`,
      },
      {
        text: `Számoljuk össze az $5$-ös prímtényezőket az $5$-tel osztható számokban $1$-től $30$-ig: $5, 10, 15, 20, 25, 30$. Mindegyik ad $1$ darab $5$-öst, de a $25 = 5 \\cdot 5$ még **egy plusz $5$-öst** is ad! Így összesen $6 + 1 = 7$ darab $5$-ös prímtényező van, tehát a szorzat **7 darab $0$-ra** végződik.`,
      },
      {
        text: `**b)** Írjuk át a hatványalapot prímtényezőkre:
- $12^4 = (2^2 \\cdot 3)^4 = 2^8 \\cdot 3^4$
- $15^3 = (3 \\cdot 5)^3 = 3^3 \\cdot 5^3$
- $25^2 = (5^2)^2 = 5^4$`,
      },
      {
        text: `Összeszorozva: $2^8 \\cdot 3^7 \\cdot 5^{3+4} = 2^8 \\cdot 3^7 \\cdot 5^7$. Nyolc darab $2$-es és hét darab $5$-ös van benne, így legfeljebb **7 darab** $2 \\cdot 5$ pár képezhető. A szorzat **7 darab $0$-ra** végződik.`,
      },
    ],
    answer: `a) $7$ darab $0$-ra; b) $7$ darab $0$-ra.`,
  },
  {
    type: 'example',
    title: 'Osztók száma visszafelé: ismeretlen kitevő és adott osztószám',
    difficulty: 3,
    basedOn: 'Az osztók száma a felbontásból',
    levels: NYOLCADIK,
    problem: `a) Az $N = 2^a \\cdot 3^2$ számnak pontosan $12$ pozitív osztója van. Határozd meg az $a$ kitevő és $N$ értékét!
b) Melyik a **legkisebb** pozitív egész szám, amelynek pontosan **10** pozitív osztója van?
c) Lehet-e egy számnak pontosan **7** pozitív osztója úgy, hogy két különböző prímtényezője van?`,
    steps: [
      {
        text: `**a)** Az osztók számának képlete alapján: $(a + 1) \\cdot (2 + 1) = 12$, vagyis $(a + 1) \\cdot 3 = 12$.`,
      },
      {
        text: `Innen $a + 1 = 4$, tehát $a = 3$. A keresett szám: $N = 2^3 \\cdot 3^2 = 8 \\cdot 9 = 72$.`,
      },
      {
        text: `**b)** A $10$ kétféleképpen írható fel $1$-nél nagyobb tényezők szorzataként (vagy egyetlen számmal):
- Egy prímtényező ($10$): $k_1 = 9 \\implies 2^9 = 512$.
- Két prímtényező ($5 \\cdot 2$): $k_1 = 4,\\ k_2 = 1 \\implies 2^4 \\cdot 3^1 = 16 \\cdot 3 = 48$.
A kettő közül a legkisebb a **$48$**.`,
      },
      {
        text: `**c)** Ha egy számnak két különböző prímtényezője van ($k_1 \\ge 1,\\ k_2 \\ge 1$), akkor mindkét zárójel legalább $2$: $k_1 + 1 \\ge 2$ és $k_2 + 1 \\ge 2$. Mivel a $7$ prímszám, nem bontható fel két legalább $2$-es szám szorzatára! Tehát **nem** lehet (pontosan $7$ osztója csak $p^6$ alakú számoknak van, például $2^6 = 64$-nek).`,
      },
    ],
    answer: `a) $a = 3$, $N = 72$; b) $48$; c) nem lehet, mert a $7$ prímszám.`,
  },
  {
    type: 'example',
    title: 'Szorzat végén lévő nullák és gyors 10-es leválasztás',
    difficulty: 3,
    basedOn: 'Négyzetszámok, köbszámok és szorzat végi nullák',
    levels: NYOLCADIK,
    problem: `a) Hány $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 50$ szorzat?
b) Határozd meg a $15^4 \\cdot 2400$ szorzat kanonikus alakját a $100$-as gyors leválasztásával, majd olvasd le, hány $0$-ra végződik!`,
    steps: [
      {
        text: `**a)** Az $1$-től $50$-ig terjedő szorzatban minden páros szám ad $2$-est (bőven több mint $25$ darab $2$-es van), ezért ismét az $5$-ös prímtényezők száma dönt. Írjuk össze az $5$-tel osztható számokat $1$-től $50$-ig: $5, 10, 15, 20, 25, 30, 35, 40, 45, 50$ — ez $10$ szám.`,
      },
      {
        text: `Vigyázat: a $25 = 5 \\cdot 5$ és az $50 = 2 \\cdot 5 \\cdot 5$ egyaránt **két** darab $5$-öst tartalmaz, vagyis még $1 + 1 = 2$ extra $5$-öst ad! Összesen $10 + 2 = 12$ darab $5$-ös van, tehát a szorzat **12 darab $0$-ra** végződik.`,
        figure: (
          <TrailingZerosPairs
            twosCount={47}
            fivesCount={12}
            productLabel="1 · 2 · … · 50  (47 db 2-es, 12 db 5-ös)"
            highlightDoubleFive
            note="25 = 5² és 50 = 2 · 5² egyaránt dupla 5-öst ad → 10 + 2 = 12 záró 0"
          />
        ),
      },
      {
        text: `**b)** Válasszuk le a $2400$-ból a $100$-at: $2400 = 24 \\cdot 100 = (2^3 \\cdot 3) \\cdot (2^2 \\cdot 5^2) = 2^5 \\cdot 3 \\cdot 5^2$.`,
        figure: (
          <TenPowerStripDiagram
            numberLabel="2400"
            nonZeroPart="24"
            nonZeroFactors="2³ · 3"
            zeroCount={2}
            finalCanonical="2⁵ · 3 · 5²"
            caption="A 2400 felbontása egy lépésben a 100 = 2² · 5² leválasztásával."
          />
        ),
      },
      {
        text: `A másik tényező: $15^4 = (3 \\cdot 5)^4 = 3^4 \\cdot 5^4$. Összeszorozva: $15^4 \\cdot 2400 = 2^5 \\cdot 3^{4+1} \\cdot 5^{4+2} = 2^5 \\cdot 3^5 \\cdot 5^6$. Itt $5$ darab $2$-es és $6$ darab $5$-ös van — most a **$2$-esek száma a kisebb**! Ezért $\\min(5, 6) = 5$ darab $0$-ra végződik.`,
      },
    ],
    answer: `a) $12$ darab $0$-ra; b) kanonikus alak: $2^5 \\cdot 3^5 \\cdot 5^6$, ezért $5$ darab $0$-ra végződik.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Az 1-et is prímtényezőnek veszi',
    wrong: `„$18 = 1 \\cdot 2 \\cdot 3 \\cdot 3$.”`,
    why: `Az $1$ **nem prímszám**, mert csak egyetlen osztója van (önmaga). A prímtényezős felbontásban kizárólag prímszámok szerepelhetnek ($2, 3, 5, 7, \\dots$).`,
    right: `$18 = 2 \\cdot 3 \\cdot 3$ ($= 2 \\cdot 3^2$).`,
  },
  {
    type: 'mistake',
    title: 'Kifelejti a kitevő +1-et az osztók számánál',
    levels: NYOLCADIK,
    wrong: `„$72 = 2^3 \\cdot 3^2$, ezért a 72-nek $3 \\cdot 2 = 6$ osztója van.”`,
    why: `A kitevők csak a pozitív hatványokat számolják ($2^1, 2^2, 2^3$), de a $2^0 = 1$ és a $3^0 = 1$ is megengedett az osztók képzésénél!`,
    right: `Minden kitevőhöz hozzá kell adni $1$-et: $(3+1) \\cdot (2+1) = 4 \\cdot 3 = 12$ pozitív osztó.`,
  },
  {
    type: 'mistake',
    title: 'Megfeledkezik a 25 = 5² dupla 5-öséről',
    levels: NYOLCADIK,
    wrong: `„Az $1 \\cdot 2 \\cdots 25$ szorzatban az $5, 10, 15, 20, 25$ számok vannak, ez 5 darab 0.”`,
    why: `A $25 = 5 \\cdot 5$ nem egy, hanem **két** darab $5$-ös prímtényezőt tartalmaz, így két $2$-essel két $10$-est tud alkotni!`,
    right: `Összesen $5 + 1 = 6$ darab $5$-ös prímtényező van, ezért $6$ darab $0$-ra végződik.`,
  },
  {
    type: 'mistake',
    title: 'Összetett számot (pl. 4-et, 9-et, 10-et) hagy a felbontásban',
    wrong: `„$3600 = 36 \\cdot 100 = 4 \\cdot 9 \\cdot 100$ vagy $120 = 2 \\cdot 6 \\cdot 10$.”`,
    why: `Sem a $4$, sem a $6$, sem a $9$, sem a $10$, sem a $100$ nem prímszám! Ha összetett tényező marad a szorzatban, az oszthatóságot, az osztók számát és a négyzetszámmá kiegészítést is hibásan olvasod le.`,
    right: `Addig bonts minden tényezőt, amíg kizárólag prímszámok ($2, 3, 5, 7, \\dots$) maradnak: $3600 = (2^2 \\cdot 3^2) \\cdot (2^2 \\cdot 5^2) = 2^4 \\cdot 3^2 \\cdot 5^2$.`,
  },
  {
    type: 'tip',
    title: 'Szorzás előtt bontsd fel a tényezőket!',
    body: `Ha két vagy több szám szorzatát kell felbontanod (például $24 \\cdot 35$), **soha ne szorozd össze őket** előre! Bontsd fel külön a $24$-et ($2^3 \\cdot 3$) és a $35$-öt ($5 \\cdot 7$), majd írd össze a tényezőket: $2^3 \\cdot 3 \\cdot 5 \\cdot 7$. Rengeteg időt és számolási hibát spórolsz meg vele!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés szorzással és végződéssel',
    body: `Mindig ellenőrizd a felbontásodat visszaszorzással (különösen a $2 \\cdot 5 = 10$ párok segítenek)! Ha például az eredeti szám páratlan, a felbontásban **nem lehet** $2$-es; ha nem végződik $0$-ra vagy $5$-re, **nem lehet** benne $5$-ös.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Prímtényezős felbontás, oszthatóság és négyzetszám',
    points: 5,
    levels: HATODIK,
    problem: `a) Bontsd fel a $252$-t prímszámok szorzatára!
b) Melyik a legkisebb pozitív egész szám, amellyel a $252$-t megszorozva négyzetszámot kapunk? Melyik szám négyzete lesz az így kapott szám?
c) Döntsd el a prímtényezős felbontás segítségével, hogy osztható-e a $252$ a $18$-cal! Ha igen, add meg a hányadost is!`,
    steps: [
      {
        text: `**a)** Osztólétrával: $252 : 2 = 126$, $126 : 2 = 63$, $63 : 3 = 21$, $21 : 3 = 7$, $7 : 7 = 1$. Tehát $252 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 7$.`,
        figure: (
          <DivisionLadder
            rows={[
              { left: '252', right: '2' },
              { left: '126', right: '2' },
              { left: '63', right: '3' },
              { left: '21', right: '3' },
              { left: '7', right: '7' },
            ]}
            caption="252 = 2 · 2 · 3 · 3 · 7"
          />
        ),
      },
      {
        text: `**b)** A felbontásban a $2$-esből és a $3$-asból is pár van ($2 \\cdot 2$ és $3 \\cdot 3$), csak a $7$-es áll egyedül. A legkisebb szorzó tehát a **$7$**. Ekkor $252 \\cdot 7 = (2 \\cdot 3 \\cdot 7)^2 = 42^2 = 1764$, vagyis a **$42$** négyzete lesz.`,
      },
      {
        text: `**c)** Mivel $18 = 2 \\cdot 3 \\cdot 3$, és a $252 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 7$ tartalmaz egy $2$-est és két $3$-ast is, a $252$ **osztható** $18$-cal. A hányados a megmaradó tényezők szorzata: $2 \\cdot 7 = 14$.`,
      },
    ],
    answer: `a) $2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 7$; b) $7$-tel, a $42$ négyzete ($1764$); c) igen, a hányados $14$.`,
    scoring: [
      `a) 2 pont: a teljes, helyes prímtényezős felbontásért (ha összetett szám vagy 1 marad benne, 0 pont).`,
      `b) 2 pont: 1 pont a legkisebb szorzóért ($7$), 1 pont a $42$ megadásáért.`,
      `c) 1 pont: helyes válasz (igen) indoklással és a $14$ hányadossal.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Kanonikus alak, osztók száma és teljes hatványok',
    points: 6,
    levels: NYOLCADIK,
    problem: `Tekintsük az $540$-es számot!
a) Add meg az $540$ kanonikus hatványalakját!
b) Hány pozitív osztója van az $540$-nek?
c) Melyik a legkisebb pozitív egész szám, amellyel az $540$-et **megszorozva** köbszámot kapunk?
d) Melyik a legkisebb pozitív egész szám, amellyel az $540$-et **elosztva** négyzetszámot kapunk?`,
    steps: [
      {
        text: `**a)** $540 = 54 \\cdot 10 = (2 \\cdot 27) \\cdot (2 \\cdot 5) = 2 \\cdot 3^3 \\cdot 2 \\cdot 5 = 2^2 \\cdot 3^3 \\cdot 5$.`,
      },
      {
        text: `**b)** Az $5^1$-es kitevőjével együtt a kitevők: $2, 3, 1$. Az osztók száma: $(2+1) \\cdot (3+1) \\cdot (1+1) = 3 \\cdot 4 \\cdot 2 = 24$.`,
      },
      {
        text: `**c)** Köbszámhoz minden kitevőnek $3$-mal oszthatónak kell lennie: a $3^3$ már jó, a $2^2$-höz kell még $2^1$, az $5^1$-hez pedig $5^2$. A legkisebb szorzó: $2 \\cdot 5^2 = 2 \\cdot 25 = 50$. (Ellenőrzés: $540 \\cdot 50 = 27\\,000 = 30^3$.)`,
      },
      {
        text: `**d)** Négyzetszámhoz minden kitevőnek párosnak kell lennie: a $2^2$ már páros, a $3^3$-ból osztással elveszünk egy $3$-ast ($3^2$ marad), az $5^1$-et pedig ki kell osztani ($5^0 = 1$). A legkisebb osztó: $3 \\cdot 5 = 15$. (Ellenőrzés: $540 : 15 = 36 = 6^2$.)`,
      },
    ],
    answer: `a) $2^2 \\cdot 3^3 \\cdot 5$; b) $24$; c) $50$; d) $15$.`,
    scoring: [
      `a) 2 pont: helyes kanonikus alakért ($2^2 \\cdot 3^3 \\cdot 5$).`,
      `b) 1 pont: az osztók számának helyes kiszámításáért ($24$).`,
      `c) 2 pont: 1 pont a hiányzó prímtényezők ($2^1$ és $5^2$) felismeréséért, 1 pont az $50$ végeredményért.`,
      `d) 1 pont: a $15$ megadásáért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés vagy képlet nem világos, nézd át újra a Tananyag fülön a hozzá tartozó részt!`,
  },
];
