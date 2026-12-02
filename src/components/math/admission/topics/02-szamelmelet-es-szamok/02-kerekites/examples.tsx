import type { ExamType, LessonBlock } from '../../../types';
import { CapacityBars, DigitCards, EstimateCompare, PlaceValueRound, RoundingInterval, RoundingLine } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const kerekitesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a kerekítés jellemzően egy nagyobb feladat **részeként** jelenik meg: egy kifejezés egyik tagja „egy szám tízesekre (tizedre, századra) kerekített értéke”, vagy a szöveges feladat végeredményét kell a kért pontosságra kerekíteni. Előfordul feleletválasztós kérdés is a kerekítés **határairól** (mely számok kerekített értéke egy adott szám), illetve a **becsléssel** ellenőrizhető nagyságrendről.`,
    typicalTasks: [
      'Legyen $A$ egy szám tízesekre, $B$ egy másik szám századra kerekített értéke. Számítsd ki $A \\cdot B$ értékét!',
      'Egy szám tizedre kerekítve 2,5. Mely számok lehetnek ezek? Melyik a legkisebb ilyen két tizedesjegyű szám?',
      'Melyik szám van legközelebb a kifejezés értékéhez? (becslés)',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén gyakori a **visszafelé** kérdezett kerekítés: „melyik a legkisebb (legnagyobb) szám, amelynek tízesekre kerekített értéke …”, sokszor további feltétellel (páros, különböző jegyű). Előkerülhet tizedes törtek kerekítése és a szöveges feladatok **„felfelé vagy lefelé”** kérdése is (hány busz, hány doboz kell).`,
    typicalTasks: [
      'Melyik a legkisebb páros szám, amelynek tízesekre kerekített értéke 470?',
      'Kerekítsd a 8,496-ot egészre, tizedre és századra!',
      '142 diák kirándul 45 személyes buszokkal. Hány busz kell?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a kerekítés gyakran a **számokról szóló** feladatokban szerepel, a helyi értékkel és a **számszomszédokkal** együtt: kerekíts tízesekre, százasokra, ezresekre; melyik két kerek szám közé esik egy szám; melyik a legkisebb vagy legnagyobb szám, amelynek a kerekített értéke adott. Számkártyás kérdésben is előfordulhat.`,
    typicalTasks: [
      'Kerekítsd az 57 846-ot tízesekre, százasokra és ezresekre!',
      'Melyik a legnagyobb szám, amelynek tízesekre kerekített értéke 150?',
      'Rakd ki a kártyákból a legnagyobb számot, és kerekítsd százasokra!',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egy szám, négyféle kerekítés',
    difficulty: 1,
    basedOn: 'Kerekítés tízesekre, százasokra, ezresekre',
    levels: NEGYEDIK,
    problem: `Kerekítsd az 57 846-ot
a) tízesekre;
b) százasokra;
c) ezresekre;
d) tízezresekre!`,
    steps: [
      { text: `**a)** Tízesekre kerekítésnél az **egyesek** jegye dönt: ez a 6, tehát felfelé kerekítünk. A 4 tízesből 5 tízes lesz: $57\\,846 \\approx 57\\,850$.` },
      { text: `**b)** Százasokra kerekítésnél a **tízesek** jegye dönt: ez a 4, tehát lefelé kerekítünk. A 8 százas marad, utána 0-k: $57\\,846 \\approx 57\\,800$.` },
      {
        text: `**c)** Ezresekre kerekítésnél a **százasok** jegye dönt: ez a 8, tehát felfelé. A 7 ezresből 8 ezres lesz: $57\\,846 \\approx 58\\,000$.`,
        figure: <PlaceValueRound headers={['tE', 'E', 'sz', 't', 'e']} digits={['5', '7', '8', '4', '6']} target={1} decide={2} result="58 000" />,
      },
      { text: `**d)** Tízezresekre kerekítésnél az **ezresek** jegye dönt: ez a 7, tehát felfelé. Az 5 tízezresből 6 lesz: $57\\,846 \\approx 60\\,000$. Figyeld meg: százasokra lefelé, ezresekre felfelé kerekítettünk, mert mindig **más** jegy dönt.` },
    ],
    answer: `a) 57 850; b) 57 800; c) 58 000; d) 60 000.`,
  },
  {
    type: 'example',
    title: 'Számszomszédok',
    difficulty: 1,
    basedOn: 'Számszomszédok és kerekítés',
    levels: NEGYEDIK,
    problem: `Add meg a 6295
a) tízes számszomszédait, és a tízesekre kerekített értékét;
b) százas számszomszédait, és a százasokra kerekített értékét;
c) ezres számszomszédait, és az ezresekre kerekített értékét!`,
    steps: [
      {
        text: `**a)** A 6295 a 6290 és a 6300 között van. Pontosan **középen** van (mindkettőtől 5-re), ezért felfelé kerekítünk: $6295 \\approx 6300$.`,
        figure: <RoundingLine from={6290} to={6300} value={6295} labels={{ left: '6290', right: '6300', value: '6295' }} />,
      },
      { text: `**b)** A százas szomszédok a 6200 és a 6300. A döntő jegy (tízesek) a 9, ezért felfelé: $6295 \\approx 6300$.` },
      { text: `**c)** Az ezres szomszédok a 6000 és a 7000. A döntő jegy (százasok) a 2, ezért lefelé: $6295 \\approx 6000$.` },
    ],
    answer: `a) 6290 és 6300, kerekítve 6300; b) 6200 és 6300, kerekítve 6300; c) 6000 és 7000, kerekítve 6000.`,
  },
  {
    type: 'example',
    title: 'Tizedes törtek kerekítése',
    difficulty: 1,
    basedOn: 'Kerekítés tizedes törteknél',
    levels: FELSO,
    problem: `a) Kerekítsd a 8,496-ot egészre!
b) Kerekítsd a 8,496-ot tizedre!
c) Kerekítsd a 8,496-ot századra!
d) Kerekítsd a 15,0449-et századra!`,
    steps: [
      { text: `**a)** Egészre kerekítésnél a **tizedek** jegye dönt: 4, tehát lefelé: $8{,}496 \\approx 8$.` },
      { text: `**b)** Tizedre kerekítésnél a **századok** jegye dönt: 9, tehát felfelé, a 4 tizedből 5 tized lesz: $8{,}496 \\approx 8{,}5$.` },
      {
        text: `**c)** Századra kerekítésnél az **ezredek** jegye dönt: 6, tehát felfelé. A 9 századból 10 század lesz, ami 1 tized: a 4 tizedből 5 tized, a századok helyére 0 kerül. A 0-t **ki kell írni**, mert az mutatja, hogy századra kerekítettünk: $8{,}496 \\approx 8{,}50$.`,
        figure: <PlaceValueRound headers={['E', '', 't', 'sz', 'e']} digits={['8', ',', '4', '9', '6']} target={3} decide={4} result="8,50" />,
      },
      { text: `**d)** Az ezredek jegye 4, tehát lefelé: $15{,}0449 \\approx 15{,}04$. A 4 utáni 9-es már nem számít.` },
    ],
    answer: `a) 8; b) 8,5; c) 8,50; d) 15,04.`,
  },
  {
    type: 'example',
    title: 'Kinek lehet jó az eredménye?',
    difficulty: 1,
    basedOn: 'Becslés',
    problem: `Laci, Mira és Teo kiszámolta a $297 + 506 + 189$ összeget. Laci 1992-t, Mira 992-t, Teo 9920-at kapott.
a) Becsüld meg az összeget úgy, hogy minden tagot százasokra kerekítesz!
b) A becslés alapján kinek az eredménye lehet jó?
c) Számold ki pontosan az összeget!`,
    steps: [
      { text: `**a)** $297 \\approx 300$, $506 \\approx 500$, $189 \\approx 200$. A becslés: $300 + 500 + 200 = 1000$.` },
      { text: `**b)** Az 1992 majdnem kétszer, a 9920 majdnem tízszer akkora, mint a becslés, ezek biztosan hibásak. Csak **Mira** eredménye (992) lehet jó, mert közel van az 1000-hez.` },
      {
        text: `**c)** $297 + 506 = 803$, $803 + 189 = 992$. Mira jól számolt.`,
        figure: (
          <EstimateCompare
            rows={[
              { tag: 'pontos', expr: '297 + 506 + 189', result: '992' },
              { tag: 'becslés', expr: '300 + 500 + 200', result: '1000', tone: 'est' },
            ]}
          />
        ),
      },
    ],
    answer: `a) kb. 1000; b) csak Miráé; c) 992.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hány néző lehetett?',
    difficulty: 2,
    basedOn: 'Visszafelé: mely számok kerekített értéke ez?',
    levels: NEGYEDIK,
    problem: `Egy koncert után az újság azt írta, hogy a nézők száma százasokra kerekítve **1300** volt.
a) Legalább hány, legfeljebb hány néző lehetett a koncerten?
b) Hány különböző szám lehet a nézők pontos száma?
c) Később kiderült, hogy a nézők száma **tízesekre** kerekítve is 1300. Most legalább hány, legfeljebb hány néző lehetett?`,
    steps: [
      {
        text: `**a)** Százasokra kerekítve az 1300-at az 1250-től kezdve kapjuk (az 1250 döntő jegye 5, felfelé kerekedik). Az 1349 még 1300-ra kerekedik, de az 1350 már 1400-ra. Tehát legalább **1250**, legfeljebb **1349** néző volt.`,
        figure: (
          <RoundingInterval
            from={1200}
            to={1400}
            step={10}
            lo={1250}
            hi={1350}
            centerLabel="százasokra kerekítve: 1300"
            labels={[
              { value: 1200, label: '1200' },
              { value: 1250, label: '1250', strong: true },
              { value: 1300, label: '1300' },
              { value: 1350, label: '1350', strong: true },
              { value: 1400, label: '1400' },
            ]}
          />
        ),
      },
      { text: `**b)** Az 1250, 1251, …, 1349 számok: $1349 - 1250 + 1 = 100$ különböző szám.` },
      { text: `**c)** Tízesekre kerekítve 1300-at az 1295, 1296, …, 1304 számok adnak. Ezek a százasokra kerekítés feltételének is megfelelnek. Legalább **1295**, legfeljebb **1304** néző volt.` },
    ],
    answer: `a) legalább 1250, legfeljebb 1349; b) 100; c) legalább 1295, legfeljebb 1304.`,
  },
  {
    type: 'example',
    title: 'Számkártyák',
    difficulty: 2,
    basedOn: 'Számjegyes feladatok kerekítéssel',
    problem: `Négy számkártyád van: 3, 5, 8, 1. Mindegyik kártyát pontosan egyszer felhasználva négyjegyű számokat raksz ki.
