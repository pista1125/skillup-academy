export default {
  id: 'M-K-36',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Kerítésépítés költsége',
      difficulty: 6,
      scenario: 'Az iskolakert téglalap alakú: **12 m** hosszú és **7 m** széles. Körbekerítik, de egy **2 m** széles kaput kihagynak. A kerítés minden **1 métere 250 Ft**-ba kerül.',
      question: 'Mennyibe kerül a kerítés összesen?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 7,
        label: 'iskolakert',
        fill: '#dcfce7',
        unit: 'm'
      },
      options: ['4 250 Ft', '8 500 Ft', '9 000 Ft', '9 500 Ft'],
      answer: '9 000 Ft',
      keywords: ['kerület', 'téglalap', 'költségszámítás'],
      solution: `Először számoljuk ki a téglalap kerületét:
12 + 7 + 12 + 7 = **38 m**.

A 2 m-es kapu helyére nem kell kerítés:
38 − 2 = **36 m**.

A kerítés teljes ára:
36 · 250 = **9 000 Ft**.
(Tipp: 4 · 250 = 1 000, és 36 = 9 · 4, ezért 9 · 1 000 = 9 000 Ft.)

*Vigyázz: a 9 500 Ft-nál lemaradt a kapu kivonása, a 4 250 Ft-nál pedig csak a kert két oldalát számoltad!*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Kert — kerítés és kapu',
      difficulty: 6,
      scenario: 'Egy téglalap alakú kertet **18 m × 12 m** méretűre kell bekeríteni. A kerítés ára **2800 Ft/m**, egy **3 m széles kapu** ára fixen **45 000 Ft** (a kaput a kerítés helyett építik be).',
      question: 'Mennyibe kerül a **teljes kerítés + kapu**?',
      visual: {
        type: 'rectangle',
        widthM: 18,
        heightM: 12,
        label: 'Kert (kapu 3 m)',
        unit: 'm'
      },
      options: ['168 000 Ft', '180 600 Ft', '204 600 Ft', '213 000 Ft'],
      answer: '204 600 Ft',
      keywords: ['kerület', 'költség', 'kert'],
      solution: `Kerület: $2 \\cdot (18+12) = 60$ m.

Kerítéshossz (kapu nélkül): $60 - 3 = 57$ m.

Kerítés ára: $57 \\cdot 2800 = 159\\,600$ Ft.

Kapu: $45\\,000$ Ft.

Összesen: $159\\,600 + 45\\,000 = \\mathbf{204\\,600}$ Ft.`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Telekkerítés tekercses dróthálóval és oszlopokkal',
      difficulty: 6,
      scenario: 'Egy **32 m × 18 m**-es téglalap alakú telket dróthálóval kerítenek körbe, de az egyik 32 m-es oldal közepén kihagynak egy **4 m** széles kapunyílást. A dróthálót csak egész, **15 méteres** tekercsekben árulják (**14 500 Ft/tekercs**). A kerítés mentén **2 méterenként** oszlopot állítanak (a kapunyílás két oldalán is áll egy-egy oszlop), egy oszlop ára **3 200 Ft**.',
      question: 'Mennyibe kerül összesen a drótháló és az oszlopok megvásárlása?',
      visual: {
        type: 'rectangle',
        widthM: 32,
        heightM: 18,
        unit: 'm',
        label: 'Telek alaprajza (egyik 32 m-es oldalon 4 m kapu)'
      },
      options: ['243 800 Ft', '255 100 Ft', '258 300 Ft', '261 500 Ft'],
      answer: '258 300 Ft',
      keywords: ['kerület', 'felfelé kerekítés', 'költségszámítás'],
      solution: `**Kerítés hossza:**
$$K = 2 \\cdot (32 + 18) = 100\\text{ m}, \\quad \\text{kapu nélkül: } 100 - 4 = 96\\text{ m}.$$

**Drótháló tekercsek:** $96 : 15 = 6{,}4 \\to$ felfelé kerekítve **7 tekercs** kell.
Drótháló ára: $7 \\cdot 14\\,500 = 101\\,500\\text{ Ft}$.

**Oszlopok száma:** A 96 m-es kerítés egy nyílt vonal (a kapu egyik oldalától a másikig), amelynek 2 m-es osztásai a sarkokra is pontosan illeszkednek ($14\\text{ m}$, $18\\text{ m}$, $32\\text{ m}$, $18\\text{ m}$, $14\\text{ m}$ mind páros). Mivel mindkét végén áll oszlop:
$$96 : 2 + 1 = 49\\text{ oszlop}.$$
Oszlopok ára: $49 \\cdot 3\\,200 = 156\\,800\\text{ Ft}$.

**Összesen:** $101\\,500 + 156\\,800 = \\mathbf{258\\,300\\text{ Ft}}$.

*A 243 800 Ft-nál 6 tekercsre kerekítettünk lefelé; a 255 100 Ft-nál lemaradt a +1 oszlop (48 db); a 261 500 Ft pedig a teljes 100 m-re számolt 50 oszlopot.*`
    }
  }
};
