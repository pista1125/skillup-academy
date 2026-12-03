import type { PracticeQuizSet } from '../../../../types';
import { ChocolateBar, ClockQuarters, FractionBars, FractionPies, bar } from '../../figures';

/**
 * 2.4 Törtek és tizedes törtek – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * A tört jelentése, törtrész („a 20 negyede”, visszafelé is), egyenlő nevezőjű és egyenlő számlálójú törtek
 * összehasonlítása, egyenlő nevezőjű összeadás/kivonás, az egész mint tört, egyszerű egyenlő törtek (1/2 = 4/8),
 * fél, negyed, háromnegyed, másfél a hétköznapokban. Bővítés-szabály, közös nevező, tizedes tört műveletek nélkül.
 */
export const tortekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'tor4-e-1',
      question: `A pizzát egyenlő szeletekre vágtuk. A pizza **hányad része** színes?`,
      options: ['$\\frac{2}{5}$', '$\\frac{2}{3}$', '$\\frac{3}{5}$', '$\\frac{5}{2}$'],
      correctAnswer: 0,
      explanation: `A pizza 5 egyenlő szeletből áll (nevező: 5), ebből 2 színes (számláló: 2): $\\frac{2}{5}$. A $\\frac{3}{5}$ a fehér rész, a $\\frac{2}{3}$ pedig a színes és a fehér szeletek összevetése.`,
      questionTypeBadge: 'A tört jelentése',
      figure: <FractionPies pies={[{ parts: 5, filled: 2 }]} r={54} maxWidth={170} />,
    },
    {
      id: 'tor4-e-2',
      question: `Egy szalagot **7 egyenlő részre** vágtunk, és **4 részt** elvettünk belőle. Melyik tört mutatja, hányad részét vettük el?`,
      options: ['$\\frac{7}{4}$', '$\\frac{4}{7}$', '$\\frac{4}{11}$', '$\\frac{3}{7}$'],
      correctAnswer: 1,
      explanation: `A nevező mondja meg, hány egyenlő részre vágtuk az egészet (7), a számláló, hogy hány részt vettünk (4): $\\frac{4}{7}$. A $\\frac{3}{7}$ a megmaradt rész.`,
      questionTypeBadge: 'Számláló, nevező',
    },
    {
      id: 'tor4-e-3',
      question: `Mennyi a **20 negyede**?`,
      options: ['80', '16', '5', '4'],
      correctAnswer: 2,
      explanation: `A negyedét úgy kapjuk, hogy 4 egyenlő részre osztunk: $20 : 4 = 5$. A 80 akkor jön ki, ha osztás helyett szorzol.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'tor4-e-4',
      question: `Hány dekagramm a **negyed kiló**? (1 kg = 100 dkg)`,
      options: ['4 dkg', '40 dkg', '50 dkg', '25 dkg'],
      correctAnswer: 3,
      explanation: `Egy kiló 100 dkg, ennek negyede $100 : 4 = 25$ dkg. Az 50 dkg a fél kiló.`,
      questionTypeBadge: 'Fél, negyed',
    },
    {
      id: 'tor4-e-5',
      question: `Melyik a **legnagyobb** tört?`,
      options: ['$\\frac{7}{10}$', '$\\frac{5}{10}$', '$\\frac{3}{10}$', '$\\frac{1}{10}$'],
      correctAnswer: 0,
      explanation: `Mindegyik tört tizedekről szól, a darabok egyforma nagyok. Az a nagyobb, amelyikből több darab van, vagyis a **nagyobb számlálójú**: $\\frac{7}{10}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor4-e-6',
      question: `Mennyi $\\frac{2}{9} + \\frac{5}{9}$?`,
      options: ['$\\frac{7}{18}$', '$\\frac{7}{9}$', '$\\frac{10}{9}$', '$\\frac{3}{9}$'],
      correctAnswer: 1,
      explanation: `Egyenlő nevezőknél a **számlálókat** adjuk össze, a nevező marad: 2 kilenced és 5 kilenced együtt 7 kilenced, $\\frac{7}{9}$. A $\\frac{7}{18}$ hibás, mert a nevezőket nem adjuk össze.`,
      questionTypeBadge: 'Összeadás',
    },
    {
      id: 'tor4-e-7',
      question: `Melyik tört **egyenlő 1 egésszel**?`,
      options: ['$\\frac{1}{6}$', '$\\frac{6}{6}$', '$\\frac{5}{6}$', '$\\frac{6}{12}$'],
      correctAnswer: 1,
      explanation: `Ha az egészet 6 részre vágjuk, és mind a 6 részt megkapjuk, akkor megvan az egész: $\\frac{6}{6} = 1$. A $\\frac{6}{12}$ csak a fele.`,
      questionTypeBadge: 'Az egész mint tört',
    },
    {
      id: 'tor4-e-8',
      question: `Ugyanakkora tortákat különböző módon vágtunk fel. Melyik a **legnagyobb** szelet?`,
      options: ['$\\frac{1}{8}$ torta', '$\\frac{1}{6}$ torta', '$\\frac{1}{5}$ torta', '$\\frac{1}{3}$ torta'],
      correctAnswer: 3,
      explanation: `Mindegyikből 1 szeletet veszünk. Minél kevesebb részre vágjuk a tortát, annál nagyobbak a szeletek, ezért a **kisebb nevezőjű** a nagyobb: $\\frac{1}{3}$. Az $\\frac{1}{8}$ a legkisebb, hiába a 8 a legnagyobb szám.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor4-e-9',
      question: `Ebből a csokoládéból a szaggatott szélű kockák már elfogytak. A tábla **hányad része** fogyott el?`,
      options: ['$\\frac{3}{10}$', '$\\frac{3}{7}$', '$\\frac{7}{10}$', '$\\frac{3}{5}$'],
      correctAnswer: 0,
      explanation: `A tábla $2 \\cdot 5 = 10$ kockából áll, ebből 3 fogyott el: $\\frac{3}{10}$. A $\\frac{3}{5}$ csak az egyik sorra igaz, a $\\frac{3}{7}$ pedig a megevett és a megmaradt kockák összevetése.`,
      questionTypeBadge: 'A tört jelentése',
      figure: <ChocolateBar rows={2} cols={5} eaten={3} />,
    },
    {
      id: 'tor4-e-10',
      question: `A nagymutató a 12-től indult, és a 9-ig jutott (a színes rész). Hány perc telt el?`,
      options: ['9 perc', '30 perc', '45 perc', '15 perc'],
      correctAnswer: 2,
      explanation: `A nagymutató a számlap háromnegyedét járta be, ez háromnegyed óra. Egy negyed óra $60 : 4 = 15$ perc, háromnegyed óra $3 \\cdot 15 = 45$ perc.`,
      questionTypeBadge: 'Óra',
      figure: <ClockQuarters items={[{ quarters: 3, label: '? perc' }]} />,
    },
  ],
  medium: [
    {
      id: 'tor4-m-1',
      question: `Mennyi a **30 kétötöde** (a 30 $\\frac{2}{5}$ része)?`,
      options: ['12', '15', '75', '6'],
      correctAnswer: 0,
      explanation: `Osztunk a nevezővel, szorzunk a számlálóval: egy ötöd $30 : 5 = 6$, két ötöd $6 \\cdot 2 = 12$. A 6 csak egy ötöd, a 15 a 30 fele.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'tor4-m-2',
      question: `Egy szám **harmada 8**. Melyik ez a szám?`,
      options: ['11', '24', '5', '16'],
      correctAnswer: 1,
      explanation: `Az egész szám 3 egyforma harmadból áll, és mindegyik 8: $3 \\cdot 8 = 24$. Ellenőrzés: $24 : 3 = 8$. ✓`,
      questionTypeBadge: 'Visszafelé',
      figure: (
        <FractionBars
          rows={[bar(3, 1, { texts: ['8', '', ''] })]}
          braces={[{ row: 0, from: 0, to: 3, text: 'a szám: ?', side: 'bottom' }]}
        />
      ),
    },
    {
      id: 'tor4-m-3',
      question: `Az első pizzának a **fele** színes. A második, ugyanakkora pizzát 8 egyenlő szeletre vágtuk. **Hány szeletét** kell kiszínezni, hogy ugyanakkora rész legyen színes?`,
      options: ['2', '1', '6', '4'],
      correctAnswer: 3,
      explanation: `A 8 szelet fele $8 : 2 = 4$ szelet, tehát $\\frac{1}{2} = \\frac{4}{8}$. Ha kétszer annyi részre vágjuk, kétszer annyi darab kell, nem pedig ugyanannyi.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionPies
          pies={[
            { parts: 2, filled: 1, label: { n: 1, d: 2 } },
            { parts: 8, filled: 0, label: { n: '?', d: 8 } },
          ]}
        />
      ),
    },
    {
      id: 'tor4-m-4',
      question: `Egy 10 szeletes torta $\\frac{3}{10}$ részét hétfőn, $\\frac{4}{10}$ részét kedden ették meg. A torta **hányad része maradt** meg?`,
      options: ['$\\frac{7}{10}$', '$\\frac{1}{10}$', '$\\frac{7}{20}$', '$\\frac{3}{10}$'],
      correctAnswer: 3,
      explanation: `Elfogyott $\\frac{3}{10} + \\frac{4}{10} = \\frac{7}{10}$. Az egész torta $\\frac{10}{10}$, maradt $\\frac{10}{10} - \\frac{7}{10} = \\frac{3}{10}$. A $\\frac{7}{10}$ a megevett rész, nem a maradék.`,
      questionTypeBadge: 'Maradék rész',
    },
    {
      id: 'tor4-m-5',
      question: `Marci **fél kiló** almát és **háromnegyed kiló** körtét vett. Hány dekagramm gyümölcsöt vett összesen?`,
      options: ['125 dkg', '75 dkg', '100 dkg', '150 dkg'],
      correctAnswer: 0,
      explanation: `Fél kiló = 50 dkg, háromnegyed kiló = $3 \\cdot 25 = 75$ dkg. Összesen $50 + 75 = 125$ dkg (1 kg 25 dkg).`,
      questionTypeBadge: 'Fél, negyed',
    },
    {
      id: 'tor4-m-6',
      question: `A film 15 óra 45 perckor kezdődik, és **másfél óráig** tart. Mikor ér véget?`,
      options: ['16 óra 50 perc', '17 óra', '17 óra 15 perc', '17 óra 45 perc'],
      correctAnswer: 2,
      explanation: `Másfél óra = 1 óra és fél óra = $60 + 30 = 90$ perc. 15 óra 45 perc + 1 óra = 16 óra 45 perc, + 30 perc = 17 óra 15 perc. A 16 óra 50 perc akkor jön ki, ha a másfél órát 1 óra 5 percnek veszed.`,
      questionTypeBadge: 'Másfél óra',
    },
    {
      id: 'tor4-m-7',
      question: `Négy gyerek ugyanolyan hosszú szalagot kapott. Ádám a szalagja $\\frac{1}{6}$ részét, Bence az $\\frac{1}{4}$ részét, Cili az $\\frac{1}{5}$ részét, Dóra az $\\frac{1}{8}$ részét vágta le. Ki vágta le a **leghosszabb** darabot?`,
      options: ['Ádám', 'Bence', 'Cili', 'Dóra'],
      correctAnswer: 1,
      explanation: `Mindenki 1 darabot vágott le. A legkevesebb részre osztott szalagnál a legnagyobb egy rész: a negyed a legnagyobb, tehát Bence. Dóra nyolcada a legkisebb.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor4-m-8',
      question: `Egy túraútvonal **negyedét** már megtettük, ez 3 km. Hány kilométer van még **hátra**?`,
      options: ['12 km', '6 km', '1 km', '9 km'],
      correctAnswer: 3,
      explanation: `Az út 4 egyforma negyedből áll, mindegyik 3 km, így az egész út $4 \\cdot 3 = 12$ km. Hátravan 3 negyed: $3 \\cdot 3 = 9$ km. A 12 km az egész út, nem a hátralévő rész.`,
      questionTypeBadge: 'Visszafelé',
      figure: (
        <FractionBars
          rows={[bar(4, 1, { texts: ['3 km', '', '', ''] })]}
          braces={[{ row: 0, from: 1, to: 4, text: 'még hátra: ?', side: 'bottom' }]}
        />
      ),
    },
    {
      id: 'tor4-m-9',
      question: `Melyik összeg egyenlő **pontosan 1 egésszel**?`,
      options: [
        '$\\frac{2}{6} + \\frac{3}{6}$',
        '$\\frac{3}{5} + \\frac{3}{5}$',
        '$\\frac{4}{9} + \\frac{5}{9}$',
        '$\\frac{3}{8} + \\frac{4}{8}$',
      ],
      correctAnswer: 2,
      explanation: `$\\frac{4}{9} + \\frac{5}{9} = \\frac{9}{9} = 1$, mert mind a 9 kilenced megvan. A többi: $\\frac{5}{6}$ és $\\frac{7}{8}$ kevesebb 1-nél, $\\frac{6}{5}$ több 1-nél.`,
      questionTypeBadge: 'Az egész mint tört',
    },
    {
      id: 'tor4-m-10',
      question: `Zoé a képen látható csokoládé $\\frac{2}{3}$ részét megette. **Hány kocka maradt?**`,
      options: ['12', '3', '6', '9'],
      correctAnswer: 2,
      explanation: `A tábla $3 \\cdot 6 = 18$ kocka. Egy harmad $18 : 3 = 6$ kocka, két harmad 12 kocka; ennyit evett meg. Maradt $18 - 12 = 6$ kocka (ez éppen egy harmad). A 12 a megevett kockák száma.`,
      questionTypeBadge: 'Törtrész',
      figure: <ChocolateBar rows={3} cols={6} />,
    },
  ],
  hard: [
    {
      id: 'tor4-h-1',
      question: `Egy osztályba 32 tanuló jár, a tanulók $\\frac{3}{8}$ része lány. **Hány fiúval több** van, mint lány?`,
      options: ['8', '20', '12', '4'],
      correctAnswer: 0,
      explanation: `Egy nyolcad $32 : 8 = 4$ tanuló, a lányok $4 \\cdot 3 = 12$-en vannak. Fiú $32 - 12 = 20$. A különbség $20 - 12 = 8$. A 20 a fiúk száma, a 12 a lányoké, de a kérdés a különbség.`,
      questionTypeBadge: 'Törtrész',
      figure: (
        <FractionBars
          rows={[bar(8, 3, { texts: ['lány', 'lány', 'lány', '', '', '', '', ''] })]}
          braces={[{ row: 0, from: 0, to: 8, text: '32 tanuló', side: 'top' }]}
        />
      ),
    },
    {
      id: 'tor4-h-2',
      question: `Egy tálcáról délelőtt elfogyott a sütemények **harmada**, ez 7 darab volt. Délután még 5 sütemény fogyott el. **Hány sütemény maradt** a tálcán?`,
      options: ['14', '2', '9', '16'],
      correctAnswer: 2,
      explanation: `Az egész 3 harmad: $3 \\cdot 7 = 21$ sütemény volt. Délelőtt után maradt $21 - 7 = 14$, délután után $14 - 5 = 9$. A 14 akkor jön ki, ha a délutáni 5-öt elfelejted.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'tor4-h-3',
      question: `A szalagot egyenlő részekre osztottuk, néhány rész színes. A színes rész **ugyanakkora**, mint a szalag…`,
      options: ['$\\frac{1}{4}$ része', '$\\frac{1}{2}$ része', '$\\frac{4}{4}$ része', '$\\frac{3}{4}$ része'],
      correctAnswer: 1,
      explanation: `A szalag 10 egyenlő részből áll, ebből 5 színes: $\\frac{5}{10}$. Az 5 a 10-nek éppen a fele, tehát $\\frac{5}{10} = \\frac{1}{2}$. Nem számít, hogy a színes részek szétszórva vannak.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionBars
          rows={[{ parts: 10, tones: ['on', 'off', 'off', 'on', 'on', 'off', 'on', 'off', 'on', 'off'] }]}
        />
      ),
    },
    {
      id: 'tor4-h-4',
      question: `Egy edzés **másfél óráig** tart. Az idő **harmadában** erősítenek, a többi időben fociznak. Hány percig fociznak?`,
      options: ['30 perc', '40 perc', '45 perc', '60 perc'],
      correctAnswer: 3,
      explanation: `Másfél óra $= 90$ perc. Ennek harmada $90 : 3 = 30$ perc (erősítés), a foci $90 - 30 = 60$ perc. A 30 perc az erősítés ideje; a 40 perc akkor jön ki, ha az edzést csak 1 órának veszed.`,
      questionTypeBadge: 'Másfél óra',
    },
    {
      id: 'tor4-h-5',
      question: `Melyik a **legkisebb**?`,
      options: ['$\\frac{3}{4}$', '$\\frac{5}{7}$', '$\\frac{3}{7}$', '$\\frac{3}{5}$'],
      correctAnswer: 2,
      explanation: `A $\\frac{3}{4}$, $\\frac{3}{5}$, $\\frac{3}{7}$ számlálója egyenlő: a legnagyobb nevezőjű a legkisebb, ez $\\frac{3}{7}$. A $\\frac{5}{7}$ és a $\\frac{3}{7}$ nevezője egyenlő: a $\\frac{3}{7}$ a kisebb. Tehát $\\frac{3}{7}$ a legkisebb.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor4-h-6',
      question: `Melyik szám kerüljön a **?** helyére, hogy igaz legyen az egyenlőség?

$$
\\frac{3}{10} + \\frac{?}{10} = 1 - \\frac{2}{10}
$$`,
      options: ['8', '5', '3', '6'],
      correctAnswer: 1,
      explanation: `A jobb oldal: $1 - \\frac{2}{10} = \\frac{10}{10} - \\frac{2}{10} = \\frac{8}{10}$. A bal oldalon 3 tizedhez kell még annyi, hogy 8 tized legyen: $8 - 3 = 5$. A 8 a jobb oldal számlálója, nem a hiányzó szám.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'tor4-h-7',
      question: `Kata 1000 Ft-jának **ötödét** füzetre, **felét** mozijegyre költötte. **Mennyi pénze maradt?**`,
      options: ['300 Ft', '700 Ft', '500 Ft', '800 Ft'],
      correctAnswer: 0,
      explanation: `Az 1000 Ft ötöde $1000 : 5 = 200$ Ft, fele $1000 : 2 = 500$ Ft. Elköltött $200 + 500 = 700$ Ft, maradt $1000 - 700 = 300$ Ft. A 700 Ft az elköltött összeg.`,
      questionTypeBadge: 'Törtrész',
    },
    {
      id: 'tor4-h-8',
      question: `Egy szalagot **5 egyenlő részre** vágtunk. A színes **2 rész** együtt 14 cm hosszú. **Milyen hosszú** az egész szalag?`,
      options: ['28 cm', '35 cm', '70 cm', '21 cm'],
      correctAnswer: 1,
      explanation: `A 2 színes rész együtt 14 cm, ezért egy rész (a szalag ötöde) $14 : 2 = 7$ cm. Az egész 5 ilyen rész: $5 \\cdot 7 = 35$ cm. A 70 cm akkor jön ki, ha a 14-et szorzod 5-tel, pedig a 14 cm két részhez tartozik.`,
      questionTypeBadge: 'Szalagmodell',
      figure: (
        <FractionBars
          rows={[bar(5, 2)]}
          braces={[
            { row: 0, from: 0, to: 2, text: '14 cm', side: 'top' },
            { row: 0, from: 0, to: 5, text: 'az egész: ?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor4-h-9',
      question: `Egy **1,5 literes** üveg üdítőt **negyed literes** poharakba töltünk. Hány pohár telik meg?`,
      options: ['3', '4', '5', '6'],
      correctAnswer: 3,
      explanation: `1,5 liter = másfél liter = 1 liter és fél liter. Egy literben 4 negyed liter van, a fél literben 2: összesen $4 + 2 = 6$ pohár. A 3 a fél literes poharak száma lenne.`,
      questionTypeBadge: 'Másfél liter',
    },
    {
      id: 'tor4-h-10',
      question: `Peti 15 óra 15 perckor kezdi a leckeírást, és **háromnegyed óránál 10 perccel tovább** dolgozik. Mikor végez?`,
      options: ['16 óra', '15 óra 55 perc', '16 óra 20 perc', '16 óra 10 perc'],
      correctAnswer: 3,
      explanation: `Háromnegyed óra $3 \\cdot 15 = 45$ perc, ennél 10 perccel több: 55 perc. 15 óra 15 perc + 45 perc = 16 óra, + 10 perc = 16 óra 10 perc. A 16 óra a 10 perc nélküli eredmény.`,
      questionTypeBadge: 'Háromnegyed óra',
    },
  ],
  cheatSheets: [
    {
      title: 'Mit jelent a tört?',
      items: [
        'Az egészet EGYENLŐ részekre osztjuk.',
        'Nevező (alul): hány egyenlő részre osztottuk az egészet.',
        'Számláló (felül): hány ilyen részt veszünk.',
        'Az egész is tört: 4/4 = 1, 6/6 = 1; 8/4 = 2 egész.',
        'Ugyanaz a rész többféleképpen: 1/2 = 2/4 = 4/8 = 5/10.',
      ],
    },
    {
      title: 'Összehasonlítás, összeadás',
      items: [
        'Egyenlő nevező: a nagyobb számlálójú a nagyobb (5/8 > 3/8).',
        'Egyenlő számláló: a kisebb nevezőjű a nagyobb (1/3 > 1/5), mert nagyobbak a darabok.',
        'Összeadás egyenlő nevezőnél: a számlálókat adjuk össze, a nevező marad (2/7 + 3/7 = 5/7).',
        'Ami maradt: az egészből vonunk ki (1 − 3/8 = 8/8 − 3/8 = 5/8).',
      ],
    },
    {
      title: 'Törtrész',
      items: [
        'A 20 háromnegyede: osztunk a nevezővel (20 : 4 = 5), szorzunk a számlálóval (5 · 3 = 15).',
        'Visszafelé: ha a negyede 6, az egész 4 · 6 = 24.',
        'Rajzolj szalagot: az egész n egyforma részből áll.',
        'Figyeld, mit kérdeznek: a részt, a maradékot vagy az egészet?',
      ],
    },
    {
      title: 'Fél, negyed a hétköznapokban',
      items: [
        'Óra: fél óra = 30 perc, negyed óra = 15 perc, háromnegyed óra = 45 perc.',
        'Kilogramm: fél kiló = 50 dkg, negyed kiló = 25 dkg.',
        'Méter: fél méter = 50 cm, negyed méter = 25 cm.',
        '1,5 liter = másfél liter; 0,5 kg = fél kiló.',
      ],
    },
  ],
};