a) Mennyi a kirakható legnagyobb szám százasokra kerekített értéke?
b) Melyik a legnagyobb kirakható szám, amelynek ezresekre kerekített értéke 5000?
c) Melyik a legkisebb ilyen szám?`,
    figure: <DigitCards digits={['3', '5', '8', '1']} />,
    steps: [
      { text: `**a)** A legnagyobb szám: a jegyek csökkenő sorrendben, **8531**. Százasokra kerekítve a döntő jegy a 3, tehát $8531 \\approx 8500$.` },
      { text: `**Határok:** ezresekre kerekítve 5000-et a 4500…5499 számok adnak. 4-es kártyánk nincs, ezért a szám **5-tel** kezdődik, és 5499-nél nem lehet nagyobb: a második jegy legfeljebb 4, vagyis 1 vagy 3.` },
      { text: `**b)** A legnagyobbhoz a második helyre a nagyobbik, a **3** kerül, utána a maradék két kártya csökkenő sorrendben: **5381**. Ellenőrzés: a döntő jegy a 3, $5381 \\approx 5000$. ✓` },
      { text: `**c)** A legkisebbhez a második helyre az **1** kerül, utána a maradék két kártya növekvő sorrendben: **5138**. Ellenőrzés: $5138 \\approx 5000$. ✓` },
    ],
    answer: `a) 8500; b) 5381; c) 5138.`,
  },
  {
    type: 'example',
    title: 'Tizedre kerekítve 6,3',
    difficulty: 2,
    basedOn: 'Visszafelé: mely számok kerekített értéke ez?',
    levels: FELSO,
    problem: `Egy szám tizedre kerekített értéke 6,3.
