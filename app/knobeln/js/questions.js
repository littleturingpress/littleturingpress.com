// Question bank. Each question:
// { id, level, source: "own" | "kaenguru", points: 3|4|5, topic, text, svg?, options[5], answer (index),
//   similar (generator key for "Ähnliche Aufgabe"), explanation (shown when right), hint (before answering), steps[] (help after a wrong answer; does not give the final answer) }
// Official problems (after permission) get source: "kaenguru" and are labelled in the UI.
window.TOPICS = ["Zahlen", "Sachaufgaben", "Logik", "Kombinatorik", "Zeit", "Muster", "Geometrie", "Würfel & Raum", "Falten & Spiegeln", "Wege"];

const sq = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ffd166" stroke="#13294b" stroke-width="2"/>`;
const lShape = (n, ox) => {
  let r = "";
  for (let i = 0; i < n; i++) r += sq(ox, 10 + (2 - (n - 1) + i) * 18 + 18, 18); // column, bottom-aligned
  for (let i = 1; i < n; i++) r += sq(ox + i * 18, 10 + 3 * 18, 18); // row to the right
  return r;
};

window.STATIC_QUESTIONS = [
  { id: "o34-001", level: "3-4", source: "own", similar: "order", points: 3, topic: "Logik",
    text: "Lena, Tom und Mia sind unterschiedlich groß. Lena ist größer als Tom. Mia ist kleiner als Tom. Wer ist am größten?",
    options: ["Lena", "Tom", "Mia", "Alle sind gleich groß", "Das kann man nicht wissen"], answer: 0,
    explanation: "Lena > Tom und Tom > Mia. Also ist Lena am größten.",
    hint: "Male drei Striche untereinander: der größte oben, der kleinste unten.",
    steps: ["Lena ist größer als Tom: Lena steht über Tom.", "Mia ist kleiner als Tom: Mia steht unter Tom.", "Wer steht jetzt ganz oben?"] },

  { id: "o34-002", level: "3-4", source: "own", similar: "weekday", points: 3, topic: "Zeit",
    text: "Heute ist Mittwoch. Welcher Wochentag ist in 10 Tagen?",
    options: ["Montag", "Freitag", "Samstag", "Sonntag", "Mittwoch"], answer: 2,
    explanation: "In 7 Tagen ist wieder Mittwoch. 3 Tage später ist Samstag.",
    hint: "Nach 7 Tagen ist wieder derselbe Wochentag.",
    steps: ["10 Tage = 7 Tage + 3 Tage.", "Nach 7 Tagen ist wieder Mittwoch.", "Zähle von Mittwoch aus noch 3 Tage weiter: Donnerstag, Freitag, …"] },

  { id: "o34-003", level: "3-4", source: "own", similar: "squares", points: 3, topic: "Geometrie",
    text: "Wie viele Quadrate siehst du im Bild? (Auch große Quadrate zählen!)",
    svg: `<svg viewBox="0 0 140 140" width="140" height="140"><rect x="10" y="10" width="120" height="120" fill="#ffd166" stroke="#13294b" stroke-width="3"/><line x1="70" y1="10" x2="70" y2="130" stroke="#13294b" stroke-width="3"/><line x1="10" y1="70" x2="130" y2="70" stroke="#13294b" stroke-width="3"/></svg>`,
    options: ["4", "5", "6", "8", "9"], answer: 1,
    explanation: "4 kleine Quadrate und 1 großes Quadrat. Zusammen 5.",
    hint: "Vergiss das große Quadrat außen nicht!",
    steps: ["Zähle zuerst die kleinen Quadrate.", "Suche dann Quadrate, die aus mehreren kleinen bestehen.", "Zähle beides zusammen."] },

  { id: "o34-004", level: "3-4", source: "own", similar: "sequence", points: 3, topic: "Muster",
    text: "Welche Zahl kommt als Nächstes? 2, 5, 8, 11, …",
    options: ["12", "13", "14", "15", "16"], answer: 2,
    explanation: "Es kommt immer 3 dazu. 11 + 3 = 14.",
    hint: "Wie viel kommt von einer Zahl zur nächsten dazu?",
    steps: ["Von 2 nach 5: +3. Von 5 nach 8: +3.", "Das Muster ist also immer +3.", "Rechne 11 + 3."] },

  { id: "o34-005", level: "3-4", source: "own", similar: "dice", points: 3, topic: "Würfel & Raum",
    text: "Bei einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7. Oben liegt die 2. Welche Zahl liegt unten?",
    options: ["1", "3", "4", "5", "6"], answer: 3,
    explanation: "2 + 5 = 7. Also liegt die 5 unten.",
    hint: "Welche Zahl ergibt mit 2 zusammen 7?",
    steps: ["Gegenüberliegende Seiten ergeben 7.", "Oben liegt 2. Unten liegt also 7 − 2.", "Rechne 7 − 2."] },

  { id: "o34-006", level: "3-4", source: "own", similar: "pricediff", points: 4, topic: "Sachaufgaben",
    text: "Ein Bleistift und ein Radiergummi kosten zusammen 1,10 €. Der Bleistift kostet 1 € mehr als der Radiergummi. Wie viel kostet der Radiergummi?",
    options: ["5 Cent", "10 Cent", "15 Cent", "50 Cent", "1 €"], answer: 0,
    explanation: "Radiergummi 5 Cent, Bleistift 1,05 €. Zusammen 1,10 €, und der Unterschied ist 1 €. (10 Cent wäre falsch: dann wäre der Bleistift 1,10 € und zusammen 1,20 €.)",
    hint: "Achtung, Falle! 10 Cent ist nicht richtig. Prüfe deine Antwort.",
    steps: ["Probiere 10 Cent: Dann kostet der Bleistift 1,10 €. Zusammen 1,20 €. Zu viel!", "Der Radiergummi muss also weniger kosten.", "Probiere kleinere Preise, bis die Summe genau 1,10 € ist und der Bleistift genau 1 € mehr kostet."] },

  { id: "o34-007", level: "3-4", source: "own", similar: "outfits", points: 4, topic: "Kombinatorik",
    text: "Ben hat 3 T-Shirts und 2 Hosen. Wie viele verschiedene Kombinationen aus einem T-Shirt und einer Hose kann er anziehen?",
    options: ["5", "6", "8", "9", "12"], answer: 1,
    explanation: "Zu jedem der 3 T-Shirts passen 2 Hosen: 3 · 2 = 6.",
    hint: "Lege jedes T-Shirt mit jeder Hose zusammen.",
    steps: ["Nimm T-Shirt 1: Es passt zu Hose 1 und zu Hose 2. Das sind 2 Kombinationen.", "Bei T-Shirt 2 und T-Shirt 3 ist es genauso.", "Rechne: 3 T-Shirts mal 2 Hosen."] },

  { id: "o34-008", level: "3-4", source: "own", points: 4, topic: "Logik",
    text: "Anna, Ben und Cem haben je ein Haustier: eine Katze, einen Hund und einen Hasen. Anna hat keinen Hund. Ben hat weder einen Hund noch eine Katze. Wer hat den Hund?",
    options: ["Anna", "Ben", "Cem", "Anna oder Cem", "Das kann man nicht wissen"], answer: 2,
    explanation: "Ben hat den Hasen. Anna hat keinen Hund, also die Katze. Für Cem bleibt der Hund.",
    hint: "Beginne mit Ben. Über ihn weißt du am meisten.",
    steps: ["Ben hat keinen Hund und keine Katze. Welches Tier bleibt für Ben?", "Anna hat keinen Hund. Der Hase ist schon weg. Welches Tier hat Anna?", "Welches Tier bleibt für Cem?"] },

  { id: "o34-009", level: "3-4", source: "own", similar: "triangles", points: 4, topic: "Geometrie",
    text: "Wie viele Dreiecke siehst du im Bild?",
    svg: `<svg viewBox="0 0 160 130" width="160" height="130"><polygon points="80,10 150,120 10,120" fill="#ffd166" stroke="#13294b" stroke-width="3" stroke-linejoin="round"/><line x1="80" y1="10" x2="80" y2="120" stroke="#13294b" stroke-width="3"/></svg>`,
    options: ["2", "3", "4", "5", "6"], answer: 1,
    explanation: "Das linke Dreieck, das rechte Dreieck und das große Dreieck: 3.",
    hint: "Zähle auch das große Dreieck außen.",
    steps: ["Die Linie teilt das Bild in ein linkes und ein rechtes Dreieck.", "Zusammen bilden beide auch ein Dreieck: das große.", "Zähle alle Dreiecke zusammen."] },

  { id: "o34-010", level: "3-4", source: "own", similar: "think", points: 4, topic: "Zahlen",
    text: "Lotta hat eine Geheimzahl. Sie verdoppelt sie und addiert 6. Das Ergebnis ist 20. Wie heißt Lottas Geheimzahl?",
    options: ["5", "7", "8", "10", "13"], answer: 1,
    explanation: "Rückwärts rechnen: 20 − 6 = 14, und 14 : 2 = 7.",
    hint: "Rechne rückwärts: Mache jeden Schritt rückgängig.",
    steps: ["Am Ende kommt 20 heraus.", "Vorher wurde 6 addiert. Rückgängig: 20 − 6.", "Vorher wurde verdoppelt. Rückgängig: halbiere das Ergebnis."] },

  { id: "o34-011", level: "3-4", source: "own", similar: "clock", points: 4, topic: "Zeit",
    text: "Ein Film beginnt um 16:45 Uhr und dauert 1 Stunde und 30 Minuten. Wann endet er?",
    options: ["17:15 Uhr", "17:75 Uhr", "18:00 Uhr", "18:15 Uhr", "18:45 Uhr"], answer: 3,
    explanation: "16:45 + 1 Stunde = 17:45. Plus 30 Minuten = 18:15.",
    hint: "Rechne zuerst die ganze Stunde dazu, dann die Minuten.",
    steps: ["16:45 + 1 Stunde = 17:45.", "Jetzt noch 30 Minuten dazu.", "Achtung: Eine Stunde hat nur 60 Minuten. 45 + 30 = 75 Minuten = 1 Stunde und 15 Minuten."] },

  { id: "o34-012", level: "3-4", source: "own", points: 5, topic: "Logik",
    text: "Genau ein Kind hat den Ball, und genau ein Kind lügt. Ali sagt: „Ben hat den Ball.“ Ben sagt: „Cleo hat den Ball.“ Cleo sagt: „Ich habe den Ball nicht.“ Wer hat den Ball?",
    options: ["Ali", "Ben", "Cleo", "Niemand", "Das kann man nicht wissen"], answer: 1,
    explanation: "Probiere alle Fälle. Hat Ben den Ball, lügt nur Ben. Hat Ali oder Cleo den Ball, lügen zwei Kinder. Also hat Ben den Ball.",
    hint: "Probiere es aus: Nimm an, Ali hat den Ball. Wer lügt dann?",
    steps: ["Fall 1: Ali hat den Ball. Prüfe jeden Satz: Wer sagt die Wahrheit, wer lügt?", "Fall 2: Ben hat den Ball. Prüfe wieder alle drei Sätze.", "Fall 3: Cleo hat den Ball. Prüfe wieder.", "Richtig ist der Fall, in dem genau EIN Kind lügt."] },

  { id: "o34-013", level: "3-4", source: "own", points: 5, topic: "Kombinatorik",
    text: "Mia bildet dreistellige Zahlen aus den Ziffern 1, 2 und 3. Jede Ziffer kommt genau einmal vor. Wie viele dieser Zahlen sind größer als 200?",
    options: ["2", "3", "4", "5", "6"], answer: 2,
    explanation: "Alle Zahlen: 123, 132, 213, 231, 312, 321. Größer als 200 sind 213, 231, 312, 321: also 4.",
    hint: "Schreibe alle möglichen Zahlen auf. Es sind nicht viele.",
    steps: ["Beginne mit 1 vorne: 123, 132.", "Dann mit 2 vorne und mit 3 vorne.", "Streiche alle Zahlen, die kleiner als 200 sind. Zähle den Rest."] },

  { id: "o34-014", level: "3-4", source: "own", similar: "farm", points: 5, topic: "Sachaufgaben",
    text: "Im Stall von Opa Karl stehen nur Hühner und Kühe. Zusammen haben sie 10 Köpfe und 28 Beine. Wie viele Kühe sind es?",
    options: ["3", "4", "5", "6", "7"], answer: 1,
    explanation: "Hätten alle 10 Tiere 2 Beine, wären es 20 Beine. Es fehlen 8 Beine. Jede Kuh hat 2 Beine mehr: 8 : 2 = 4 Kühe.",
    hint: "Stell dir vor, alle Tiere wären Hühner.",
    steps: ["10 Hühner haben 10 · 2 = 20 Beine.", "Es sind aber 28 Beine. Wie viele Beine fehlen?", "Jede Kuh hat 2 Beine mehr als ein Huhn. Wie viele Kühe braucht man für die fehlenden Beine?"] },

  { id: "o34-015", level: "3-4", source: "own", similar: "growth", points: 5, topic: "Muster",
    text: "So geht das Muster weiter. Wie viele Quadrate hat die 10. Figur?",
    svg: `<svg viewBox="0 0 230 100" width="230" height="100">${lShape(1, 10)}${lShape(2, 60)}${lShape(3, 130)}<text x="19" y="98" font-size="12" fill="currentColor">1</text><text x="78" y="98" font-size="12" fill="currentColor">2</text><text x="157" y="98" font-size="12" fill="currentColor">3</text></svg>`,
    options: ["17", "19", "20", "21", "30"], answer: 1,
    explanation: "Die Figuren haben 1, 3, 5 … Quadrate: jedes Mal 2 mehr. Figur 10 hat 1 + 9 · 2 = 19 Quadrate.",
    hint: "Zähle die Quadrate in Figur 1, 2 und 3. Was kommt jedes Mal dazu?",
    steps: ["Figur 1: 1 Quadrat. Figur 2: 3. Figur 3: 5.", "Jedes Mal kommen 2 Quadrate dazu.", "Von Figur 1 bis Figur 10 kommen 9-mal 2 Quadrate dazu. Rechne 1 + 9 · 2."] },
];
