export default {
  id: 'M-K-45',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '3.5',
      title: 'Muffinok dobozolása — melyik hamis?',
      difficulty: 6,
      scenario: 'Anya **60 muffint** sütött, és egyforma dobozokba akarja csomagolni őket úgy, hogy **ne maradjon ki** egyetlen muffin sem.',
      question: 'Melyik állítás **hamis**?',
      visual: {
        type: 'table',
        caption: 'Elérhető dobozméretek',
        headers: ['Doboz típusa', 'Befogadóképesség'],
        rows: [
          ['Kis doboz', '4 db'],
          ['Ötös doboz', '5 db'],
          ['Hatos doboz', '6 db'],
          ['Nyolcas doboz', '8 db']
        ]
      },
      options: [
        '4-es dobozokba maradék nélkül el tudja rakni, 15 doboz kell.',
        '5-ös dobozokba maradék nélkül el tudja rakni, 12 doboz kell.',
        '6-os dobozokba maradék nélkül el tudja rakni, 10 doboz kell.',
        '8-as dobozokba maradék nélkül el tudja rakni, 8 doboz kell.'
      ],
      answer: '8-as dobozokba maradék nélkül el tudja rakni, 8 doboz kell.',
      keywords: ['oszthatóság', 'maradék', 'állítás értékelése'],
      solution: `Ellenőrizzük a szorzatokat:
- 15 · 4 = **60** (igaz, nincs maradék)
- 12 · 5 = **60** (igaz, nincs maradék)
- 10 · 6 = **60** (igaz, nincs maradék)
- 8 · 8 = **64**, nem 60! (60 : 8 = 7, maradék **4** muffin.)

Tehát a 8-as dobozokról szóló állítás **hamis**.

*Vigyázz: a kérdés a HAMIS állítást keresi, nem az igazat!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.5',
      title: 'Hányadosok ellenőrzése — bizonyítás',
      difficulty: 6,
      scenario: 'Három állítás hangzik el egy prezentáción: (I) **Minden 6-tal osztható szám osztható 3-mal.** (II) **Minden 3-mal osztható szám osztható 6-tal.** (III) **Ha egy szám osztható 2-vel és 3-mal, akkor osztható 6-tal.**',
      question: 'Melyik állítás **igaz**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'I',
            formula: '6|n ⇒ 3|n',
            result: '?'
          },
          {
            label: 'II',
            formula: '3|n ⇒ 6|n',
            result: '?'
          },
          {
            label: 'III',
            formula: '2|n ∧ 3|n ⇒ 6|n',
            result: '?'
          }
        ]
      },
      options: ['Csak I', 'I és III', 'II és III', 'Mind a három'],
      answer: 'I és III',
      keywords: ['érvelés', 'oszthatóság'],
      solution: `**I igaz:** $6|n \\Rightarrow n = 6k = 3(2k) \\Rightarrow 3|n$.

**II hamis:** ellenpélda $n=9$: $3|9$, de $6 \\nmid 9$.

**III igaz:** ha $2|n$ és $3|n$ és $\\gcd(2,3)=1$, akkor $6|n$.

Helyes: **I és III**.`
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '3.5',
      title: 'Negatív törtek a számegyenesen',
      difficulty: 6,
      scenario: 'A számegyenesen egyenlő közű beosztásokkal megjelöltük az $a$, $b$ és $c$ számok helyét.',
      question: 'Melyik állítás **HAMIS** a számegyenes alapján?',
      visual: {
        type: 'numberLine',
        min: -2,
        max: 2,
        divisions: 8,
        labelEvery: 2,
        points: [
          {
            x: -1.5,
            label: 'a'
          },
          {
            x: -0.5,
            label: 'b'
          },
          {
            x: 0.5,
            label: 'c'
          }
        ]
      },
      options: ['a · b > c', 'b + c = 0', 'a : b = 3', 'a² < 4 · c'],
      answer: 'a² < 4 · c',
      keywords: ['számegyenes', 'negatív számok', 'állítások értékelése'],
      solution: `A $-2$ és $2$ közötti 4 egységnyi szakasz 8 egyenlő részre van osztva, így egy beosztás $0{,}5$.
A leolvasható értékek: $a = -1{,}5$, $b = -0{,}5$, $c = 0{,}5$.

Ellenőrizzük az állításokat:
- $a \\cdot b > c$: $(-1{,}5) \\cdot (-0{,}5) = 0{,}75 > 0{,}5$ → **IGAZ**.
- $b + c = 0$: $-0{,}5 + 0{,}5 = 0$ → **IGAZ**.
- $a : b = 3$: $(-1{,}5) : (-0{,}5) = 3$ → **IGAZ**.
- $a^2 < 4 \\cdot c$: $(-1{,}5)^2 = 2{,}25$, míg $4 \\cdot 0{,}5 = 2$, és $2{,}25 < 2$ → **HAMIS**.

*Gyakori hiba, hogy a negatív szám négyzetét is negatívnak vesszük ($-2{,}25$), holott $(-1{,}5)^2 = +2{,}25$.*`
    }
  }
};
