export default {
  id: 'M-A-21',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Tejeladás a gazdaságban',
      difficulty: 5,
      scenario: 'Az oszlopdiagram azt mutatja, hány liter tejet adtak el a gazdaságban négy nap alatt. Egy liter tej ára **150 Ft**.',
      question: 'Hány forint bevételük volt a **4 nap** alatt összesen?',
      visual: {
        type: 'barChart',
        xLabel: 'Nap',
        yLabel: 'Liter',
        yMax: 25,
        bars: [
          {
            label: 'Hétfő',
            value: 15,
            color: '#3b82f6'
          },
          {
            label: 'Kedd',
            value: 20,
            color: '#3b82f6'
          },
          {
            label: 'Szerda',
            value: 10,
            color: '#3b82f6'
          },
          {
            label: 'Csütörtök',
            value: 15,
            color: '#3b82f6'
          }
        ]
      },
      options: ['6 000 Ft', '7 500 Ft', '9 000 Ft', '9 500 Ft'],
      answer: '9 000 Ft',
      keywords: ['oszlopdiagram', 'összeadás', 'szorzás'],
      solution: `Olvassuk le és adjuk össze a 4 nap alatt eladott tejet:
15 + 20 + 10 + 15 = **60 liter**.

Mivel 1 liter 150 Ft, szorozzunk:
60 · 150 = **9 000 Ft** (mert 6 · 15 = 90, és két nulla kerül mögé).`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '2.2',
      title: 'Átlag — osztály dolgozatjegyei',
      difficulty: 4,
      scenario: 'Az osztályban a matekdolgozat jegyei így oszlanak meg.',
      question: 'Mennyi az **átlagos érdemjegy** egy tizedesjegyre kerekítve?',
      visual: {
        type: 'barChart',
        xLabel: 'Érdemjegy',
        categories: ['1', '2', '3', '4', '5'],
        values: [1, 3, 8, 6, 2],
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['3,0', '3,3', '3,5', '4,0'],
      answer: '3,3',
      keywords: ['átlag', 'oszlopdiagram'],
      solution: `Összesen: $1\\cdot1 + 3\\cdot2 + 8\\cdot3 + 6\\cdot4 + 2\\cdot5 = 1+6+24+24+10 = 65$.

Darab: $1+3+8+6+2 = 20$.

Átlag: $65 : 20 = 3{,}25$, ami egy tizedesjegyre kerekítve **3,3**.

*Vigyázz: nem a jegyek (1, 2, 3, 4, 5) egyszerű átlaga (3,0) a válasz, hanem minden jegyet annyiszor kell számolni, ahány tanuló kapta.*`
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '2.3',
      title: 'Fényút a Naprendszerben',
      difficulty: 6,
      scenario: 'A fény sebessége vákuumban megközelítőleg **$3 \\cdot 10^5\\text{ km/s}$**. A Nap és a Föld átlagos távolsága **$1{,}5 \\cdot 10^8\\text{ km}$**.',
      question: 'Hány **perc** és hány **másodperc** alatt ér el a napfény a Földre?',
      visual: {
        type: 'formula',
        formula: 't = s : v',
        variables: [
          {
            name: 's',
            desc: '1,5 · 10⁸ km (Nap–Föld távolság)'
          },
          {
            name: 'v',
            desc: '3 · 10⁵ km/s (fénysebesség)'
          }
        ]
      },
      options: ['5 perc', '8 perc 20 másodperc', '8 perc 33 másodperc', '83 perc 20 másodperc'],
      answer: '8 perc 20 másodperc',
      keywords: ['normálalak', 'hatványozás', 'időátváltás'],
      solution: `**Idő másodpercben:**
$t = \\dfrac{1{,}5 \\cdot 10^8}{3 \\cdot 10^5} = 0{,}5 \\cdot 10^{8-5} = 0{,}5 \\cdot 10^3 = 500\\text{ másodperc}$.

**Átváltás percre és másodpercre:**
$500 : 60 = 8$, maradék $20$, tehát $\\mathbf{8\\text{ perc } 20\\text{ másodperc}}$.

*A 8 perc 33 másodperc azért csapda, mert $500 : 60 \\approx 8{,}33$ perc, de $0{,}33$ perc nem 33 másodperc, hanem $0{,}33 \\cdot 60 = 20$ másodperc!*`
    }
  }
};
