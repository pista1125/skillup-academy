export default {
  id: 'S-K-01',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Ötnapos olvasási átlag',
      difficulty: 5,
      scenario: 'Bence négy napon át felírta, hány oldalt olvasott el a mesekönyvéből. Pénteken is olvasni szeretne, hogy az **5 nap átlaga pontosan 7 oldal** legyen.',
      question: 'Hány oldalt kell elolvasnia pénteken?',
      visual: {
        type: 'barChart',
        xLabel: 'Nap',
        yLabel: 'Oldalszám',
        yMax: 10,
        bars: [
          {
            label: 'Hétfő',
            value: 6,
            color: '#2563eb'
          },
          {
            label: 'Kedd',
            value: 8,
            color: '#2563eb'
          },
          {
            label: 'Szerda',
            value: 5,
            color: '#2563eb'
          },
          {
            label: 'Csütörtök',
            value: 9,
            color: '#2563eb'
          }
        ]
      },
      options: ['5 oldal', '6 oldal', '7 oldal', '8 oldal'],
      answer: '7 oldal',
      keywords: ['átlag', 'hiányzó adat', 'oszlopdiagram'],
      solution: `Ha 5 nap átlaga 7 oldal, akkor 5 nap alatt összesen ennyi oldalt kell elolvasnia:
5 · 7 = **35 oldal**.

Az első négy nap együtt:
6 + 8 + 5 + 9 = **28 oldal**.

Péntekre még ennyi hiányzik:
35 − 28 = **7 oldal**.

*Vigyázz: az első négy nap átlaga is 7 oldal (28 : 4 = 7), ezért pont 7 oldalt kell olvasnia pénteken, hogy az átlag megmaradjon!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Osztály átlagának kiegészítése',
      difficulty: 6,
      scenario: 'A 6.b osztály **20 tanulója** írt témazárót. Az elért pontok eloszlását hisztogram mutatja. A pontszámokat a középértékkel számoljuk (pl. a 60–69 sáv közepe 65).',
      question: 'Körülbelül mennyi az **átlagpontszám**?',
      visual: {
        type: 'histogram',
        xLabel: 'Pontsáv',
        yLabel: 'Tanulók száma',
        bins: [
          {
            range: '50–59',
            mid: 55,
            count: 2
          },
          {
            range: '60–69',
            mid: 65,
            count: 5
          },
          {
            range: '70–79',
            mid: 75,
            count: 7
          },
          {
            range: '80–89',
            mid: 85,
            count: 4
          },
          {
            range: '90–99',
            mid: 95,
            count: 2
          }
        ]
      },
      options: ['68 pont', '72 pont', '74 pont', '78 pont'],
      answer: '74 pont',
      keywords: ['hisztogram', 'súlyozott átlag', 'becslés'],
      solution: `**Súlyozott átlag a sávközepekkel:**

$$\\bar{x} = \\dfrac{55 \\cdot 2 + 65 \\cdot 5 + 75 \\cdot 7 + 85 \\cdot 4 + 95 \\cdot 2}{20}$$

Számoljuk részletekben:

- $55 \\cdot 2 = 110$
- $65 \\cdot 5 = 325$
- $75 \\cdot 7 = 525$
- $85 \\cdot 4 = 340$
- $95 \\cdot 2 = 190$

Összeg: $110 + 325 + 525 + 340 + 190 = 1490$.

$$\\bar{x} = \\dfrac{1490}{20} = \\mathbf{74{,}5}$$

A kerekített átlag kb. **74 pont**.

**A helyes válasz: 74 pont.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Pótolt dolgozatok átlaga',
      difficulty: 6,
      scenario: 'Egy 8. osztály 21 tanulója megírta a történelemdolgozatot; az érdemjegyek eloszlását a diagram mutatja. Négy hiányzó tanuló utólag pótolta a dolgozatot, és velük együtt a 25 fős osztály átlaga pontosan **3,6** lett.',
      question: 'Mennyi lett a 4 pótló tanuló dolgozatainak átlaga?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '1',
            count: 1
          },
          {
            range: '2',
            count: 3
          },
          {
            range: '3',
            count: 5
          },
          {
            range: '4',
            count: 7
          },
          {
            range: '5',
            count: 5
          }
        ],
        xLabel: 'Érdemjegy',
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['3,5', '3,75', '4,0', '4,25'],
      answer: '3,75',
      keywords: ['átlag', 'összeg', 'gyakoriság', 'hiányzó adatok'],
      solution: `**1. Az első 21 tanuló jegyeinek összege:**
$$1 \\cdot 1 + 2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 7 + 5 \\cdot 5 = 1 + 6 + 15 + 28 + 25 = 75$$

**2. A teljes 25 fős osztály jegyeinek összege:**
$$25 \\cdot 3{,}6 = 90$$

**3. A 4 pótló tanuló jegyeinek összege és átlaga:**
$$90 - 75 = 15, \\qquad \\frac{15}{4} = \\mathbf{3{,}75}$$

*A 3,5 vagy 4,0 tipikus becslési hiba, ha nem számoljuk ki a két összeg különbségét.*`
    }
  }
};
