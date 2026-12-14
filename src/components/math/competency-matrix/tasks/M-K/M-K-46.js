export default {
  id: 'M-K-46',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Könyvtári késedelmi díj',
      difficulty: 5,
      scenario: 'Soma **2 mesekönyvet** és **1 lexikont** felejtett el időben visszavinni a könyvtárba. Mindegyikkel **5 napot** késett. Egy **1 000 Ft**-os bankjeggyel fizet.',
      question: 'Mennyi visszajárót kap Soma?',
      visual: {
        type: 'table',
        caption: 'Könyvtári késedelmi díjak',
        headers: ['Könyv típusa', 'Díj / nap'],
        rows: [
          ['Mesekönyv', '40 Ft'],
          ['Képregény', '60 Ft'],
          ['Lexikon', '90 Ft']
        ]
      },
      options: ['150 Ft', '250 Ft', '350 Ft', '850 Ft'],
      answer: '150 Ft',
      keywords: ['táblázat', 'költségszámítás', 'visszajáró'],
      solution: `Számoljuk ki, mennyi a napi késedelmi díj a 3 könyvre együtt:
2 · 40 + 90 = 80 + 90 = **170 Ft** naponta.

5 napra összesen:
5 · 170 = **850 Ft**.

Az 1 000 Ft-osból kapott visszajáró:
1 000 − 850 = **150 Ft**.

*Vigyázz: a 850 Ft a fizetendő díj, a 350 Ft-nál pedig csak 1 mesekönyvvel számoltál 2 helyett!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Adó — nettó-bruttó számítás',
      difficulty: 7,
      scenario: 'Éva bruttó fizetése **420 000 Ft**. A levonások: **15% SZJA** és **18,5% járulék** (mind a bruttóból).',
      question: 'Mennyi a **nettó** fizetése?',
      visual: {
        type: 'table',
        caption: 'Levonások',
        headers: ['Tétel', 'Érték'],
        rows: [
          ['Bruttó', '420 000 Ft'],
          ['SZJA 15%', '63 000 Ft'],
          ['Járulék 18,5%', '77 700 Ft']
        ]
      },
      options: ['270 000 Ft', '279 300 Ft', '283 200 Ft', '300 000 Ft'],
      answer: '279 300 Ft',
      keywords: ['százalékszámítás', 'adó', 'fizetés'],
      solution: `SZJA: $420000 \\cdot 0{,}15 = 63\\,000$ Ft.

Járulék: $420000 \\cdot 0{,}185 = 77\\,700$ Ft.

Nettó: $420000 - 63000 - 77700 = \\mathbf{279\\,300}$ Ft.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Nettó ár, 27%-os áfa és kétféle akció',
      difficulty: 7,
      scenario: 'Egy laptop **bruttó** (27%-os áfát tartalmazó) ára **254 000 Ft**. Az üzlet két akciót hirdetett meg, amelyek közül csak egy választható (lásd a táblázatot).',
      question: 'Melyik akcióval fizet kevesebbet a vásárló, és mennyivel?',
      visual: {
        type: 'table',
        caption: 'Választható akciók (eredeti bruttó ár: 254 000 Ft, áfa: 27%)',
        headers: ['Akció', 'Feltétel'],
        rows: [
          [
            '1. akció',
            '25 000 Ft kedvezmény a nettó árból (az áfát a csökkentett nettó árra számolják)'
          ],
          ['2. akció', '10% kedvezmény az eredeti bruttó árból']
        ]
      },
      options: [
        'Az 1. akció 6 350 Ft-tal olcsóbb',
        'A 2. akció 400 Ft-tal olcsóbb',
        'Az 1. akció 400 Ft-tal olcsóbb',
        'A 2. akció 6 350 Ft-tal olcsóbb'
      ],
      answer: 'Az 1. akció 6 350 Ft-tal olcsóbb',
      keywords: ['áfa', 'nettó-bruttó', 'százalékszámítás', 'érvelés'],
      solution: `**Eredeti nettó ár:** a bruttó ár a nettó $127\\%$-a, tehát:
$$\\text{Nettó ár} = 254\\,000 : 1{,}27 = 200\\,000\\text{ Ft}.$$

**1. akció:**
- Csökkentett nettó ár: $200\\,000 - 25\\,000 = 175\\,000\\text{ Ft}$.
- Új bruttó ár (+27% áfa): $175\\,000 \\cdot 1{,}27 = 222\\,250\\text{ Ft}$.

**2. akció:**
- 10% kedvezmény a bruttó árból: $254\\,000 \\cdot 0{,}90 = 228\\,600\\text{ Ft}$.

**Összehasonlítás:** $228\\,600 - 222\\,250 = \\mathbf{6\\,350\\text{ Ft}}$-tal olcsóbb az **1. akció**.

*A „2. akció 400 Ft-tal olcsóbb” a tipikus csapda: aki csak a 25 000 Ft-ot hasonlítja össze a 25 400 Ft-tal ($254\\,000$-nek a 10%-a), megfeledkezik róla, hogy a nettó árból elengedett 25 000 Ft után nem kell megfizetni a 27% áfát sem ($25\\,000 \\cdot 1{,}27 = 31\\,750\\text{ Ft}$ valódi megtakarítás).*`
    }
  }
};
