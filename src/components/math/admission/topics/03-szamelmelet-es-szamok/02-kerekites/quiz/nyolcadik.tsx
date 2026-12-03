import type { PracticeQuizSet } from '../../../../types';
import { DigitCards, EstimateCompare, PlaceValueRound, RoundingInterval, RoundingLine } from '../figures';

/**
 * 2.2 Kerekítés és becslés – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Tetszőleges helyiértékre kerekítés (ezredre is), negatív számok, intervallum egyenlőtlenséggel,
 * legkisebb/legnagyobb szám adott kerekített értékkel, lánc- és köztes kerekítés, becslés nagyságrendre,
 * kerekített adatokkal számolt összeg határai.
 */

export const kerekitesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ker8-e-1',
      question: `Kerekítsd a $4{,}2873$-at **ezredre**!`,
      options: ['$4{,}288$', '$4{,}287$', '$4{,}29$', '$4{,}28$'],
      correctAnswer: 1,
      explanation: `Ezredre kerekítéskor a tízezredek jegye dönt: ez a 3, tehát lefelé, $4{,}2873 \\approx 4{,}287$. A $4{,}29$ a századra kerekített érték.`,
      questionTypeBadge: 'Ezredre kerekítés',
      figure: <PlaceValueRound headers={['E', '', 't', 'sz', 'e', 'tE']} digits={['4', ',', '2', '8', '7', '3']} target={4} decide={5} result="?" />,
    },
    {
      id: 'ker8-e-2',
      question: `Kerekítsd a $-5{,}738$-at **tizedre**!`,
      options: ['$-5{,}7$', '$-5{,}8$', '$-5{,}74$', '$-6$'],
      correctAnswer: 0,
      explanation: `Az abszolút értéket kerekítjük: a századok jegye 3, ezért $5{,}738 \\approx 5{,}7$, tehát $-5{,}738 \\approx -5{,}7$. A $-5{,}7$-től 0,038-dal, a $-5{,}8$-tól 0,062-dal tér el.`,
      questionTypeBadge: 'Negatív szám',
      figure: <RoundingLine from={-5.8} to={-5.7} value={-5.738} hideResult labels={{ left: '−5,8', right: '−5,7', mid: '−5,75', value: '−5,738' }} />,
    },
    {
      id: 'ker8-e-3',
      question: `Legyen $B$ a $327{,}6$ **tízesekre** kerekített értéke. Mennyi $B$?`,
      options: ['$328$', '$320$', '$300$', '$330$'],
      correctAnswer: 3,
      explanation: `Tízesekre kerekítéskor az egyesek jegye dönt: ez a 7, tehát felfelé, $327{,}6 \\approx 330$. A 328 az egészre kerekített érték, a 300 a százasokra kerekített.`,
      questionTypeBadge: 'Tízesekre kerekítés',
    },
    {
      id: 'ker8-e-4',
      question: `Mi a $6{,}9951$ **századra** kerekített értéke?`,
      options: ['$6{,}99$', '$6{,}995$', '$7{,}00$', '$6{,}90$'],
      correctAnswer: 2,
      explanation: `Az ezredek jegye 5, ezért felfelé: a 99 századból 100 század lesz, $6{,}9951 \\approx 7{,}00$. A két 0-t kiírjuk, mert ez mutatja, hogy századra kerekítettünk. A $6{,}995$ az ezredre kerekített érték, a $6{,}90$ az átvitel elfelejtéséből jön.`,
      questionTypeBadge: 'Átvitel, a 0 kiírása',
    },
    {
      id: 'ker8-e-5',
      question: `Az $x$ szám egészre kerekített értéke 12. Melyik egyenlőtlenség írja le pontosan az $x$ lehetséges értékeit?`,
      options: ['$11{,}5 < x \\le 12{,}5$', '$11 \\le x < 13$', '$11{,}5 \\le x \\le 12{,}5$', '$11{,}5 \\le x < 12{,}5$'],
      correctAnswer: 3,
      explanation: `A lépésköz fele 0,5, tehát $12 - 0{,}5 \\le x < 12 + 0{,}5$. A 11,5 még 12-re kerekedik (felfelé), a 12,5 viszont már 13-ra, ezért a bal vég zárt, a jobb vég nyitott.`,
      questionTypeBadge: 'Intervallum',
    },
    {
      id: 'ker8-e-6',
      question: `Kerekítsd a $-2{,}64$-et **egészre**!`,
      options: ['$-2$', '$-2{,}6$', '$-3$', '$-2{,}7$'],
      correctAnswer: 2,
      explanation: `A $-2{,}64$ a $-3$-tól 0,36-dal, a $-2$-től 0,64-dal tér el, tehát $-2{,}64 \\approx -3$. A $-2$ a tipikus hiba: „felfelé, a nagyobb szám felé” – de a közelebbi szám dönt.`,
      questionTypeBadge: 'Negatív szám',
      figure: <RoundingLine from={-3} to={-2} value={-2.64} hideResult labels={{ left: '−3', right: '−2', mid: '−2,5', value: '−2,64' }} />,
    },
    {
      id: 'ker8-e-7',
      question: `Becsüld meg: mennyi körülbelül $0{,}52 \\cdot 39{,}7$?`,
      options: ['$2$', '$20$', '$200$', '$0{,}2$'],
      correctAnswer: 1,
      explanation: `$0{,}52 \\cdot 39{,}7 \\approx 0{,}5 \\cdot 40 = 20$ (pontosan 20,644). A becslés a tizedesvessző helyét ellenőrzi: a 2 vagy a 200 nagyságrendileg rossz.`,
      questionTypeBadge: 'Becslés',
      figure: (
        <EstimateCompare
          rows={[
            { tag: 'pontos', expr: '0,52 · 39,7', result: '?', tone: 'exact' },
            { tag: 'becslés', expr: '0,5 · 40', result: '?', tone: 'est' },
          ]}
        />
      ),
    },
    {
      id: 'ker8-e-8',
      question: `Mi a $3{,}4462$ **tizedre** kerekített értéke?`,
      options: ['$3{,}5$', '$3{,}45$', '$3{,}44$', '$3{,}4$'],
      correctAnswer: 3,
      explanation: `Tizedre kerekítéskor csak a századok jegye (4) dönt, tehát $3{,}4462 \\approx 3{,}4$. A $3{,}5$ láncban jönne ki ($3{,}4462 \\to 3{,}446 \\to 3{,}45 \\to 3{,}5$), ez hibás.`,
      questionTypeBadge: 'Lánc-kerekítés',
    },
    {
      id: 'ker8-e-9',
      question: `Melyik a **legkisebb** egész szám, amelynek százasokra kerekített értéke 2700?`,
      options: ['$2650$', '$2651$', '$2600$', '$2649$'],
      correctAnswer: 0,
      explanation: `A 2600 és a 2700 felezőpontja a 2650; a pontosan középen lévő számot felfelé kerekítjük, tehát $2650 \\approx 2700$. A 2649 már 2600-ra kerekedik.`,
      questionTypeBadge: 'Legkisebb szám',
      figure: <RoundingLine from={2600} to={2700} labels={{ left: '2600', right: '2700', mid: '?' }} />,
    },
    {
      id: 'ker8-e-10',
      question: `Legfeljebb mennyivel térhet el egy szám a **tizedre** kerekített értékétől?`,
      options: ['$0{,}1$', '$0{,}01$', '$0{,}05$', '$0{,}5$'],
      correctAnswer: 2,
      explanation: `Mindig a közelebbi kerek számot választjuk, ezért az eltérés legfeljebb a lépésköz (0,1) fele, vagyis 0,05. A 0,5 az egészre kerekítés legnagyobb eltérése.`,
      questionTypeBadge: 'Eltérés',
    },
  ],
  medium: [
    {
      id: 'ker8-m-1',
      question: `Melyik szám tizedre kerekített értéke $-4{,}3$?`,
      options: ['$-4{,}36$', '$-4{,}24$', '$-4{,}349$', '$-4{,}4$'],
      correctAnswer: 2,
      explanation: `Az abszolút értékeket kerekítjük tizedre: $4{,}36 \\approx 4{,}4$; $4{,}24 \\approx 4{,}2$; $4{,}349 \\approx 4{,}3$ (a századok jegye 4). Tehát $-4{,}349 \\approx -4{,}3$. A 9-es ezred itt már nem számít.`,
      questionTypeBadge: 'Negatív szám',
    },
    {
      id: 'ker8-m-2',
      question: `Melyik a **legnagyobb** két tizedesjegyű szám, amelynek tizedre kerekített értéke $5{,}8$?`,
      options: ['$5{,}85$', '$5{,}84$', '$5{,}89$', '$5{,}75$'],
      correctAnswer: 1,
      explanation: `Tizedre kerekítve 5,8-at a $5{,}75 \\le x < 5{,}85$ számok adnak. A 5,85 már 5,9-re kerekedik, így a legnagyobb két tizedesjegyű ilyen szám az $5{,}84$. Az 5,75 a legkisebb.`,
      questionTypeBadge: 'Legnagyobb szám',
    },
    {
      id: 'ker8-m-3',
      question: `Hány olyan, **legfeljebb két tizedesjegyű** pozitív szám van, amelynek tizedre kerekített értéke $2{,}0$?`,
      options: ['$9$', '$11$', '$20$', '$10$'],
      correctAnswer: 3,
      explanation: `A feltétel: $1{,}95 \\le x < 2{,}05$. A századokban lépkedve ezek: $1{,}95; 1{,}96; \\dots; 2{,}04$, vagyis $5 + 5 = 10$ szám. A 11 akkor jön ki, ha a 2,05-öt is beszámoljuk, pedig az 2,1-re kerekedik.`,
      questionTypeBadge: 'Darabszám',
    },
    {
      id: 'ker8-m-4',
      question: `Számold ki a $6 \\cdot 1{,}47$ szorzatot, és az **eredményt** kerekítsd tizedre!`,
      options: ['$8{,}8$', '$9{,}0$', '$8{,}82$', '$8{,}9$'],
      correctAnswer: 0,
      explanation: `$6 \\cdot 1{,}47 = 8{,}82 \\approx 8{,}8$. Ha számolás közben kerekítünk ($1{,}47 \\approx 1{,}5$), akkor $6 \\cdot 1{,}5 = 9{,}0$ jön ki, ami hibás: a köztes kerekítés eltérése a szorzással hatszorosára nőtt.`,
      questionTypeBadge: 'Köztes kerekítés',
      figure: (
        <EstimateCompare
          rows={[
            { tag: 'pontos', expr: '6 · 1,47', result: '?', tone: 'exact' },
            { tag: 'köztes', expr: '6 · 1,5', result: '?', tone: 'est' },
          ]}
        />
      ),
    },
    {
      id: 'ker8-m-5',
      question: `Becsüld meg a kifejezés értékét: $(19{,}8 \\cdot 0{,}49) : 0{,}251$`,
      options: ['$4$', '$400$', '$40$', '$2{,}5$'],
      correctAnswer: 2,
      explanation: `$19{,}8 \\cdot 0{,}49 \\approx 20 \\cdot 0{,}5 = 10$, és $10 : 0{,}25 = 40$ (pontosan kb. 38,65). A 2,5 akkor jön ki, ha 0,25-dal szorzunk osztás helyett; a 0,25-dal osztás négyszerez.`,
      questionTypeBadge: 'Becslés',
    },
    {
      id: 'ker8-m-6',
      question: `Kerekítsd a $-0{,}0473$-at ezredre és századra is! Mennyi az **ezredre** kerekített érték mínusz a **századra** kerekített érték?`,
      options: ['$-0{,}003$', '$0{,}003$', '$-0{,}007$', '$0{,}097$'],
      correctAnswer: 1,
      explanation: `Ezredre: $-0{,}0473 \\approx -0{,}047$; századra: $-0{,}0473 \\approx -0{,}05$ (az ezredek jegye 7). A különbség: $-0{,}047 - (-0{,}05) = 0{,}003$. A $-0{,}007$ akkor jön ki, ha a századra kerekítést tévesen $-0{,}04$-nek vesszük.`,
      questionTypeBadge: 'Negatív szám',
    },
    {
      id: 'ker8-m-7',
      question: `Legyen $A$ a $2{,}385$ századra kerekített értéke, $B$ pedig a $-1{,}72$ egészre kerekített értéke. Mennyi $A \\cdot B$?`,
      options: ['$-4{,}76$', '$4{,}78$', '$-2{,}39$', '$-4{,}78$'],
      correctAnswer: 3,
      explanation: `$A = 2{,}39$ (az ezredek jegye 5, felfelé), $B = -2$ (a $-1{,}72$ a $-2$-höz van közelebb). $A \\cdot B = 2{,}39 \\cdot (-2) = -4{,}78$. A $-2{,}39$ a $B = -1$ hibás kerekítésből jön.`,
      questionTypeBadge: 'Kifejezés kerekített értékekkel',
    },
    {
      id: 'ker8-m-8',
      question: `Melyik a **legnagyobb** egész szám, amelynek ezresekre kerekített értéke $18\\,000$?`,
      options: ['$18\\,499$', '$18\\,500$', '$18\\,999$', '$17\\,500$'],
      correctAnswer: 0,
      explanation: `Ezresekre kerekítve $18\\,000$-et a $17\\,500 \\le n < 18\\,500$ számok adnak. A $18\\,500$ már $19\\,000$-re kerekedik, így a legnagyobb egész a $18\\,499$. A $17\\,500$ a legkisebb ilyen szám.`,
      questionTypeBadge: 'Legnagyobb szám',
    },
    {
      id: 'ker8-m-9',
      question: `Zsófi kiszámolta a $0{,}38 \\cdot 52{,}4$ szorzatot, de a tizedesvesszőt nem írta le: a jegyek $19912$. Mennyi a szorzat?`,
      options: ['$1{,}9912$', '$199{,}12$', '$19{,}912$', '$0{,}19912$'],
      correctAnswer: 2,
      explanation: `Becslés: $0{,}38 \\cdot 52{,}4 \\approx 0{,}4 \\cdot 50 = 20$, tehát a szorzat $19{,}912$. Ellenőrzés: $52{,}4 \\cdot 0{,}4 - 52{,}4 \\cdot 0{,}02 = 20{,}96 - 1{,}048 = 19{,}912$.`,
      questionTypeBadge: 'A vessző helye',
      figure: (
        <EstimateCompare
          rows={[
            { tag: 'pontos', expr: '0,38 · 52,4', result: '?', tone: 'exact' },
            { tag: 'becslés', expr: '0,4 · 50', result: '?', tone: 'est' },
          ]}
        />
      ),
    },
    {
      id: 'ker8-m-10',
      question: `Melyik számnak $2{,}5$ a tizedre kerekített értéke **és** $2{,}50$ a századra kerekített értéke?`,
      options: ['$2{,}496$', '$2{,}544$', '$2{,}456$', '$2{,}5051$'],
      correctAnswer: 0,
      explanation: `Századra 2,50-et a $2{,}495 \\le x < 2{,}505$ számok adnak; ezek tizedre is 2,5-re kerekednek. A négy szám közül csak a 2,496 ilyen. A többi tizedre 2,5, de századra 2,54; 2,46; 2,51.`,
      questionTypeBadge: 'Két kerekítés',
    },
  ],
  hard: [
    {
      id: 'ker8-h-1',
      question: `Dani **láncban** kerekít egészre: előbb ezredre, a kapottat századra, azt tizedre, végül egészre. Melyik számnál kap mégis **helyes** eredményt?`,
      options: ['$3{,}4451$', '$3{,}4549$', '$3{,}5449$', '$3{,}4449$'],
      correctAnswer: 2,
      explanation: `Helyesen egészre csak a tizedek jegye dönt. $3{,}5449$: láncban $3{,}545 \\to 3{,}55 \\to 3{,}6 \\to 4$, helyesen is 4 (tized jegy 5). A többinél a tized jegy 4, a helyes érték 3, a lánc viszont mindháromnál 4-et ad (pl. $3{,}4449 \\to 3{,}445 \\to 3{,}45 \\to 3{,}5 \\to 4$).`,
      questionTypeBadge: 'Lánc-kerekítés',
    },
    {
      id: 'ker8-h-2',
      question: `Két szakasz hosszát tizedre kerekítve $2{,}3$ cm-nek és $4{,}6$ cm-nek mérték. Melyik **nem** lehet a két hossz összegének pontos értéke?`,
      options: ['$7{,}0$ cm', '$6{,}8$ cm', '$6{,}95$ cm', '$6{,}85$ cm'],
      correctAnswer: 0,
      explanation: `$2{,}25 \\le a < 2{,}35$ és $4{,}55 \\le b < 4{,}65$, ezért $6{,}8 \\le a + b < 7{,}0$. A 6,8 elérhető ($2{,}25 + 4{,}55$), a 7,0 viszont nem: ahhoz mindkét szakasznak a felső határon kellene lennie, de azok már nem kerekednek 2,3-ra, illetve 4,6-ra.`,
      questionTypeBadge: 'Összeg határai',
      figure: (
        <RoundingInterval
          from={2.2}
          to={2.4}
          step={0.01}
          lo={2.25}
          hi={2.35}
          centerLabel="a ≈ 2,3"
          labels={[
            { value: 2.2, label: '2,2' },
            { value: 2.25, label: '2,25' },
            { value: 2.3, label: '2,3', strong: true },
            { value: 2.35, label: '2,35' },
            { value: 2.4, label: '2,4' },
          ]}
        />
      ),
    },
    {
      id: 'ker8-h-3',
      question: `Egy négyzet oldalát centiméterre (egészre) kerekítve $6$ cm-nek mérték. Melyik lehet a négyzet kerülete?`,
      options: ['$21{,}8$ cm', '$26$ cm', '$25{,}9$ cm', '$26{,}2$ cm'],
      correctAnswer: 2,
      explanation: `$5{,}5 \\le a < 6{,}5$, így a kerület $4a$: $22 \\le K < 26$. A négy szám közül csak a 25,9 cm esik ebbe (ekkor $a = 6{,}475$ cm). A 26 cm már nem lehet, mert ahhoz $a = 6{,}5$ kellene, az pedig 7-re kerekedik.`,
      questionTypeBadge: 'Kerület határai',
    },
    {
      id: 'ker8-h-4',
      question: `Vegyük a **legfeljebb két tizedesjegyű** számok közül a legkisebbet és a legnagyobbat, amelynek tizedre kerekített értéke $4{,}0$. Mennyi a különbségük?`,
      options: ['$0{,}1$', '$0{,}09$', '$0{,}099$', '$0{,}05$'],
      correctAnswer: 1,
      explanation: `A feltétel: $3{,}95 \\le x < 4{,}05$. A legkisebb ilyen szám 3,95, a legnagyobb két tizedesjegyű 4,04 (a 4,05 már 4,1-re kerekedik). A különbség $4{,}04 - 3{,}95 = 0{,}09$. A 0,1 a teljes szakasz hossza, de a jobb végpont nem tartozik bele.`,
      questionTypeBadge: 'Legkisebb és legnagyobb',
    },
    {
      id: 'ker8-h-5',
      question: `A négy számkártyát (4, 9, 1, 6) mind felhasználva négyjegyű számokat rakunk ki. Hány olyan szám van köztük, amelynek ezresekre kerekített értéke $5000$?`,
      options: ['$6$', '$2$', '$3$', '$4$'],
      correctAnswer: 3,
      explanation: `Ezresekre 5000-et a $4500 \\le n < 5500$ számok adnak. 5-ös kártya nincs, ezért az első jegy 4, a második legalább 5: 9 vagy 6. A maradék két kártya 2-féle sorrendben: $2 \\cdot 2 = 4$ szám (4961, 4916, 4691, 4619).`,
      questionTypeBadge: 'Számkártyák',
      figure: <DigitCards digits={['4', '9', '1', '6']} />,
    },
    {
      id: 'ker8-h-6',
      question: `Becsüld meg a kifejezés értékét: $(0{,}0391 \\cdot 2980) : 0{,}197$`,
      options: ['$6$', '$60$', '$6000$', '$600$'],
      correctAnswer: 3,
      explanation: `$0{,}0391 \\cdot 2980 \\approx 0{,}04 \\cdot 3000 = 120$, és $120 : 0{,}2 = 600$ (pontosan kb. 591,5). A 0,2-del osztás ötszörösére növel; ha szoroznánk, 24 körül lenne az eredmény.`,
      questionTypeBadge: 'Becslés nagyságrendre',
    },
    {
      id: 'ker8-h-7',
      question: `Egy téglalap oldalai $3{,}46$ m és $2{,}46$ m. Mennyi a területe **tizedre kerekítve**?`,
      options: ['$8{,}8\\ \\text{m}^2$', '$8{,}5\\ \\text{m}^2$', '$8{,}75\\ \\text{m}^2$', '$8{,}51\\ \\text{m}^2$'],
      correctAnswer: 1,
      explanation: `$3{,}46 \\cdot 2{,}46 = 8{,}5116 \\approx 8{,}5\\ \\text{m}^2$. Ha előbb az oldalakat kerekítjük ($3{,}5$ és $2{,}5$), akkor $8{,}75 \\approx 8{,}8$ jön ki: a köztes kerekítés miatt 8,5 helyett 8,8 lenne a válasz.`,
      questionTypeBadge: 'Köztes kerekítés',
    },
    {
      id: 'ker8-h-8',
      question: `Az $a$ szám ezredre kerekített értéke $0{,}250$. Melyik egyenlőtlenség írja le pontosan az $a$ lehetséges értékeit?`,
      options: ['$0{,}245 \\le a < 0{,}255$', '$0{,}2495 < a \\le 0{,}2505$', '$0{,}249 \\le a < 0{,}251$', '$0{,}2495 \\le a < 0{,}2505$'],
      correctAnswer: 3,
      explanation: `Ezredre kerekítéskor a lépésköz 0,001, ennek fele 0,0005. Így $0{,}250 - 0{,}0005 \\le a < 0{,}250 + 0{,}0005$, vagyis $0{,}2495 \\le a < 0{,}2505$. A $0{,}245 \\le a < 0{,}255$ a századra kerekített 0,25 határai.`,
      questionTypeBadge: 'Intervallum',
    },
    {
      id: 'ker8-h-9',
      question: `Az $n$ pozitív egész szám tízesekre kerekítve $150$, százasokra kerekítve $100$. Hány ilyen $n$ van?`,
      options: ['$5$', '$10$', '$4$', '$6$'],
      correctAnswer: 0,
      explanation: `Tízesekre 150: $145 \\le n \\le 154$. Százasokra 100: $50 \\le n \\le 149$. Mindkettő teljesül: $145 \\le n \\le 149$, ez 5 szám. A 150 már nem jó, mert százasokra kerekítve 200.`,
      questionTypeBadge: 'Két feltétel',
    },
    {
      id: 'ker8-h-10',
      question: `Melyik számnak $3$ az egészre kerekített értéke, de $3{,}5$ a tizedre kerekített értéke?`,
      options: ['$3{,}52$', '$3{,}46$', '$3{,}44$', '$3{,}55$'],
      correctAnswer: 1,
      explanation: `Egészre 3: $2{,}5 \\le x < 3{,}5$; tizedre 3,5: $3{,}45 \\le x < 3{,}55$. A közös rész: $3{,}45 \\le x < 3{,}5$, ebbe csak a 3,46 esik. A 3,52 egészre már 4, a 3,44 tizedre 3,4, a 3,55 tizedre 3,6.`,
      questionTypeBadge: 'Két kerekítés',
    },
  ],
  cheatSheets: [
    {
      title: 'Kerekítés bármely helyiértékre',
      items: [
        'A kerekítendő hely utáni (döntő) jegy: 0–4 → lefelé, 5–9 → felfelé.',
        'Ezredre a tízezredek, századra az ezredek, tizedre a századok jegye dönt.',
        'A kiírt 0 is számít: 6,9951 századra → 7,00.',
        'Negatív szám: a közelebbi kerek szám; kerekítsd az abszolút értéket, és tartsd meg a mínuszjelet (−2,64 ≈ −3).',
      ],
    },
    {
      title: 'Visszafelé: határok',
      items: [
        'K-ra kerekítve, d lépésközzel: K − d/2 ≤ x < K + d/2.',
        'Egészre 12: 11,5 ≤ x < 12,5; ezredre 0,250: 0,2495 ≤ x < 0,2505.',
        'A bal vég még K-ra kerekedik, a jobb vég már a következő kerek számra.',
        'Legnagyobb egész/két tizedesjegyű szám: a jobb vég előtti utolsó (18 499, 5,84).',
      ],
    },
    {
      title: 'Csapdák',
      items: [
        'Ne kerekíts láncban: 3,4462 tizedre 3,4, nem 3,5.',
        'Ne kerekíts számolás közben: 6 · 1,47 = 8,82 ≈ 8,8, de 6 · 1,5 = 9,0.',
        'Kerekített adatok összege: az alsó határok összege ≤ összeg < a felső határok összege.',
      ],
    },
    {
      title: 'Becslés',
      items: [
        'Kerekíts kényelmes számokra (0,5; 0,25; 20; 3000), és számolj velük.',
        'Tizedes törteknél a becslés a vessző helyét ellenőrzi: 0,38 · 52,4 ≈ 0,4 · 50 = 20.',
        'Kis számmal (0,2; 0,25) osztva nő az eredmény: 10 : 0,25 = 40.',
      ],
    },
  ],
};
