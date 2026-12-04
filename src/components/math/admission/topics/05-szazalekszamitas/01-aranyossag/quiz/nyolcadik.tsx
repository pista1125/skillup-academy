import type { PracticeQuizSet } from '../../../../types';
import {
  DirectProportionArrows,
  InverseProportionBlocks,
  ProportionGraphCompare,
  ProportionTableCard,
} from '../figures';

/**
 * 5.1 Egyenes és fordított arányosság – gyakorló kvíz a 8. osztályosoknak (9. évfolyamra felvételi, '9-osztaly').
 * Állandó hányados (y/x = k), állandó szorzat (x·y = k), grafikonok és többlépcsős feladatok.
 */
export const aranyossagQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ars8-e-1',
      question: `Ha $x$ és $y$ **egyenesen arányosak**, és $x = 4$-hez $y = 28$ tartozik, mennyi a $\\frac{y}{x}$ arányossági tényező?`,
      options: ['$4$', '$7$', '$24$', '$112$'],
      correctAnswer: 1,
      explanation: `Egyenes arányosságnál a hányados állandó: $k = \\frac{y}{x} = \\frac{28}{4} = \\mathbf{7}$.`,
      questionTypeBadge: 'Állandó hányados',
    },
    {
      id: 'ars8-e-2',
      question: `Ha $x$ és $y$ **fordítottan arányosak**, és $x = 6$-hoz $y = 15$ tartozik, mennyi $y$ értéke $x = 10$ esetén?`,
      options: ['$6$', '$19$', '$25$', '$9$'],
      correctAnswer: 3,
      explanation: `Fordított arányosságnál a szorzat állandó: $x \\cdot y = 6 \\cdot 15 = 90$. Így $x = 10$ esetén $y = 90 : 10 = \\mathbf{9}$.`,
      questionTypeBadge: 'Állandó szorzat',
    },
    {
      id: 'ars8-e-3',
      question: `Melyik képlet ír le **egyenes arányosságot**?`,
      options: [
        '$y = 5 \\cdot x$',
        '$y = 5 \\cdot x + 3$',
        '$x \\cdot y = 5$',
        '$y = x + 5$',
      ],
      correctAnswer: 0,
      explanation: `Az egyenes arányosság általános képlete $y = k \\cdot x$ (azaz $\\frac{y}{x} = k$). A $+3$ és a $+5$ eltolás miatt $0$-hoz nem $0$ tartozik; az $x \\cdot y = 5$ pedig fordított arányosság.`,
      questionTypeBadge: 'Képlet felismerése',
    },
    {
      id: 'ars8-e-4',
      question: `Az ábrán látható három grafikon közül melyik ábrázol **fordított arányosságot**?`,
      options: [
        'Csak az A grafikon',
        'Csak a B grafikon',
        'Csak a C grafikon',
        'Az A és a C grafikon is',
      ],
      correctAnswer: 1,
      explanation: `A **B grafikon** csökkenő hiperbola-ív, amely az $x \\cdot y = k$ fordított arányosságot ábrázolja. Az A origón átmenő egyenes (egyenes arányosság), a C pedig nem az origóból indul (nem arányos).`,
      questionTypeBadge: 'Grafikon elemzése',
      figure: <ProportionGraphCompare mode="mystery" maxWidth={420} />,
    },
    {
      id: 'ars8-e-5',
      question: `**$8$ szivattyú $6$ óra** alatt tölt meg egy tartályt. Hány óra alatt tölti meg ugyanazt a tartályt **$12$ ugyanolyan szivattyú**?`,
      options: ['$4$ óra', '$3$ óra', '$9$ óra', '$10$ óra'],
      correctAnswer: 0,
      explanation: `Állandó szorzat: $8 \\cdot 6 = 48$ szivattyú-óra. $12$ szivattyúval: $48 : 12 = \\mathbf{4\\text{ óra}}$.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars8-e-6',
      question: `Egy táblázatban $x$ és $y$ egyenesen arányosak. Ha $x = 8$-hoz $y = 12$ tartozik, mennyi az $y$, ha $x = 14$?`,
      options: ['$18$', '$20$', '$21$', '$24$'],
      correctAnswer: 2,
      explanation: `Az állandó hányados: $k = \\frac{12}{8} = 1{,}5$. Így $x = 14$ esetén $y = 14 \\cdot 1{,}5 = \\mathbf{21}$.`,
      questionTypeBadge: 'Egyenes arányosság',
      figure: (
        <DirectProportionArrows
          topLeft="x = 8"
          topRight="y = 12"
          midLeft="x = 2"
          midRight="y = 3"
          botLeft="x = 14"
          botRight="?"
          op1Left=": 4"
          op1Right=": 4"
          op2Left="· 7"
          op2Right="· 7"
          hideUnknown
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ars8-e-7',
      question: `Melyik értékpár-sorozat tartozhat **egyenes arányossághoz**?`,
      options: [
        '$(2; 6)$, $(3; 8)$, $(4; 10)$',
        '$(2; 12)$, $(3; 8)$, $(4; 6)$',
        '$(2; 5)$, $(4; 10)$, $(6; 15)$',
        '$(1; 10)$, $(2; 15)$, $(3; 20)$',
      ],
      correctAnswer: 2,
      explanation: `Ellenőrizzük a $\\frac{y}{x}$ hányadost: $\\frac{5}{2} = 2{,}5$, $\\frac{10}{4} = 2{,}5$, $\\frac{15}{6} = 2{,}5$ — mindegyiknél állandó!`,
      questionTypeBadge: 'Állandó hányados',
    },
    {
      id: 'ars8-e-8',
      question: `Egy $120\\text{ km}$-es utat $60\\text{ km/h}$ sebességgel $2$ óra alatt teszünk meg. Mennyi idő alatt tesszük meg ugyanezt az utat **$80\\text{ km/h}$** sebességgel?`,
      options: ['$1\\text{ óra } 15\\text{ perc}$', '$1\\text{ óra } 20\\text{ perc}$', '$1\\text{ óra } 40\\text{ perc}$', '$1\\text{ óra } 30\\text{ perc}$'],
      correctAnswer: 3,
      explanation: `Fordított arányosság ($v \\cdot t = 120$): $t = 120 : 80 = 1{,}5\\text{ óra} = \\mathbf{1\\text{ óra } 30\\text{ perc}}$.`,
      questionTypeBadge: 'Sebesség és idő',
    },
    {
      id: 'ars8-e-9',
      question: `Miért **NEM** egyenes arányosság az $y = 200x + 500$ összefüggés?`,
      options: [
        'Mert $x$ és $y$ értéke együtt növekszik',
        'Mert $x = 0$ esetén $y = 500 \\neq 0$, így a hányados nem állandó',
        'Mert a grafikonja görbe vonal',
        'Mert csak negatív számokra érvényes',
      ],
      correctAnswer: 1,
      explanation: `Az egyenes arányosság grafikonja az origón $(0; 0)$ megy át. Itt $x = 0 \\implies y = 500$, és pl. $\\frac{700}{1} \\neq \\frac{900}{2}$.`,
      questionTypeBadge: 'Grafikon és képlet',
    },
    {
      id: 'ars8-e-10',
      question: `Ha $x$ és $y$ fordítottan arányosak, és $x$-et a **$3$-szorosára** növeljük, hogyan változik $y$?`,
      options: [
        '$3$-szorosára nő',
        '$3$-ad részére csökken',
        '$3$-mal csökken',
        'Nem változik',
      ],
      correctAnswer: 1,
      explanation: `Mivel $x \\cdot y = k$ állandó, ha $x$ helyébe $3x$ lép, akkor $y$ helyébe $\\frac{y}{3}$ kerül, vagyis a **$3$-ad részére csökken**.`,
      questionTypeBadge: 'Fordított arányosság',
    },
  ],
  medium: [
    {
      id: 'ars8-m-1',
      question: `Az alábbi táblázatban milyen kapcsolat van $x$ és $y$ között, és mi áll a $?$ helyén?`,
      options: [
        'Egyenes arányosság, ? = 10',
        'Fordított arányosság, ? = 10',
        'Fordított arányosság, ? = 12',
        'Nem arányos, ? = 14',
      ],
      correctAnswer: 1,
      explanation: `Nézzük a szorzatokat: $3 \\cdot 20 = 60$, $4 \\cdot 15 = 60$, $12 \\cdot 5 = 60$. Az állandó szorzat miatt ez **fordított arányosság**, és $6 \\cdot ? = 60 \\implies ? = \\mathbf{10}$.`,
      questionTypeBadge: 'Táblázat elemzése',
      figure: (
        <ProportionTableCard
          title="Két mennyiség kapcsolata"
          row1Header="x"
          row2Header="y"
          badgeText="Milyen arány?"
          badgeTone="amber"
          cols={[
            { top: '3', bottom: '20' },
            { top: '4', bottom: '15' },
            { top: '6', bottom: '?' },
            { top: '12', bottom: '5' },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'ars8-m-2',
      question: `**$10$ munkás $12$ nap** alatt végez egy munkával. **$3$ nap** közös munka után **$4$ munkás** elmegy. Hány napig tart még a **maradék** munka?`,
      options: ['$9$ napig', '$12$ napig', '$15$ napig', '$18$ napig'],
      correctAnswer: 2,
      explanation: `Teljes munka: $10 \\cdot 12 = 120$ munkanap. $3$ nap alatt elkészült $10 \\cdot 3 = 30$ munkanap, maradt $120 - 30 = 90$ munkanap. A $10 - 4 = 6$ munkásnak ehhez $90 : 6 = \\mathbf{15\\text{ nap}}$ kell.`,
      questionTypeBadge: 'Változó létszám',
    },
    {
      id: 'ars8-m-3',
      question: `Egy egyenes arányosságról tudjuk, hogy $x = 3{,}5$ esetén $y = 14$. Mennyi az $x$ értéke, ha $y = 42$?`,
      options: ['$10{,}5$', '$9{,}5$', '$11{,}5$', '$12$'],
      correctAnswer: 0,
      explanation: `Az állandó hányados: $k = \\frac{14}{3{,}5} = 4$. Így $4 \\cdot x = 42 \\implies x = 42 : 4 = \\mathbf{10{,}5}$ *(vagy mert $42 = 3 \\cdot 14$, így $x = 3 \\cdot 3{,}5 = 10{,}5$)*.`,
      questionTypeBadge: 'Állandó hányados',
    },
    {
      id: 'ars8-m-4',
      question: `Melyik állítás **IGAZ** a grafikonon látható **C grafikonra** (amely a $(0; b)$ pontból indul, $b > 0$)?`,
      options: [
        'Egyenes arányosságot ábrázol, mert egyenes vonal',
        'Fordított arányosságot ábrázol',
        'Lineáris kapcsolat, de NEM egyenes arányosság, mert nem megy át az origón',
        'A hozzá tartozó értékek szorzata állandó',
      ],
      correctAnswer: 2,
      explanation: `Az origót elkerülő egyenes ($y = ax + b$, $b \\neq 0$) **nem** egyenes arányosság, mert $\\frac{y}{x}$ nem állandó.`,
      questionTypeBadge: 'Grafikon elemzése',
      figure: <ProportionGraphCompare mode="mystery" maxWidth={420} />,
    },
    {
      id: 'ars8-m-5',
      question: `Egy állatmenhelyen **$18$ kutyának $20$ napra** elegendő táp van. **$5$ nap** elteltével **$3$ kutyát** örökbe fogadnak. **Összesen** hány napra volt elég a tápkészlet?`,
      options: ['$18$ napra', '$21$ napra', '$25$ napra', '$23$ napra'],
      correctAnswer: 3,
      explanation: `Teljes készlet: $18 \\cdot 20 = 360$ kutya-nap. Az első $5$ napban elfogyott $18 \\cdot 5 = 90$ kutya-nap, maradt $270$ kutya-nap. A $18 - 3 = 15$ kutyának ez $270 : 15 = 18$ napig elég. Összesen: $5 + 18 = \\mathbf{23\\text{ nap}}$!`,
      questionTypeBadge: 'Többlépcsős készlet',
    },
    {
      id: 'ars8-m-6',
      question: `Egy háromszög alapja és a hozzá tartozó magassága úgy változik, hogy a **területe állandó** ($T = 24\\text{ cm}^2$). Milyen kapcsolat van az $a$ alap és az $m_a$ magasság között?`,
      options: [
        'Egyenes arányosság ($a / m_a = 48$)',
        'Fordított arányosság ($a \\cdot m_a = 48$)',
        'Fordított arányosság ($a \\cdot m_a = 24$)',
        'Nem arányosak egymással',
      ],
      correctAnswer: 1,
      explanation: `A háromszög területe $T = \\frac{a \\cdot m_a}{2} = 24 \\implies a \\cdot m_a = \\mathbf{48}$. Mivel két mennyiség szorzata állandó, **fordítottan arányosak**!`,
      questionTypeBadge: 'Geometriai arányosság',
    },
    {
      id: 'ars8-m-7',
      question: `**$4$ nyomtató $30$ perc** alatt nyomtat ki egy kiadványt. Mennyi idő alatt nyomtat ki **kétszer ekkora** kiadványt **$6$ ugyanolyan nyomtató**?`,
      options: ['$20$ perc alatt', '$30$ perc alatt', '$40$ perc alatt', '$45$ perc alatt'],
      correctAnswer: 2,
      explanation: `Az eredeti kiadvány $4 \\cdot 30 = 120$ nyomtató-perc. A **kétszer ekkora** kiadvány $240$ nyomtató-perc munka. $6$ nyomtatóval: $240 : 6 = \\mathbf{40\\text{ perc}}$.`,
      questionTypeBadge: 'Összetett arányosság',
    },
    {
      id: 'ars8-m-8',
      question: `Egy táblázatban $x$ és $y$ egyenesen arányosak: $(a; 18)$ és $(15; 27)$ összetartozó párok. Mennyi az $a$ értéke?`,
      options: ['$10$', '$8$', '$9$', '$12$'],
      correctAnswer: 0,
      explanation: `Az állandó hányados: $\\frac{y}{x} = \\frac{27}{15} = \\frac{9}{5} = 1{,}8$. Így $\\frac{18}{a} = 1{,}8 \\implies a = 18 : 1{,}8 = \\mathbf{10}$.`,
      questionTypeBadge: 'Állandó hányados',
    },
    {
      id: 'ars8-m-9',
      question: `Egy kertész **$12$ nap** alatt egyedül ás fel egy telket, míg egy gyakorlottabb társa egyedül **$6$ nap** alatt. Hány nap alatt végeznek, ha **együtt** dolgoznak?`,
      options: ['$3$ nap alatt', '$4$ nap alatt', '$6$ nap alatt', '$9$ nap alatt'],
      correctAnswer: 1,
      explanation: `1 nap alatt az első a munka $\\frac{1}{12}$-ét, a második az $\\frac{1}{6} = \\frac{2}{12}$-ét végzi el. Együtt naponta $\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}$ részt készítenek el, tehát **$4$ nap** alatt végeznek!`,
      questionTypeBadge: 'Közös munkavégzés',
    },
    {
      id: 'ars8-m-10',
      question: `Egy egyenes arányossági függvény grafikonja átmegy a $P(4; 10)$ ponton. Az alábbi pontok közül melyik van még **rajta** ezen a grafikonon?`,
      options: ['$(6; 14)$', '$(8; 18)$', '$(12; 28)$', '$(10; 25)$'],
      correctAnswer: 3,
      explanation: `A hányados $k = \\frac{10}{4} = 2{,}5$. Ellenőrizzük a $(10; 25)$ pontot: $\\frac{25}{10} = 2{,}5$, tehát ez rajta van!`,
      questionTypeBadge: 'Grafikon pontjai',
    },
  ],
  hard: [
    {
      id: 'ars8-h-1',
      question: `**$12$ munkás** egy felújítást **$15$ nap** alatt végez el. **$5$ nap** közös munka után újabb **$3$ munkás** érkezik segíteni. **Hány nappal korábban** fejezik be a munkát az eredeti $15$ napos tervhez képest?`,
      options: ['$2$ nappal korábban', '$3$ nappal korábban', '$4$ nappal korábban', '$8$ nappal korábban'],
      correctAnswer: 0,
      explanation: `Teljes munka: $12 \\cdot 15 = 180$ munkanap. Az első $5$ napban elkészült $12 \\cdot 5 = 60$ munkanap, maradt $120$ munkanap. Az új létszám $12 + 3 = 15$ munkás, akiknek $120 : 15 = 8$ nap kell még. Összesen $5 + 8 = 13$ napig tart a munka, ami $15 - 13 = \\mathbf{2\\text{ nappal korábban}}$ van!`,
      questionTypeBadge: 'Változó létszám',
      figure: (
        <InverseProportionBlocks
          title="12 munkás × 15 nap = 180 munkanap"
          case1Label="Terv: 12 fő × 15 nap"
          rows1={4}
          cols1={9}
          case2Label="5 nap után: 15 fő × ? nap"
          rows2={5}
          cols2={6}
          totalLabel="Maradék munka 5 nap után: 180 − 60 = 120 munkanap"
          hideUnknown
          maxWidth={410}
        />
      ),
    },
    {
      id: 'ars8-h-2',
      question: `Az $x$ és $y$ fordítottan arányosak. Ha $x$ értékét **$25\\%$-kal növeljük**, hány százalékkal csökken $y$ értéke?`,
      options: ['$15\\%$-kal', '$20\\%$-kal', '$25\\%$-kal', '$30\\%$-kal'],
      correctAnswer: 1,
      explanation: `Legyen eredetileg $x \\cdot y = k$. Az új $x'$ értéke $1{,}25 x = \\frac{5}{4} x$. A szorzat változatlanságához $y' = \\frac{4}{5} y = 0{,}80 y$ kell, ami **$20\\%$-os csökkenés**!`,
      questionTypeBadge: 'Arányosság és százalék',
    },
    {
      id: 'ars8-h-3',
      question: `Egy medencét az **A csap** egyedül **$6$ óra**, a **B csap** egyedül **$12$ óra** alatt tölt meg. Hány óra alatt telik meg a medence, ha az A csap $2$ órán át egyedül folyik, majd **kinyitják mellé a B csapot** is?`,
      options: ['$2$ óra $40$ perc', '$4$ óra $20$ perc', '$4$ óra $40$ perc', '$5$ óra'],
      correctAnswer: 2,
      explanation: `2 óra alatt az A csap megtölti a medence $\\frac{2}{6} = \\frac{1}{3}$ részét; marad $\\frac{2}{3}$ rész. Együtt $1$ óra alatt $\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$ medencét töltenek meg. Így a $\\frac{2}{3}$ részhez $\\frac{2}{3} : \\frac{1}{4} = \\frac{8}{3} = 2\\frac{2}{3}$ óra ($2$ óra $40$ perc) kell. **Összesen:** $2\\text{ óra} + 2\\text{ óra } 40\\text{ perc} = \\mathbf{4\\text{ óra } 40\\text{ perc}}$.`,
      questionTypeBadge: 'Közös munkavégzés',
    },
    {
      id: 'ars8-h-4',
      question: `Egy szánkópályán egy fix belépő mellett minden kör ugyanannyiba kerül: $3$ kör összesen $1450\\text{ Ft}$, míg $7$ kör összesen $2650\\text{ Ft}$. Mennyibe kerül a fix belépő, és arányos-e a fizetett összeg a körök számával?`,
      options: [
        '$550$ Ft, és NEM arányos',
        '$300$ Ft, és NEM arányos',
        '$550$ Ft, és egyenesen arányos',
        '$450$ Ft, és NEM arányos',
      ],
      correctAnswer: 0,
      explanation: `A $7 - 3 = 4$ plusz kör ára $2650 - 1450 = 1200\\text{ Ft}$, így $1$ kör $300\\text{ Ft}$. A fix belépő: $1450 - 3 \\cdot 300 = \\mathbf{550\\text{ Ft}}$. Mivel van fix belépő ($b = 550 \\neq 0$), a díj **NEM arányos** a körök számával.`,
      questionTypeBadge: 'Lineáris csapda',
    },
    {
      id: 'ars8-h-5',
      question: `Egy raktárban **$15$ gép $8$ nap** alatt $2400$ alkatrészt gyárt le. Hány gép szükséges ahhoz, hogy **$6$ nap** alatt **$3600$ alkatrészt** gyártsanak le?`,
      options: ['$24$ gép', '$28$ gép', '$30$ gép', '$32$ gép'],
      correctAnswer: 2,
      explanation: `1 gép $8$ nap alatt $2400 : 15 = 160$ db-ot gyárt, így $1$ gép $1$ nap alatt $160 : 8 = 20$ db-ot gyárt. Így $1$ gép $6$ nap alatt $6 \\cdot 20 = 120$ db-ot gyárt. A $3600$ db-hoz $3600 : 120 = \\mathbf{30\\text{ gép}}$ kell!`,
      questionTypeBadge: 'Összetett arányosság',
    },
    {
      id: 'ars8-h-6',
      question: `Egy táblázat két összetartozó sora: $x = 2{,}4$ esetén $y = 15$, és $x \\cdot y$ állandó. Mennyi $y$ értéke, ha $x = 4{,}5$?`,
      options: ['$6$', '$7{,}5$', '$9$', '$8$'],
      correctAnswer: 3,
      explanation: `Állandó szorzat: $k = 2{,}4 \\cdot 15 = 36$. Így $x = 4{,}5$ esetén $y = 36 : 4{,}5 = 72 : 9 = \\mathbf{8}$.`,
      questionTypeBadge: 'Állandó szorzat',
    },
    {
      id: 'ars8-h-7',
      question: `Egy autó az út **első felét** $60\\text{ km/h}$, a **második felét** $40\\text{ km/h}$ sebességgel tette meg. Mennyi volt a teljes út átlagsebessége?`,
      options: ['$48\\text{ km/h}$', '$50\\text{ km/h}$', '$52\\text{ km/h}$', '$45\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `Klasszikus csapda: nem $50\\text{ km/h}$! Legyen egy fél út $120\\text{ km}$ (a teljes út $240\\text{ km}$). Az első fél $120 : 60 = 2$ óra, a második fél $120 : 40 = 3$ óra. Összes idő: $5$ óra. Átlagsebesség: $240 : 5 = \\mathbf{48\\text{ km/h}}$.`,
      questionTypeBadge: 'Sebesség és idő csapda',
    },
    {
      id: 'ars8-h-8',
      question: `Egy egyenes arányosság grafikonja átmegy a $P(6; 9)$ ponton, egy fordított arányosságé pedig átmegy a $Q(6; 9)$ ponton. Mennyi a két grafikon $y$-értékeinek **különbsége** $x = 2$ helyen?`,
      options: ['$18$', '$24$', '$27$', '$30$'],
      correctAnswer: 1,
      explanation: `Egyenesnél $k_1 = \\frac{9}{6} = 1{,}5 \\implies y_1(2) = 2 \\cdot 1{,}5 = 3$. Fordítottnál $k_2 = 6 \\cdot 9 = 54 \\implies y_2(2) = 54 : 2 = 27$. A különbségük: $27 - 3 = \\mathbf{24}$.`,
      questionTypeBadge: 'Két függvény együtt',
    },
    {
      id: 'ars8-h-9',
      question: `Egy táborban **$24$ diák** számára **$14$ napra** elég élelmiszer van. **$4$ nap** után $4$ diák hazautazik, újabb **$5$ nap** múlva viszont érkezik **$8$ új diák**. Még **hány napig** elég a maradék élelmiszer?`,
      options: ['$4$ napig', '$5$ napig', '$6$ napig', '$7$ napig'],
      correctAnswer: 1,
      explanation: `Teljes készlet: $24 \\cdot 14 = 336$ adag. 1. szakasz ($4$ nap, $24$ fő): $24 \\cdot 4 = 96$ adag fogy. 2. szakasz ($5$ nap, $20$ fő): $20 \\cdot 5 = 100$ adag fogy. Maradt: $336 - 96 - 100 = 140$ adag. Az új létszám $20 + 8 = 28$ fő, nekik $140 : 28 = \\mathbf{5\\text{ napig}}$ elég még.`,
      questionTypeBadge: 'Többlépcsős készlet',
    },
    {
      id: 'ars8-h-10',
      question: `Melyik állítás **IGAZ** minden olyan $(x; y)$ számpárra, amelyre $x \\cdot y = 36$ ($x, y > 0$)?`,
      options: [
        'Ha $x$ értéke $2$-vel nő, akkor $y$ értéke $2$-vel csökken',
        'A grafikon az origón $(0; 0)$ átmenő egyenes',
        'A két szám hányadosa mindig $36$',
        'Ha $x$ értéke $1{,}5$-szeresére nő, akkor $y$ az eredeti érték $\\frac{2}{3}$-ára csökken',
      ],
      correctAnswer: 3,
      explanation: `Mivel $1{,}5 = \\frac{3}{2}$, ha $x$ a $\\frac{3}{2}$-szeresére nő, akkor a szorzat állandósága miatt $y$ a $\\frac{2}{3}$-ára csökken ($\\frac{3}{2} \\cdot \\frac{2}{3} = 1$).`,
      questionTypeBadge: 'Képlet és tulajdonság',
    },
  ],
  cheatSheets: [
    {
      title: 'Képletek: egyenes vs. fordított',
      items: [
        'Egyenes arányosság: y / x = k (állandó hányados), vagyis y = k · x.',
        'Fordított arányosság: x · y = k (állandó szorzat), vagyis y = k / x.',
        'Szorzat és hányados mindig kiszámítható egyetlen ismert (x; y) párból!',
      ],
    },
    {
      title: 'Grafikonok gyors felismerése',
      items: [
        'Origón (0; 0) átmenő egyenes → egyenes arányosság.',
        'Csökkenő hiperbola-ív (nem érinti a tengelyeket) → fordított arányosság.',
        'Origót elkerülő egyenes (y = ax + b, b ≠ 0) → NEM arányos!',
      ],
    },
    {
      title: 'Többlépcsős munka- és készletfeladatok',
      items: [
        '1. Számold ki a teljes munkát / készletet (létszám · idő).',
        '2. Vond le a már eltelt napok alatt elvégzett munkát (régi létszám · eltelt nap).',
        '3. A maradékot oszd el az új létszámmal!',
        'Figyelj a kérdésre: „még hány napig?”, „összesen hány nap?”, vagy „hány nappal korábban?”!',
      ],
    },
  ],
};
