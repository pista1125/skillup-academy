import type { PracticeQuizSet } from '../../../../types';
import { TreeDiagram } from '../../../../figures/TreeDiagram';
import { SlotDiagram } from '../../../../figures/SlotDiagram';
import { HandshakeGraph, LetterTiles, PeopleRow } from '../figures';

/**
 * 1.4 Sorrendek és kiválasztások – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Szint: felcserélés-próba, sorba állítás rendszeres felsorolással (3–4 szereplő), ágrajz → 3 · 2 · 1, 4 · 3 · 2 · 1,
 * párok „előre nézve” (3 + 2 + 1), körmérkőzés. Nincs dobogó, ismétlődő elem, bizottság, képlet.
 */
export const sorrendekQuizNegyedik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'sor4-e-1',
      question: `Melyik helyzetben **számít a sorrend**?`,
      options: ['két gyerek kezet fog', 'két gyereket kiválasztanak virágot locsolni', 'két gyerek sorban áll a pénztárnál', 'két gombóc fagyi kerül egy pohárba'],
      correctAnswer: 2,
      explanation: `Tedd fel a felcserélés-kérdést! Ha a pénztárnál felcseréled a két gyereket, más fizet előbb: ez új eset, tehát számít a sorrend. A többi helyzetben a csere után ugyanaz marad.`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor4-e-2',
      question: `**Ádám** és **Bea** egymás mögé áll a sorban. Hányféle sorrendben állhatnak?`,
      options: ['2', '1', '3', '4'],
      correctAnswer: 0,
      explanation: `Vagy Ádám áll elöl (Ádám, Bea), vagy Bea (Bea, Ádám). Ez **2** sorrend; a kettő különbözik, mert más áll elöl.`,
      questionTypeBadge: 'Sorba állítás',
      figure: <PeopleRow people={['Á', 'B']} names={['Ádám', 'Bea']} />,
    },
    {
      id: 'sor4-e-3',
      question: `**Kata (K)**, **Levente (L)** és **Marci (M)** sorba áll. Hány olyan sorrend van, amelyben **Kata áll elöl**?`,
      options: ['2', '3', '1', '6'],
      correctAnswer: 0,
      explanation: `Ha Kata elöl áll, mögötte Levente és Marci kétféleképpen állhat: **KLM** és **KML**. Ez 2 sorrend. (A 6 az összes sorrend, nem csak a „Kata elöl” esetek.)`,
      questionTypeBadge: 'Felsorolás',
    },
    {
      id: 'sor4-e-4',
      question: `Három gyerek sorba áll. Összesen hányféle sorrendben állhatnak?`,
      options: ['3', '9', '6', '4'],
      correctAnswer: 2,
      explanation: `Az első helyre 3 gyerek, a másodikra már csak 2, a harmadikra 1 jut: $3 \\cdot 2 \\cdot 1 = 6$. A 9 ($3 \\cdot 3$) hibás, mert aki már áll a sorban, az nem állhat be még egyszer.`,
      questionTypeBadge: 'Sorrendek száma',
    },
    {
      id: 'sor4-e-5',
      question: `**Pali**, **Rozi** és **Sári** találkozik, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      options: ['6', '3', '9', '2'],
      correctAnswer: 1,
      explanation: `„Előre nézve”: P–R, P–S, aztán R–S. Ez $2 + 1 = 3$ kézfogás. A 6 akkor jönne ki, ha az R–P kézfogást is külön számolnád, pedig az ugyanaz, mint a P–R.`,
      questionTypeBadge: 'Kézfogás',
      figure: <HandshakeGraph labels={['P', 'R', 'S']} edges="none" />,
    },
    {
      id: 'sor4-e-6',
      question: `Peti a **P**, **R**, **S** betűkártyák összes sorrendjét akarta felírni: PRS, PSR, RPS, RSP, SPR. Melyik sorrend **hiányzik**?`,
      options: ['RPS', 'PSS', 'SPR', 'SRP'],
      correctAnswer: 3,
      explanation: `Rendezzük a listát aszerint, melyik betű áll elöl: P elöl: PRS, PSR; R elöl: RPS, RSP; S elöl: SPR és **SRP**. Az SRP hiányzik. (A PSS nem jó, mert minden kártya csak egyszer szerepel.)`,
      questionTypeBadge: 'Felsorolás',
    },
    {
      id: 'sor4-e-7',
      question: `A **3**, **5** és **7** számkártyákból kétjegyű számokat rakunk ki; egy kártyát egy számban csak egyszer használhatunk. Melyik szám **nem** rakható ki?`,
      options: ['35', '57', '73', '55'],
      correctAnswer: 3,
      explanation: `Az 55-höz két 5-ös kártya kellene, de csak egy van. A 35, az 57 és a 73 két különböző kártyából kirakható.`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['3', '5', '7']} />,
    },
    {
      id: 'sor4-e-8',
      question: `Négy csapat **körmérkőzést** játszik: mindenki mindenkivel egyszer. Hány meccs lesz összesen?`,
      options: ['12', '4', '8', '6'],
      correctAnswer: 3,
      explanation: `„Előre nézve”: az első csapat 3 meccse, a másodiknak még 2 új, a harmadiknak 1 új meccse van: $3 + 2 + 1 = 6$. A 12-ben minden meccs kétszer szerepel.`,
      questionTypeBadge: 'Körmérkőzés',
    },
    {
      id: 'sor4-e-9',
      question: `Négy gyerek sorba áll. Az **első** helyre 4 gyerek közül választhatunk. Hány gyerek közül választhatunk a **második** helyre?`,
      options: ['4', '3', '2', '1'],
      correctAnswer: 1,
      explanation: `Aki az első helyen áll, az már nem választható, ezért a második helyre a maradék **3** gyerek közül választunk.`,
      questionTypeBadge: 'Helyek kitöltése',
      figure: (
        <SlotDiagram
          slots={[
            { value: '4', label: '1. hely' },
            { value: '?', label: '2. hely' },
            { value: '?', label: '3. hely' },
            { value: '?', label: '4. hely' },
          ]}
        />
      ),
    },
    {
      id: 'sor4-e-10',
      question: `Mennyi $4 \\cdot 3 \\cdot 2 \\cdot 1$, vagyis hányféle sorrendben állhat be **4** gyerek?`,
      options: ['10', '24', '16', '12'],
      correctAnswer: 1,
      explanation: `$4 \\cdot 3 = 12$, $12 \\cdot 2 = 24$, $24 \\cdot 1 = 24$. A 10 akkor jönne ki, ha összeadnál ($4 + 3 + 2 + 1$), de a sorrendeknél szorozni kell.`,
      questionTypeBadge: 'Sorrendek száma',
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'sor4-m-1',
      question: `**Anna**, **Bori**, **Csenge** és **Dóri** sorba áll az ebédnél. Hány olyan sorrend van, amelyben **Anna áll elöl**?`,
      options: ['6', '4', '24', '3'],
      correctAnswer: 0,
      explanation: `Ha Anna elöl áll, mögötte a másik **három** lány áll sorba: $3 \\cdot 2 \\cdot 1 = 6$-féleképpen. A 24 az összes sorrend, abban Anna nem mindig áll elöl.`,
      questionTypeBadge: 'Rögzített hely',
    },
    {
      id: 'sor4-m-2',
      question: `A fagyizóban **málna**, **citrom** és **pisztácia** kapható. Gergő két **különböző** gombócot kér egy tölcsérbe, egymás tetejére, és számít neki, melyik van felül. Hányféleképpen kérhet?`,
      options: ['3', '9', '6', '5'],
      correctAnswer: 2,
      explanation: `A párok: málna–citrom, málna–pisztácia, citrom–pisztácia (3 pár). A tölcsérben a sorrend számít, így minden párból 2 tölcsér lesz: $3 \\cdot 2 = 6$. (A 9-ben két egyforma gombóc is szerepelne.)`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor4-m-3',
      question: `Öt barát találkozik a játszótéren, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      options: ['20', '10', '25', '15'],
      correctAnswer: 1,
      explanation: `„Előre nézve”: az első 4, a második 3, a harmadik 2, a negyedik 1 új kezet fog meg: $4 + 3 + 2 + 1 = 10$. A 20-ban minden kézfogás kétszer szerepel.`,
      questionTypeBadge: 'Kézfogás',
      figure: <HandshakeGraph labels={['A', 'B', 'C', 'D', 'E']} edges="none" />,
    },
    {
      id: 'sor4-m-4',
      question: `A **2**, **4** és **6** számkártyákból kétjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány ilyen szám van?`,
      options: ['9', '3', '8', '6'],
      correctAnswer: 3,
      explanation: `Az első számjegy 3-féle lehet, a második a maradék 2 kártya egyike: $3 \\cdot 2 = 6$ (24, 26, 42, 46, 62, 64). A 9-ben a 22, 44, 66 is benne lenne, de azokhoz két egyforma kártya kellene.`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['2', '4', '6']} />,
    },
    {
      id: 'sor4-m-5',
      question: `Az **1**, **5** és **8** számkártyák mindegyikét felhasználva háromjegyű számokat rakunk ki. Melyik a **legnagyobb** ilyen szám?`,
      options: ['851', '815', '581', '158'],
      correctAnswer: 0,
      explanation: `A legnagyobb számhoz elöl a legnagyobb számjegy áll (8), utána a következő (5), végül az 1: **851**.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'sor4-m-6',
      question: `Hány sorrenddel van **több** 4 gyereknek, mint 3 gyereknek?`,
      options: ['1', '18', '6', '4'],
      correctAnswer: 1,
      explanation: `4 gyerek: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ sorrend, 3 gyerek: $3 \\cdot 2 \\cdot 1 = 6$ sorrend. A különbség $24 - 6 = 18$.`,
      questionTypeBadge: 'Sorrendek száma',
    },
    {
      id: 'sor4-m-7',
      question: `**Dóri**, **Edit**, **Fanni** és **Gabi** közül kettőt választanak a felvonuláshoz: az egyik **elöl** viszi a zászlót, a másik **hátul** a táblát. Hányféleképpen választhatnak?`,
      options: ['6', '8', '12', '16'],
      correctAnswer: 2,
      explanation: `Itt számít a sorrend: más, ha Dóri viszi a zászlót és Edit a táblát, mint fordítva. A zászlóvivő 4-féle, a táblavivő a maradék 3-féle lehet: $4 \\cdot 3 = 12$. A 6 a párok száma, ott a feladatok cseréje nem számítana.`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor4-m-8',
      question: `**Ottó**, **Panni** és **Réka** sorba áll. Hány olyan sorrend van, amelyben **Ottó áll a sor végén**?`,
      options: ['3', '1', '6', '2'],
      correctAnswer: 3,
      explanation: `Ha Ottó a végén áll, előtte Panni és Réka kétféleképpen állhat: P, R, O és R, P, O. Ez **2** sorrend.`,
      questionTypeBadge: 'Rögzített hely',
      figure: <PeopleRow people={['O', 'P', 'R']} names={['Ottó', 'Panni', 'Réka']} />,
    },
    {
      id: 'sor4-m-9',
      question: `Bence „előre nézve” írja fel **A**, **B**, **C**, **D** gyerekek összes párját: A–B, A–C, A–D, B–C, B–D, … Melyik pár hiányzik még?`,
      options: ['C–D', 'B–A', 'A–D', 'D–D'],
      correctAnswer: 0,
      explanation: `A után B, aztán C következik: a C-nek már csak a D-vel kell párt alkotnia, ez a **C–D**. A B–A ugyanaz, mint az A–B, az A–D már szerepel, D–D pedig nem pár.`,
      questionTypeBadge: 'Párok felsorolása',
    },
    {
      id: 'sor4-m-10',
      question: `**Zita (Z)**, **Vili (V)** és **Bori (B)** sorrendjeit ágrajzon ábrázoljuk. A „Zita elöl” ág már kész. Hány ágvég lesz az **egész** ágrajzon?`,
      options: ['2', '6', '3', '4'],
      correctAnswer: 1,
      explanation: `A „Zita elöl” ágon 2 ágvég van. Ugyanennyi lesz a „Vili elöl” és a „Bori elöl” ágon is: $3 \\cdot 2 = 6$ ágvég, vagyis 6 sorrend.`,
      questionTypeBadge: 'Ágrajz',
      figure: (
        <TreeDiagram
          branches={[{ label: 'Z', children: [{ label: 'V', children: [{ label: 'B' }] }, { label: 'B', children: [{ label: 'V' }] }] }]}
          columnTitles={['1. hely', '2. hely', '3. hely']}
          pathSeparator=""
        />
      ),
    },
  ],
  // ── Nehéz: felvételi szint (4. osztály) ────────────────────
  hard: [
    {
      id: 'sor4-h-1',
      question: `**Andi**, **Bori**, **Csabi** és **Dani** sorba áll. Hány olyan sorrend van, amelyben **Andi áll elöl** és **Bori áll a végén**?`,
      options: ['2', '6', '4', '1'],
      correctAnswer: 0,
      explanation: `Ha az első és az utolsó hely foglalt, a középső két helyen Csabi és Dani kétféleképpen állhat: A, C, D, B és A, D, C, B. Ez **2** sorrend.`,
      questionTypeBadge: 'Feltételes sorrend',
      figure: <PeopleRow people={['A', 'B', 'C', 'D']} names={['Andi', 'Bori', 'Csabi', 'Dani']} />,
    },
    {
      id: 'sor4-h-2',
      question: `Négy gyerek sorba áll, de **Csabi nem akar elöl állni**. Hány sorrend lehetséges így?`,
      options: ['6', '12', '18', '21'],
      correctAnswer: 2,
      explanation: `Elöl a másik 3 gyerek valamelyike állhat, és mindegyikük mögött a többi három 6-féle sorrendben: $3 \\cdot 6 = 18$. Másképp: az összes 24 sorrendből elvesszük azt a 6-ot, amelyben Csabi elöl áll: $24 - 6 = 18$.`,
      questionTypeBadge: 'Feltételes sorrend',
    },
    {
      id: 'sor4-h-3',
      question: `Az iskolai focikupán **6 osztály** csapata körmérkőzést játszik (mindenki mindenkivel egyszer). Hány meccs lesz?`,
      options: ['30', '12', '15', '36'],
      correctAnswer: 2,
      explanation: `„Előre nézve”: $5 + 4 + 3 + 2 + 1 = 15$ meccs. A 30-ban minden meccs kétszer szerepel (mindkét csapatnál).`,
      questionTypeBadge: 'Körmérkőzés',
    },
    {
      id: 'sor4-h-4',
      question: `Az **1**, **2**, **3**, **4** számkártyákból kétjegyű számokat rakunk ki, egy számban minden kártya legfeljebb egyszer szerepel. Hány **páros** szám rakható ki?`,
      options: ['6', '12', '4', '8'],
      correctAnswer: 0,
      explanation: `Páros szám 2-re vagy 4-re végződik. 2-es a végén: 12, 32, 42; 4-es a végén: 14, 24, 34. Ez **6** szám. (A 12 az összes kétjegyű szám száma.)`,
      questionTypeBadge: 'Számkártyák',
      figure: <LetterTiles letters={['1', '2', '3', '4']} />,
    },
    {
      id: 'sor4-h-5',
      question: `A **2**, **5** és **7** számkártyák mindegyikét felhasználva háromjegyű számokat rakunk ki. Hány közülük **nagyobb 500-nál**?`,
      options: ['2', '6', '3', '4'],
      correctAnswer: 3,
      explanation: `Az összes szám: 257, 275, 527, 572, 725, 752. 500-nál nagyobb az, amelyik 5-tel vagy 7-tel kezdődik: 527, 572, 725, 752, vagyis **4**.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'sor4-h-6',
      question: `Egy szülinapi zsúron mindenki mindenkivel egyszer koccintott, és összesen **10** koccintás volt. Hányan voltak a zsúron?`,
      options: ['10', '5', '4', '20'],
      correctAnswer: 1,
      explanation: `Próbálgassunk „előre nézve”! 4 embernél $3 + 2 + 1 = 6$, 5 embernél $4 + 3 + 2 + 1 = 10$ koccintás van. Tehát **5**-en voltak.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'sor4-h-7',
      question: `Egy zászló három vízszintes csíkját **piros**, **fehér** és **zöld** színnel festjük, minden színt egyszer használunk. Hány olyan zászló van, amelyen a **fehér nincs középen**?`,
      options: ['4', '2', '6', '3'],
      correctAnswer: 0,
      explanation: `Összesen $3 \\cdot 2 \\cdot 1 = 6$ zászló van. Fehér középen: piros-fehér-zöld és zöld-fehér-piros, ez 2. A többi $6 - 2 = 4$ zászlón a fehér nincs középen.`,
      questionTypeBadge: 'Feltételes sorrend',
    },
    {
      id: 'sor4-h-8',
      question: `Négy barát nyáron **mindenki mindenkinek küld egy képeslapot**. Hány képeslapot küldenek összesen?`,
      options: ['6', '8', '16', '12'],
      correctAnswer: 3,
      explanation: `Itt számít az irány: Anna lapja Bencének más lap, mint Bence lapja Annának. Mindenki 3 lapot küld: $4 \\cdot 3 = 12$. A 6 a kézfogásoknál lenne jó, ott a két irány ugyanaz.`,
      questionTypeBadge: 'Számít a sorrend?',
    },
    {
      id: 'sor4-h-9',
      question: `**Ede**, **Feri**, **Gergő** és **Hanna** sorba áll. Hány olyan sorrend van, amelyben **Hanna a sor elején vagy a sor végén** áll?`,
      options: ['6', '12', '18', '24'],
      correctAnswer: 1,
      explanation: `Hanna elöl: a három fiú mögötte 6-féle sorrendben áll. Hanna a végén: szintén 6. Összesen $6 + 6 = 12$.`,
      questionTypeBadge: 'Feltételes sorrend',
    },
    {
      id: 'sor4-h-10',
      question: `Öt csapat körmérkőzést játszik. Eddig **7** meccset játszottak le. Hány meccs van még **hátra**?`,
      options: ['13', '3', '8', '2'],
      correctAnswer: 1,
      explanation: `Az összes meccs: $4 + 3 + 2 + 1 = 10$. Hátra van $10 - 7 = 3$. (A 13 akkor jön ki, ha minden meccset kétszer számolsz: $20 - 7$.)`,
      questionTypeBadge: 'Körmérkőzés',
    },
  ],
  cheatSheets: [
    {
      title: 'Számít a sorrend?',
      items: [
        'Képzeld el, hogy felcseréled a két embert.',
        'Ha új eset lesz (más áll elöl) → számít a sorrend.',
        'Ha ugyanaz marad (kézfogás, pár) → nem számít.',
        'Sorban állás, számkártyák, zászló csíkjai: számít.',
        'Kézfogás, körmérkőzés, két gombóc egy pohárba: nem számít.',
      ],
    },
    {
      title: 'Sorrendek felsorolása',
      items: [
        'Először rögzítsd, ki áll elöl.',
        'Mögötte sorold fel a többiek összes sorrendjét.',
        'Utána jöjjön a következő ember elöl.',
        'Így minden sorrend pontosan egyszer kerül a listára.',
      ],
    },
    {
      title: 'Sorrendek száma',
      items: [
        'Minden helyre eggyel kevesebb ember jut, mert aki már áll, az elfogyott.',
        '2 gyerek: 2 · 1 = 2 sorrend',
        '3 gyerek: 3 · 2 · 1 = 6 sorrend',
        '4 gyerek: 4 · 3 · 2 · 1 = 24 sorrend',
        'Ha valaki helye rögzített, csak a többieket kell sorba állítani.',
      ],
    },
    {
      title: 'Párok, kézfogások, meccsek',
      items: [
        '„Előre nézve” sorold fel: mindenki csak a nála később jövőkkel kerül párba.',
        '3 ember: 2 + 1 = 3 pár',
        '4 ember: 3 + 2 + 1 = 6 pár',
        '5 ember: 4 + 3 + 2 + 1 = 10 pár',
        '6 ember: 5 + 4 + 3 + 2 + 1 = 15 pár',
      ],
    },
  ],
};