a) Mely számok lehetnek ezek? Add meg egyenlőtlenséggel!
b) Melyik a legkisebb és a legnagyobb két tizedesjegyű ilyen szám?
c) Az alábbiak közül melyek kerekednek tizedre 6,3-ra? 6,249; 6,25; 6,349; 6,35`,
    steps: [
      {
        text: `**a)** A tizedre kerekítés lépésköze 0,1, ennek fele 0,05. A 6,25 még 6,3-ra kerekedik (a döntő jegy 5), a 6,35 már 6,4-re. Tehát $6{,}25 \\le x < 6{,}35$.`,
        figure: (
          <RoundingInterval
            from={6.2}
            to={6.4}
            step={0.01}
            lo={6.25}
            hi={6.35}
            dots={0.01}
            centerLabel="tizedre kerekítve: 6,3"
            labels={[
              { value: 6.2, label: '6,2' },
              { value: 6.25, label: '6,25', strong: true },
              { value: 6.3, label: '6,3' },
              { value: 6.35, label: '6,35', strong: true },
              { value: 6.4, label: '6,4' },
            ]}
          />
        ),
      },
      { text: `**b)** A két tizedesjegyű számok a pontok: a legkisebb a **6,25**, a legnagyobb a **6,34**.` },
      {
        text: `**c)** Mindegyiknél a **századok** jegye dönt:
