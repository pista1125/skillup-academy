import type { PracticeQuizSet } from '../../../../types';
import { AgeTimelineShift, CoinExchangeDiagram, ShoppingComparisonCard } from '../figures';

/**
 * 4.6 Szöveges feladatok következtetéssel – gyakorló kvíz a 8. osztályosoknak (9. évfolyamra, '9-osztaly').
 * Összehasonlító táblázat, kiküszöbölés felszorzással, csere-módszer, többszereplős életkor-eltolódás és stratégiai választás.
 */
export const kovetkeztetesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kov8-e-1',
      question: `**$2$ füzet** és **$3$ toll** együtt **$1790\\text{ Ft}$**. **$2$ ugyanilyen füzet** és **$5$ ugyanilyen toll** együtt **$2450\\text{ Ft}$**. Mennyibe kerül **$1$ toll**?`,
      options: ['280 Ft', '310 Ft', '330 Ft', '360 Ft'],
      correctAnswer: 2,
      explanation: `Mindkét vásárlásban $2$ füzet van, így a különbség pontosan $5 - 3 = 2$ toll ára: $2450 - 1790 = 660\\text{ Ft}$. Tehát $1$ toll $660 : 2 = \\mathbf{330\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlító táblázat',
    },
    {
      id: 'kov8-e-2',
      question: `Egy **$3$ fős** család életkorának összege ma **$87$ év**. Mennyi volt a három családtag életkorának összege **$6$ évvel ezelőtt**?`,
      options: ['63 év', '69 év', '75 év', '81 év'],
      correctAnswer: 1,
      explanation: `$6$ évvel ezelőtt mind a $3$ ember $6$ évvel fiatalabb volt, ezért az összegük $3 \\cdot 6 = 18$ évvel volt kevesebb: $87 - 18 = \\mathbf{69}$ év.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov8-e-3',
      question: `Ha **$7$ ugyanolyan belépőjegy** ára **$9450\\text{ Ft}$**, mennyibe kerül **$5$ ilyen belépőjegy**?`,
      options: ['6250 Ft', '6500 Ft', '6750 Ft', '7150 Ft'],
      correctAnswer: 2,
      explanation: `$1$ jegy ára $9450 : 7 = 1350\\text{ Ft}$, így $5$ jegy ára $5 \\cdot 1350 = \\mathbf{6750\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységnyi mennyiség',
    },
    {
      id: 'kov8-e-4',
      question: `Egy borítékban **$16$ darab** bankjegy van: csak $1000\\text{ Ft}$-osok és $2000\\text{ Ft}$-osok, összesen **$23\\,000\\text{ Ft}$** értékben. Hány darab **$2000\\text{ Ft}$-os** van a borítékban?`,
      options: ['6 darab', '7 darab', '8 darab', '9 darab'],
      correctAnswer: 1,
      explanation: `Ha mind a $16$ bankjegy $1000\\text{ Ft}$-os lenne, az $16\\,000\\text{ Ft}$ volna. A hiány $23\\,000 - 16\\,000 = 7000\\text{ Ft}$. Egy $1000$-es cseréje $2000$-esre $+1000\\text{ Ft}$-ot jelent, így $7000 : 1000 = \\mathbf{7}$ darab $2000\\text{ Ft}$-os van ($7 \\cdot 2000 + 9 \\cdot 1000 = 23\\,000\\text{ Ft}$).`,
      questionTypeBadge: 'Csere-módszer',
    },
    {
      id: 'kov8-e-5',
      question: `Anya **$27$ évvel idősebb** a lányánál. Hány éves lesz a lánya akkor, amikor Anya pontosan **$4$-szer annyi idős** lesz, mint ő?`,
      options: ['7 éves', '8 éves', '9 éves', '12 éves'],
      correctAnswer: 2,
      explanation: `A korkülönbség mindig $27$ év. Amikor Anya $4$ rész, a lánya $1$ rész idős, a különbségük $4 - 1 = 3$ rész, így $1$ rész $= 27 : 3 = \\mathbf{9}$ év (ekkor Anya $36$ éves).`,
      questionTypeBadge: 'Állandó korkülönbség',
    },
    {
      id: 'kov8-e-6',
      question: `**$4$ szendvics** és **$1$ kávé** együtt **$3150\\text{ Ft}$**. Egy szendvics **$150\\text{ Ft}$-tal olcsóbb** a kávénál. Mennyibe kerül **$1$ kávé**?`,
      options: ['600 Ft', '700 Ft', '750 Ft', '800 Ft'],
      correctAnswer: 2,
      explanation: `A kávé $150\\text{ Ft}$-tal drágább a szendvicsnél. Ha kávé helyett is szendvicset vettünk volna, $5$ szendvics ára $3150 - 150 = 3000\\text{ Ft}$ lenne → $1$ szendvics $600\\text{ Ft}$, a kávé pedig $600 + 150 = \\mathbf{750\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
    {
      id: 'kov8-e-7',
      question: `Melyik feladat oldható meg a leggyorsabban egy **egyszerű kivonásos következtetéssel** (egyenlet felírása nélkül)?`,
      options: [
        'Egy szám harmadának és a maradék negyedének különbsége 15.',
        '2 füzet és 3 toll ára 1350 Ft; 2 füzet és 5 toll ára 1850 Ft — mennyi 1 toll?',
        'Három egymást követő páratlan szám összege 117.',
        'Egy kétjegyű szám jegyeit felcserélve 27-tel nagyobb számot kapunk.',
      ],
      correctAnswer: 1,
      explanation: `A $2$ füzet és $3$ toll vs. $2$ füzet és $5$ toll feladatban a $2$ füzet azonnal kiesik egyetlen kivonással ($500 : 2 = 250\\text{ Ft}$). A többinél tisztább az egyenlet (4.7).`,
      questionTypeBadge: 'Stratégiai döntés',
    },
    {
      id: 'kov8-e-8',
      question: `Egy színházba **$12$ darab** $1500\\text{ Ft}$-os és néhány $2500\\text{ Ft}$-os jegyet vettek összesen **$38\\,000\\text{ Ft}$-ért**. Hány darab **$2500\\text{ Ft}$-os** jegyet vettek?`,
      options: ['6 darabot', '8 darabot', '10 darabot', '12 darabot'],
      correctAnswer: 1,
      explanation: `A $12$ olcsóbb jegy ára $12 \\cdot 1500 = 18\\,000\\text{ Ft}$. A többi jegyre $38\\,000 - 18\\,000 = 20\\,000\\text{ Ft}$ jutott, ami $20\\,000 : 2500 = \\mathbf{8}$ darab $2500\\text{ Ft}$-os jegy.`,
      questionTypeBadge: 'Vásárlás és következtetés',
    },
    {
      id: 'kov8-e-9',
      question: `Három barát életkorának összege **$4$ évvel ezelőtt** **$39$ év** volt. Mennyi lesz az életkoruk összege **$2$ év múlva**?`,
      options: ['45 év', '51 év', '57 év', '63 év'],
      correctAnswer: 2,
      explanation: `A $4$ évvel ezelőtti állapottól a $2$ év múlva esedékesig összesen $4 + 2 = 6$ év telik el. Mind a $3$ barát $6$ évet öregszik, így az összeg $39 + 3 \\cdot 6 = 39 + 18 = \\mathbf{57}$ év lesz.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov8-e-10',
      question: `Egy mesebeli váltóban $1\\text{ arany} = 3\\text{ ezüst}$ és $1\\text{ ezüst} = 8\\text{ réz}$. Hány **réz** érmét ér **$4$ arany és $5$ ezüst**?`,
      options: ['112 réz', '128 réz', '136 réz', '144 réz'],
      correctAnswer: 2,
      explanation: `$1\\text{ arany} = 3 \\cdot 8 = 24\\text{ réz}$. Így $4 \\cdot 24 + 5 \\cdot 8 = 96 + 40 = \\mathbf{136\\text{ réz}}$.`,
      questionTypeBadge: 'Pénzváltás',
    },
  ],
  medium: [
    {
      id: 'kov8-m-1',
      question: `**$2$ kávé** és **$3$ sütemény** ára **$3110\\text{ Ft}$**. **$4$ kávé** és **$5$ sütemény** ára **$5570\\text{ Ft}$**. Mennyibe kerül **$1$ sütemény**?`,
      options: ['580 Ft', '620 Ft', '650 Ft', '680 Ft'],
      correctAnswer: 2,
      explanation: `Duplázzuk meg az első vásárlást: $4$ kávé és $6$ sütemény ára $2 \\cdot 3110 = 6220\\text{ Ft}$. Vonjuk ki ebből a második vásárlást ($4$ kávé és $5$ sütemény $= 5570\\text{ Ft}$): pontosan $1$ sütemény ára marad: $6220 - 5570 = \\mathbf{650\\text{ Ft}}$.`,
      questionTypeBadge: 'Felszorzásos kiküszöbölés',
      figure: (
        <ShoppingComparisonCard
          row1Label="1. blokk:"
          row1Items={[{ label: '2 kávé' }, { label: '3 süti' }]}
          row1Total="3110 Ft"
          row2Label="2. blokk:"
          row2Items={[{ label: '4 kávé', highlight: true }, { label: '5 süti' }]}
          row2Total="5570 Ft"
          diffSummary="Tipp: duplázd az 1. blokkot (4 kávé)!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov8-m-2',
      question: `Egy **$4$ fős** családban **$5$ évvel ezelőtt** az életkorok összege **$88$ év** volt. **Hány év múlva** (mostantól számítva) lesz az életkoruk összege **$132$ év**?`,
      options: ['4 év múlva', '6 év múlva', '8 év múlva', '11 év múlva'],
      correctAnswer: 1,
      explanation: `Most ($5$ évvel később) az összegük $88 + 4 \\cdot 5 = 108$ év. A $132$ évhez még $132 - 108 = 24$ év növekedés kell, ami $4$ főnél $24 : 4 = \\mathbf{6}$ év múlva következik be.`,
      questionTypeBadge: 'Többszereplős életkor',
    },
    {
      id: 'kov8-m-3',
      question: `Egy mozipénztárban összesen **$30$ jegyet** adtak el **$63\\,600\\text{ Ft}$-ért**. Csak $1800\\text{ Ft}$-os diákjegyek és $2600\\text{ Ft}$-os felnőttjegyek keltek el. Hány **diákjegyet** adtak el?`,
      options: ['12 diákjegyet', '15 diákjegyet', '18 diákjegyet', '20 diákjegyet'],
      correctAnswer: 2,
      explanation: `Ha mind a $30$ jegy diákjegy ($1800\\text{ Ft}$) lett volna, a bevétel $30 \\cdot 1800 = 54\\,000\\text{ Ft}$ volna. A többlet $63\\,600 - 54\\,000 = 9600\\text{ Ft}$. Egy diákjegy felnőttre cserélése $+800\\text{ Ft}$-ot jelent, tehát $9600 : 800 = 12$ felnőttjegy és $30 - 12 = \\mathbf{18}$ diákjegy kelt el.`,
      questionTypeBadge: 'Csere-módszer',
      figure: (
        <CoinExchangeDiagram
          rateLabel="30 jegy (1800 / 2600 Ft) = 63 600 Ft"
          leftTitle="Ha mind diákjegy"
          leftValue="54 000 Ft"
          rightTitle="Valódi bevétel"
          rightValue="63 600 Ft"
          stepNote="1 csere: +800 Ft | Hány diákjegy kelt el?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov8-m-4',
      question: `Apa ma **$42$ éves**, két gyermeke **$10$ és $8$ éves**. **Hány év múlva** lesz Apa életkora egyenlő a két gyermeke életkorának összegével?`,
      options: ['12 év múlva', '18 év múlva', '24 év múlva', '26 év múlva'],
      correctAnswer: 2,
      explanation: `Ma a két gyermek életkorának összege $10 + 8 = 18$ év, a különbség tehát $42 - 18 = 24$ év. Mivel évente a két gyermek összege $2$-vel, Apa pedig $1$-gyel nő, évente $1$ évvel csökken a különbség → **$24$ év múlva** ($66 = 34 + 32$).`,
      questionTypeBadge: 'Életkorok eltolása',
      figure: (
        <AgeTimelineShift
          olderName="Apa"
          youngerName="2 gyerek együtt"
          nowOlder="42 év"
          nowYounger="18 év"
          shiftLabel="+? év"
          thenOlder="ugyanannyi!"
          thenYounger="ugyanannyi!"
          diffLabel="Δ most: 24"
          footer="Évente az apa +1, a két gyerek együtt +2 évet nő!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov8-m-5',
      question: `**$3\\text{ kg}$ alma** és **$4\\text{ kg}$ narancs** együtt **$1920\\text{ Ft}$**. **$6\\text{ kg}$ alma** és **$5\\text{ kg}$ narancs** együtt **$2940\\text{ Ft}$**. Mennyibe kerül **$1\\text{ kg}$ alma**?`,
      options: ['220 Ft', '240 Ft', '260 Ft', '300 Ft'],
      correctAnswer: 1,
      explanation: `Duplázzuk meg az első adatot: $6\\text{ kg}$ alma $+ 8\\text{ kg}$ narancs $= 3840\\text{ Ft}$. A másodiktól eltérés $3\\text{ kg}$ narancs: $3840 - 2940 = 900\\text{ Ft} \\implies 1\\text{ kg}$ narancs $= 300\\text{ Ft}$. Így $3\\text{ kg}$ alma $= 1920 - 4 \\cdot 300 = 720\\text{ Ft} \\implies 1\\text{ kg}$ alma $= \\mathbf{240\\text{ Ft}}$.`,
      questionTypeBadge: 'Felszorzásos kiküszöbölés',
    },
    {
      id: 'kov8-m-6',
      question: `**$3$ doboz kréta** és **$2$ szivacs** együtt **$2900\\text{ Ft}$**, míg **$5$ doboz kréta** és **$4$ szivacs** együtt **$5100\\text{ Ft}$**. Mennyibe kerül együtt **$1$ doboz kréta és $1$ szivacs**?`,
      options: ['950 Ft', '1050 Ft', '1100 Ft', '1200 Ft'],
      correctAnswer: 2,
      explanation: `Duplázzuk meg az elsőt: $6$ kréta $+ 4$ szivacs $= 5800\\text{ Ft}$. Vonjuk ki a másodikat ($5$ kréta $+ 4$ szivacs $= 5100\\text{ Ft}$): $1$ kréta $= 700\\text{ Ft}$. Ebből $2$ szivacs $= 2900 - 3 \\cdot 700 = 800\\text{ Ft} \\implies 1$ szivacs $= 400\\text{ Ft}$. Együtt: $700 + 400 = \\mathbf{1100\\text{ Ft}}$.`,
      questionTypeBadge: 'Felszorzásos kiküszöbölés',
    },
    {
      id: 'kov8-m-7',
      question: `Két testvér közül az idősebb **$8$ évvel idősebb** a fiatalabbnál. **$5$ évvel ezelőtt** az idősebb életkora pontosan **$3$-szorosa** volt a fiatalabbénak. Hány éves **most** az idősebb testvér?`,
      options: ['12 éves', '14 éves', '17 éves', '19 éves'],
      correctAnswer: 2,
      explanation: `A korkülönbség mindig $8$ év. $5$ évvel ezelőtt az idősebb $3$ rész, a fiatalabb $1$ rész idős volt, tehát a $8$ év pontosan $3 - 1 = 2$ résznek felelt meg ($1$ rész $= 4$ év). Így $5$ éve az idősebb $3 \\cdot 4 = 12$ éves volt, most tehát $12 + 5 = \\mathbf{17}$ éves.`,
      questionTypeBadge: 'Állandó korkülönbség',
    },
    {
      id: 'kov8-m-8',
      question: `Egy versenyen **$25$ feladat** volt. Helyes válaszért **$+4$ pont**, hibásért **$-1$ pont**, üresen hagyottért **$0$ pont** jár. Zsófi **$2$ feladatot üresen hagyott**, és összesen **$67$ pontot** szerzett. Hány feladatra adott **helyes** választ?`,
      options: ['16 feladatra', '17 feladatra', '18 feladatra', '19 feladatra'],
      correctAnswer: 2,
      explanation: `Zsófi $25 - 2 = 23$ feladatra válaszolt. Ha mind a $23$ helyes lett volna, $23 \\cdot 4 = 92$ pontja volna. A különbség $92 - 67 = 25$ pont. Egy jó helyett egy hibás válasz $4 - (-1) = 5$ ponttal ad kevesebbet, így $25 : 5 = 5$ hibás és $23 - 5 = \\mathbf{18}$ helyes válasza volt ($18 \\cdot 4 - 5 = 67$).`,
      questionTypeBadge: 'Csere-módszer',
    },
    {
      id: 'kov8-m-9',
      question: `Egy túracsoport **$6$ főre** **$4$ napra** elegendő élelmet csomagolt (mindenki egyforma napi adagot eszik). Ha a túrát **$2$ naposra** rövidítik, legfeljebb **hány főnek** elég ugyanez az élelem a $2$ nap alatt?`,
      options: ['8 főnek', '10 főnek', '12 főnek', '14 főnek'],
      correctAnswer: 2,
      explanation: `Összesen $6 \\cdot 4 = 24$ napi adag (fő-nap) élelmük van. $2$ nap alatt ebből $24 : 2 = \\mathbf{12}$ fő lakhat jól.`,
      questionTypeBadge: 'Egységnyi mennyiség',
    },
    {
      id: 'kov8-m-10',
      question: `Egy könyv és egy füzet ára együtt **$2350\\text{ Ft}$**. Ha a könyv helyett még egy füzetet vennénk, a két füzet együtt csak **$900\\text{ Ft}$-ba** kerülne. **Mennyivel drágább** a könyv a füzetnél?`,
      options: ['1250 Ft-tal', '1450 Ft-tal', '1550 Ft-tal', '1900 Ft-tal'],
      correctAnswer: 1,
      explanation: `A két összeg különbsége ($2350 - 900 = \\mathbf{1450\\text{ Ft}}$) pontosan annak felel meg, amennyivel a könyv drágább a füzetnél! (Ellenőrzés: $1$ füzet $= 450\\text{ Ft}$, $1$ könyv $= 1900\\text{ Ft}$, és $1900 - 450 = 1450\\text{ Ft}$.)`,
      questionTypeBadge: 'Összehasonlító táblázat',
    },
  ],
  hard: [
    {
      id: 'kov8-h-1',
      question: `**$3\\text{ kg}$ narancs** és **$2\\text{ kg}$ banán** ára **$3540\\text{ Ft}$**. **$2\\text{ kg}$ narancs** és **$5\\text{ kg}$ banán** ára **$5110\\text{ Ft}$**. Mennyibe kerül **$1\\text{ kg}$ banán**?`,
      options: ['680 Ft', '720 Ft', '750 Ft', '780 Ft'],
      correctAnswer: 2,
      explanation: `Hozzuk azonos mennyiségre a narancsot ($6\\text{ kg}$-ra)! Az első vásárlás duplája: $6\\text{ kg}$ narancs $+ 4\\text{ kg}$ banán $= 7080\\text{ Ft}$. A második háromszorosa: $6\\text{ kg}$ narancs $+ 15\\text{ kg}$ banán $= 15\\,330\\text{ Ft}$. A különbség $15 - 4 = 11\\text{ kg}$ banán: $15\\,330 - 7080 = 8250\\text{ Ft} \\implies 1\\text{ kg}$ banán $= 8250 : 11 = \\mathbf{750\\text{ Ft}}$.`,
      questionTypeBadge: 'Felszorzásos kiküszöbölés',
    },
    {
      id: 'kov8-h-2',
      question: `Három testvér közül Peti **$3$ évvel fiatalabb** Hannánál, Hanna pedig **$5$ évvel fiatalabb** Marcinál. **$3$ évvel ezelőtt** hármójuk életkorának összege **$35$ év** volt. Hány éves **most** Marci?`,
      options: ['16 éves', '18 éves', '19 éves', '21 éves'],
      correctAnswer: 2,
      explanation: `Most az összegük $35 + 3 \\cdot 3 = 44$ év. Peti életkora a legkisebb: Hanna nála $3$-mal, Marci pedig $3 + 5 = 8$-cal idősebb. Ha mindhárman Peti korúak lennének, $44 - (3 + 8) = 33$ év lenne az összegük → Peti $33 : 3 = 11$ éves, Marci tehát $11 + 8 = \\mathbf{19}$ éves ($11 + 14 + 19 = 44$).`,
      questionTypeBadge: 'Többszereplős életkor',
    },
    {
      id: 'kov8-h-3',
      question: `Egy dobozban $100\\text{ Ft}$-os, $200\\text{ Ft}$-os és $500\\text{ Ft}$-os pénzek vannak: összesen **$25$ darab**, **$6600\\text{ Ft}$** értékben. Az $500\\text{ Ft}$-osokból pontosan **$3$-szor annyi** van, mint a $100\\text{ Ft}$-osokból. Hány darab **$200\\text{ Ft}$-os** van a dobozban?`,
      options: ['13 darab', '15 darab', '17 darab', '19 darab'],
      correctAnswer: 2,
      explanation: `Egy $100\\text{ Ft}$-os és a hozzá tartozó három $500\\text{ Ft}$-os együtt $4$ darab pénzt ad ki, amelyek összértéke $100 + 3 \\cdot 500 = 1600\\text{ Ft}$ — vagyis darabonként $400\\text{ Ft}$ az átlaguk! Ha mind a $25$ darab $200\\text{ Ft}$-os volna, az $5000\\text{ Ft}$ lenne. A $6600 - 5000 = 1600\\text{ Ft}$ többletet egy $4$-es csoport hozza (mert $4$ db $200$-as $800\\text{ Ft}$, a csere $+800\\text{ Ft}$-ot ad) → $1600 : 800 = 2$ csoport, azaz $2 \\cdot 4 = 8$ db nem $200$-as van ($2$ db $100$-as, $6$ db $500$-as), így $25 - 8 = \\mathbf{17}$ darab $200\\text{ Ft}$-os van!`,
      questionTypeBadge: 'Csoportos csere-módszer',
    },
    {
      id: 'kov8-h-4',
      question: `Az első vásárláskor **$2\\text{ kg}$ körte**, **$1\\text{ kg}$ szilva** és **$3\\text{ kg}$ alma** **$3900\\text{ Ft}$** volt. A második vásárláskor **$4\\text{ kg}$ körte**, **$2\\text{ kg}$ szilva** és **$1\\text{ kg}$ alma** **$5300\\text{ Ft}$** volt. Mennyibe kerül **$1\\text{ kg}$ alma**?`,
      options: ['400 Ft', '450 Ft', '500 Ft', '550 Ft'],
      correctAnswer: 2,
      explanation: `Duplázzuk meg az első vásárlást: $4\\text{ kg}$ körte $+ 2\\text{ kg}$ szilva $+ 6\\text{ kg}$ alma $= 7800\\text{ Ft}$. Figyeld meg, hogy a körte ($4\\text{ kg}$) és a szilva ($2\\text{ kg}$) is megegyezik a második vásárlással! Így a különbség pontosan $6 - 1 = 5\\text{ kg}$ alma: $7800 - 5300 = 2500\\text{ Ft} \\implies 1\\text{ kg}$ alma $= 2500 : 5 = \\mathbf{500\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlító táblázat',
    },
    {
      id: 'kov8-h-5',
      question: `Az első turistacsoport **$3$ felnőtt-, $4$ diák- és $2$ nyugdíjasjegyért** **$14\\,900\\text{ Ft}$-ot** fizetett. A második csoport **$6$ felnőtt-, $8$ diák- és $5$ nyugdíjasjegyért** **$31\\,000\\text{ Ft}$-ot** fizetett. Mennyibe kerül **$1$ nyugdíjasjegy**?`,
      options: ['1000 Ft', '1100 Ft', '1200 Ft', '1400 Ft'],
      correctAnswer: 2,
      explanation: `Duplázzuk meg az első csoport rendelését: $6$ felnőtt $+ 8$ diák $+ 4$ nyugdíjas $= 29\\,800\\text{ Ft}$. A második csoport pontosan $1$ nyugdíjasjeggyel vett többet ugyanezek mellé, így $1$ nyugdíjasjegy ára $31\\,000 - 29\\,800 = \\mathbf{1200\\text{ Ft}}$.`,
      questionTypeBadge: 'Felszorzásos kiküszöbölés',
    },
    {
      id: 'kov8-h-6',
      question: `Apa **$30$ évvel idősebb** a fiánál. **$4$ évvel ezelőtt** az apa életkora pontosan **$6$-szorosa** volt a fia akkori életkorának. Hány éves **most** az apa?`,
      options: ['36 éves', '38 éves', '40 éves', '42 éves'],
      correctAnswer: 2,
      explanation: `A korkülönbségük mindig $30$ év. $4$ évvel ezelőtt az apa $6$ rész, a fia $1$ rész idős volt, tehát a $30$ év különbség $6 - 1 = 5$ résznek felelt meg ($1$ rész $= 30 : 5 = 6$ év). Így $4$ éve az apa $6 \\cdot 6 = 36$ éves volt, most pedig $36 + 4 = \\mathbf{40}$ éves.`,
      questionTypeBadge: 'Állandó korkülönbség',
    },
    {
      id: 'kov8-h-7',
      question: `Egy zöldségesnél **$5\\text{ kg}$ burgonya** és **$3\\text{ kg}$ hagyma** együtt **$3290\\text{ Ft}$**, míg **$3\\text{ kg}$ burgonya** és **$5\\text{ kg}$ hagyma** együtt **$3110\\text{ Ft}$**. **Mennyivel drágább** $1\\text{ kg}$ burgonya $1\\text{ kg}$ hagymánál?`,
      options: ['70 Ft-tal', '90 Ft-tal', '110 Ft-tal', '180 Ft-tal'],
      correctAnswer: 1,
      explanation: `Vonjuk ki a második vásárlást az elsőből: ha $2\\text{ kg}$ hagymát lecserélünk $2\\text{ kg}$ burgonyára, akkor $3290 - 3110 = 180\\text{ Ft}$-tal többet fizetünk! Tehát $1\\text{ kg}$ burgonya $180 : 2 = \\mathbf{90\\text{ Ft}}$-tal drágább $1\\text{ kg}$ hagymánál.`,
      questionTypeBadge: 'Összehasonlító táblázat',
    },
    {
      id: 'kov8-h-8',
      question: `Dóri és Zoli ugyanannyi zsebpénzzel indult a héten. Dóri elköltötte a pénze $\\frac{1}{3}$-át és még **$400\\text{ Ft}$-ot**, így **$2800\\text{ Ft}$-ja** maradt. Zoli ugyanebből az összegből megvett egy **$1800\\text{ Ft}$-os** könyvet, a maradékból pedig minél több **$650\\text{ Ft}$-os** füzetet vett. **Legfeljebb hány** füzetet tudott venni Zoli?`,
      options: ['3 füzetet', '4 füzetet', '5 füzetet', '6 füzetet'],
      correctAnswer: 1,
      explanation: `Dóri pénzéből visszafelé (1.6 / 2.6): mielőtt elköltötte a $400\\text{ Ft}$-ot, $2800 + 400 = 3200\\text{ Ft}$-ja volt. Ez a kiindulási pénz $\\frac{2}{3}$-a, így $\\frac{1}{3}$ rész $1600\\text{ Ft}$, a teljes zsebpénz $3 \\cdot 1600 = 4800\\text{ Ft}$. Zolinak a könyv után $4800 - 1800 = 3000\\text{ Ft}$-ja marad. Mivel $4 \\cdot 650 = 2600 \\le 3000 < 5 \\cdot 650 = 3250$, legfeljebb **$4$ füzetet** vehet.`,
      questionTypeBadge: 'Vegyes következtetés',
    },
    {
      id: 'kov8-h-9',
      question: `**$2$ tea**, **$3$ kakaó** és **$4$ szendvics** együtt **$4950\\text{ Ft}$**. **$3$ tea**, **$2$ kakaó** és **$1$ szendvics** együtt **$3050\\text{ Ft}$**. Mennyibe kerül együtt **$1$ tea, $1$ kakaó és $1$ szendvics**?`,
      options: ['1400 Ft', '1500 Ft', '1600 Ft', '1750 Ft'],
      correctAnswer: 2,
      explanation: `Adjuk össze a két számlát! Együtt $5$ tea, $5$ kakaó és $5$ szendvics ára $4950 + 3050 = 8000\\text{ Ft}$. Így egy-egy darab együtt ennek az ötöde: $8000 : 5 = \\mathbf{1600\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlító táblázat',
    },
    {
      id: 'kov8-h-10',
      question: `Egy négyfős család életkorának összege ma **$102$ év**. A szülők egyidősek, a két gyerek pedig iker. **$6$ év múlva** az egyik szülő pontosan **kétszer annyi idős** lesz, mint az egyik gyerek. Hány éves **most** az egyik szülő?`,
      options: ['34 éves', '36 éves', '38 éves', '42 éves'],
      correctAnswer: 1,
      explanation: `$6$ év múlva a $4$ ember életkorának összege $102 + 4 \\cdot 6 = 126$ év lesz. Akkor egy gyerek $1$ rész, a két gyerek együtt $2$ rész, a két szülő pedig fejenként $2$-szer annyi, azaz $2 + 2 = 4$ rész — összesen $6$ egyenlő rész! Így $1$ rész $= 126 : 6 = 21$ év ($6$ év múlva a gyerekek $21$, a szülők $42$ évesek). Most tehát egy szülő $42 - 6 = \\mathbf{36}$ éves.`,
      questionTypeBadge: 'Többszereplős életkor',
    },
  ],
  cheatSheets: [
    {
      title: 'Két vásárlás összehasonlítása',
      items: [
        'Írd egymás alá a két vásárlást táblázatosan!',
        'Ha valamelyik áru darabszáma azonos, vond ki a két sort egymásból!',
        'Ha nem azonos, szorozd fel az egyik (vagy mindkét) sort úgy, hogy egy áru darabszáma megegyezzen.',
        'Szimmetrikus tételeknél (pl. 2a + 3b és 3a + 2b) az összeadás és kivonás is gyorsan célhoz vezet!',
      ],
    },
    {
      title: 'Csere-módszer és pénzváltás',
      items: [
        'Tételezd fel, hogy minden darab a kisebb értékű/pontszámú fajtából való!',
        'Számold ki a különbséget a valódi összértéktől, majd oszd el 1 csere értékváltozásával.',
        'Negatív pontlevonásnál vigyázz: a +4 helyett −1 pontos válasz különbsége 4 − (−1) = 5 pont!',
      ],
    },
    {
      title: 'Többszereplős életkor és stratégia',
      items: [
        'n embernél k év elteltével az összeg n·k-val változik; két ember korkülönbsége állandó.',
        'Arányos életkornál (pl. 4-szer annyi) a részek különbsége adja a korkülönbséget.',
        'Következtetés: gyors vásárlás-összehasonlításnál és cserénél; egyenlet (4.7): törtrészes/maradékos feladatoknál.',
      ],
    },
  ],
};
