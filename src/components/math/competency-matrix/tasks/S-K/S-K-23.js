export default {
  id: 'S-K-23',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Kétgombócos fagyi',
      difficulty: 6,
      scenario: 'A fagyizóban **5-féle íz** van: csoki, vanília, eper, citrom és pisztácia. Lili **két különböző ízű** gombócot kér egy tölcsérbe (nem számít, melyik kerül alulra és melyik felülre).',
      question: 'Hány különböző kétgombócos fagyit kérhet Lili?',
      options: ['8-féle', '10-féle', '15-féle', '20-féle'],
      answer: '10-féle',
      keywords: ['kombinatorika', 'párosítás', 'összeszámlálás'],
      solution: `Párosítsuk sorban az ízeket úgy, hogy egyetlen párt se számoljunk kétszer!

- A **csokihoz** választható: vanília, eper, citrom, pisztácia (**4 pár**).
- A **vaníliához** (a csoki már volt): eper, citrom, pisztácia (**3 pár**).
- Az **eperhez** (ami még nem volt): citrom, pisztácia (**2 pár**).
- A **citromhoz** (ami még nem volt): pisztácia (**1 pár**).

Összesen: 4 + 3 + 2 + 1 = **10-féle** fagyi.

*Vigyázz: ha 5 · 4 = 20-at számolsz, minden ízpárt kétszer számoltál meg (pl. csoki–eper és eper–csoki ugyanaz)!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Sütemény kombinációk',
      difficulty: 6,
      scenario: 'Egy cukrászdában **6 féle süti** közül **3-at** választunk. A sorrend nem számít, minden süti különböző.',
      question: 'Hányféle válogatás lehetséges?',
      options: ['15', '18', '20', '120'],
      answer: '20',
      keywords: ['kombinatorika', 'kiválasztás'],
      solution: `**Kombináció:**

$\${6 \\choose 3} = \\dfrac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = \\dfrac{120}{6} = \\mathbf{20}$$

**A helyes válasz: 20.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: '500 forint érmékből',
      difficulty: 6,
      scenario: 'Egy italautomatába pontosan **500 Ft**-ot szeretnénk bedobni **200 Ft-os, 100 Ft-os és 50 Ft-os** érmékből (mindegyik fajtából elegendő van nálunk, és nem kötelező mindegyikből használni). A bedobás sorrendje nem számít.',
      question: 'Hányféleképpen állítható össze pontosan az 500 Ft?',
      options: ['9', '10', '12', '15'],
      answer: '12',
      keywords: ['kombinatorika', 'rendszerezett összeszámlálás', 'pénzösszeg'],
      solution: `Rendszerezzük a lehetőségeket a **200 Ft-os** érmék száma szerint (a maradékot 100 Ft-osból és 50 Ft-osból rakjuk ki):

- **2 db 200 Ft-os (marad 100 Ft):** a 100 Ft-osok száma lehet $1$ vagy $0$ → **2** lehetőség.
- **1 db 200 Ft-os (marad 300 Ft):** a 100 Ft-osok száma lehet $3, 2, 1$ vagy $0$ → **4** lehetőség.
- **0 db 200 Ft-os (marad 500 Ft):** a 100 Ft-osok száma lehet $5, 4, 3, 2, 1$ vagy $0$ → **6** lehetőség.

Összesen: $2 + 4 + 6 = \\mathbf{12}$-féleképpen.

*A 9 akkor jönne ki, ha minden érmefajtából legalább egyet akarnánk használni (vagy ha kihagynánk a 0 db 100 Ft-os eseteket).*`
    }
  }
};
