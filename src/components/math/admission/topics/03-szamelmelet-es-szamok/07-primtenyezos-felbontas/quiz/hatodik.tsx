import type { PracticeQuizSet } from '../../../../types';
import { DivisionLadder, FactorTreeDiagram, PrimePowerBoxes } from '../figures';

/**
 * 3.7 Prímtényezős felbontás – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Számelmélet alaptétele, osztólétra, faktorfa, visszaállítás, oszthatóság a felbontásból, kiegészítés négyzetszámmá.
 */

export const felbontasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'felb6-e-1',
      question: `Melyik a $24$ helyes prímtényezős felbontása?`,
      options: [
        '$2 \\cdot 2 \\cdot 2 \\cdot 3$',
        '$4 \\cdot 6$',
        '$2 \\cdot 3 \\cdot 4$',
        '$1 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 3$',
      ],
      correctAnswer: 0,
      explanation: `A prímtényezős felbontásban csak prímszámok állhatnak. A $4$ és a $6$ összetett szám, az $1$ pedig nem prímszám. Helyesen: $24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'felb6-e-2',
      question: `Melyik szám prímtényezős felbontása a $2 \\cdot 3 \\cdot 5$?`,
      options: ['$25$', '$30$', '$15$', '$60$'],
      correctAnswer: 1,
      explanation: `Szorozzuk össze a prímtényezőket: $2 \\cdot 3 \\cdot 5 = 6 \\cdot 5 = 30$.`,
      questionTypeBadge: 'Visszaállítás',
    },
    {
      id: 'felb6-e-3',
      question: `Az osztólétra a $42$ felbontását mutatja. Melyik prímszám hiányzik a kérdőjel helyéről?`,
      options: ['$2$', '$5$', '$3$', '$7$'],
      correctAnswer: 2,
      explanation: `A $21 : 3 = 7$, tehát a kérdőjel helyére a $3$ prímtényező kerül ($42 = 2 \\cdot 3 \\cdot 7$).`,
      questionTypeBadge: 'Osztólétra',
      figure: (
        <DivisionLadder
          rows={[
            { left: '42', right: '2' },
            { left: '21', right: '?' },
            { left: '7', right: '7' },
          ]}
        />
      ),
    },
    {
      id: 'felb6-e-4',
      question: `Melyik a $45$ helyes prímtényezős felbontása?`,
      options: ['$5 \\cdot 9$', '$1 \\cdot 3 \\cdot 3 \\cdot 5$', '$3 \\cdot 15$', '$3 \\cdot 3 \\cdot 5$'],
      correctAnswer: 3,
      explanation: `$45 = 3 \\cdot 15 = 3 \\cdot 3 \\cdot 5$. A $9$ és a $15$ összetett szám, az $1$ pedig nem prímszám.`,
      questionTypeBadge: 'Felbontás',
    },
    {
      id: 'felb6-e-5',
      question: `Melyik számot adja meg a $2 \\cdot 2 \\cdot 5 \\cdot 7$ felbontás?`,
      options: ['$140$', '$70$', '$280$', '$105$'],
      correctAnswer: 0,
      explanation: `Csoportosítsunk egy $2 \\cdot 5 = 10$ párt: $(2 \\cdot 5) \\cdot (2 \\cdot 7) = 10 \\cdot 14 = 140$.`,
      questionTypeBadge: 'Visszaállítás',
    },
    {
      id: 'felb6-e-6',
      question: `A $36$ faktorfájáról hiányzik az egyik prím levél. Melyik szám kerül a kérdőjel helyére?`,
      options: ['$2$', '$3$', '$6$', '$9$'],
      correctAnswer: 1,
      explanation: `A $9$-et bontottuk tovább két tényezőre: $9 = 3 \\cdot 3$, tehát a kérdőjel értéke $3$.`,
      questionTypeBadge: 'Faktorfa',
      figure: (
        <FactorTreeDiagram
          root={{
            label: '36',
            children: [
              {
                label: '4',
                children: [
                  { label: '2', isPrime: true },
                  { label: '2', isPrime: true },
                ],
              },
              {
                label: '9',
                children: [{ label: '3', isPrime: true }, { label: '?' }],
              },
            ],
          }}
        />
      ),
    },
    {
      id: 'felb6-e-7',
      question: `Melyik állítás **igaz** a prímtényezős felbontásról?`,
      options: [
        'Egy összetett számnak többféle prímtényezős felbontása is létezhet.',
        'Az $1$-et is mindig be kell írni a szorzatba.',
        'A tényezők sorrendjétől eltekintve minden 1-nél nagyobb számnak egyetlen felbontása van.',
        'Csak páros számoknak van prímtényezős felbontása.',
      ],
      correctAnswer: 2,
      explanation: `A számelmélet alaptétele szerint minden 1-nél nagyobb természetes szám prímtényezős felbontása a sorrendtől eltekintve egyértelmű.`,
      questionTypeBadge: 'Alaptétel',
    },
    {
      id: 'felb6-e-8',
      question: `Melyik a $63$ helyes prímtényezős felbontása?`,
      options: ['$7 \\cdot 9$', '$3 \\cdot 21$', '$2 \\cdot 3 \\cdot 7$', '$3 \\cdot 3 \\cdot 7$'],
      correctAnswer: 3,
      explanation: `$63 = 9 \\cdot 7 = 3 \\cdot 3 \\cdot 7$. (A $2 \\cdot 3 \\cdot 7 = 42$ lenne.)`,
      questionTypeBadge: 'Felbontás',
    },
    {
      id: 'felb6-e-9',
      question: `Hány darab prímtényező (ismétlődésekkel együtt) áll a $16$ prímtényezős felbontásában?`,
      options: ['$4$', '$2$', '$3$', '$5$'],
      correctAnswer: 0,
      explanation: `$16 = 2 \\cdot 2 \\cdot 2 \\cdot 2$, vagyis négy darab $2$-es prímtényező szerepel benne.`,
      questionTypeBadge: 'Tényezők száma',
    },
    {
      id: 'felb6-e-10',
      question: `Miért **hibás** a $70 = 2 \\cdot 5 \\cdot 7 \\cdot 1$ írásmód mint prímtényezős felbontás?`,
      options: [
        'Mert a jobb oldal szorzata nem $70$.',
        'Mert az $1$ nem prímszám.',
        'Mert a $7$ összetett szám.',
        'Mert növekvő sorrendben kellene írni.',
      ],
      correctAnswer: 1,
      explanation: `Az $1$-nek csak egy osztója van, ezért nem prímszám, és soha nem szerepelhet a prímtényezős felbontásban.`,
      questionTypeBadge: 'Hibakereső',
    },
  ],
  medium: [
    {
      id: 'felb6-m-1',
      question: `Az osztólétra a $180$ felbontását mutatja. Melyik szám hiányzik a kérdőjel helyéről?`,
      options: ['$3$', '$15$', '$5$', '$10$'],
      correctAnswer: 2,
      explanation: `Előtte $15 : 3 = 5$ (illetve alulról felfelé: $1 \\cdot 5 = 5$), tehát a kérdőjel helyén az $5$ áll.`,
      questionTypeBadge: 'Osztólétra',
      figure: (
        <DivisionLadder
          rows={[
            { left: '180', right: '2' },
            { left: '90', right: '2' },
            { left: '45', right: '3' },
            { left: '15', right: '3' },
            { left: '?', right: '5' },
          ]}
        />
      ),
    },
    {
      id: 'felb6-m-2',
      question: `Melyik szám prímtényezős felbontása a $2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 5$?`,
      options: ['$60$', '$240$', '$180$', '$120$'],
      correctAnswer: 3,
      explanation: `Párosítsunk egy $2 \\cdot 5 = 10$-et: a többi $(2 \\cdot 2 \\cdot 3) = 12$, így $12 \\cdot 10 = 120$.`,
      questionTypeBadge: 'Visszaállítás',
    },
    {
      id: 'felb6-m-3',
      question: `Adott az $A = 2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 11$ szám. Melyik számmal **nem** osztható $A$?`,
      options: ['$8$', '$6$', '$15$', '$22$'],
      correctAnswer: 0,
      explanation: `A $8 = 2 \\cdot 2 \\cdot 2$ három darab $2$-est igényelne, de $A$-ban csak két $2$-es van. A $6 = 2 \\cdot 3$, a $15 = 3 \\cdot 5$ és a $22 = 2 \\cdot 11$ mind megtalálható benne.`,
      questionTypeBadge: 'Oszthatóság',
      figure: (
        <PrimePowerBoxes
          topLabel="A"
          columns={[
            { prime: '2', topExp: '2 · 2' },
            { prime: '3', topExp: '3' },
            { prime: '5', topExp: '5' },
            { prime: '11', topExp: '11' },
          ]}
        />
      ),
    },
    {
      id: 'felb6-m-4',
      question: `Mennyi a $14 \\cdot 15$ szorzat prímtényezős felbontása?`,
      options: [
        '$2 \\cdot 3 \\cdot 5$',
        '$2 \\cdot 3 \\cdot 5 \\cdot 7$',
        '$2 \\cdot 2 \\cdot 3 \\cdot 7$',
        '$3 \\cdot 5 \\cdot 7$',
      ],
      correctAnswer: 1,
      explanation: `Bontsuk fel külön-külön: $14 = 2 \\cdot 7$ és $15 = 3 \\cdot 5$, így együtt $14 \\cdot 15 = 2 \\cdot 3 \\cdot 5 \\cdot 7$.`,
      questionTypeBadge: 'Szorzat felbontása',
    },
    {
      id: 'felb6-m-5',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $28$-at megszorozva **négyzetszámot** kapunk?`,
      options: ['$2$', '$4$', '$7$', '$14$'],
      correctAnswer: 2,
      explanation: `$28 = 2 \\cdot 2 \\cdot 7$. A $2$-esek párban vannak, a $7$-es egyedül áll, így egy $7$-essel kell szorozni ($28 \\cdot 7 = 196 = 14^2$).`,
      questionTypeBadge: 'Négyzetszám',
    },
    {
      id: 'felb6-m-6',
      question: `Melyik a $198$ helyes prímtényezős felbontása?`,
      options: [
        '$2 \\cdot 3 \\cdot 33$',
        '$2 \\cdot 9 \\cdot 11$',
        '$2 \\cdot 2 \\cdot 3 \\cdot 11$',
        '$2 \\cdot 3 \\cdot 3 \\cdot 11$',
      ],
      correctAnswer: 3,
      explanation: `$198 : 2 = 99$, $99 : 3 = 33$, $33 : 3 = 11$, $11 : 11 = 1$. Tehát $198 = 2 \\cdot 3 \\cdot 3 \\cdot 11$.`,
      questionTypeBadge: 'Felbontás',
    },
    {
      id: 'felb6-m-7',
      question: `Mennyi a $(2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 7) : 15$ osztás hányadosa?`,
      options: ['$42$', '$21$', '$63$', '$30$'],
      correctAnswer: 0,
      explanation: `Mivel $15 = 3 \\cdot 5$, egy $3$-as és egy $5$-ös kiesik. A megmaradó tényezők szorzata: $2 \\cdot 3 \\cdot 7 = 42$.`,
      questionTypeBadge: 'Hányados',
    },
    {
      id: 'felb6-m-8',
      question: `Melyik szám állt a faktorfa tetején a kérdőjel helyén?`,
      options: ['$42$', '$84$', '$126$', '$168$'],
      correctAnswer: 1,
      explanation: `A gyökér a két ág szorzata (vagy a négy prím levél szorzata): $6 \\cdot 14 = 2 \\cdot 3 \\cdot 2 \\cdot 7 = 84$.`,
      questionTypeBadge: 'Faktorfa',
      figure: (
        <FactorTreeDiagram
          root={{
            label: '?',
            children: [
              {
                label: '6',
                children: [
                  { label: '2', isPrime: true },
                  { label: '3', isPrime: true },
                ],
              },
              {
                label: '14',
                children: [
                  { label: '2', isPrime: true },
                  { label: '7', isPrime: true },
                ],
              },
            ],
          }}
        />
      ),
    },
    {
      id: 'felb6-m-9',
      question: `Melyik szám prímtényezős felbontásában szerepel pontosan **három különböző** prímszám?`,
      options: ['$24$', '$45$', '$30$', '$25$'],
      correctAnswer: 2,
      explanation: `$24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$ (2-féle prím), $45 = 3 \\cdot 3 \\cdot 5$ (2-féle), $25 = 5 \\cdot 5$ (1-féle), míg $30 = 2 \\cdot 3 \\cdot 5$ (3 különböző prím).`,
      questionTypeBadge: 'Különböző prímek',
    },
    {
      id: 'felb6-m-10',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $75$-öt **elosztva** négyzetszámot kapunk?`,
      options: ['$5$', '$15$', '$25$', '$3$'],
      correctAnswer: 3,
      explanation: `$75 = 3 \\cdot 5 \\cdot 5$. Az $5$-ösök párban vannak, a felesleges $3$-ast kell elosztani: $75 : 3 = 25 = 5^2$.`,
      questionTypeBadge: 'Négyzetszám',
    },
  ],
  hard: [
    {
      id: 'felb6-h-1',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $60$-at megszorozva négyzetszámot kapunk?`,
      options: ['$15$', '$6$', '$10$', '$30$'],
      correctAnswer: 0,
      explanation: `$60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$. A $2$-esek párban állnak, a $3$-as és az $5$-ös viszont egyedül van. Mindkettőt pótolni kell: $3 \\cdot 5 = 15$ ($60 \\cdot 15 = 900 = 30^2$).`,
      questionTypeBadge: 'Négyzetszám',
    },
    {
      id: 'felb6-h-2',
      question: `Egy téglatest három különböző élének hossza centiméterben mérve egy-egy **prímszám**, a térfogata pedig $105\\ \\text{cm}^3$. Mennyi a három él hosszának **összege**?`,
      options: ['$13$ cm', '$15$ cm', '$17$ cm', '$19$ cm'],
      correctAnswer: 1,
      explanation: `Bontsuk fel a $105$-öt: $105 = 3 \\cdot 35 = 3 \\cdot 5 \\cdot 7$. A három él tehát $3$ cm, $5$ cm és $7$ cm, összegük $3 + 5 + 7 = 15$ cm.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'felb6-h-3',
      question: `Adott a $B = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5 \\cdot 7$ szám. Az alábbiak közül melyik szám **nem** osztója $B$-nek?`,
      options: ['$18$', '$45$', '$24$', '$28$'],
      correctAnswer: 2,
      explanation: `$18 = 2 \\cdot 3 \\cdot 3$, $45 = 3 \\cdot 3 \\cdot 5$, $28 = 2 \\cdot 2 \\cdot 7$ mind benne van $B$-ben. Viszont $24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$ három $2$-est igényelne, $B$-ben pedig csak kettő van.`,
      questionTypeBadge: 'Oszthatóság',
    },
    {
      id: 'felb6-h-4',
      question: `Hány **különböző** prímszám szerepel a $210$ prímtényezős felbontásában?`,
      options: ['$2$', '$3$', '$5$', '$4$'],
      correctAnswer: 3,
      explanation: `$210 = 21 \\cdot 10 = (3 \\cdot 7) \\cdot (2 \\cdot 5) = 2 \\cdot 3 \\cdot 5 \\cdot 7$, így $4$ különböző prímtényezője van.`,
      questionTypeBadge: 'Prímtényezők',
    },
    {
      id: 'felb6-h-5',
      question: `Egy szám prímtényezős felbontása $2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot p$, ahol $p$ egyjegyű prímszám. Ha a szám osztható $7$-tel, mennyi a szám értéke?`,
      options: ['$420$', '$300$', '$180$', '$660$'],
      correctAnswer: 0,
      explanation: `Mivel a szám osztható $7$-tel, és a $2, 3, 5$ nem osztható $7$-tel, ezért $p = 7$. A szám: $2 \\cdot 2 \\cdot 3 \\cdot 5 \\cdot 7 = 60 \\cdot 7 = 420$.`,
      questionTypeBadge: 'Hiányzó prím',
    },
    {
      id: 'felb6-h-6',
      question: `Melyik a **legkisebb háromjegyű** szám, amelynek prímtényezős felbontásában csak $3$-as és $5$-ös prímtényező van, és mindkettő szerepel legalább egyszer?`,
      options: ['$125$', '$135$', '$105$', '$150$'],
      correctAnswer: 1,
      explanation: `A csak $3$-asból és $5$-ösből álló számok sorban: $3 \\cdot 5 = 15$, $3 \\cdot 3 \\cdot 5 = 45$, $3 \\cdot 5 \\cdot 5 = 75$, majd a következő $3 \\cdot 3 \\cdot 3 \\cdot 5 = 135$. (A $105$-ben van $7$, a $125$-ben nincs $3$, a $150$-ben van $2$.)`,
      questionTypeBadge: 'Keresés felbontással',
    },
    {
      id: 'felb6-h-7',
      question: `Az osztólétra a $396$ felbontását mutatja. Mi kerül a kérdőjel helyére, és mennyi a $396$ **különböző** prímtényezőinek összege?`,
      options: [
        '$3$ és $21$',
        '$11$ és $14$',
        '$3$ és $16$',
        '$9$ és $22$',
      ],
      correctAnswer: 2,
      explanation: `Mivel $33 : 3 = 11$, a kérdőjel helyére $3$ kerül. A $396 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 11$ különböző prímtényezői a $2, 3, 11$, amelyek összege $2 + 3 + 11 = 16$.`,
      questionTypeBadge: 'Osztólétra',
      figure: (
        <DivisionLadder
          rows={[
            { left: '396', right: '2' },
            { left: '198', right: '2' },
            { left: '99', right: '3' },
            { left: '33', right: '?' },
            { left: '11', right: '11' },
          ]}
        />
      ),
    },
    {
      id: 'felb6-h-8',
      question: `Hány pozitív osztója van összesen a $28$-nak? (Segít a $28 = 2 \\cdot 2 \\cdot 7$ felbontás!)`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 3,
      explanation: `A $28 = 2 \\cdot 2 \\cdot 7$ tényezőiből képezhető osztók: $1$ (egyik sem), $2$, $4$ ($2 \\cdot 2$), $7$, $14$ ($2 \\cdot 7$) és $28$ ($2 \\cdot 2 \\cdot 7$). Összesen $6$ osztó.`,
      questionTypeBadge: 'Osztók',
    },
    {
      id: 'felb6-h-9',
      question: `Két pozitív egész szám szorzata $216$. Az egyik szám a $12$. Melyik a másik szám prímtényezős felbontása?`,
      options: [
        '$2 \\cdot 3 \\cdot 3$',
        '$2 \\cdot 2 \\cdot 3$',
        '$3 \\cdot 3 \\cdot 3$',
        '$2 \\cdot 3 \\cdot 5$',
      ],
      correctAnswer: 0,
      explanation: `A másik szám $216 : 12 = 18$. Ennek prímtényezős felbontása: $18 = 2 \\cdot 3 \\cdot 3$.`,
      questionTypeBadge: 'Visszafejtés',
    },
    {
      id: 'felb6-h-10',
      question: `Egy **négyzetszám** prímtényezős felbontásában csak $2$-esek és $3$-asok vannak, összesen $6$ prímtényező. Tudjuk, hogy osztható $9$-cel, de **nem** osztható $27$-tel. Melyik ez a szám?`,
      options: ['$64$', '$144$', '$324$', '$72$'],
      correctAnswer: 1,
      explanation: `Mivel osztható $9 = 3 \\cdot 3$-mal, de $27 = 3 \\cdot 3 \\cdot 3$-mal nem, pontosan **két** $3$-as van benne. Így a $6$ tényező közül a maradék négy csak $2$-es lehet: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 = 16 \\cdot 9 = 144$ ($= 12^2$).`,
      questionTypeBadge: 'Négyzetszám',
    },
  ],
  cheatSheets: [
    {
      title: 'A prímtényezős felbontás szabályai',
      items: [
        'Minden 1-nél nagyobb szám egyetlen módon bontható fel prímek szorzatára (a sorrendtől eltekintve).',
        'Csak prímszámok állhatnak benne: 2, 3, 5, 7, 11, 13, …',
        'Az 1 nem prímszám, ezért soha nem írjuk be tényezőnek!',
      ],
    },
    {
      title: 'Osztólétra és visszaállítás',
      items: [
        'Osztólétra: oszd a számot prímekkel a vonal jobb oldalára írva, amíg bal oldalon 1 nem marad.',
        'Szorzat felbontásakor (pl. 14 · 15) bontsd fel külön a tényezőket, ne szorozz előre!',
        'Visszaállításkor párosítsd a 2 · 5 = 10 párokat, hogy gyorsan számolj!',
      ],
    },
    {
      title: 'Oszthatóság és négyzetszám',
      items: [
        'B osztható A-val, ha A minden prímtényezője legalább annyiszor szerepel B-ben.',
        'A hányadost a kimaradó prímtényezők szorzata adja.',
        'Négyzetszámban minden prímtényező páros darabszor (párban) szerepel.',
      ],
    },
  ],
};
