export default {
  id: 'H-A-09',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '2.2',
      title: 'Kirándulóbusz üzemanyaga',
      difficulty: 4,
      scenario: 'Az osztálykirándulásra induló kisbusz egyenletesen halad az autópályán. A táblázat mutatja, hány liter üzemanyagot fogyaszt különböző távokon.',
      question: 'Hány liter üzemanyag fogy **150 km** megtétele alatt?',
      visual: {
        type: 'table',
        caption: 'A kisbusz fogyasztása',
        headers: ['Megtett út', 'Üzemanyag'],
        rows: [
          ['20 km', '4 liter'],
          ['40 km', '8 liter'],
          ['60 km', '12 liter'],
          ['150 km', '?']
        ]
      },
      options: ['24 liter', '28 liter', '30 liter', '32 liter'],
      answer: '30 liter',
      keywords: ['egyenes arányosság', 'táblázat', 'változók kapcsolata'],
      solution: `Ha 20 km-en 4 liter fogy, akkor feleakkora távon, **10 km-en** feleannyi:
- 4 : 2 = **2 liter**

A 150 km pontosan 15-ször 10 km, ezért:
- 15 · 2 = **30 liter**

*Másik út: 150 km = 60 km + 60 km + 30 km → 12 + 12 + 6 = 30 liter.*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '2.2',
      title: 'Autó üzemanyag',
      difficulty: 4,
      scenario: 'Egy autó tankja **50 liter** benzinnel van feltöltve. 100 km-enként **7 litert** fogyaszt.',
      question: 'Hány liter marad a tankban **300 km** megtétele után?',
      visual: {
        type: 'table',
        caption: 'Fogyasztás kilométerenként',
        headers: ['Megtett út (km)', 'Elhasznált (l)', 'Maradék (l)'],
        rows: [
          ['0', '0', '50'],
          ['100', '7', '43'],
          ['200', '14', '36'],
          ['300', '?', '?']
        ]
      },
      options: ['21 l', '28 l', '29 l', '36 l'],
      answer: '29 l',
      keywords: ['változók közötti kapcsolat', 'fogyasztás'],
      solution: `**Számítás:**

300 km-re: $\\dfrac{300}{100} \\cdot 7 = 21$ liter fogyasztás.

Maradék: $50 - 21 = \\mathbf{29}$ liter.`
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '2.2',
      title: 'Átlagsebesség és menetidő',
      difficulty: 4,
      scenario: 'A táblázat azt mutatja, hogy két város közötti útvonalat különböző állandó átlagsebességekkel mennyi idő alatt tesz meg egy jármű.',
      question: 'Mekkora átlagsebességgel kell haladni ahhoz, hogy az út pontosan **2,5 óra** alatt meglegyen?',
      visual: {
        type: 'table',
        caption: 'Menetidő a sebesség függvényében',
        headers: ['Átlagsebesség (km/h)', '40', '60', '90', '?'],
        rows: [
          ['Menetidő (óra)', '4,5', '3', '2', '2,5']
        ]
      },
      options: ['70 km/h', '72 km/h', '75 km/h', '80 km/h'],
      answer: '72 km/h',
      keywords: ['fordított arányosság', 'sebesség', 'változók közötti kapcsolat'],
      solution: `A sebesség és a menetidő **fordítottan arányos**, szorzatuk állandó (a megtett út hossza):
$$s = 40 \\cdot 4{,}5 = 60 \\cdot 3 = 90 \\cdot 2 = 180\\text{ km}.$$

2,5 órás menetidőhöz szükséges átlagsebesség:
$$v = \\frac{180}{2{,}5} = \\frac{360}{5} = \\mathbf{72}\\text{ km/h}.$$

*A 75 km/h a 60 és 90 km/h számtani közepe — fordított arányosságnál azonban nem vehető egyszerű átlag, a szorzatnak kell állandónak maradnia.*`
    }
  }
};
