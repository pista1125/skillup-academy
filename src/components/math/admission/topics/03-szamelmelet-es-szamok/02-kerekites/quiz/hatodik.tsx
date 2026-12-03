import type { PracticeQuizSet } from '../../../../types';
import { DigitCards, EstimateCompare, PlaceValueRound, RoundingInterval } from '../figures';

/**
 * 2.2 Kerekítés és becslés – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Nagy számok kerekítése, tizedes törtek egészre/tizedre/századra (a 0 kiírása), visszafelé kerekítés (határok),
 * számjegyes feltételek, becslés szorzásnál és osztásnál, a helyzet szerinti felfelé/lefelé kerekítés, 5 Ft-ra kerekítés.
 * Negatív számok és a lánc-/köztes kerekítés nélkül (az csak a 8. osztályos Tananyagban van).
 */

export const kerekitesQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ker6-e-1',
      question: `Kerekítsd a $4\\,738\\,615$-öt **ezresekre**!`,
      options: ['$4\\,738\\,000$', '$4\\,740\\,000$', '$4\\,739\\,000$', '$4\\,738\\,600$'],
      correctAnswer: 2,
      explanation: `Az ezresek helyén 8 áll, a döntő jegy a százasok helyén álló 6, ezért felfelé kerekítünk: $4\\,739\\,000$. A $4\\,738\\,000$ a „levágás” hibája, a $4\\,740\\,000$ pedig tízezresekre kerekített érték.`,
      questionTypeBadge: 'Nagy számok',
    },
    {
      id: 'ker6-e-2',
      question: `Kerekítsd a $23\\,456\\,789$-et **millióra**!`,
      options: ['$23\\,000\\,000$', '$24\\,000\\,000$', '$23\\,500\\,000$', '$23\\,457\\,000$'],
      correctAnswer: 0,
      explanation: `Millióra kerekítésnél a százezresek jegye dönt: ez 4, tehát lefelé kerekítünk: $23\\,000\\,000$. Csak ezt az egy jegyet nézzük; a mögötte álló 5, 6, 7, 8, 9 már nem számít.`,
      questionTypeBadge: 'Döntő jegy',
      figure: (
        <PlaceValueRound
          headers={['tM', 'M', 'szE', 'tE', 'E', 'sz', 't', 'e']}
          digits={['2', '3', '4', '5', '6', '7', '8', '9']}
          target={1}
          decide={2}
          result="?"
        />
      ),
    },
    {
      id: 'ker6-e-3',
      question: `Mennyi a $12{,}74$ **egészre** kerekített értéke?`,
      options: ['$12$', '$13$', '$12{,}7$', '$12{,}8$'],
      correctAnswer: 1,
      explanation: `Egészre kerekítésnél a tizedek jegye dönt: 7, tehát felfelé: $12{,}74 \\approx 13$. A $12{,}7$ tizedre kerekített érték, nem egészre.`,
      questionTypeBadge: 'Egészre',
    },
    {
      id: 'ker6-e-4',
      question: `Mennyi az $5{,}2817$ **tizedre** kerekített értéke?`,
      options: ['$5{,}2$', '$5{,}28$', '$6$', '$5{,}3$'],
      correctAnswer: 3,
      explanation: `Tizedre kerekítésnél a századok jegye dönt: 8, tehát felfelé, a 2 tizedből 3 tized lesz: $5{,}2817 \\approx 5{,}3$. Az $5{,}28$ századra kerekített érték.`,
      questionTypeBadge: 'Tizedre',
    },
    {
      id: 'ker6-e-5',
      question: `Mennyi a $0{,}4963$ **századra** kerekített értéke?`,
      options: ['$0{,}49$', '$0{,}496$', '$0{,}50$', '$0{,}40$'],
      correctAnswer: 2,
      explanation: `Az ezredek jegye 6, ezért felfelé: a 9 századból 10 század, vagyis 1 tized lesz, így $0{,}4963 \\approx 0{,}50$. Századra kerekítettünk, ezért a századok helyén álló 0-t is kiírjuk (a $0{,}5$ tizedre kerekített értéknek látszana). A $0{,}496$ az ezredre kerekített érték, a $0{,}49$ a „levágás” hibája.`,
      questionTypeBadge: 'A 0 kiírása',
      figure: (
        <PlaceValueRound
          headers={['E', '', 't', 'sz', 'e', 'tE']}
          digits={['0', ',', '4', '9', '6', '3']}
          target={3}
          decide={4}
          result="?"
        />
      ),
    },
    {
      id: 'ker6-e-6',
      question: `Melyik szám tízesekre kerekített értéke **nem** 380?`,
      options: ['$375$', '$384$', '$379$', '$385$'],
      correctAnswer: 3,
      explanation: `A 385 döntő jegye 5, ezért felfelé kerekítjük: $385 \\approx 390$. A 375 is 5-re végződik, de az felfelé éppen 380-ra kerekedik; a 379 és a 384 is 380-hoz van a legközelebb.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'ker6-e-7',
      question: `Melyik a legjobb **becslés** a $31 \\cdot 69$ szorzatra?`,
      options: ['$210$', '$2100$', '$21\\,000$', '$1800$'],
      correctAnswer: 1,
      explanation: `$31 \\approx 30$ és $69 \\approx 70$, így $30 \\cdot 70 = 2100$ (pontosan $2139$). A 210 és a $21\\,000$ nagyságrendi hiba: egy 0 elveszett, illetve eggyel több lett.`,
      questionTypeBadge: 'Becslés',
      figure: (
        <EstimateCompare
          rows={[
            { tag: 'pontos', expr: '31 · 69', result: '?' },
            { tag: 'becslés', expr: '30 · 70', result: '?', tone: 'est' },
          ]}
        />
      ),
    },
    {
      id: 'ker6-e-8',
      question: `78 db csokit 8-as dobozokba csomagolunk. Hány doboz lesz **tele**?`,
      options: ['$10$', '$9$', '$8$', '$11$'],
      correctAnswer: 1,
      explanation: `$78 : 8 = 9$, maradék 6. Kilenc doboz tele lesz, a 10. dobozba csak 6 csoki jut. Itt a helyzet dönt: a $9{,}75$-ot nem kerekíthetjük 10-re, mert a 10. doboz nincs tele.`,
      questionTypeBadge: 'Helyzet dönt',
    },
    {
      id: 'ker6-e-9',
      question: `A boltban **készpénzzel** fizetünk, a végösszeg $1287$ Ft. Mennyit kell fizetni?`,
      options: ['$1285$ Ft', '$1290$ Ft', '$1280$ Ft', '$1287$ Ft'],
      correctAnswer: 0,
      explanation: `Készpénznél a végösszeget 5 forintra kerekítik: a 3, 4, 5, 6, 7 végződésből 5 lesz, tehát $1287 \\to 1285$ Ft. A 1290 a tízesekre kerekítés lenne.`,
      questionTypeBadge: '5 Ft-ra kerekítés',
    },
    {
      id: 'ker6-e-10',
      question: `Melyik a **legkisebb** egész szám, amelynek százasokra kerekített értéke $2300$?`,
      options: ['$2200$', '$2249$', '$2251$', '$2250$'],
      correctAnswer: 3,
      explanation: `A lépésköz 100, ennek fele 50: a legkisebb ilyen szám $2300 - 50 = 2250$ (a döntő jegy 5, felfelé kerekedik). A 2249 már 2200-ra kerekedik; a 2251 jó, de nem a legkisebb.`,
      questionTypeBadge: 'Határok',
    },
  ],
  medium: [
    {
      id: 'ker6-m-1',
      question: `Egy szám tizedre kerekített értéke $4{,}7$. Melyik lehet ez a szám?`,
      options: ['$4{,}75$', '$4{,}649$', '$4{,}652$', '$4{,}76$'],
      correctAnswer: 2,
      explanation: `A $4{,}7$-re a $4{,}65 \\le x < 4{,}75$ számok kerekednek. A $4{,}652$ századjegye 5, ezért felfelé: $4{,}7$. A $4{,}649 \\approx 4{,}6$, a $4{,}75$ és a $4{,}76$ pedig már $4{,}8$-ra kerekedik.`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'ker6-m-2',
      question: `Melyik a **legnagyobb páros** szám, amelynek tízesekre kerekített értéke $830$?`,
      options: ['$835$', '$834$', '$832$', '$830$'],
      correctAnswer: 1,
      explanation: `A $830$-ra a $825, 826, \\dots, 834$ számok kerekednek (a 835 már 840 lesz). A felső határtól lefelé haladva az első páros szám a **834**.`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
    {
      id: 'ker6-m-3',
      question: `Hány olyan **egész** szám van, amelynek százasokra kerekített értéke $6400$?`,
      options: ['$99$', '$101$', '$50$', '$100$'],
      correctAnswer: 3,
      explanation: `A legkisebb ilyen szám $6350$, a legnagyobb $6449$ (a 6450 már 6500 lesz). A $6350$-től a $6449$-ig $6449 - 6350 + 1 = 100$ egész szám van. A 101 akkor jön ki, ha a 6450-et is beleszámolod.`,
      questionTypeBadge: 'Határok',
      figure: (
        <RoundingInterval
          from={6300}
          to={6500}
          step={10}
          lo={6350}
          hi={6450}
          centerLabel="százasokra kerekítve: 6400"
          labels={[
            { value: 6300, label: '6300' },
            { value: 6350, label: '6350', strong: true },
            { value: 6400, label: '6400' },
            { value: 6450, label: '6450', strong: true },
            { value: 6500, label: '6500' },
          ]}
        />
      ),
    },
    {
      id: 'ker6-m-4',
      question: `Mennyi a $2{,}996$ **századra** kerekített értéke?`,
      options: ['$3{,}00$', '$3{,}01$', '$2{,}99$', '$2{,}90$'],
      correctAnswer: 0,
      explanation: `Az ezredek jegye 6, ezért felfelé: $2{,}99 + 0{,}01 = 3{,}00$. Századra kerekítettünk, ezért két tizedesjegyet írunk, a 0-kat is: $3{,}00$ (a $3$ egészre, a $3{,}0$ tizedre kerekített értéknek látszana). A $2{,}99$ a „levágás”, a $2{,}90$ az elfelejtett átvitel hibája; a $3{,}01$ akkor jön ki, ha a $2{,}996$-hoz adsz 0,01-et.`,
      questionTypeBadge: 'Átvitel, a 0 kiírása',
      figure: (
        <PlaceValueRound headers={['E', '', 't', 'sz', 'e']} digits={['2', ',', '9', '9', '6']} target={3} decide={4} result="?" />
      ),
    },
    {
      id: 'ker6-m-5',
      question: `Becsléssel döntsd el: melyik a $7812 : 39$ hányados **közelítő** értéke?`,
      options: ['$20{,}03$', '$200{,}3$', '$2003$', '$2{,}003$'],
      correctAnswer: 1,
      explanation: `Jól osztható számokra kerekítünk: $7812 : 39 \\approx 8000 : 40 = 200$. Ehhez csak a $200{,}3$ van közel (valóban: $39 \\cdot 200 = 7800$, és a maradék 12 még kb. $0{,}3$-et ad).`,
      questionTypeBadge: 'Becslés osztásnál',
    },
    {
      id: 'ker6-m-6',
      question: `Kata kiszámolta a $3{,}9 \\cdot 51$ szorzatot. Becsléssel döntsd el, melyik eredmény lehet a helyes!`,
      options: ['$19{,}89$', '$1989$', '$1{,}989$', '$198{,}9$'],
      correctAnswer: 3,
      explanation: `$3{,}9 \\approx 4$ és $51 \\approx 50$, tehát a szorzat kb. $4 \\cdot 50 = 200$. Csak a $198{,}9$ van ennek közelében; a többinél a tizedesvessző rossz helyre került.`,
      questionTypeBadge: 'Becslés szorzásnál',
      figure: (
        <EstimateCompare
          rows={[
            { tag: 'pontos', expr: '3,9 · 51', result: '?' },
            { tag: 'becslés', expr: '4 · 50', result: '?', tone: 'est' },
          ]}
        />
      ),
    },
    {
      id: 'ker6-m-7',
      question: `263 diák kirándul 48 személyes buszokkal. Hány buszt kell rendelni?`,
      options: ['$5$', '$7$', '$6$', '$4$'],
      correctAnswer: 2,
      explanation: `$263 : 48 = 5$, maradék 23. Öt buszban $5 \\cdot 48 = 240$ diák fér el, a maradék 23 diáknak is kell hely, ezért **6** busz kell. Itt mindig felfelé kerekítünk, akkor is, ha a hányadost ($\\approx 5{,}48$) a szabály szerint 5-re kerekítenénk.`,
      questionTypeBadge: 'Helyzet dönt',
    },
    {
      id: 'ker6-m-8',
      question: `Készpénzzel fizetünk három terméket: $394$ Ft, $452$ Ft és $1232$ Ft. Mennyit kell fizetni?`,
      options: ['$2080$ Ft', '$2075$ Ft', '$2078$ Ft', '$2070$ Ft'],
      correctAnswer: 0,
      explanation: `A **végösszeget** kerekítik 5 forintra: $394 + 452 + 1232 = 2078$, a 8-as végződésből a következő tízes lesz: $2080$ Ft. A 2075 akkor jön ki, ha tételenként kerekítesz ($395 + 450 + 1230$), de nem így kell.`,
      questionTypeBadge: '5 Ft-ra kerekítés',
    },
    {
      id: 'ker6-m-9',
      question: `Egy város lakóinak száma ezresekre kerekítve $48\\,000$. **Legfeljebb** hány lakosa lehet a városnak?`,
      options: ['$48\\,500$', '$48\\,999$', '$47\\,500$', '$48\\,499$'],
      correctAnswer: 3,
      explanation: `A $48\\,000$-re a $47\\,500$-tól a $48\\,499$-ig terjedő számok kerekednek. A $48\\,500$ döntő jegye 5, az már $49\\,000$ lenne, ezért a legnagyobb lehetséges lakosszám $48\\,499$. A $47\\,500$ a **legkisebb** lehetséges érték.`,
      questionTypeBadge: 'Határok',
    },
    {
      id: 'ker6-m-10',
      question: `Melyik szám tizedre kerekített értéke $8{,}0$?`,
      options: ['$7{,}94$', '$8{,}05$', '$7{,}95$', '$8{,}15$'],
      correctAnswer: 2,
      explanation: `A $7{,}95$ századjegye 5, ezért felfelé: a 9 tizedből 10 tized, vagyis egy egész lesz: $7{,}95 \\approx 8{,}0$. A $7{,}94 \\approx 7{,}9$, a $8{,}05 \\approx 8{,}1$, a $8{,}15 \\approx 8{,}2$.`,
      questionTypeBadge: 'Tizedre',
    },
  ],
  hard: [
    {
      id: 'ker6-h-1',
      question: `Melyik a **legkisebb páratlan** háromjegyű szám, amelynek jegyei **különbözők**, és tízesekre kerekített értéke $560$?`,
      options: ['$555$', '$557$', '$561$', '$563$'],
      correctAnswer: 2,
      explanation: `Határok: $555, 556, \\dots, 564$. A páratlanok: 555, 557, 559, 561, 563. Az 555-ben, az 557-ben és az 559-ben két 5-ös van, ezért a legkisebb jó szám az **561**. Az 563 is jó, de nagyobb.`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
    {
      id: 'ker6-h-2',
      question: `A négy kártya **mindegyikét** felhasználva négyjegyű számot raksz ki. Melyik a **legnagyobb** ilyen szám, amelynek ezresekre kerekített értéke $7000$?`,
      options: ['$7942$', '$7429$', '$9742$', '$7492$'],
      correctAnswer: 3,
      explanation: `Ezresekre kerekítve 7000-et a $6500$ és $7499$ közötti számok adnak. 6-os kártya nincs, ezért 7-tel kezdünk, és a második jegy legfeljebb 4 lehet: a legnagyobb a 4, utána a 9 és a 2: **7492**. A 7942 már 8000-re kerekedne.`,
      questionTypeBadge: 'Számkártyák',
      figure: <DigitCards digits={['2', '4', '7', '9']} />,
    },
    {
      id: 'ker6-h-3',
      question: `A négy kártya **mindegyikét** felhasználva négyjegyű számot raksz ki. Melyik a **legkisebb** ilyen szám, amelynek ezresekre kerekített értéke $6000$?`,
      options: ['$5168$', '$5618$', '$6158$', '$5681$'],
      correctAnswer: 1,
      explanation: `A szám $5500$ és $6499$ között van. A legkisebb 5-tel kezdődik, de ekkor a második jegy legalább 5 kell legyen: a 6 a legkisebb ilyen, utána 1 és 8: **5618**. Az 5168 csak 5000-re kerekedne; a 6158 jó, de nagyobb.`,
      questionTypeBadge: 'Számkártyák',
      figure: <DigitCards digits={['1', '5', '6', '8']} />,
    },
    {
      id: 'ker6-h-4',
      question: `Egy **két tizedesjegyű** szám tizedre kerekített értéke $6{,}8$. Melyik a legkisebb és melyik a legnagyobb ilyen szám?`,
      options: ['$6{,}75$ és $6{,}84$', '$6{,}75$ és $6{,}85$', '$6{,}70$ és $6{,}89$', '$6{,}76$ és $6{,}84$'],
      correctAnswer: 0,
      explanation: `A $6{,}8$-ra a $6{,}75 \\le x < 6{,}85$ számok kerekednek. A $6{,}75$ még ide tartozik (felfelé kerekedik), a $6{,}85$ viszont már $6{,}9$ lesz, így a legnagyobb két tizedesjegyű szám a $6{,}84$.`,
      questionTypeBadge: 'Határok',
    },
    {
      id: 'ker6-h-5',
      question: `Egy szám tizedre kerekített értéke $8{,}5$, egészre kerekített értéke $9$. Melyik lehet ez a szám?`,
      options: ['$8{,}47$', '$8{,}53$', '$8{,}56$', '$8{,}45$'],
      correctAnswer: 1,
      explanation: `Tizedre: $8{,}45 \\le x < 8{,}55$. Egészre 9 csak akkor, ha a tizedek jegye legalább 5, vagyis $x \\ge 8{,}5$. A kettő együtt: $8{,}5 \\le x < 8{,}55$, ebből csak a $8{,}53$ jó. A $8{,}45$ és a $8{,}47$ egészre 8, a $8{,}56$ tizedre $8{,}6$.`,
      questionTypeBadge: 'Két feltétel',
      figure: (
        <RoundingInterval
          from={8.4}
          to={8.6}
          step={0.01}
          lo={8.45}
          hi={8.55}
          centerLabel="tizedre kerekítve: 8,5"
          labels={[
            { value: 8.4, label: '8,4' },
            { value: 8.45, label: '8,45', strong: true },
            { value: 8.5, label: '8,5' },
            { value: 8.55, label: '8,55', strong: true },
            { value: 8.6, label: '8,6' },
          ]}
        />
      ),
    },
    {
      id: 'ker6-h-6',
      question: `Egy $52\\ \\text{m}^2$-es falat festünk. 1 liter festék $5\\ \\text{m}^2$-re elég, és a festéket **2 literes** dobozokban árulják. Hány dobozt kell venni?`,
      options: ['$5$', '$11$', '$6$', '$10$'],
      correctAnswer: 2,
      explanation: `$52 : 5 = 10{,}4$ liter kell. 5 doboz ($10$ liter) csak $50\\ \\text{m}^2$-re elég, ez kevés, ezért **6** doboz kell ($12$ liter). Az 5 akkor jön ki, ha a $10{,}4 : 2 = 5{,}2$-t a szabály szerint kerekíted; a 11 a literek száma, nem a dobozoké.`,
      questionTypeBadge: 'Helyzet dönt',
    },
    {
      id: 'ker6-h-7',
      question: `Bence $2000$ Ft-tal megy a boltba, és a lehető **legtöbb** $237$ Ft-os füzetet veszi meg. **Készpénzzel** fizet. Mennyi pénzt kap vissza?`,
      options: ['$105$ Ft', '$104$ Ft', '$110$ Ft', '$100$ Ft'],
      correctAnswer: 0,
      explanation: `$2000 : 237 \\approx 8{,}4$, és a pénznek elégnek kell lennie, ezért lefelé: **8** füzet. Ára $8 \\cdot 237 = 1896$ Ft, ezt 5 forintra kerekítve $1895$ Ft-ot fizet, így $2000 - 1895 = 105$ Ft-ot kap vissza. A 104 Ft a kerekítés nélküli eredmény.`,
      questionTypeBadge: 'Helyzet + 5 Ft',
    },
    {
      id: 'ker6-h-8',
      question: `Dóri négy műveletet végzett el. Becsléssel döntsd el, melyik eredmény **biztosan hibás**!`,
      options: ['$29 \\cdot 52 = 1508$', '$61 \\cdot 38 = 2318$', '$198 : 9 = 22$', '$4{,}8 \\cdot 21 = 10{,}08$'],
      correctAnswer: 3,
      explanation: `$4{,}8 \\cdot 21 \\approx 5 \\cdot 20 = 100$, tehát a $10{,}08$ tízszer kisebb a kelleténél (helyesen $100{,}8$). A többi becslése rendben van: $30 \\cdot 50 = 1500$, $60 \\cdot 40 = 2400$, $200 : 10 = 20$, és ezek az eredmények pontosan is helyesek.`,
      questionTypeBadge: 'Ellenőrzés becsléssel',
    },
    {
      id: 'ker6-h-9',
      question: `Hány olyan pozitív egész szám van, amelynek tízesekre kerekített értéke $150$, százasokra kerekített értéke pedig $100$?`,
      options: ['$5$', '$4$', '$10$', '$6$'],
      correctAnswer: 0,
      explanation: `Tízesekre 150: a $145, 146, \\dots, 154$ számok. Százasokra 100: a szám kisebb 150-nél (a 150 már 200-ra kerekedik). A kettő együtt: $145, 146, 147, 148, 149$, vagyis **5** szám.`,
      questionTypeBadge: 'Két feltétel',
      figure: (
        <RoundingInterval
          from={140}
          to={160}
          step={1}
          lo={145}
          hi={155}
          dots={1}
          centerLabel="tízesekre kerekítve: 150"
          labels={[
            { value: 140, label: '140' },
            { value: 145, label: '145', strong: true },
            { value: 150, label: '150' },
            { value: 155, label: '155', strong: true },
            { value: 160, label: '160' },
          ]}
        />
      ),
    },
    {
      id: 'ker6-h-10',
      question: `Egy ország lakóinak száma százezresekre kerekítve $9\\,700\\,000$. Mennyi a lehetséges **legnagyobb** és **legkisebb** lakosszám különbsége?`,
      options: ['$100\\,000$', '$99\\,000$', '$50\\,000$', '$99\\,999$'],
      correctAnswer: 3,
      explanation: `A legkisebb lehetséges érték $9\\,650\\,000$, a legnagyobb $9\\,749\\,999$ (a $9\\,750\\,000$ már $9\\,800\\,000$ lenne). A különbség $9\\,749\\,999 - 9\\,650\\,000 = 99\\,999$. A $100\\,000$ akkor jön ki, ha a felső határt is beleszámolod.`,
      questionTypeBadge: 'Nagy számok',
    },
  ],
  cheatSheets: [
    {
      title: 'A döntő jegy',
      items: [
        'Csak a kerekítendő helyiérték utáni egyetlen jegyet nézd: 0–4 → lefelé, 5–9 → felfelé.',
        'Egész számnál a jobbra lévő jegyek helyére 0 kerül: 4 738 615 ≈ 4 739 000 (ezresekre).',
        'Egészre a tizedek, tizedre a századok, századra az ezredek jegye dönt.',
        'Tizedes törtnél a kért helyiértékig minden jegyet kiírsz, a 0-t is: 2,96 ≈ 3,0 (tizedre), 0,4963 ≈ 0,50 (századra).',
      ],
    },
    {
      title: 'Visszafelé: a határok',
      items: [
        'Tízesekre 150 → 145 ≤ x < 155; egész számok: 145, 146, …, 154 (10 db).',
        'Százasokra 700 → 650 ≤ x < 750; a legnagyobb egész szám a 749.',
        'Tizedre 3,5 → 3,45 ≤ x < 3,55; a bal vég benne van, a jobb vég már nem.',
        'Számjegyes feltételnél: előbb a határok, aztán a feltételek; a legnagyobbat a felső határtól lefelé keresd.',
      ],
    },
    {
      title: 'Becslés',
      items: [
        'Kerekített számokkal fejben számolsz: 49 · 21 ≈ 50 · 20 = 1000.',
        'Osztásnál jól osztható számokra kerekíts: 612 : 29 ≈ 600 : 30 = 20.',
        'A becslés megmutatja, ha a tizedesvessző rossz helyre került, vagy elveszett egy 0.',
      ],
    },
    {
      title: 'Amikor a helyzet dönt',
      items: [
        'Mindenkinek jusson hely (buszok, dobozok, festék) → mindig felfelé.',
        'Hány lesz tele? Mire elég a pénz? → mindig lefelé.',
        'Készpénz: a végösszeget kerekítik 5 Ft-ra: 1, 2 → 0; 3–7 → 5; 8, 9 → következő tízes; 0 marad.',
      ],
    },
  ],
};
