export default {
  id: 'H-A-47',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '2.2',
      title: 'Kisvasút kocsijainak számozása',
      difficulty: 2,
      scenario: 'Az erdei kisvasút kocsijaiban sorban számozzák az üléseket. Az 1. kocsiban a 16-os, a 2.-ban a 32-es, a 3.-ban a 48-as, a 4.-ben a 64-es az utolsó ülés.',
      question: 'Hányas az utolsó ülés az **5. kocsiban**?',
      visual: {
        type: 'sequence',
        elements: ['16', '32', '48', '64', '?']
      },
      options: ['72-es', '76-os', '80-as', '84-es'],
      answer: '80-as',
      keywords: ['sorozat', 'következő elem', 'szabály'],
      solution: `Minden kocsiban ugyanannyi ülés van:
- 32 − 16 = 16 ülés kocsinként.

Az 5. kocsi utolsó ülése: 64 + 16 = **80-as**.`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Vonatkocsi — ülések',
      difficulty: 4,
      scenario: 'A vonat minden kocsijában **48 ülés** van. Az első kocsiban **12 utas** ült le; minden további kocsiban **6-tal több** utas foglal helyet.',
      question: 'Hány utas ül a **7. kocsiban**?',
      visual: {
        type: 'sequence',
        elements: ['12', '18', '24', '30', '...', '?']
      },
      options: ['42', '44', '46', '48'],
      answer: '48',
      keywords: ['sorozat', 'n-edik tag'],
      solution: '$a_7 = 12 + 6 \\cdot 6 = \\mathbf{48}$ utas.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Osztálykirándulás költségkerete',
      difficulty: 4,
      scenario: 'Egy osztálykirándulásra a közös kasszában **95 000 Ft** áll rendelkezésre. A busz bérlése fix **48 000 Ft**, a múzeumi belépő pedig **1600 Ft/fő**.',
      question: 'Legfeljebb hány diák vehet részt a kiránduláson ebből a keretből?',
      visual: {
        type: 'table',
        caption: 'Kirándulás költségterve',
        headers: ['Tétel', 'Összeg'],
        rows: [
          ['Buszbérlés (fix)', '48 000 Ft'],
          ['Múzeumi belépő', '1600 Ft / fő'],
          ['Rendelkezésre álló keret', '95 000 Ft']
        ]
      },
      options: ['28 fő', '29 fő', '30 fő', '59 fő'],
      answer: '29 fő',
      keywords: ['egyenlőtlenség', 'lefelé kerekítés', 'költségvetés'],
      solution: `Jelölje $n$ a résztvevő diákok számát! A teljes költség nem haladhatja meg a 95 000 Ft-ot:
$$48\\,000 + 1600 \\cdot n \\le 95\\,000$$
$$1600 \\cdot n \\le 47\\,000$$
$$n \\le 47\\,000 : 1600 = 29{,}375.$$

Mivel csak egész számú diák mehet, és 30 fő már túllépné a keretet ($48\\,000 + 48\\,000 = 96\\,000 > 95\\,000$), legfeljebb **29 fő** vehet részt.

*A 30 fő hibás felfelé kerekítés, az 59 fő pedig akkor jön ki, ha elfelejtjük levonni a buszbérlés díját.*`
    }
  }
};
