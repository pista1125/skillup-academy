export default {
  id: 'S-T-03',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Áprilisi időjárás',
      difficulty: 2,
      scenario: 'Panni április minden napján feljegyezte, milyen volt az időjárás. A 30 nap adatait oszlopdiagramra rajzolta.',
      question: 'Hány nap **nem volt napos** áprilisban?',
      visual: {
        type: 'barChart',
        yLabel: 'Napok száma',
        yMax: 16,
        bars: [
          {
            label: 'Napos',
            value: 14,
            color: '#f59e0b'
          },
          {
            label: 'Felhős',
            value: 8,
            color: '#94a3b8'
          },
          {
            label: 'Esős',
            value: 6,
            color: '#3b82f6'
          },
          {
            label: 'Szeles',
            value: 2,
            color: '#06b6d4'
          }
        ]
      },
      options: ['14 nap', '16 nap', '18 nap', '22 nap'],
      answer: '16 nap',
      keywords: ['oszlopdiagram', 'leolvasás', 'összeadás'],
      solution: `A nem napos napok a felhős, az esős és a szeles napok:
8 + 6 + 2 = **16 nap**.

*(Ellenőrzés: a 30 napból 14 volt napos, tehát 30 − 14 = 16 nap nem volt napos.)*`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Időjárás — kördiagram',
      difficulty: 3,
      scenario: 'Egy hónap 30 napjának időjárását a kördiagram mutatja.',
      question: 'Hány **napos** nap volt a hónapban?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Napos (50%)',
            value: 50,
            color: '#facc15'
          },
          {
            label: 'Felhős (30%)',
            value: 30,
            color: '#9ca3af'
          },
          {
            label: 'Esős (20%)',
            value: 20,
            color: '#2563eb'
          }
        ]
      },
      options: ['10 nap', '12 nap', '15 nap', '20 nap'],
      answer: '15 nap',
      keywords: ['kördiagram', 'százalék', 'adatleolvasás'],
      solution: `**Százalékalap-számítás:**

A napos napok a hónap **50%-át** tették ki, és a hónap **30 napos**.

$$30 \\cdot \\tfrac{50}{100} = 15$$

**A helyes válasz: 15 nap.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Havi zsebpénz elosztása — kördiagram',
      difficulty: 2,
      scenario: 'Ádám havonta **20 000 Ft** zsebpénzt kap. A kördiagram azt mutatja, hogyan osztja be ezt az összeget.',
      question: 'Hány forintot költ Ádám havonta sportra?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Sport',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Könyv',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Megtakarítás',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Mozi',
            value: 15,
            color: '#ef4444'
          }
        ]
      },
      options: ['3 500 Ft', '5 000 Ft', '7 000 Ft', '8 500 Ft'],
      answer: '7 000 Ft',
      keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
      solution: `A kördiagramról leolvasható, hogy a sport részesedése **35%**.

$$20\\,000 \\cdot 0{,}35 = 200 \\cdot 35 = \\mathbf{7\\,000}\\text{ Ft}.$$

*A 3 500 Ft 10 000 Ft-nak a 35%-a lenne, az 5 000 Ft pedig a 25%-os kategóriák (könyv, megtakarítás) értéke.*`
    }
  }
};