- 6,249: döntő jegy 4 → 6,2 (nem jó, hiába van utána 9-es);
- 6,25: döntő jegy 5 → 6,3 ✓;
- 6,349: döntő jegy 4 → 6,3 ✓;
- 6,35: döntő jegy 5 → 6,4 (nem jó).`,
      },
    ],
    answer: `a) $6{,}25 \\le x < 6{,}35$; b) 6,25 és 6,34; c) a 6,25 és a 6,349.`,
  },
  {
    type: 'example',
    title: 'Busz, tojás, pénztár',
    difficulty: 2,
    basedOn: 'Felfelé vagy lefelé? Amikor a helyzet dönt',
    levels: FELSO,
    problem: `a) 142 diák kirándul 45 személyes buszokkal. Hány busz kell?
b) 263 tojást 12-es dobozokba csomagolnak. Hány doboz lesz tele?
c) Zsófi vásárlása 2347 Ft, és készpénzzel fizet. Mennyit kell fizetnie?`,
    steps: [
      {
        text: `**a)** $142 : 45 = 3$, maradék 7. Három busz tele lesz, de a maradék 7 diáknak is kell hely, ezért **4 busz** kell (felfelé kerekítünk, pedig a kb. 3,16 a szabály szerint 3-ra kerekedne).`,
        figure: <CapacityBars count={4} capacity={45} total={142} unit="fő" itemLabel="busz" />,
      },
      { text: `**b)** $263 : 12 = 21$, maradék 11. A 22. dobozba csak 11 tojás jut, az nincs tele. Tehát **21** doboz lesz tele (lefelé kerekítünk, pedig a kb. 21,9 a szabály szerint 22 lenne).` },
      { text: `**c)** Készpénznél 5 forintra kerekítenek. Az utolsó jegy 7, ez az 5-höz van közelebb, mint a 10-hez: **2345 Ft**-ot fizet.` },
    ],
    answer: `a) 4 busz; b) 21 doboz; c) 2345 Ft.`,
  },
  {
    type: 'example',
    title: 'Negatív számok kerekítése',
    difficulty: 2,
    basedOn: 'Kerekítés tizedes törteknél',
    levels: NYOLCADIK,
    problem: `Kerekítsd a megadott helyiértékre!
