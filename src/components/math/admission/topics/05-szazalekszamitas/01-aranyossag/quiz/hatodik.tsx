import type { PracticeQuizSet } from '../../../../types';
import {
  DirectProportionArrows,
  InverseProportionBlocks,
  ProportionTableCard,
} from '../figures';

/**
 * 5.1 Egyenes és fordított arányosság – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Egyenes és fordított arányosság felismerése, nyilas/egységre következtetés, táblázatok és hétköznapi csapdák.
 */
export const aranyossagQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ars6-e-1',
      question: `**$4$ egyforma gép $6$ óra** alatt készít el egy megrendelést. Hány óra alatt készíti el ugyanezt a megrendelést **$2$ ilyen gép**?`,
      options: ['3 óra', '8 óra', '12 óra', '16 óra'],
      correctAnswer: 2,
      explanation: `Feleannyi gépnek **kétszer annyi** időre van szüksége (fordított arányosság): $6 \\cdot 2 = \\mathbf{12\\text{ óra}}$.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-e-2',
      question: `Ha **$5\\text{ kg}$** narancs **$2250\\text{ Ft}$-ba** kerül, mennyibe kerül **$3\\text{ kg}$** ugyanilyen narancs?`,
      options: ['1350 Ft', '1250 Ft', '1450 Ft', '1500 Ft'],
      correctAnswer: 0,
      explanation: `1 kg narancs $2250 : 5 = 450\\text{ Ft}$. Ebből $3\\text{ kg}$ narancs: $3 \\cdot 450 = \\mathbf{1350\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
      figure: (
        <DirectProportionArrows
          topLeft="5 kg narancs"
          topRight="2250 Ft"
          midLeft="1 kg narancs"
          midRight="450 Ft"
          botLeft="3 kg narancs"
          botRight="?"
          op1Left=": 5"
          op1Right=": 5"
          op2Left="· 3"
          op2Right="· 3"
          hideUnknown
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ars6-e-3',
      question: `Melyik két mennyiség között áll fenn **fordított arányosság**?`,
      options: [
        'A megvásárolt könyvek darabszáma és a fizetett ár',
        'Ugyanazon a távon az átlagsebesség és a menetidő',
        'Állandó sebességgel az eltelt idő és a megtett út',
        'A kinyomtatott lapok száma és a felhasznált festék mennyisége',
      ],
      correctAnswer: 1,
      explanation: `Ha kétszer olyan gyorsan haladunk ugyanazon a távon, feleannyi idő alatt érünk célba — tehát a sebesség és a menetidő **fordítottan arányos**.`,
      questionTypeBadge: 'Típus felismerése',
    },
    {
      id: 'ars6-e-4',
      question: `**$3$ kertész $8$ óra** alatt tesz rendbe egy parkot. Hány óra alatt végez ugyanezzel a munkával **$6$ kertész**?`,
      options: ['2 óra', '3 óra', '4 óra', '16 óra'],
      correctAnswer: 2,
      explanation: `Kétszer annyi kertész feleannyi idő alatt végez: $8 : 2 = \\mathbf{4\\text{ óra}}$.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-e-5',
      question: `Egy autó állandó sebességgel **$2$ óra** alatt **$160\\text{ km}$-t** tesz meg. Hány kilométert tesz meg ugyanezzel a sebességgel **$5$ óra** alatt?`,
      options: ['320 km', '360 km', '380 km', '400 km'],
      correctAnswer: 3,
      explanation: `1 óra alatt $160 : 2 = 80\\text{ km}$-t tesz meg. Így $5$ óra alatt $5 \\cdot 80 = \\mathbf{400\\text{ km}}$-t halad.`,
      questionTypeBadge: 'Egyenes arányosság',
    },
    {
      id: 'ars6-e-6',
      question: `Egy medencét **$2$ egyforma csap $9$ óra** alatt tölt meg. Hány óra alatt tölti meg ugyanezt a medencét **$3$ ilyen csap**?`,
      options: ['4 óra', '6 óra', '12 óra', '13,5 óra'],
      correctAnswer: 1,
      explanation: `Teljes munka: $2 \\cdot 9 = 18$ csap-óra. $3$ csappal: $18 : 3 = \\mathbf{6\\text{ óra}}$.`,
      questionTypeBadge: 'Fordított arányosság',
      figure: (
        <InverseProportionBlocks
          title="Medence feltöltése: 18 csap-óra"
          case1Label="2 csap × 9 óra"
          rows1={2}
          cols1={9}
          case2Label="3 csap × ? óra"
          rows2={3}
          cols2={6}
          totalLabel="Állandó munka: 2 · 9 = 18 csap-óra"
          hideUnknown
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ars6-e-7',
      question: `Egy **$1$ méteres** kerítésdarab festéséhez **$150\\text{ ml}$** festék kell. Hány milliliter festék kell **$7\\text{ méter}$** ugyanilyen kerítéshez?`,
      options: ['1050 ml', '950 ml', '1150 ml', '1200 ml'],
      correctAnswer: 0,
      explanation: `Egyenes arányosság: $7 \\cdot 150 = \\mathbf{1050\\text{ ml}}$.`,
      questionTypeBadge: 'Egyenes arányosság',
    },
    {
      id: 'ars6-e-8',
      question: `Ha **$6$ lónak $10$ napra** elég a zab, hány napra elég ugyanennyi zab **$5$ lónak**?`,
      options: ['8 napra', '11 napra', '12 napra', '15 napra'],
      correctAnswer: 2,
      explanation: `Összes adag: $6 \\cdot 10 = 60$ ló-nap. $5$ lónak: $60 : 5 = \\mathbf{12\\text{ napra}}$ elég.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-e-9',
      question: `**$4$ csomag** nyomtatópapír **$7600\\text{ Ft}$-ba** kerül. Mennyibe kerül **$6$ csomag** ugyanilyen papír?`,
      options: ['10 400 Ft', '11 000 Ft', '11 400 Ft', '12 200 Ft'],
      correctAnswer: 2,
      explanation: `1 csomag ára: $7600 : 4 = 1900\\text{ Ft}$ (vagy $2$ csomag $= 3800\\text{ Ft}$). Így $6$ csomag $= 3 \\cdot 3800 = \\mathbf{11\\,400\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars6-e-10',
      question: `Melyik kapcsolat **NEM** arányos (sem egyenesen, sem fordítottan)?`,
      options: [
        'A munkások száma és a munka elvégzéséhez szükséges napok száma',
        'A megvásárolt burgonya tömege és a fizetett összeg',
        'Egy testvérpár két tagjának életkora',
        'Egy szivattyú üzemideje és a kiszivattyúzott víz mennyisége',
      ],
      correctAnswer: 2,
      explanation: `Két testvér életkorának **különbsége** állandó, nem a hányadosuk vagy a szorzatuk, így életkoruk **nem** arányos egymással.`,
      questionTypeBadge: 'Nem arányos csapda',
    },
  ],
  medium: [
    {
      id: 'ars6-m-1',
      question: `**$6$ munkás $14$ nap** alatt ás ki egy árkot. Hány nap alatt ássa ki ugyanezt az árkot **$7$ munkás**?`,
      options: ['10 nap', '11 nap', '12 nap', '16 nap'],
      correctAnswer: 2,
      explanation: `Teljes munka: $6 \\cdot 14 = 84$ munkanap. $7$ munkásnak: $84 : 7 = \\mathbf{12\\text{ nap}}$ kell.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-m-2',
      question: `Mennyi a hiányzó érték az alábbi **fordított arányossági** táblázatban?`,
      options: ['6 óra', '7 óra', '8 óra', '9 óra'],
      correctAnswer: 2,
      explanation: `Fordított arányosságnál a szorzat állandó: $4 \\cdot 12 = 48$ (és $3 \\cdot 16 = 48$). Így $6 \\cdot ? = 48 \\implies ? = 48 : 6 = \\mathbf{8\\text{ óra}}$.`,
      questionTypeBadge: 'Arányossági táblázat',
      figure: (
        <ProportionTableCard
          title="Tetőfedők száma és a munkaidő"
          row1Header="Munkás (fő)"
          row2Header="Idő (óra)"
          badgeText="Fordított arány"
          badgeTone="purple"
          cols={[
            { top: '3', bottom: '16' },
            { top: '4', bottom: '12' },
            { top: '6', bottom: '?' },
            { top: '8', bottom: '6' },
          ]}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'ars6-m-3',
      question: `Egy kerékpáros **$15\\text{ km/h}$** átlagsebességgel **$4$ óra** alatt ér el a nagymamájához. Hány óra alatt tenné meg ugyanezt az utat **$20\\text{ km/h}$** átlagsebességgel?`,
      options: ['2,5 óra', '3 óra', '3,5 óra', '5 óra'],
      correctAnswer: 1,
      explanation: `Az út hossza állandó: $15 \\cdot 4 = 60\\text{ km}$. $20\\text{ km/h}$ sebességgel az idő: $60 : 20 = \\mathbf{3\\text{ óra}}$.`,
      questionTypeBadge: 'Sebesség és idő',
    },
    {
      id: 'ars6-m-4',
      question: `Egy fénymásoló **$8$ perc** alatt **$280$ oldalt** nyomtat ki. Hány oldalt nyomtat ki **$15$ perc** alatt?`,
      options: ['490 oldalt', '515 oldalt', '560 oldalt', '525 oldalt'],
      correctAnswer: 3,
      explanation: `1 perc alatt $280 : 8 = 35$ oldal készül. Így $15$ perc alatt: $15 \\cdot 35 = 350 + 175 = \\mathbf{525\\text{ oldal}}$.`,
      questionTypeBadge: 'Egységre következtetés',
    },
    {
      id: 'ars6-m-5',
      question: `**$5$ egyforma törülköző** egyszerre kiterítve a napon **$3$ óra** alatt szárad meg. Hány óra alatt szárad meg **$10$ ugyanolyan** törülköző egyszerre kiterítve?`,
      options: ['1,5 óra', '3 óra', '5 óra', '6 óra'],
      correctAnswer: 1,
      explanation: `Klasszikus logikai csapda! A nap egyszerre szárítja mind a $10$ törülközőt, így ugyanúgy **$3$ óra** alatt száradnak meg (nem arányos feladat!).`,
      questionTypeBadge: 'Logikai csapda',
    },
    {
      id: 'ars6-m-6',
      question: `Egy túrázó **$1800\\text{ Ft}$** belépőjegy megvásárlása után minden bérelt kerékpáros óráért **$900\\text{ Ft}$-ot** fizet. Mennyibe kerül **$5$ óra** kerékpárbérlés, és arányos-e az ár az idővel?`,
      options: [
        '6300 Ft, és NEM arányos',
        '4500 Ft, és egyenesen arányos',
        '6300 Ft, és egyenesen arányos',
        '5400 Ft, és NEM arányos',
      ],
      correctAnswer: 0,
      explanation: `Teljes ár: $1800 + 5 \\cdot 900 = 1800 + 4500 = \\mathbf{6300\\text{ Ft}}$. A fix $1800\\text{ Ft}$-os belépő miatt a fizetett összeg **NEM** arányos az órák számával.`,
      questionTypeBadge: 'Fix alapdíjas csapda',
    },
    {
      id: 'ars6-m-7',
      question: `Egy állatkertben **$12$ pingvinnek $10$ napra** elegendő hala van. Hány napra elég ugyanez a halkészlet **$15$ pingvinnek**?`,
      options: ['6 napra', '7 napra', '8 napra', '12,5 napra'],
      correctAnswer: 2,
      explanation: `Teljes adag: $12 \\cdot 10 = 120$ pingvin-nap. $15$ pingvinnek: $120 : 15 = \\mathbf{8\\text{ napra}}$ elég.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-m-8',
      question: `Melyik táblázat ír le **fordított arányosságot**?`,
      options: [
        'x: 2, 4, 6 | y: 12, 24, 36',
        'x: 2, 4, 6 | y: 18, 9, 6',
        'x: 2, 4, 6 | y: 14, 12, 10',
        'x: 2, 4, 6 | y: 5, 9, 13',
      ],
      correctAnswer: 1,
      explanation: `Fordított arányosságnál minden oszlopban állandó a szorzat: $2 \\cdot 18 = 36$, $4 \\cdot 9 = 36$, $6 \\cdot 6 = 36$.`,
      questionTypeBadge: 'Táblázat felismerése',
    },
    {
      id: 'ars6-m-9',
      question: `**$15$ méter** kábel ára **$4800\\text{ Ft}$**. Mennyibe kerül **$25$ méter** ugyanilyen kábel?`,
      options: ['8000 Ft', '7200 Ft', '7600 Ft', '8400 Ft'],
      correctAnswer: 0,
      explanation: `15 és 25 közös osztója az $5$: $5\\text{ m}$ ára $4800 : 3 = 1600\\text{ Ft}$. Így $25\\text{ m}$ ($5 \\cdot 5\\text{ m}$) ára: $5 \\cdot 1600 = \\mathbf{8000\\text{ Ft}}$.`,
      questionTypeBadge: 'Közös osztóra ugrás',
    },
    {
      id: 'ars6-m-10',
      question: `Egy raktárból **$4$ teherautó** egyenként **$6$ fordulóval** szállítja el a téglát. Hány fordulót kell tennie minden teherautónak, ha **$3$ ugyanolyan** teherautó szállítja el ugyanazt a mennyiséget?`,
      options: ['4 fordulót', '7 fordulót', '8 fordulót', '9 fordulót'],
      correctAnswer: 2,
      explanation: `Összesen $4 \\cdot 6 = 24$ teherautó-fordulóra van szükség. $3$ teherautónak fejenként $24 : 3 = \\mathbf{8}$ fordulót kell tennie.`,
      questionTypeBadge: 'Fordított arányosság',
    },
  ],
  hard: [
    {
      id: 'ars6-h-1',
      question: `**$6$ szivattyú $8$ óra** alatt ürít ki egy víztározót. Hány darab **további** szivattyút kell még bekapcsolni a meglévő $6$ mellé, hogy a tározó már **$3$ óra** alatt kiürüljön?`,
      options: ['10 szivattyút', '12 szivattyút', '16 szivattyút', '8 szivattyút'],
      correctAnswer: 0,
      explanation: `Teljes munka: $6 \\cdot 8 = 48$ szivattyú-óra. A $3$ órás ürítéshez összesen $48 : 3 = 16$ szivattyú kell. Mivel $6$ már működik, még $16 - 6 = \\mathbf{10}$ **további** szivattyút kell bekapcsolni!`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-h-2',
      question: `Egy autó **$45\\text{ perc}$** alatt **$60\\text{ km}$-t** tesz meg egyenletes sebességgel. Hány kilométert tesz meg **$2\\text{ óra } 15\\text{ perc}$** alatt?`,
      options: ['150 km', '160 km', '180 km', '200 km'],
      correctAnswer: 2,
      explanation: `$2\\text{ óra } 15\\text{ perc} = 135\\text{ perc}$. Mivel $135 : 45 = 3$, háromszor annyi idő alatt háromszor annyi utat tesz meg: $3 \\cdot 60 = \\mathbf{180\\text{ km}}$.`,
      questionTypeBadge: 'Mértékegység és arányosság',
    },
    {
      id: 'ars6-h-3',
      question: `Egy lovardában **$10$ lónak $18$ napra** elegendő szénája van. Ha **$4$ nappal később** eladnak **$3$ lovat**, hány napig elég a **maradék** széna a megmaradt lovaknak?`,
      options: ['14 napig', '18 napig', '22 napig', '20 napig'],
      correctAnswer: 3,
      explanation: `Teljes készlet: $10 \\cdot 18 = 180$ ló-nap. $4$ nap alatt a $10$ ló megeszik $10 \\cdot 4 = 40$ ló-napot, így marad $180 - 40 = 140$ ló-nap. A $10 - 3 = 7$ lónak ez $140 : 7 = \\mathbf{20\\text{ napig}}$ elég.`,
      questionTypeBadge: 'Többlépcsős fordított arány',
    },
    {
      id: 'ars6-h-4',
      question: `Egy táblázat két sora: A sor ($4$; $6$; $?$), B sor ($1800$; $2700$; $4050$). Milyen típusú arányosság ez, és mi a $?$ helyén álló szám?`,
      options: [
        'Egyenes arányosság, ? = 8',
        'Egyenes arányosság, ? = 9',
        'Fordított arányosság, ? = 9',
        'Fordított arányosság, ? = 10',
      ],
      correctAnswer: 1,
      explanation: `A két sor együtt nő ($1800 : 4 = 450$, $2700 : 6 = 450$), tehát **egyenes arányosság**! Így $? = 4050 : 450 = \\mathbf{9}$.`,
      questionTypeBadge: 'Táblázat elemzése',
      figure: (
        <ProportionTableCard
          title="Ismeretlen típusú táblázat"
          row1Header="Mennyiség (db)"
          row2Header="Érték (Ft)"
          badgeText="Milyen arány?"
          badgeTone="amber"
          cols={[
            { top: '4', bottom: '1800' },
            { top: '6', bottom: '2700' },
            { top: '?', bottom: '4050' },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ars6-h-5',
      question: `**$3$ péksüteményes gép $4$ óra** alatt **$960$ kiflit** süt. Hány kiflit süt **$5$ ugyanolyan gép $3$ óra** alatt?`,
      options: ['1000 kiflit', '1200 kiflit', '1440 kiflit', '1600 kiflit'],
      correctAnswer: 1,
      explanation: `1 gép $4$ óra alatt $960 : 3 = 320$ kiflit süt, tehát $1$ gép $1$ óra alatt $320 : 4 = 80$ kiflit süt. Így $5$ gép $3$ óra alatt: $5 \\cdot 3 \\cdot 80 = 15 \\cdot 80 = \\mathbf{1200}$ kiflit süt.`,
      questionTypeBadge: 'Összetett következtetés',
    },
    {
      id: 'ars6-h-6',
      question: `Egy diák **$24\\text{ km/h}$** sebességgel biciklizve **$50\\text{ perc}$** alatt ér be a szomszéd városba. Hány perc alatt érne oda, ha csak **$20\\text{ km/h}$** sebességgel haladna?`,
      options: ['40 perc', '55 perc', '72 perc', '60 perc'],
      correctAnswer: 3,
      explanation: `Fordított arányosság: a sebesség és az idő szorzata állandó! $24 \\cdot 50 = 1200$. Így $20 \\cdot t = 1200 \\implies t = 1200 : 20 = \\mathbf{60\\text{ perc}}$.`,
      questionTypeBadge: 'Sebesség és idő',
    },
    {
      id: 'ars6-h-7',
      question: `**$8$ munkás** egy munkát **$15$ nap** alatt végez el. Hány nap alatt készül el a munka, ha az első naptól kezdve **$2$ munkással több** dolgozik?`,
      options: ['10 nap alatt', '12 nap alatt', '13 nap alatt', '18,75 nap alatt'],
      correctAnswer: 1,
      explanation: `Teljes munka: $8 \\cdot 15 = 120$ munkanap. $8 + 2 = 10$ munkással: $120 : 10 = \\mathbf{12\\text{ nap}}$ alatt készül el.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'ars6-h-8',
      question: `Egy festő **$12\\text{ m}^2$** falat **$40\\text{ perc}$** alatt fest le. Hány perc alatt fest le ugyanezzel a tempóval **$45\\text{ m}^2$** falat?`,
      options: ['150 perc', '120 perc', '135 perc', '160 perc'],
      correctAnswer: 0,
      explanation: `Osszuk el $3$-mal: $4\\text{ m}^2$-t nem egész, de $12 : 4 = 3\\text{ m}^2$ falat $40 : 4 = 10\\text{ perc}$ alatt fest le! Mivel $45 = 15 \\cdot 3$, a szükséges idő $15 \\cdot 10 = \\mathbf{150\\text{ perc}}$.`,
      questionTypeBadge: 'Közös osztóra ugrás',
    },
    {
      id: 'ars6-h-9',
      question: `Egy szimfóniát **$6$ hegedűs $18$ perc** alatt játszik el. Hány perc alatt játssza el ugyanazt a darabot **$9$ hegedűs** egyszerre?`,
      options: ['12 perc', '18 perc', '24 perc', '27 perc'],
      correctAnswer: 1,
      explanation: `A zenedarab időtartama nem függ a zenészek számától — $9$ hegedűs is ugyanúgy **$18$ perc** alatt játssza el!`,
      questionTypeBadge: 'Logikai csapda',
    },
    {
      id: 'ars6-h-10',
      question: `**$16$ táborozó** számára **$12$ napra** elég az ivóvízkészlet. Ha érkezik még **$8$ új táborozó**, hány nappal **kevesebb** ideig tart ki ugyanaz a készlet?`,
      options: ['4 nappal', '6 nappal', '8 nappal', '10 nappal'],
      correctAnswer: 0,
      explanation: `Összes adag: $16 \\cdot 12 = 192$ fő-nap. Új létszám: $16 + 8 = 24$ fő. Nekik $192 : 24 = 8$ napig elég. Vigyázz a kérdésre: hány nappal **kevesebb** ideig? $12 - 8 = \\mathbf{4\\text{ nappal}}$!`,
      questionTypeBadge: 'Fordított arányosság',
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenes vs. fordított arányosság',
      items: [
        'Egyenes: ahányszor több az egyik, annyiszor TÖBB a másik (nyilak azonosak: · k és · k).',
        'Fordított: ahányszor több az egyik, annyiad RÉSZÉRE csökken a másik (nyilak ellentétesek: · k és : k).',
      ],
    },
    {
      title: 'Egységre következtetés mindkét típusnál',
      items: [
        'Egyenesnél: 1 egység értéke = összérték : darabszám, majd · keresett szám.',
        'Fordítottnál: teljes munka (1 fő ideje) = munkás · nap, majd : új létszám.',
      ],
    },
    {
      title: 'Felvételi csapdák figyelőlistája',
      items: [
        'Fix alapdíj + óradíj → NEM arányos (0-hoz nem 0 tartozik!).',
        '„Hány további munkás kell még?” → vond ki a meglévőket a végén!',
        '„Hány nappal kevesebb?” → a régi és az új napok különbségét kérdezi!',
        'Szimfónia, törülköző száradása → a létszámtól független, állandó idő!',
      ],
    },
  ],
};
