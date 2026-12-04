import type { PracticeQuizSet } from '../../../../types';
import { AgeTimelineShift, CoinExchangeDiagram, ShoppingComparisonCard } from '../figures';

/**
 * 4.6 Szöveges feladatok következtetéssel – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Pénzváltás (tallér–peták), csere-módszer, egységnyi mennyiség, többlépéses vásárlás és életkorok eltolása.
 */
export const kovetkeztetesQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kov6-e-1',
      question: `Meseországban $1\\text{ tallér} = 4\\text{ garas}$, és $1\\text{ garas} = 5\\text{ peták}$. Hány **petákot** ér **$2\\text{ tallér}$**?`,
      options: ['20 petákot', '30 petákot', '40 petákot', '50 petákot'],
      correctAnswer: 2,
      explanation: `$1\\text{ tallér} = 4 \\cdot 5 = 20\\text{ peták}$, így $2\\text{ tallér} = 2 \\cdot 20 = \\mathbf{40\\text{ peták}}$.`,
      questionTypeBadge: 'Pénzváltás',
    },
    {
      id: 'kov6-e-2',
      question: `Ha **$5$ csomag** egyforma matrica **$1350\\text{ Ft}$-ba** kerül, mennyibe kerül **$1$ csomag**?`,
      options: ['250 Ft', '260 Ft', '270 Ft', '280 Ft'],
      correctAnswer: 2,
      explanation: `Egységnyi mennyiségre következtetve: $1350 : 5 = \\mathbf{270\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységár',
    },
    {
      id: 'kov6-e-3',
      question: `Tamás **$11$ éves**, a bátyja **$18$ éves**. Mennyi lesz kettőjük életkorának összege **$6$ év múlva**?`,
      options: ['35 év', '38 év', '41 év', '43 év'],
      correctAnswer: 2,
      explanation: `Most az összegük $11 + 18 = 29$ év. $6$ év múlva mindketten $6$ évet öregszenek, tehát $29 + 2 \\cdot 6 = 29 + 12 = \\mathbf{41}$ év.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov6-e-4',
      question: `Egy pénztárcában **$6$ darab** $500\\text{ Ft}$-os és **$7$ darab** $200\\text{ Ft}$-os érme van. Összesen hány forint van benne?`,
      options: ['3900 Ft', '4200 Ft', '4400 Ft', '4600 Ft'],
      correctAnswer: 2,
      explanation: `$6 \\cdot 500 + 7 \\cdot 200 = 3000 + 1400 = \\mathbf{4400\\text{ Ft}}$.`,
      questionTypeBadge: 'Pénz és darabszám',
    },
    {
      id: 'kov6-e-5',
      question: `Ha **$3\\text{ kg}$ alma** ára **$1380\\text{ Ft}$**, mennyibe kerül **$5\\text{ kg}$** ugyanilyen alma?`,
      options: ['2100 Ft', '2250 Ft', '2300 Ft', '2400 Ft'],
      correctAnswer: 2,
      explanation: `$1\\text{ kg}$ alma ára $1380 : 3 = 460\\text{ Ft}$. Ebből $5\\text{ kg}$ ára $5 \\cdot 460 = \\mathbf{2300\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységnyi mennyiség',
    },
    {
      id: 'kov6-e-6',
      question: `Dóri és édesanyja életkorának összege most **$44$ év**. **Hány év múlva** lesz kettőjük életkorának összege **$56$ év**?`,
      options: ['4 év múlva', '6 év múlva', '8 év múlva', '12 év múlva'],
      correctAnswer: 1,
      explanation: `Az összeg $56 - 44 = 12$ évvel nő. Mivel két személyről van szó, évente $2$ évvel nő az összegük, így $12 : 2 = \\mathbf{6}$ év múlva.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov6-e-7',
      question: `Egy $20$ darabos csokoládédoboz **$3600\\text{ Ft}$-ba** kerül. Mennyibe kerül **$4$ darab** ilyen csokoládé (arányosan)?`,
      options: ['680 Ft', '720 Ft', '760 Ft', '900 Ft'],
      correctAnswer: 1,
      explanation: `$1$ darab ára $3600 : 20 = 180\\text{ Ft}$, tehát $4$ darab ára $4 \\cdot 180 = \\mathbf{720\\text{ Ft}}$. (Vagy $4$ darab az ötöde a $20$-nak: $3600 : 5 = 720\\text{ Ft}$.)`,
      questionTypeBadge: 'Egységnyi mennyiség',
    },
    {
      id: 'kov6-e-8',
      question: `Egy kisvárosban $1\\text{ tallér} = 6\\text{ peták}$. Hány **tallért és maradék petákot** kapunk **$50$ peták** beváltásakor (a lehető legtöbb tallérra váltva)?`,
      options: ['7 tallér és 8 peták', '8 tallér és 2 peták', '8 tallér és 4 peták', '9 tallér és 4 peták'],
      correctAnswer: 1,
      explanation: `$50 : 6 = 8$, maradék $2$ (mert $8 \\cdot 6 = 48$). Tehát **$8$ tallért és $2$ petákot** kapunk.`,
      questionTypeBadge: 'Pénzváltás',
    },
    {
      id: 'kov6-e-9',
      question: `A boltban **$4$ darab** $320\\text{ Ft}$-os joghurtot és **$2$ darab** $450\\text{ Ft}$-os túró rudit vettünk, és **$3000\\text{ Ft}$-tal** fizettünk. Mennyi a visszajáró?`,
      options: ['720 Ft', '820 Ft', '920 Ft', '1020 Ft'],
      correctAnswer: 1,
      explanation: `Fizetendő: $4 \\cdot 320 + 2 \\cdot 450 = 1280 + 900 = 2180\\text{ Ft}$. Visszajáró: $3000 - 2180 = \\mathbf{820\\text{ Ft}}$.`,
      questionTypeBadge: 'Vásárlás és visszajáró',
    },
    {
      id: 'kov6-e-10',
      question: `Péter **$24$ évvel fiatalabb** az édesanyjánál. Hány éves lesz Péter akkor, amikor az édesanyja **$49$ éves** lesz?`,
      options: ['23 éves', '25 éves', '27 éves', '29 éves'],
      correctAnswer: 1,
      explanation: `A korkülönbség mindig $24$ év marad, így Péter akkor $49 - 24 = \\mathbf{25}$ éves lesz.`,
      questionTypeBadge: 'Állandó korkülönbség',
    },
  ],
  medium: [
    {
      id: 'kov6-m-1',
      question: `Kékországban $1\\text{ arany} = 5\\text{ ezüst}$ és $1\\text{ ezüst} = 4\\text{ réz}$. Hány **réz** érmét ér **$3$ arany és $2$ ezüst**?`,
      options: ['58 réz', '64 réz', '68 réz', '72 réz'],
      correctAnswer: 2,
      explanation: `$1\\text{ arany} = 5 \\cdot 4 = 20\\text{ réz}$. Így $3$ arany $+ 2$ ezüst $= 3 \\cdot 20 + 2 \\cdot 4 = 60 + 8 = \\mathbf{68\\text{ réz}}$.`,
      questionTypeBadge: 'Pénzváltás',
    },
    {
      id: 'kov6-m-2',
      question: `Egy ládikában **$14$ darab** érme van: csak $100\\text{ Ft}$-osok és $200\\text{ Ft}$-osok, összesen **$2200\\text{ Ft}$** értékben. Hány darab **$200\\text{ Ft}$-os** van benne?`,
      options: ['6 darab', '7 darab', '8 darab', '9 darab'],
      correctAnswer: 2,
      explanation: `Ha mind a $14$ érme $100$-as lenne, az $1400\\text{ Ft}$ volna. Még $2200 - 1400 = 800\\text{ Ft}$ hiányzik. Egy csere $+100\\text{ Ft}$-ot ad, így $800 : 100 = \\mathbf{8}$ darab $200\\text{ Ft}$-os van ($8 \\cdot 200 + 6 \\cdot 100 = 2200\\text{ Ft}$).`,
      questionTypeBadge: 'Csere-módszer',
      figure: (
        <CoinExchangeDiagram
          rateLabel="14 érme (100 és 200 Ft-os) = 2200 Ft"
          leftTitle="Ha mind 100 Ft-os"
          leftValue="1400 Ft"
          rightTitle="Valódi érték"
          rightValue="2200 Ft"
          stepNote="1 csere: +100 Ft | Hány 200 Ft-os van?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov6-m-3',
      question: `**$4$ füzet** és **$1$ tolltartó** együtt **$3150\\text{ Ft}$**. A tolltartó **$650\\text{ Ft}$-tal drágább** egy füzetnél. Mennyibe kerül **$1$ füzet**?`,
      options: ['450 Ft', '500 Ft', '550 Ft', '600 Ft'],
      correctAnswer: 1,
      explanation: `Ha a tolltartó helyett is füzetet vettünk volna, $650\\text{ Ft}$-tal kevesebbet fizettünk volna: $3150 - 650 = 2500\\text{ Ft}$. Ez $4 + 1 = 5$ füzet ára, tehát $1$ füzet $2500 : 5 = \\mathbf{500\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
    {
      id: 'kov6-m-4',
      question: `Apa ma **$38$ éves**, a fia **$10$ éves**. **Hány év múlva** lesz Apa életkora pontosan **$3$-szorosa** a fia életkorának?`,
      options: ['2 év múlva', '4 év múlva', '6 év múlva', '8 év múlva'],
      correctAnswer: 1,
      explanation: `A korkülönbségük mindig $38 - 10 = 28$ év. Amikor Apa $3$-szor annyi idős, mint a fia, a különbségük $3 - 1 = 2$ rész, vagyis $1$ rész $= 28 : 2 = 14$ év. Tehát a fiú $14$ éves lesz ($42 = 3 \\cdot 14$), ami $14 - 10 = \\mathbf{4}$ év múlva következik be.`,
      questionTypeBadge: 'Életkor és arány',
      figure: (
        <AgeTimelineShift
          olderName="Apa"
          youngerName="Fiú"
          nowOlder="38 év"
          nowYounger="10 év"
          shiftLabel="+? év"
          thenOlder="3 rész"
          thenYounger="1 rész"
          diffLabel="Δ = 28"
          footer="A 28 év korkülönbség akkor 2 résznek felel meg!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov6-m-5',
      question: `Ha **$8$ ugyanolyan könyv** **$11\\,600\\text{ Ft}$-ba** kerül, mennyibe kerül **$12$ ugyanilyen könyv**?`,
      options: ['16 400 Ft', '17 200 Ft', '17 400 Ft', '18 000 Ft'],
      correctAnswer: 2,
      explanation: `$4$ könyv a $8$ könyv fele, azaz $11\\,600 : 2 = 5800\\text{ Ft}$. Mivel $12 = 3 \\cdot 4$, a $12$ könyv ára $3 \\cdot 5800 = \\mathbf{17\\,400\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységnyi mennyiség',
    },
    {
      id: 'kov6-m-6',
      question: `Bálintnak **$4200\\text{ Ft}$-ja** van. Vesz **$3$ darab** $540\\text{ Ft}$-os szendvicset, a maradék pénzből pedig minél több **$480\\text{ Ft}$-os** gyümölcslevet vesz. **Legfeljebb hány** gyümölcslevet tud venni, és mennyi pénze marad?`,
      options: [
        '5 darab, és 180 Ft marad',
        '5 darab, és 280 Ft marad',
        '4 darab, és 660 Ft marad',
        '6 darab, és 100 Ft marad',
      ],
      correctAnswer: 0,
      explanation: `A szendvicsek ára $3 \\cdot 540 = 1620\\text{ Ft}$, marad $4200 - 1620 = 2580\\text{ Ft}$. Mivel $5 \\cdot 480 = 2400\\text{ Ft}$ (és $6 \\cdot 480 = 2880\\text{ Ft}$), legfeljebb **$5$ darabot** vehet, és marad $2580 - 2400 = \\mathbf{180\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
    {
      id: 'kov6-m-7',
      question: `**$2$ alma** és **$3$ körte** együtt **$1310\\text{ Ft}$**. **$2$ ugyanolyan alma** és **$5$ ugyanolyan körte** együtt **$1850\\text{ Ft}$**. Mennyibe kerül **$1$ körte**?`,
      options: ['240 Ft', '250 Ft', '270 Ft', '290 Ft'],
      correctAnswer: 2,
      explanation: `A $2$ alma mindkét esetben ugyanannyi, így az árkülönbséget a plusz $5 - 3 = 2$ körte adja: $1850 - 1310 = 540\\text{ Ft}$. Tehát $1$ körte $540 : 2 = \\mathbf{270\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlítás',
      figure: (
        <ShoppingComparisonCard
          row1Label="1. eset:"
          row1Items={[{ label: '2 alma' }, { label: '3 körte' }]}
          row1Total="1310 Ft"
          row2Label="2. eset:"
          row2Items={[{ label: '2 alma' }, { label: '5 körte', highlight: true }]}
          row2Total="1850 Ft"
          diffSummary="A 2 alma azonos → +2 körte = ?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov6-m-8',
      question: `Egy **$4$ fős** család életkorának összege ma **$96$ év**. Mennyi volt az életkoruk összege **$5$ évvel ezelőtt**?`,
      options: ['72 év', '76 év', '80 év', '91 év'],
      correctAnswer: 1,
      explanation: `$5$ évvel ezelőtt mind a $4$ családtag $5$ évvel fiatalabb volt, ezért az összegük $4 \\cdot 5 = 20$ évvel volt kisebb: $96 - 20 = \\mathbf{76}$ év.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov6-m-9',
      question: `Egy udvaron tyúkok és nyulak vannak: összesen **$15$ állat**, és összesen **$44$ lábuk** van. Hány **nyúl** van az udvaron?`,
      options: ['5 nyúl', '6 nyúl', '7 nyúl', '8 nyúl'],
      correctAnswer: 2,
      explanation: `Ha mind a $15$ állat tyúk lenne, akkor $15 \\cdot 2 = 30$ lábuk volna. A hiányzó $44 - 30 = 14$ láb a nyulak miatt van: egy nyúlnak $4 - 2 = 2$ lábbal többje van, tehát $14 : 2 = \\mathbf{7}$ nyúl van ($7 \\cdot 4 + 8 \\cdot 2 = 44$).`,
      questionTypeBadge: 'Csere-módszer',
    },
    {
      id: 'kov6-m-10',
      question: `Egy piacon **$3\\text{ kg}$ eper** ugyanannyiba kerül, mint **$5\\text{ kg}$ cseresznye**. Ha $1\\text{ kg}$ cseresznye **$960\\text{ Ft}$**, mennyibe kerül **$2\\text{ kg}$ eper**?`,
      options: ['2400 Ft', '2880 Ft', '3200 Ft', '3600 Ft'],
      correctAnswer: 2,
      explanation: `$5\\text{ kg}$ cseresznye ára $5 \\cdot 960 = 4800\\text{ Ft}$. Ez egyben $3\\text{ kg}$ eper ára, tehát $1\\text{ kg}$ eper $4800 : 3 = 1600\\text{ Ft}$, és $2\\text{ kg}$ eper $2 \\cdot 1600 = \\mathbf{3200\\text{ Ft}}$.`,
      questionTypeBadge: 'Következtetés árakkal',
    },
  ],
  hard: [
    {
      id: 'kov6-h-1',
      question: `Törpfalván $1\\text{ tallér} = 5\\text{ peták}$. Egy zsákban **$20$ érme** van (csak tallérok és petákok), összesen **$64$ peták** értékben. Hány **tallér** van a zsákban?`,
      options: ['9 tallér', '10 tallér', '11 tallér', '12 tallér'],
      correctAnswer: 2,
      explanation: `Ha mind a $20$ érme peták lenne, az $20$ peták volna. A hiány $64 - 20 = 44$ peták. Egy peták tallérra cserélése $+4$ petákot hoz, tehát $44 : 4 = \\mathbf{11}$ tallér van ($11 \\cdot 5 + 9 \\cdot 1 = 64$).`,
      questionTypeBadge: 'Pénzváltás és csere',
    },
    {
      id: 'kov6-h-2',
      question: `**$2$ füzet**, **$3$ ceruza** és **$1$ radír** együtt **$1690\\text{ Ft}$**. Tudjuk, hogy $1$ füzet **$250\\text{ Ft}$-tal drágább** a ceruzánál, a ceruza pedig **$70\\text{ Ft}$-tal drágább** a radírnál. Mennyibe kerül **$1$ radír**?`,
      options: ['120 Ft', '140 Ft', '160 Ft', '210 Ft'],
      correctAnswer: 1,
      explanation: `Helyettesítsünk mindent radírral! Egy ceruza annyiba kerül, mint $1$ radír $+ 70\\text{ Ft}$; egy füzet pedig mint $1$ radír $+ 70 + 250 = 1$ radír $+ 320\\text{ Ft}$. Összesen ez $2 + 3 + 1 = 6$ radír és még $2 \\cdot 320 + 3 \\cdot 70 = 640 + 210 = 850\\text{ Ft}$. Tehát $6$ radír ára $1690 - 850 = 840\\text{ Ft}$, így $1$ radír $840 : 6 = \\mathbf{140\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
    {
      id: 'kov6-h-3',
      question: `Egy anya és két ikerlányának életkorának összege ma **$60$ év**. **$4$ évvel ezelőtt** az anya pontosan **$4$-szer annyi idős** volt, mint az egyik lánya. Hány éves **most** az egyik ikerlány?`,
      options: ['8 éves', '10 éves', '12 éves', '14 éves'],
      correctAnswer: 2,
      explanation: `$4$ évvel ezelőtt mind a $3$-an $4$ évvel fiatalabbak voltak, így az összegük $60 - 3 \\cdot 4 = 48$ év volt. Akkor az egyik ikerlány $1$ rész, a másik $1$ rész, az anya $4$ rész idős volt — ez összesen $6$ egyenlő rész. Tehát $1$ rész $= 48 : 6 = 8$ év volt $4$ éve, így most az egyik ikerlány $8 + 4 = \\mathbf{12}$ éves.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov6-h-4',
      question: `Egy pénztárcában $200\\text{ Ft}$-os, $100\\text{ Ft}$-os és $50\\text{ Ft}$-os érmék vannak, összesen **$2600\\text{ Ft}$** értékben. A $100\\text{ Ft}$-osokból **kétszer annyi** van, mint $200\\text{ Ft}$-osokból, és $50\\text{ Ft}$-osokból **$4$ darab** van. Hány darab **$200\\text{ Ft}$-os** van a tárcában?`,
      options: ['4 darab', '5 darab', '6 darab', '8 darab'],
      correctAnswer: 2,
      explanation: `A $4$ darab $50\\text{ Ft}$-os értéke $200\\text{ Ft}$, így a $200$-asok és $100$-asok együtt $2600 - 200 = 2400\\text{ Ft}$-ot érnek. Egy $200$-ashoz mindig két $100$-as tartozik — egy ilyen csoport értéke $200 + 2 \\cdot 100 = 400\\text{ Ft}$. Összesen $2400 : 400 = \\mathbf{6}$ csoport van, tehát **$6$ darab** $200\\text{ Ft}$-os van.`,
      questionTypeBadge: 'Csoportosítás',
    },
    {
      id: 'kov6-h-5',
      question: `Misi és Bence együtt **$12\\,000\\text{ Ft}$-ot** spórolt össze. Ha Misi ad Bencének **$1500\\text{ Ft}$-ot**, akkor Bencének **kétszer annyi** pénze lesz, mint Misinek. Mennyi pénze volt **Misinek eredetileg**?`,
      options: ['4000 Ft', '5500 Ft', '6500 Ft', '7000 Ft'],
      correctAnswer: 1,
      explanation: `Átadás után is $12\\,000\\text{ Ft}$ az összegük, ami $1 + 2 = 3$ egyenlő részre oszlik: Misinek $12\\,000 : 3 = 4000\\text{ Ft}$-ja marad (Bencének $8000\\text{ Ft}$-ja lesz). Mivel Misi előtte odaadott $1500\\text{ Ft}$-ot, eredetileg $4000 + 1500 = \\mathbf{5500\\text{ Ft}}$-ja volt.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'kov6-h-6',
      question: `Egy versenyen **$20$ feladat** van. Minden helyes válasz **$+5$ pont**, minden hibás válasz **$-2$ pont** (minden feladatra válaszoltak). Peti összesen **$65$ pontot** szerzett. Hány feladatot oldott meg **helyesen**?`,
      options: ['13 feladatot', '14 feladatot', '15 feladatot', '16 feladatot'],
      correctAnswer: 2,
      explanation: `Ha mind a $20$ jó lett volna, $20 \\cdot 5 = 100$ pontja lenne. Hiányzik $100 - 65 = 35$ pont. Egy jó válasz helyett egy hibás válasz $5 - (-2) = 7$ pont különbséget jelent! Így $35 : 7 = 5$ hibás válasza volt, vagyis $20 - 5 = \\mathbf{15}$ feladatot oldott meg helyesen.`,
      questionTypeBadge: 'Csere-módszer',
    },
    {
      id: 'kov6-h-7',
      question: `**$3$ pizza** és **$2$ üdítő** ára **$7100\\text{ Ft}$**. **$2$ pizza** és **$3$ üdítő** ára **$5900\\text{ Ft}$**. Mennyibe kerül együtt **$1$ pizza és $1$ üdítő**?`,
      options: ['2400 Ft', '2500 Ft', '2600 Ft', '2800 Ft'],
      correctAnswer: 2,
      explanation: `Adjuk össze a két vásárlást! Együtt $3 + 2 = 5$ pizza és $2 + 3 = 5$ üdítő ára $7100 + 5900 = 13\\,000\\text{ Ft}$. Így $1$ pizza és $1$ üdítő együtt ennek az ötöde: $13\\,000 : 5 = \\mathbf{2600\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'kov6-h-8',
      question: `**$6$ évvel ezelőtt** egy apa **$34$ éves** volt, két fia pedig **$6$ és $4$ éves**. **Hány év múlva** (mostantól számítva!) lesz az apa életkora pontosan annyi, mint a két fia életkorának összege?`,
      options: ['12 év múlva', '16 év múlva', '18 év múlva', '24 év múlva'],
      correctAnswer: 2,
      explanation: `Most ($6$ évvel később) az apa $40$ éves, a két fiú $12$ és $10$ éves (összegük $22$ év). A különbség köztük $40 - 22 = 18$ év. Mivel évente a két fiú összege $2$-vel, az apa pedig $1$-gyel nő, évente $1$ évvel csökken a különbség — tehát mostantól **$18$ év múlva** ($58 = 30 + 28$).`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov6-h-9',
      question: `Egy nagy doboz színesceruza **$400\\text{ Ft}$-tal drágább**, mint egy kis doboz. Anna vett **$2$ nagy** és **$3$ kis** dobozt összesen **$4800\\text{ Ft}$-ért**. Mennyibe kerül **$1$ nagy doboz**?`,
      options: ['800 Ft', '1000 Ft', '1200 Ft', '1400 Ft'],
      correctAnswer: 2,
      explanation: `Ha a $2$ nagy doboz helyett is kis dobozt vett volna, $2 \\cdot 400 = 800\\text{ Ft}$-tal kevesebbet fizetett volna: $4800 - 800 = 4000\\text{ Ft}$. Ez $2 + 3 = 5$ kis doboz ára, tehát $1$ kis doboz $4000 : 5 = 800\\text{ Ft}$, $1$ nagy doboz pedig $800 + 400 = \\mathbf{1200\\text{ Ft}}$.`,
      questionTypeBadge: 'Többlépéses vásárlás',
    },
    {
      id: 'kov6-h-10',
      question: `Meseországban $1\\text{ arany} = 4\\text{ ezüst}$, $1\\text{ ezüst} = 5\\text{ bronz}$, $1\\text{ bronz} = 3\\text{ peták}$. Hogyan váltható át **$200\\text{ peták}$**, ha mindenből a lehető legnagyobb értékű érmét választjuk?`,
      options: [
        '3 arany, 1 ezüst, 1 bronz, 2 peták',
        '3 arany, 1 ezüst, 2 bronz, 0 peták',
        '3 arany, 2 ezüst, 0 bronz, 2 peták',
        '2 arany, 3 ezüst, 1 bronz, 2 peták',
      ],
      correctAnswer: 0,
      explanation: `$1\\text{ bronz} = 3\\text{ p}$, $1\\text{ ezüst} = 5 \\cdot 3 = 15\\text{ p}$, $1\\text{ arany} = 4 \\cdot 15 = 60\\text{ p}$. Így: $200 = 3 \\cdot 60 + 20$ ($3$ arany, marad $20\\text{ p}$); $20 = 1 \\cdot 15 + 5$ ($1$ ezüst, marad $5\\text{ p}$); $5 = 1 \\cdot 3 + 2$ ($1$ bronz, marad $2\\text{ peták}$).`,
      questionTypeBadge: 'Pénzváltás',
    },
  ],
  cheatSheets: [
    {
      title: 'Pénzváltás és csere-módszer',
      items: [
        'Lánc-váltásnál mindig a legkisebb egységre (pl. petákra) válts át mindent!',
        'Csere-módszer: tételezd fel, hogy minden érme a kisebb címletű, számold ki a hiányt, és oszd el a két címlet különbségével!',
        'Példa: 1 tallér = 5 peták → egy csere +4 petákot hoz (nem +5-öt!).',
      ],
    },
    {
      title: 'Egységnyi mennyiség és vásárlás',
      items: [
        'Ha több darab ára adott, előbb számold ki 1 darab árát (osztás), majd szorozz!',
        'Közös osztóval is gyorsíthatsz (pl. 6 db árából 3 db-ra, majd 9 db-ra).',
        'Ha az egyik áru drágább k Ft-tal, vond le a többletet, és ossz egyenlő részekre.',
      ],
    },
    {
      title: 'Életkorok eltolódása',
      items: [
        'Két ember korkülönbsége soha nem változik!',
        'k év múlva minden személy k évvel idősebb: n embernél az összeg n·k-val nő.',
        'Aránynál (pl. 3-szor annyi idős): a részek különbsége (3 − 1 = 2 rész) a korkülönbséggel egyenlő!',
      ],
    },
  ],
};