a) −7,386 századra
b) −0,0462 ezredre
c) −12,96 tizedre
d) −4,449 egészre`,
    steps: [
      {
        text: `**a)** Az abszolút érték: $7{,}386 \\approx 7{,}39$ (a döntő jegy 6). Tehát $-7{,}386 \\approx -7{,}39$. A számegyenesen is látszik: a −7,39-hez van közelebb.`,
        figure: <RoundingLine from={-7.39} to={-7.38} value={-7.386} labels={{ left: '−7,39', right: '−7,38', mid: '−7,385', value: '−7,386' }} />,
      },
      { text: `**b)** Ezredre kerekítésnél a tízezredek jegye dönt: 2, tehát $-0{,}0462 \\approx -0{,}046$.` },
      { text: `**c)** $12{,}96 \\approx 13{,}0$ (a döntő jegy 6, a 9 tized 10 tized lesz). Tehát $-12{,}96 \\approx -13{,}0$; a 0-t itt is kiírjuk.` },
      { text: `**d)** Egészre kerekítésnél csak a **tizedek** jegye (4) dönt: $-4{,}449 \\approx -4$. (Láncban kerekítve tévesen $-5$ jönne ki: $4{,}449 \\to 4{,}45 \\to 4{,}5 \\to 5$.)` },
    ],
    answer: `a) −7,39; b) −0,046; c) −13,0; d) −4.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: FELSO },
  {
    type: 'example',
    title: 'Kerekítés és további feltételek',
    difficulty: 3,
    basedOn: 'Számjegyes feladatok kerekítéssel',
    levels: HATODIK,
    problem: `a) Melyik a legkisebb és melyik a legnagyobb olyan **páros** háromjegyű szám, amelynek a jegyei **különbözők**, és tízesekre kerekített értéke 470?
b) Melyik a legkisebb négyjegyű szám, amelynek százasokra kerekített értéke 3000? Melyik a legnagyobb **páratlan** ilyen szám?`,
    steps: [
      { text: `**a) Határok:** tízesekre kerekítve 470-et a 465, 466, …, 474 számok adnak.` },
      { text: `**Páros számok** ezek közül: 466, 468, 470, 472, 474. A 466-ban két 6-os, a 474-ben két 4-es van, ezek kiesnek. Marad: 468, 470, 472. A legkisebb a **468**, a legnagyobb a **472**.` },
      { text: `**b)** Százasokra kerekítve 3000-et a 2950, 2951, …, 3049 számok adnak. A legkisebb a **2950** (négyjegyű, és a döntő jegye 5, tehát felfelé kerekedik 3000-re).` },
      { text: `A legnagyobb páratlan: a felső határ, a 3049 páratlan, és $3049 \\approx 3000$ (a döntő jegy 4). Tehát **3049**.` },
    ],
    answer: `a) 468 és 472; b) 2950, illetve 3049.`,
  },
  {
    type: 'example',
    title: 'Becslés nagyságrendre',
    difficulty: 3,
    basedOn: 'Becslés',
    levels: NYOLCADIK,
    problem: `a) Melyik szám van a legközelebb a $(19{,}8 \\cdot 0{,}51) : 0{,}198$ kifejezés értékéhez? 0,5; 5; 50; 500
b) Becsüld meg a $3{,}02 \\cdot 39{,}7 + 0{,}49 \\cdot 81$ kifejezés értékét!
c) Számítsd ki a b) kifejezés pontos értékét, és kerekítsd tizedre!`,
    steps: [
      { text: `**a)** Kerekítsünk „barátságos” számokra: $19{,}8 \\approx 20$, $0{,}51 \\approx 0{,}5$, $0{,}198 \\approx 0{,}2$. Ekkor $20 \\cdot 0{,}5 = 10$, és $10 : 0{,}2 = 50$. A legközelebbi az **50**. (Pontosan: $19{,}8 \\cdot 0{,}51 = 10{,}098$, és $10{,}098 : 0{,}198 = 51$.)` },
      {
        text: `**b)** Tagonként becsülünk: $3{,}02 \\cdot 39{,}7 \\approx 3 \\cdot 40 = 120$, és $0{,}49 \\cdot 81 \\approx 0{,}5 \\cdot 80 = 40$. Összesen kb. **160**.`,
        figure: (
          <EstimateCompare
            rows={[
              { tag: 'pontos', expr: '3,02 · 39,7 + 0,49 · 81', result: '?' },
              { tag: 'becslés', expr: '3 · 40 + 0,5 · 80', result: '160', tone: 'est' },
            ]}
          />
        ),
      },
      { text: `**c)** $3{,}02 \\cdot 39{,}7 = 119{,}894$ és $0{,}49 \\cdot 81 = 39{,}69$. Az összeg $159{,}584$; ez közel van a becsült 160-hoz. ✓ Tizedre kerekítve (a döntő jegy 8): $159{,}584 \\approx 159{,}6$.` },
    ],
    answer: `a) 50; b) kb. 160; c) 159,584 ≈ 159,6.`,
  },
  {
    type: 'example',
    title: 'A kerítés két szakasza',
    difficulty: 3,
    basedOn: 'Kerekítési csapdák: lánc és köztes kerekítés',
    levels: NYOLCADIK,
    problem: `Egy kerítés két egyenes szakaszból áll. A hosszukat méterre (egészre) kerekítve mérték: az egyik 8 m, a másik 5 m.
a) Mely értékek között lehet a 8 m-esnek mért szakasz valódi hossza?
b) Mely értékek között lehet a teljes kerítés valódi hossza?
c) Lehet-e a kerítés valódi hossza 12 m? Lehet-e 14 m? Lehet-e 13,9 m?`,
    steps: [
      { text: `**a)** Ha $a$ egészre kerekítve 8, akkor $7{,}5 \\le a < 8{,}5$ (a 7,5 még 8-ra kerekedik, a 8,5 már 9-re).` },
      { text: `**b)** Ugyanígy $4{,}5 \\le b < 5{,}5$. A legkisebb összeg $7{,}5 + 4{,}5 = 12$, a felső határ $8{,}5 + 5{,}5 = 14$, de ezt nem éri el: $12 \\le a + b < 14$.` },
      { text: `**c)** **12 m lehet** ($a = 7{,}5$ és $b = 4{,}5$ esetén). **14 m nem lehet**, mert $a < 8{,}5$ és $b < 5{,}5$, így az összeg 14-nél kisebb. **13,9 m lehet**, például $a = 8{,}45$ és $b = 5{,}45$ esetén (mindkettő a megengedett határok között van).` },
    ],
    answer: `a) $7{,}5 \\le a < 8{,}5$; b) $12 \\le a + b < 14$ (méterben); c) 12 m lehet, 14 m nem, 13,9 m lehet.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Rossz jegyet néz döntő jegynek',
    wrong: `„A 3472 százasokra kerekítve 3400, mert a végén 2-es áll, az lefelé kerekít.”`,
    why: `Nem az utolsó jegy dönt, hanem a kerekítendő helyiérték **utáni** jegy. Százasokra kerekítésnél ez a **tízesek** jegye, itt a 7.`,
    right: `$3472 \\approx 3500$. Előbb keresd meg a kerekítendő helyiértéket, és csak a tőle jobbra álló **első** jegyet nézd meg.`,
  },
  {
    type: 'mistake',
    title: 'A 9-es helyére 10-et ír',
    levels: NEGYEDIK,
    wrong: `„A 697 tízesekre kerekítve: a 9 tízesből 10 lesz, tehát 6100.”`,
    why: `A 10 tízes már **egy százas**: a tízesek helyére 0 kerül, és a százasok száma nő 1-gyel. A 6100 sokkal nagyobb, mint a 697, nem lehet a kerekített értéke.`,
    right: `69 tízes + 1 tízes = 70 tízes, vagyis $697 \\approx 700$.`,
  },
  {
    type: 'mistake',
    title: 'Elhagyja a kerekített érték végéről a 0-t',
    levels: FELSO,
    wrong: `„A 4,97 tizedre kerekítve 5.”`,
    why: `Az 5 egészre kerekített értéknek látszik. Tizedre kerekítésnél a tizedek helyén is állnia kell egy jegynek, akkor is, ha az 0.`,
    right: `$4{,}97 \\approx 5{,}0$ (tizedre kerekítve).`,
  },
  {
    type: 'mistake',
    title: 'Kerekítés számolás közben',
    levels: NYOLCADIK,
    wrong: `„Egy csomag tömege 1,46 kg. 6 csomag tömege tizedre kerekítve: $1{,}46 \\approx 1{,}5$, és $6 \\cdot 1{,}5 = 9{,}0$ kg.”`,
    why: `A 0,04 kg-os kerekítési eltérés a szorzással hatszorosára nőtt (0,24 kg), és ez már a tizedek jegyét is megváltoztatta.`,
    right: `Előbb pontosan: $6 \\cdot 1{,}46 = 8{,}76$ kg, és csak a végén kerekíts: $8{,}76 \\approx 8{,}8$ kg.`,
  },
  {
    type: 'tip',
    title: 'Rajzolj számegyenest!',
    body: `Ha bizonytalan vagy, rajzold fel a két kerek szomszédot, a felezőpontot és a számot. A rajz megmutatja, melyikhez van közelebb, és visszafelé is segít: a felezőponttól a következő felezőpontig tartó szakasz kerekedik ugyanarra a számra.`,
  },
  {
    type: 'tip',
    title: 'Olvasd vissza a kérdést!',
    levels: FELSO,
    body: `Szöveges feladatnál a kerekítés előtt nézd meg, mit kérdez a feladat: **kell-e mindenkinek elférnie** (felfelé), **hány lesz tele** (lefelé), vagy csak **közelítő** értéket kérnek (szabály szerint). És ha a feladat megadja a pontosságot („egészre”, „tizedre”), csak a végeredményt kerekítsd!`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kerekített értékek egy kifejezésben',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Legyen $A$ az 586,47 tízesekre kerekített értéke, $B$ pedig a 0,5372 századra kerekített értéke. Számítsd ki $A \\cdot B$ értékét!
b) Egy szám tizedre kerekítve 2,5. Add meg egyenlőtlenséggel, mely számok lehetnek ezek! Melyik a legkisebb és melyik a legnagyobb két tizedesjegyű ilyen szám?
c) Dóri szerint a 2,449 tizedre kerekítve 2,5, mert $2{,}449 \\approx 2{,}45 \\approx 2{,}5$. Igaza van-e? Válaszodat indokold!`,
    steps: [
      { text: `**a)** $A$: tízesekre kerekítésnél az egyesek jegye (6) dönt, felfelé: $586{,}47 \\approx 590$. $B$: századra kerekítésnél az ezredek jegye (7) dönt, felfelé: $0{,}5372 \\approx 0{,}54$. $A \\cdot B = 590 \\cdot 0{,}54 = 318{,}6$.` },
      {
        text: `**b)** $2{,}45 \\le x < 2{,}55$. A legkisebb két tizedesjegyű ilyen szám a **2,45**, a legnagyobb a **2,54**.`,
        figure: (
          <RoundingInterval
            from={2.4}
            to={2.6}
            step={0.01}
            lo={2.45}
            hi={2.55}
            dots={0.01}
            centerLabel="tizedre kerekítve: 2,5"
            labels={[
              { value: 2.4, label: '2,4' },
              { value: 2.45, label: '2,45', strong: true },
              { value: 2.5, label: '2,5' },
              { value: 2.55, label: '2,55', strong: true },
              { value: 2.6, label: '2,6' },
            ]}
          />
        ),
      },
      { text: `**c)** Nincs igaza. Tizedre kerekítésnél csak a **századok** jegye dönt, ez a 4, tehát $2{,}449 \\approx 2{,}4$. Dóri láncban kerekített: a már kerekített 2,45-öt kerekítette tovább. (A b) rész szerint is: a 2,449 kisebb 2,45-nél, tehát nem kerekedhet 2,5-re.)` },
    ],
    answer: `a) $A = 590$, $B = 0{,}54$, $A \\cdot B = 318{,}6$; b) $2{,}45 \\le x < 2{,}55$, a legkisebb 2,45, a legnagyobb 2,54; c) nincs igaza, a helyes érték 2,4.`,
    scoring: [
      `a) 2 pont: 1 pont, ha $A$ és $B$ is helyes; 1 pont a helyes szorzatért.`,
      `b) 2 pont: 1 pont a helyes egyenlőtlenségért (a végpontok helyes kezeléséért), 1 pont a 2,45 és 2,54 megadásáért.`,
      `c) 1 pont: helyes válasz (nincs igaza, 2,4) indoklással.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Kerekítés, határok, buszok',
    points: 4,
    levels: HATODIK,
    problem: `a) Kerekítsd a 38 647-et ezresekre és az 5,083-at tizedre!
b) Melyik a legkisebb és melyik a legnagyobb egész szám, amelynek tízesekre kerekített értéke 2350? Hány **páros** szám van ezek között (a két határt is beleértve)?
c) 230 diák megy kirándulni 52 személyes buszokkal. Hány buszt kell rendelni?`,
    steps: [
      { text: `**a)** $38\\,647$: a döntő jegy (százasok) 6, felfelé: $38\\,647 \\approx 39\\,000$. $5{,}083$: a döntő jegy (századok) 8, felfelé: $5{,}083 \\approx 5{,}1$.` },
      { text: `**b)** A legkisebb $2350 - 5 = 2345$, a legnagyobb 2354 (a 2355 már 2360-ra kerekedne). A páros számok: 2346, 2348, 2350, 2352, 2354, vagyis **5** darab.` },
      { text: `**c)** $230 : 52 = 4$, maradék 22. Négy buszban $4 \\cdot 52 = 208$ diák fér el, a maradék 22 diáknak is kell busz: **5 busz** kell.` },
    ],
    answer: `a) 39 000 és 5,1; b) 2345 és 2354, köztük 5 páros szám; c) 5 buszt.`,
    scoring: [
      `a) 1 pont: mindkét kerekítés helyes.`,
      `b) 2 pont: 1 pont a két határért (2345 és 2354), 1 pont a páros számok számáért (5).`,
      `c) 1 pont: 5 busz (a 4 busz válasz 0 pont).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Százasokra kerekítve 4400',
    points: 3,
    levels: NEGYEDIK,
    problem: `Ezek a számok vannak a táblán: 4352, 4449, 4450, 4348, 4405.
a) Melyik szám százasokra kerekített értéke 4400?
b) Melyik a legkisebb és melyik a legnagyobb egész szám, amelynek százasokra kerekített értéke 4400?
c) Becsüld meg a $4352 + 2989$ összeget úgy, hogy mindkét számot százasokra kerekíted! Utána számold ki pontosan is!`,
    steps: [
      {
        text: `**a)** Mindegyiknél a **tízesek** jegye dönt:
- 4352: döntő jegy 5 → 4400 ✓;
- 4449: döntő jegy 4 → 4400 ✓;
- 4450: döntő jegy 5 → 4500;
- 4348: döntő jegy 4 → 4300;
- 4405: döntő jegy 0 → 4400 ✓.`,
      },
      { text: `**b)** A legkisebb $4400 - 50 = 4350$ (döntő jegye 5, felfelé kerekedik). A legnagyobb **4449**, mert a 4450 már 4500-ra kerekedne.` },
      { text: `**c)** $4352 \\approx 4400$ és $2989 \\approx 3000$, a becslés $4400 + 3000 = 7400$. Pontosan: $4352 + 2989 = 7341$, ez közel van a becsléshez. ✓` },
    ],
    answer: `a) 4352, 4449 és 4405; b) 4350 és 4449; c) becslés: 7400, pontosan 7341.`,
    scoring: [`a) 1 pont: mindhárom szám, és csak ezek.`, `b) 1 pont: mindkét határ helyes.`, `c) 1 pont: a becslés és a pontos érték is helyes.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
