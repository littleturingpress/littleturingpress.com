// Batch 2: new original problems, written from the problem-type catalogue (types that were missing in batch 1).
(function () {
  const C = (x, y, t, fill) => `<circle cx="${x}" cy="${y}" r="17" fill="${fill || "#fff"}" stroke="#13294b" stroke-width="2.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#13294b">${t}</text>`;
  const cell = (r, c, t, s, fill) => `<rect x="${10 + c * s}" y="${10 + r * s}" width="${s}" height="${s}" fill="${fill || "#fff"}" stroke="#13294b" stroke-width="2"/>${t ? `<text x="${10 + c * s + s / 2}" y="${10 + r * s + s / 2 + 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#13294b">${t}</text>` : ""}`;

  // net of a cube (staircase shape)
  const NET = [[0, 0, "1"], [0, 1, "2"], [1, 1, "3"], [1, 2, "4"], [2, 2, "5"], [2, 3, "6"]];
  const netSvg = `<svg viewBox="0 0 176 128" width="176" height="128">${NET.map(([r, c, t]) => cell(r, c, t, 36, "#ffd166")).join("")}</svg>`;

  // 2 x 3 street grid from A (bottom left) to B (top right)
  let grid = `<svg viewBox="0 0 200 150" width="200" height="150">`;
  for (let i = 0; i <= 3; i++) grid += `<line x1="${25 + i * 50}" y1="25" x2="${25 + i * 50}" y2="125" stroke="#13294b" stroke-width="4" stroke-linecap="round"/>`;
  for (let j = 0; j <= 2; j++) grid += `<line x1="25" y1="${25 + j * 50}" x2="175" y2="${25 + j * 50}" stroke="#13294b" stroke-width="4" stroke-linecap="round"/>`;
  grid += `<circle cx="25" cy="125" r="11" fill="#ef476f"/><text x="25" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">A</text><circle cx="175" cy="25" r="11" fill="#06a77d"/><text x="175" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">B</text></svg>`;

  // wire cube with ant and sugar
  const cubeSvg = `<svg viewBox="0 0 170 160" width="170" height="160" fill="none" stroke="#13294b" stroke-width="3" stroke-linejoin="round">
    <path d="M30 60 L100 60 L100 130 L30 130 Z"/><path d="M30 60 L65 25 L135 25 L100 60"/><path d="M100 130 L135 95 L135 25"/>
    <path d="M30 130 L65 95 L65 25 M65 95 L135 95" stroke-dasharray="6 6" stroke-width="2"/>
    <circle cx="30" cy="130" r="9" fill="#ef476f" stroke="none"/><circle cx="135" cy="25" r="9" fill="#06a77d" stroke="none"/>
    <text x="14" y="152" font-size="13" fill="#13294b" stroke="none">Ameise</text><text x="118" y="14" font-size="13" fill="#13294b" stroke="none">Zucker</text></svg>`;

  // 2 x 3 grid of matchsticks
  let match = `<svg viewBox="0 0 190 130" width="190" height="130">`;
  const stick = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c98a2b" stroke-width="6" stroke-linecap="round"/>`;
  for (let r = 0; r <= 2; r++) for (let c = 0; c < 3; c++) match += stick(20 + c * 50 + 6, 15 + r * 50, 20 + (c + 1) * 50 - 6, 15 + r * 50);
  for (let r = 0; r < 2; r++) for (let c = 0; c <= 3; c++) match += stick(20 + c * 50, 15 + r * 50 + 6, 20 + c * 50, 15 + (r + 1) * 50 - 6);
  for (let r = 0; r <= 2; r++) for (let c = 0; c <= 3; c++) match += `<circle cx="${20 + c * 50}" cy="${15 + r * 50}" r="0"/>`;
  match += `</svg>`;

  // L shape of 5 unit squares (1 cm each)
  const L5 = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]];
  const lSvg = `<svg viewBox="0 0 150 150" width="150" height="150">${L5.map(([r, c]) => cell(r, c, "", 40, "#ffd166")).join("")}<text x="22" y="146" font-size="12" fill="currentColor">1 Kästchen = 1 cm</text></svg>`;

  // magic triangle: numbers 1-6, each side sums to 10
  const tri = `<svg viewBox="0 0 200 175" width="200" height="175"><polygon points="100,25 30,150 170,150" fill="none" stroke="#13294b" stroke-width="2.5"/>
    ${C(100, 25, "1")}${C(65, 88, "")}${C(135, 88, "?", "#ffd166")}${C(30, 150, "3")}${C(100, 150, "2")}${C(170, 150, "")}</svg>`;

  // 4 x 4 sudoku
  const SG = [[1, 2, 0, 4], [0, 4, "?", 0], [0, 0, 4, 0], [4, 0, 0, 1]];
  let sud = `<svg viewBox="0 0 168 168" width="168" height="168">`;
  SG.forEach((row, r) => row.forEach((v, c) => { sud += cell(r, c, v || "", 37, v === "?" ? "#ffd166" : "#fff"); }));
  sud += `<rect x="10" y="10" width="148" height="148" fill="none" stroke="#13294b" stroke-width="4"/><line x1="84" y1="10" x2="84" y2="158" stroke="#13294b" stroke-width="4"/><line x1="10" y1="84" x2="158" y2="84" stroke="#13294b" stroke-width="4"/></svg>`;

  // bead chain: rot blau blau gelb ...
  const BC = { rot: "#ef476f", blau: "#3a6ff7", gelb: "#ffd166" }, BEADS = ["rot", "blau", "blau", "gelb"];
  let beads = `<svg viewBox="0 0 250 50" width="250" height="50"><line x1="10" y1="25" x2="240" y2="25" stroke="#13294b" stroke-width="2"/>`;
  for (let i = 0; i < 8; i++) beads += `<circle cx="${22 + i * 28}" cy="25" r="11" fill="${BC[BEADS[i % 4]]}" stroke="#13294b" stroke-width="2"/>`;
  beads += `<text x="238" y="30" font-size="16" fill="currentColor">…</text></svg>`;

  window.STATIC_QUESTIONS.push(
    { id: "o34-016", level: "3-4", source: "own", points: 3, topic: "Logik",
      text: "Auf einem Regal stehen vier Gläser nebeneinander: Honig, Marmelade, Senf und Gurken. Der Honig steht ganz links. Der Senf steht nicht neben dem Honig. Die Gurken stehen rechts vom Senf. Was steht direkt neben dem Honig?",
      options: ["Marmelade", "Senf", "Gurken", "Nichts", "Das kann man nicht wissen"], answer: 0,
      explanation: "Der Senf kann nicht auf Platz 2 stehen. Rechts vom Senf müssen noch die Gurken Platz haben, also: Senf auf 3, Gurken auf 4. Für Platz 2 bleibt die Marmelade.",
      hint: "Zeichne vier Plätze nebeneinander und trage den Honig auf Platz 1 ein.",
      steps: ["Der Honig steht auf Platz 1.", "Der Senf steht nicht neben dem Honig. Welche Plätze bleiben für den Senf?", "Die Gurken stehen rechts vom Senf. Auf welchem Platz muss der Senf dann stehen?", "Welches Glas bleibt für Platz 2?"] },

    { id: "o34-017", level: "3-4", source: "own", points: 4, topic: "Logik",
      text: "Fünf Kinder stehen in einer Schlange vor dem Eiswagen: Mila, Tarek, Jonas, Ella und Paul. Jonas steht ganz hinten. Mila steht direkt vor Tarek. Ella steht zwischen Mila und Jonas, aber nicht direkt neben Jonas. Wer steht direkt vor Jonas?",
      options: ["Mila", "Tarek", "Ella", "Paul", "Das kann man nicht wissen"], answer: 3,
      explanation: "Jonas steht auf Platz 5. Ella darf nicht auf Platz 4 stehen und muss hinter Mila stehen. Das klappt nur so: Mila 1, Tarek 2, Ella 3. Paul steht auf Platz 4, direkt vor Jonas.",
      hint: "Male 5 Plätze. Platz 1 ist vorn am Eiswagen. Wo steht Jonas?",
      steps: ["Jonas steht auf Platz 5.", "Ella steht nicht direkt neben Jonas. Also ist Ella nicht auf Platz 4.", "Mila steht vor Ella, und Tarek steht direkt hinter Mila. Probiere aus, wo Mila, Tarek und Ella stehen können.", "Wer bleibt für Platz 4 übrig?"] },

    { id: "o34-018", level: "3-4", source: "own", points: 5, topic: "Logik",
      text: "Anton, Berta, Can und Dina sind beim Wettlauf auf den Plätzen 1 bis 4 gelandet. Anton sagt: „Ich war nicht Letzter.“ Berta sagt: „Ich kam direkt hinter Dina ins Ziel.“ Can sagt: „Ich war schneller als Anton.“ Dina sagt: „Ich war nicht Erste.“ Alle sagen die Wahrheit. Wer hat gewonnen?",
      options: ["Anton", "Berta", "Can", "Dina", "Das kann man nicht wissen"], answer: 2,
      explanation: "Dina ist nicht Erste, und Berta kommt direkt nach Dina. Bei Dina 2, Berta 3 müsste Anton Letzter sein – das geht nicht. Also Dina 3, Berta 4. Can war schneller als Anton: Can 1, Anton 2.",
      hint: "Berta und Dina kommen direkt hintereinander. Probiere aus, wo die beiden sein können.",
      steps: ["Dina war nicht Erste. Berta kommt direkt nach Dina. Welche Plätze sind für Dina möglich?", "Fall Dina 2, Berta 3: Wo müssten Can und Anton sein? Ist das erlaubt?", "Fall Dina 3, Berta 4: Wo sind dann Can und Anton? Can war schneller als Anton."] },

    { id: "o34-019", level: "3-4", source: "own", points: 3, topic: "Sachaufgaben",
      text: "Ein Bus fährt mit 14 Kindern los. An der 1. Haltestelle steigen 5 Kinder aus und 3 Kinder ein. An der 2. Haltestelle steigen 6 Kinder ein und 2 Kinder aus. Wie viele Kinder sind jetzt im Bus?",
      options: ["12", "14", "15", "16", "18"], answer: 3,
      explanation: "14 − 5 + 3 = 12. Dann 12 + 6 − 2 = 16.",
      hint: "Rechne Haltestelle für Haltestelle.",
      steps: ["Am Anfang: 14 Kinder.", "1. Haltestelle: 5 weniger, 3 mehr.", "2. Haltestelle: 6 mehr, 2 weniger. Rechne weiter."] },

    { id: "o34-020", level: "3-4", source: "own", points: 4, topic: "Sachaufgaben",
      text: "Zum Ausflug fahren 27 Kinder und 3 Erwachsene mit Autos. In jedes Auto passen genau 4 Personen, der Fahrer zählt mit. Wie viele Autos werden mindestens gebraucht?",
      options: ["6", "7", "8", "9", "30"], answer: 2,
      explanation: "Zusammen sind es 30 Personen. 7 Autos haben nur 28 Plätze. Also braucht man 8 Autos (32 Plätze).",
      hint: "Vergiss die Erwachsenen nicht. Und: Niemand darf zurückbleiben!",
      steps: ["Wie viele Personen fahren mit? Zähle Kinder und Erwachsene.", "Wie viele Plätze haben 7 Autos? Reicht das?", "Wenn es nicht reicht, braucht man noch ein Auto mehr."] },

    { id: "o34-021", level: "3-4", source: "own", points: 5, topic: "Sachaufgaben",
      text: "Ein Frosch sitzt unten in einem Brunnen, der 10 m tief ist. Jeden Tag klettert er 3 m nach oben. Jede Nacht rutscht er 2 m nach unten. An welchem Tag kommt er oben an?",
      options: ["am 5. Tag", "am 7. Tag", "am 8. Tag", "am 9. Tag", "am 10. Tag"], answer: 2,
      explanation: "Nach jedem Tag mit Nacht ist er 1 m höher. Nach 7 Tagen und 7 Nächten ist er bei 7 m. Am 8. Tag klettert er 3 m und ist oben – er rutscht nicht mehr zurück.",
      hint: "Achtung, Falle! Wenn er oben ist, rutscht er nicht mehr zurück.",
      steps: ["Tag und Nacht zusammen: 3 m hoch, 2 m runter. Wie viel ist das?", "Schreibe auf, wie hoch er am Abend jedes Tages ist: Tag 1: 3 m, Tag 2: 4 m, …", "An welchem Tag erreicht er am Abend 10 m?"] },

    { id: "o34-022", level: "3-4", source: "own", points: 4, topic: "Sachaufgaben",
      text: "Eine Kerze ist 24 cm lang. Jede Stunde wird sie 3 cm kürzer. Lisa zündet sie um 17 Uhr an. Um wie viel Uhr ist die Kerze nur noch 9 cm lang?",
      options: ["20 Uhr", "21 Uhr", "22 Uhr", "23 Uhr", "24 Uhr"], answer: 2,
      explanation: "Die Kerze muss 24 − 9 = 15 cm abbrennen. Das dauert 15 : 3 = 5 Stunden. 17 Uhr + 5 Stunden = 22 Uhr.",
      hint: "Wie viele Zentimeter muss die Kerze abbrennen?",
      steps: ["24 cm am Anfang, 9 cm am Ende. Wie viel brennt ab?", "Jede Stunde 3 cm. Wie viele Stunden dauert das?", "Zähle die Stunden zu 17 Uhr dazu."] },

    { id: "o34-023", level: "3-4", source: "own", points: 4, topic: "Kombinatorik",
      text: "Fünf Kinder treffen sich zum Spielen. Jedes Kind gibt jedem anderen Kind genau einmal die Hand. Wie oft werden Hände geschüttelt?",
      options: ["5", "10", "15", "20", "25"], answer: 1,
      explanation: "Das 1. Kind schüttelt 4 Hände, das 2. noch 3 neue, das 3. noch 2, das 4. noch 1. Zusammen 4 + 3 + 2 + 1 = 10.",
      hint: "Zähle jeden Handschlag nur einmal: Wenn Ali Ben die Hand gibt, ist das derselbe Handschlag wie Ben – Ali.",
      steps: ["Das 1. Kind gibt 4 Kindern die Hand.", "Das 2. Kind hat dem 1. schon die Hand gegeben. Wie viele neue Handschläge hat es noch?", "Mache so weiter und zähle alles zusammen."] },

    { id: "o34-024", level: "3-4", source: "own", points: 5, topic: "Kombinatorik",
      text: "Wie viele Zahlen von 1 bis 50 enthalten mindestens eine Ziffer 3?",
      options: ["5", "13", "14", "15", "20"], answer: 2,
      explanation: "3, 13, 23, 43 und die zehn Zahlen 30 bis 39. Zusammen 4 + 10 = 14. (33 nur einmal zählen!)",
      hint: "Denke an die Dreißiger: 30, 31, 32, …",
      steps: ["Zahlen mit einer 3 hinten: 3, 13, 23, 33, 43.", "Zahlen mit einer 3 vorn: 30 bis 39. Wie viele sind das?", "Achtung: Die 33 hast du doppelt gezählt. Zähle sie nur einmal."] },

    { id: "o34-025", level: "3-4", source: "own", points: 4, topic: "Würfel & Raum",
      text: "Aus diesem Netz wird ein Würfel gefaltet. Welche Zahl liegt dann der 1 gegenüber?", svg: netSvg,
      options: ["2", "3", "4", "5", "6"], answer: 2,
      explanation: "Lege die 3 nach unten. Die 2 klappt nach hinten hoch, die 1 an die linke Seite. Die 4 klappt an die rechte Seite. Also liegen 1 und 4 gegenüber. (Ebenso 2 und 5, 3 und 6.)",
      hint: "Felder, die im Netz direkt nebeneinander liegen, sind im Würfel Nachbarn – nie Gegenüber.",
      steps: ["Die 2 berührt die 1. Die 2 liegt also nicht gegenüber.", "Lege die 3 als Boden hin. Klappe die anderen Felder in Gedanken hoch.", "Die 1 wird zu einer Seitenwand. Welche Seitenwand ist ihr gegenüber?"] },

    { id: "o34-026", level: "3-4", source: "own", points: 5, topic: "Würfel & Raum",
      text: "Ein großer Würfel wird aus 3 × 3 × 3 kleinen Würfeln gebaut. Dann wird er außen ganz rot angemalt. Wie viele kleine Würfel haben genau 2 rote Flächen?",
      options: ["6", "8", "12", "16", "24"], answer: 2,
      explanation: "Genau 2 rote Flächen haben die Würfel in der Mitte jeder Kante. Ein Würfel hat 12 Kanten, an jeder sitzt 1 solcher Würfel: 12.",
      hint: "Wo sitzen die Würfel mit 3 roten Flächen? Und wo die mit 2?",
      steps: ["Die Würfel an den Ecken haben 3 rote Flächen.", "Die Würfel in der Mitte einer Kante haben 2 rote Flächen.", "Wie viele Kanten hat ein Würfel? An jeder Kante sitzt genau ein Würfel in der Mitte."] },

    { id: "o34-027", level: "3-4", source: "own", points: 5, topic: "Wege",
      text: "Mia will auf den Straßen von A nach B laufen. Sie geht immer nur nach rechts oder nach oben. Wie viele verschiedene Wege gibt es?", svg: grid,
      options: ["5", "6", "8", "10", "12"], answer: 3,
      explanation: "Schreibe an jede Kreuzung, wie viele Wege dorthin führen. Jede Zahl ist die Summe von der Zahl links und der Zahl darunter. An B steht dann 10.",
      hint: "Schreibe an jede Kreuzung, auf wie vielen Wegen man dorthin kommt.",
      steps: ["An alle Kreuzungen in der untersten Reihe und ganz links kommt man nur auf 1 Weg. Schreibe eine 1 hin.", "An jede andere Kreuzung: Zahl von links + Zahl von unten.", "Rechne so bis B."] },

    { id: "o34-028", level: "3-4", source: "own", points: 5, topic: "Wege",
      text: "Eine Ameise sitzt an einer Ecke eines Würfels. Sie will auf den Kanten zum Zucker an der gegenüberliegenden Ecke laufen. Dazu braucht sie mindestens 3 Kanten. Wie viele verschiedene Wege mit genau 3 Kanten gibt es?", svg: cubeSvg,
      options: ["3", "4", "6", "8", "9"], answer: 2,
      explanation: "Für die 1. Kante hat die Ameise 3 Möglichkeiten. Danach gibt es jeweils noch 2 Kanten, die näher zum Zucker führen. Für die letzte Kante gibt es nur 1. Also 3 · 2 · 1 = 6.",
      hint: "Wie viele Kanten gehen von der Ecke der Ameise ab?",
      steps: ["Von der Ecke der Ameise gehen 3 Kanten ab.", "Nach der 1. Kante: Wie viele Kanten führen von dort näher zum Zucker?", "Für die letzte Kante gibt es nur eine Möglichkeit. Multipliziere."] },

    { id: "o34-029", level: "3-4", source: "own", points: 4, topic: "Geometrie",
      text: "Wie viele Streichhölzer wurden für dieses Gitter gelegt?", svg: match,
      options: ["12", "15", "17", "18", "20"], answer: 2,
      explanation: "Waagerecht: 3 Reihen mit je 3 Hölzern = 9. Senkrecht: 4 Reihen mit je 2 Hölzern = 8. Zusammen 17.",
      hint: "Zähle zuerst alle waagerechten Hölzer, dann alle senkrechten.",
      steps: ["Wie viele waagerechte Linien gibt es? Aus wie vielen Hölzern besteht jede?", "Wie viele senkrechte Linien gibt es? Aus wie vielen Hölzern besteht jede?", "Zähle beides zusammen."] },

    { id: "o34-030", level: "3-4", source: "own", points: 4, topic: "Geometrie",
      text: "Die Figur besteht aus 5 Kästchen. Jedes Kästchen ist 1 cm lang und 1 cm breit. Wie lang ist der Rand (Umfang) der ganzen Figur?", svg: lSvg,
      options: ["10 cm", "11 cm", "12 cm", "14 cm", "20 cm"], answer: 2,
      explanation: "Fahre einmal außen herum und zähle die Kästchenseiten: 3 + 3 + 1 + 2 + 2 + 1 = 12 cm.",
      hint: "Fahre mit dem Finger einmal außen um die Figur herum und zähle die Kästchenseiten.",
      steps: ["Beginne oben links und zähle jede Kästchenseite am Rand.", "Innere Linien zwischen zwei Kästchen zählen nicht.", "Zähle, bis du wieder am Anfang bist."] },

    { id: "o34-031", level: "3-4", source: "own", points: 4, topic: "Zahlen",
      text: "Die Zahlen 1 bis 6 sollen in die Kreise. Jede Zahl kommt genau einmal vor. Auf jeder Seite des Dreiecks ist die Summe der drei Zahlen 10. Welche Zahl gehört in den gelben Kreis?", svg: tri,
      options: ["2", "4", "5", "6", "Es gibt keine Lösung"], answer: 1,
      explanation: "Unten: 3 + 2 + ? = 10, also steht unten rechts die 5. Rechte Seite: 1 + ? + 5 = 10, also 4.",
      hint: "Beginne mit der Seite, auf der nur noch eine Zahl fehlt.",
      steps: ["Auf der unteren Seite stehen schon 3 und 2. Welche Zahl fehlt bis 10?", "Trage sie unten rechts ein.", "Auf der rechten Seite stehen jetzt zwei Zahlen. Welche fehlt bis 10?"] },

    { id: "o34-032", level: "3-4", source: "own", points: 5, topic: "Zahlen",
      text: "Fülle das Rätsel aus: Jede Reihe von links nach rechts, jede Reihe von oben nach unten und jeder der vier Viererblöcke enthält 1, 2, 3 und 4 je einmal. Was kommt in das gelbe Feld?", svg: sud,
      options: ["1", "2", "3", "4", "Das kann man nicht wissen"], answer: 0,
      explanation: "In der obersten Zeile fehlt die 3. Im Quadrat rechts oben fehlen dann noch 1 und 2. In der Spalte ganz rechts steht unten schon eine 1. Also kommt dort die 2 hin – und ins gelbe Feld die 1.",
      hint: "Fülle zuerst die oberste Zeile ganz aus.",
      steps: ["In der obersten Zeile fehlt nur eine Zahl. Welche?", "Schau dir das Quadrat rechts oben an: Welche zwei Zahlen fehlen dort noch?", "Eine der beiden steht schon in der Spalte ganz rechts. Wo muss sie also hin?"] },

    { id: "o34-033", level: "3-4", source: "own", points: 3, topic: "Muster",
      text: "Mina fädelt Perlen immer im gleichen Muster auf. Welche Farbe hat die 23. Perle?", svg: beads,
      options: ["rot", "blau", "gelb", "grün", "weiß"], answer: 1,
      explanation: "Das Muster rot, blau, blau, gelb hat 4 Perlen. Nach 5 · 4 = 20 Perlen beginnt es neu. Perle 21 ist rot, 22 blau, 23 blau.",
      hint: "Wie viele Perlen hat ein Muster, bevor es sich wiederholt?",
      steps: ["Ein Muster hat 4 Perlen: rot, blau, blau, gelb.", "Perle 4, 8, 12, 16, 20 ist immer gelb.", "Zähle von Perle 20 aus weiter bis 23."] },

    { id: "o34-034", level: "3-4", source: "own", points: 3, topic: "Falten & Spiegeln",
      text: "Lina stellt einen Spiegel senkrecht neben jeden dieser Buchstaben: A B F H L M T. Wie viele der Buchstaben sehen im Spiegel genauso aus wie vorher?",
      options: ["1", "2", "3", "4", "5"], answer: 3,
      explanation: "A, H, M und T haben eine senkrechte Spiegelachse in der Mitte. Bei B, F und L zeigen die Striche im Spiegel in die andere Richtung. Also 4.",
      hint: "Ein Buchstabe sieht im Spiegel gleich aus, wenn seine linke und rechte Hälfte gleich sind.",
      steps: ["Gehe Buchstabe für Buchstabe durch.", "Denke dir eine senkrechte Linie in der Mitte. Ist die linke Hälfte ein Spiegelbild der rechten?", "Zähle die Buchstaben, bei denen das stimmt."] },

    { id: "o34-035", level: "3-4", source: "own", points: 4, topic: "Falten & Spiegeln",
      text: "Im Badezimmer hängt eine Uhr ohne Zahlen. Paul sieht sie nur im Spiegel. Dort sieht es aus, als wäre es genau 2 Uhr. Wie spät ist es wirklich?",
      options: ["2 Uhr", "4 Uhr", "8 Uhr", "10 Uhr", "11 Uhr"], answer: 3,
      explanation: "Im Spiegel sind links und rechts vertauscht. Der Stundenzeiger auf der 2 zeigt in Wirklichkeit auf die 10. Es ist 10 Uhr.",
      hint: "Im Spiegel sind links und rechts vertauscht. Die 12 bleibt oben.",
      steps: ["Der kurze Zeiger zeigt im Spiegel auf die 2 – also etwas nach rechts oben.", "In Wirklichkeit zeigt er genauso weit nach links oben.", "Welche Zahl liegt links oben, genauso weit von der 12 entfernt wie die 2?"] },
  );
})();
