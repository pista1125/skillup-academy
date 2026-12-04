import type { PracticeQuizSet } from '../../../../types';
import { GcdLcmExponentTable, PrimeVennDiagram } from '../figures';

/**
 * 3.8 LNKO és LKKT – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Közös osztók és közös többszörösök, LNKO és LKKT felsorolással és prímtényezős felbontással,
 * relatív prímek, törtek egyszerűsítése és közös nevezője, hétköznapi szöveges feladatok.
 */
export const lnkoLkktQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'lnko6-e-1',
      question: `Mennyi $\\text{LNKO}(16; 24)$?`,
      options: ['4', '8', '12', '48'],
      correctAnswer: 1,
      explanation: `A $16$ osztói: $1, 2, 4, 8, 16$. A $24$ osztói: $1, 2, 3, 4, 6, 8, 12, 24$. A legnagyobb közös osztó a **8**.`,
      questionTypeBadge: 'LNKO számítása',
    },
    {
      id: 'lnko6-e-2',
      question: `Mennyi $\\text{LKKT}(8; 12)$?`,
      options: ['4', '16', '24', '96'],
      correctAnswer: 2,
      explanation: `A $12$ többszörösei: $12, 24, 36, \\dots$ Ezek közül a $24$ már osztható $8$-cal ($24 = 3 \\cdot 8$), tehát $\\text{LKKT}(8; 12) = 24$.`,
      questionTypeBadge: 'LKKT számítása',
    },
    {
      id: 'lnko6-e-3',
      question: `Melyik sor tartalmazza a **15** és a **25** **összes** pozitív közös osztóját?`,
      options: ['1 és 5', '1, 3 és 5', '5 és 15', 'Csak az 5'],
      correctAnswer: 0,
      explanation: `A $15$ osztói: $1, 3, 5, 15$; a $25$ osztói: $1, 5, 25$. A közös osztók tehát az **1 és az 5**.`,
      questionTypeBadge: 'Közös osztók',
    },
    {
      id: 'lnko6-e-4',
      question: `Mennyi $\\text{LNKO}(7; 21)$ és $\\text{LKKT}(7; 21)$?`,
      options: [
        'LNKO = 1, LKKT = 147',
        'LNKO = 7, LKKT = 21',
        'LNKO = 21, LKKT = 7',
        'LNKO = 7, LKKT = 147',
      ],
      correctAnswer: 1,
      explanation: `Mivel a $7$ osztója a $21$-nek ($21 = 3 \\cdot 7$), a legnagyobb közös osztó a kisebb szám (**7**), a legkisebb közös többszörös pedig a nagyobb (**21**).`,
      questionTypeBadge: 'Különleges eset',
    },
    {
      id: 'lnko6-e-5',
      question: `Melyik számpár **relatív prím**?`,
      options: ['6 és 9', '10 és 15', '8 és 15', '12 és 18'],
      correctAnswer: 2,
      explanation: `A $8 = 2^3$ és a $15 = 3 \\cdot 5$ számoknak nincs $1$-nél nagyobb közös osztójuk ($\\text{LNKO}(8; 15) = 1$), ezért relatív prímek.`,
      questionTypeBadge: 'Relatív prímek',
    },
    {
      id: 'lnko6-e-6',
      question: `Olvasd le a Venn-diagramról: mennyi a két szám **LNKO**-ja?`,
      options: ['6', '24', '72', '12'],
      correctAnswer: 3,
      explanation: `Az LNKO a két halmaz közös részében (metszetében) lévő prímtényezők szorzata: $2 \\cdot 2 \\cdot 3 = \\mathbf{12}$.`,
      questionTypeBadge: 'Venn-diagram',
      figure: (
        <PrimeVennDiagram
          labelA="A = 24"
          labelB="B = 36"
          leftOnly={['2']}
          common={['2', '2', '3']}
          rightOnly={['3']}
          gcdLabel="LNKO = ?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'lnko6-e-7',
      question: `Melyik a legnagyobb szám, amellyel a $\\frac{18}{24}$ tört egyszerre egyszerűsíthető?`,
      options: ['6', '3', '2', '12'],
      correctAnswer: 0,
      explanation: `Egy lépésben az $\\text{LNKO}(18; 24)$-gyel érdemes egyszerűsíteni: $\\text{LNKO}(18; 24) = \\mathbf{6}$ ($\\frac{18:6}{24:6} = \\frac{3}{4}$).`,
      questionTypeBadge: 'Tört egyszerűsítése',
    },
    {
      id: 'lnko6-e-8',
      question: `Mennyi $\\text{LKKT}(5; 7)$?`,
      options: ['1', '12', '70', '35'],
      correctAnswer: 3,
      explanation: `Az $5$ és a $7$ relatív prímek (két különböző prímszám), ezért legkisebb közös többszörösük a szorzatuk: $5 \\cdot 7 = \\mathbf{35}$.`,
      questionTypeBadge: 'Relatív prímek',
    },
    {
      id: 'lnko6-e-9',
      question: `Melyik a **legkisebb közös nevezője** az $\\frac{1}{6}$ és az $\\frac{1}{10}$ törteknek?`,
      options: ['60', '30', '20', '2'],
      correctAnswer: 1,
      explanation: `A legkisebb közös nevező a $6$ és a $10$ legkisebb közös többszöröse: $\\text{LKKT}(6; 10) = \\mathbf{30}$.`,
      questionTypeBadge: 'Közös nevező',
    },
    {
      id: 'lnko6-e-10',
      question: `Egy körpályán két futó egyszerre indul el. Az egyik **4 percenként**, a másik **6 percenként** ér körbe. Hány perc múlva találkoznak újra a rajtvonalnál?`,
      options: ['12 perc múlva', '2 perc múlva', '10 perc múlva', '24 perc múlva'],
      correctAnswer: 0,
      explanation: `Mindkét köridőnek többszöröse kell legyen, ezért az **LKKT**-t keressük: $\\text{LKKT}(4; 6) = \\mathbf{12}$ perc.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  medium: [
    {
      id: 'lnko6-m-1',
      question: `A táblázat két szám prímtényezős alakját mutatja. Mennyi az $\\text{LNKO}(A; B)$ értéke?`,
      options: ['12', '36', '60', '360'],
      correctAnswer: 0,
      explanation: `Az LNKO-hoz a közös prímtényezőket vesszük a kisebb kitevővel ($5$ nem közös): $2^2 \\cdot 3^1 = 4 \\cdot 3 = \\mathbf{12}$.`,
      questionTypeBadge: 'Prímhatvány-táblázat',
      figure: (
        <GcdLcmExponentTable
          primes={['2', '3', '5']}
          rows={[
            { label: 'A', powers: ['2²', '3²', '—'] },
            { label: 'B', powers: ['2³', '3¹', '5¹'] },
          ]}
          gcdPowers={['?', '?', '?']}
          lcmPowers={['2³', '3²', '5¹']}
          gcdValue="?"
          lcmValue="360"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'lnko6-m-2',
      question: `Mennyi $\\text{LKKT}(14; 21)$?`,
      options: ['7', '84', '42', '294'],
      correctAnswer: 2,
      explanation: `$14 = 2 \\cdot 7$, $21 = 3 \\cdot 7 \\implies \\text{LKKT}(14; 21) = 2 \\cdot 3 \\cdot 7 = \\mathbf{42}$.`,
      questionTypeBadge: 'LKKT számítása',
    },
    {
      id: 'lnko6-m-3',
      question: `**36 szál tulipánból** és **48 szál nárciszból** a **legtöbb** egyforma csokrot kötjük úgy, hogy minden virág elfogyjon. Hány csokor készül?`,
      options: ['6', '12', '24', '144'],
      correctAnswer: 1,
      explanation: `Egyenlő csomagokra szétosztásnál az **LNKO** adja a legtöbb csokrot: $\\text{LNKO}(36; 48) = \\mathbf{12}$ (csokronként $3$ tulipán és $4$ nárcisz).`,
      questionTypeBadge: 'Csomagolás (LNKO)',
    },
    {
      id: 'lnko6-m-4',
      question: `A **8** és a **12** pozitív közös többszörösei közül **hány darab** esik **1 és 100 közé**?`,
      options: ['3', '5', '8', '4'],
      correctAnswer: 3,
      explanation: `$\\text{LKKT}(8; 12) = 24$. Minden közös többszörös a $24$ többszöröse: $24, 48, 72, 96$ — ez összesen **4** darab.`,
      questionTypeBadge: 'Közös többszörösök',
    },
    {
      id: 'lnko6-m-5',
      question: `Olvasd le a Venn-diagramról: mennyi a két szám **LKKT**-ja?`,
      options: ['10', '70', '210', '420'],
      correctAnswer: 2,
      explanation: `Az LKKT a diagram összes (bal, középső és jobb részen lévő) prímtényezőjének szorzata: $3 \\cdot 2 \\cdot 5 \\cdot 7 = \\mathbf{210}$.`,
      questionTypeBadge: 'Venn-diagram',
      figure: (
        <PrimeVennDiagram
          labelA="A"
          labelB="B"
          leftOnly={['3']}
          common={['2', '5']}
          rightOnly={['7']}
          lcmLabel="LKKT = ?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'lnko6-m-6',
      question: `Két busz reggel **7:10-kor** egyszerre indul a végállomásról. Az egyik **12 percenként**, a másik **15 percenként** indul. Mikor indulnak legközelebb újra egyszerre?`,
      options: ['8:10-kor', '7:40-kor', '8:00-kor', '10:10-kor'],
      correctAnswer: 0,
      explanation: `$\\text{LKKT}(12; 15) = 60$ perc (1 óra). $7:10 + 60\\text{ perc} = \\mathbf{8:10}$.`,
      questionTypeBadge: 'Járatok (LKKT)',
    },
    {
      id: 'lnko6-m-7',
      question: `**Hány** pozitív közös osztója van a **30**-nak és a **45**-nek?`,
      options: ['2', '3', '4', '6'],
      correctAnswer: 2,
      explanation: `$\\text{LNKO}(30; 45) = 15$. A közös osztók pontosan a $15$ osztói: $1, 3, 5, 15$ — összesen **4** darab.`,
      questionTypeBadge: 'Közös osztók',
    },
    {
      id: 'lnko6-m-8',
      question: `Egy **30 cm × 18 cm**-es téglalapot a **lehető legnagyobb** egyforma négyzetekre vágunk fel maradék nélkül. Mekkora lesz egy négyzet oldalhossza?`,
      options: ['3 cm', '6 cm', '9 cm', '90 cm'],
      correctAnswer: 1,
      explanation: `A négyzet oldala osztója a $30$-nak és a $18$-nak is, ezért $\\text{LNKO}(30; 18) = \\mathbf{6}\\text{ cm}$.`,
      questionTypeBadge: 'Darabolás (LNKO)',
    },
    {
      id: 'lnko6-m-9',
      question: `Mennyi $\\text{LNKO}(99; 100)$?`,
      options: ['99', '3', '9900', '1'],
      correctAnswer: 3,
      explanation: `Két egymást követő (szomszédos) egész szám különbsége $1$, ezért mindig **relatív prímek**: $\\text{LNKO}(99; 100) = \\mathbf{1}$.`,
      questionTypeBadge: 'Különleges eset',
    },
    {
      id: 'lnko6-m-10',
      question: `Melyik a $\\frac{42}{56}$ tört **legegyszerűbb alakja**?`,
      options: ['$\\frac{6}{8}$', '$\\frac{3}{4}$', '$\\frac{21}{28}$', '$\\frac{7}{8}$'],
      correctAnswer: 1,
      explanation: `$\\text{LNKO}(42; 56) = 14$. Mindkét tagot $14$-gyel osztva: $\\frac{42 : 14}{56 : 14} = \\frac{3}{4}$.`,
      questionTypeBadge: 'Tört egyszerűsítése',
    },
  ],
  hard: [
    {
      id: 'lnko6-h-1',
      question: `Egy **36 cm × 24 cm**-es kartonlapot a **lehető legnagyobb** egyforma négyzetekre vágunk fel maradék nélkül. **Hány négyzetet** kapunk összesen?`,
      options: ['12', '6', '8', '24'],
      correctAnswer: 1,
      explanation: `A négyzet oldala $\\text{LNKO}(36; 24) = 12\\text{ cm}$. Így $36 : 12 = 3$ oszlop és $24 : 12 = 2$ sor jön ki, összesen $3 \\cdot 2 = \\mathbf{6}$ négyzet.`,
      questionTypeBadge: 'Darabolás (LNKO)',
    },
    {
      id: 'lnko6-h-2',
      question: `Hány olyan **kétjegyű** pozitív egész szám van, amely osztható **8-cal és 12-vel is**?`,
      options: ['2', '3', '4', '5'],
      correctAnswer: 2,
      explanation: `$\\text{LKKT}(8; 12) = 24$. A $24$ kétjegyű többszörösei: $24, 48, 72, 96$ — összesen **4** darab.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'lnko6-h-3',
      question: `A Venn-diagram két szám ($A$ és $B$) prímtényezős felbontását ábrázolja. Mennyi a két szám **összege** ($A + B$)?`,
      options: ['12', '84', '180', '96'],
      correctAnswer: 3,
      explanation: `A diagramról: $A = 3 \\cdot (2 \\cdot 2 \\cdot 3) = 36$, és $B = 5 \\cdot (2 \\cdot 2 \\cdot 3) = 60$. Összegük: $36 + 60 = \\mathbf{96}$.`,
      questionTypeBadge: 'Venn-diagram',
      figure: (
        <PrimeVennDiagram
          labelA="A"
          labelB="B"
          leftOnly={['3']}
          common={['2', '2', '3']}
          rightOnly={['5']}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'lnko6-h-4',
      question: `**48 piros** és **72 kék** golyót a **legtöbb** egyforma dobozba teszünk úgy, hogy minden dobozban ugyanannyi piros és ugyanannyi kék legyen. **Hány golyó** kerül összesen **egy dobozba**?`,
      options: ['24', '5', '12', '6'],
      correctAnswer: 1,
      explanation: `A legtöbb doboz száma $\\text{LNKO}(48; 72) = 24$ (ez csak a dobozok száma!). Egy dobozba $48 : 24 = 2$ piros és $72 : 24 = 3$ kék golyó jut, összesen $2 + 3 = \\mathbf{5}$ golyó.`,
      questionTypeBadge: 'Csomagolás (LNKO)',
    },
    {
      id: 'lnko6-h-5',
      question: `Melyik a legkisebb **100-nál nagyobb** pozitív egész szám, amely osztható **12-vel és 18-cal is**?`,
      options: ['108', '102', '144', '216'],
      correctAnswer: 0,
      explanation: `$\\text{LKKT}(12; 18) = 36$. A $36$ többszörösei: $36, 72, \\mathbf{108}, \\dots$ Tehát a legkisebb $100$-nál nagyobb a **108**.`,
      questionTypeBadge: 'Közös többszörösök',
    },
    {
      id: 'lnko6-h-6',
      question: `A táblázat segítségével határozd meg $\\text{LNKO}(12; 18; 30)$ és $\\text{LKKT}(12; 18; 30)$ **összegét**!`,
      options: ['180', '192', '186', '96'],
      correctAnswer: 2,
      explanation: `$\\text{LNKO} = 2^1 \\cdot 3^1 = 6$, és $\\text{LKKT} = 2^2 \\cdot 3^2 \\cdot 5^1 = 180$. Összegük: $6 + 180 = \\mathbf{186}$.`,
      questionTypeBadge: 'Három szám',
      figure: (
        <GcdLcmExponentTable
          primes={['2', '3', '5']}
          rows={[
            { label: '12', powers: ['2²', '3¹', '—'] },
            { label: '18', powers: ['2¹', '3²', '—'] },
            { label: '30', powers: ['2¹', '3¹', '5¹'] },
          ]}
          gcdPowers={['?', '?', '?']}
          lcmPowers={['?', '?', '?']}
          gcdValue="?"
          lcmValue="?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'lnko6-h-7',
      question: `Egy jelzőlámpa **45 másodpercenként**, egy másik **60 másodpercenként** vált zöldre. Ha **12:00:00**-kor egyszerre váltottak zöldre, hány **percenként** váltanak újra egyszerre?`,
      options: ['15 perc', '4 perc', '180 perc', '3 perc'],
      correctAnswer: 3,
      explanation: `$\\text{LKKT}(45; 60) = 180$ másodperc. Figyelj a mértékegységre: $180\\text{ másodperc} = 180 : 60 = \\mathbf{3}\\text{ perc}$.`,
      questionTypeBadge: 'Mértékegység + LKKT',
    },
    {
      id: 'lnko6-h-8',
      question: `Két szám legnagyobb közös osztója **6**, és az egyik szám **18**. Melyik lehet a másik szám, ha tudjuk, hogy **18-nál nagyobb**, de **30-nál kisebb**?`,
      options: ['12', '20', '24', '27'],
      correctAnswer: 2,
      explanation: `A másik szám osztható $6$-tal ($18$ és $30$ között ez csak a **24** lehet). Ellenőrzés: $\\text{LNKO}(18; 24) = 6$. ✓`,
      questionTypeBadge: 'Ismeretlen szám',
    },
    {
      id: 'lnko6-h-9',
      question: `Melyik a legkisebb pozitív egész szám, amely osztható **14-gyel** és **21-gyel** is, de **4-gyel nem** osztható?`,
      options: ['42', '21', '84', '294'],
      correctAnswer: 0,
      explanation: `A $14$ és a $21$ közös többszörösei a $\\text{LKKT}(14; 21) = 42$ többszörösei ($42, 84, 126, \\dots$). Már a legelső, a **42** sem osztható $4$-gyel ($42 = 10 \\cdot 4 + 2$).`,
      questionTypeBadge: 'Feltételes LKKT',
    },
    {
      id: 'lnko6-h-10',
      question: `Egy **16 fogú** és egy **20 fogú** fogaskerék kapcsolódik egymáshoz. Indulás után **legalább hány fordulatot** tesz meg a **kisebbik** fogaskerék, mire pontosan visszakerülnek a kiinduló állásba?`,
      options: ['4', '16', '20', '5'],
      correctAnswer: 3,
      explanation: `Akkor érnek vissza az eredeti állásba, ha ugyanannyi fog haladt át mindkettőn: $\\text{LKKT}(16; 20) = 80$ fog. A kisebbik (16 fogú) kerék ezalatt $80 : 16 = \\mathbf{5}$ fordulatot tesz meg.`,
      questionTypeBadge: 'Fogaskerekek',
    },
  ],
  cheatSheets: [
    {
      title: 'LNKO és LKKT alapok',
      items: [
        'LNKO: a közös osztók közül a legnagyobb (soha nem nagyobb a kisebbik számnál).',
        'LKKT: a pozitív közös többszörösök közül a legkisebb (soha nem kisebb a nagyobbik számnál).',
        'Minden közös osztó osztója az LNKO-nak; minden közös többszörös többszöröse az LKKT-nak.',
      ],
    },
    {
      title: 'Prímtényezős szabály',
      items: [
        'LNKO: csak a közös prímtényezők, a kisebb kitevővel (Venn-diagram metszete).',
        'LKKT: az összes előforduló prímtényező, a nagyobb kitevővel (Venn-diagram uniója).',
        'Ha nincs közös prímtényező, a két szám relatív prím: LNKO = 1, LKKT = szorzatuk.',
      ],
    },
    {
      title: 'Gyors esetek és törtek',
      items: [
        'Ha a osztója b-nek: LNKO(a; b) = a és LKKT(a; b) = b.',
        'Két szomszédos egész szám (pl. 25 és 26) mindig relatív prím: LNKO = 1.',
        'Tört egyszerűsítése = osztás az LNKO-val; legkisebb közös nevező = a nevezők LKKT-ja.',
      ],
    },
    {
      title: 'Szöveges feladatok kulcsszavai',
      items: [
        'LNKO: szétosztás egyenlő csomagokba, téglalap felvágása legnagyobb négyzetekre.',
        'LKKT: egyszerre induló járatok újbóli találkozása, jelzőlámpák, fogaskerekek.',
        'Mindig ellenőrizd a kérdést: a csomagok számát vagy egy csomag tartalmát kérdezik?',
      ],
    },
  ],
};
