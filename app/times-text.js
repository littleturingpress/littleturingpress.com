// Times Tables · all texts (English + German). German needs a native-speaker check.
window.LTT = (function () {
  "use strict";
  const en = {
    firstHi: "Hi, I'm Bit!", firstText: "Let's practise times tables together. It takes about 5 minutes.", firstBtn: "Start",
    firstTip: "Type the answer with the number buttons, then tap ✓.",
    okFirst: ["Correct! Well done!", "Yes! That's right.", "Great! Next one.", "Beep! Correct!"],
    by: "by Little Turing Press", menuLbl: "Menu", gearLbl: "Parents & settings",
    mToday: "Today's puzzles", mLab: "Code Lab", mTimes: "Times tables", mKnobeln: "Maths puzzles (Deutsch)", mLearn: "Learn", mMyst: "Mini mysteries", mBooks: "Books", mSite: "Little Turing Press website", mParents: "Parents & teachers",
    tToday: "Today", tLab: "Code Lab", tLearn: "Learn", tMyst: "Mysteries", tBooks: "Books",
    siteHref: "../", parentsHref: "../#parents", bookHref: "./#/books", bookImg: "../assets/img/cover.webp", bookTitle: "The Little Turing Codebreakers & The Glitching Robot",
    desc: "Times tables with Bit: a 5-minute daily mission, vaults to open and a mystery to solve. For kids aged 7–11. No ads, no accounts, progress stays on your device.",
    back: "← Back to the app", title: "Times Tables", tabMission: "🔐 Mission", tabPractice: "✏️ Practice", tabParents: "👪 Parents",
    practiceIdle: "Pick tables below and press Start practice.", bookTag: "The book",
    bookText: "More codes, puzzles and a mystery with Leo, Poppy and Bit.",
    privacy: "No ads. No accounts. Your child's progress stays on this device.",
    ranks: ["Rookie", "Agent", "Codebreaker", "Master Codebreaker"], bonusBadge: "11s & 12s badge",
    nextRankOpen: (r, miss) => `Next: ${r}, open the ${miss.join(", ").replace(/, (\d+)$/, " and $1")} vault${miss.length > 1 ? "s" : ""}`,
    nextRankMore: (r, k) => `Next: ${r}, open ${k} more vault${k > 1 ? "s" : ""}`,
    rankTop: "Top rank! Bonus: open the 11 and 12 vaults.", rankAllDone: "Top rank and all bonus vaults. Amazing!",
    ranksH: "Ranks (they go up only when vaults open)",
    rankRules: ["the start", "the 2, 5 and 10 vaults are open", "6 vaults are open", "all vaults from 2 to 10 are open"],
    weekPill: n => `Week ${n}/5 ⭐`,
    missionTitle: "Today's mission", missionSub: "About 5 minutes. Bit picks the facts for you.",
    missionBtn: "Start mission", missionAgain: "Another mission", missionDone: "Mission done today ✓",
    nowVault: t => `New facts from the ${t} vault`, allOpen: "All vaults are open! Bit mixes everything for review.",
    cardOf: (i, n) => `Card ${i}/${n}`,
    tagNew: "New fact", tagMiss: "Missing number", tagGlitch: "Bit is glitching!",
    introText: "Look and remember. Bit will ask you soon.", introBtn: "Got it!",
    typeHint: "Type or tap your answer", tagChoice: "Pick the answer",
    easyS: "Easier mode (answer options)", easyNote: "New and tricky facts first come with 4 answer options, then typed. Only typed answers count for opening vaults.", glitchQ: "Is Bit right, or is it a glitch?",
    rightBtn: "✓ Right", glitchBtn: "✗ Glitch!",
    okLines: ["Correct! Another letter cracked.", "Beep! That is right.", "Yes! You are a real codebreaker.", "Great work! My code is opening."],
    streakLine: n => `Beep boop! ${n} in a row. My circuits are buzzing!`,
    wrongLine: (a, b, c) => `Oops, a glitch! ${a} × ${b} = ${c}.`, wrongMiss: (a, b, c) => `Oops! ${a} × ${b} = ${c}, so the missing number is ${a}.`,
    later: "It will come back later.",
    glitchCaught: "You caught the glitch! Thank you!", glitchTrue: "Correct, that one was right!",
    glitchMissed: (a, b, c) => `That was a glitch! ${a} × ${b} = ${c}.`, glitchWrongly: (a, b, c) => `Bit was right this time: ${a} × ${b} = ${c}.`,
    hello: "Hi, I'm Bit! My message is in pigpen. Each right answer cracks a letter.",
    keyLbl: "Your key:", riddleLbl: "Bit's riddle:", jokeLbl: "Bit's joke:",
    guessPh: "Cracked it? Type it here", guessBtn: "Check",
    guessOk: "Bonus! You cracked it early! ⭐ Keep going.", guessNo: "Not yet. Keep answering cards!",
    endTitle: (s, n) => `${s} out of ${n}`, perfectTitle: "🌟 Perfect mission! 🌟", perfectBit: "No mistakes at all! I'm doing my happy robot dance!",
    endGreat: "You cracked my message! I am very proud of you.", endGood: "Good try! Here is my message.", endTry: "Keep practising. Every codebreaker starts somewhere!",
    stickerGot: "New sticker for this week!", learnedLbl: "New facts today:",
    btnAgain: "Play again", btnMistakes: "Practise mistakes", btnDone: "Done",
    vaultOpened: t => `The ${t} vault is open!`,
    vaultsTitle: "Vault map", vaultsSub: "Get every fact of a table (×1 to ×10) strong to open its vault.",
    vLocked: "Locked", vNow: "Now", vOpen: "Open", strongOf: n => `${n}/10 strong`, bonus: "Bonus",
    vaultH: t => `The ${t} vault`,
    gridBtn: "Picture grid", gridSub: t => `Colour all multiples of ${t}`,
    certBtn: "Certificate", certSub: "Print it for the fridge",
    chaseBtn: "Bug Chase", chaseSub: "Race the Glitch Bug", chaseLocked: "Unlocks at 8/10 strong",
    pracBtn: "Practise this table", pracSub: "10 quick cards",
    lockedNote: "This vault is still locked. Practise its facts to open it.",
    gridTitle: t => `Find all multiples of ${t}`, gridFound: (f, n) => `${f} of ${n} found`, gridDone: "Pattern complete! Look at the shape.",
    certTitle: "Certificate", certName: "First name (only printed, never saved)", certPrint: "Print",
    certHead: "Certified Codebreaker", certBody: "has cracked every fact of the", certOf: t => `${t} times table`,
    certFoot: "Little Turing Press · More codes in our book · littleturingpress.com",
    weekTitle: "This week", weekSub: n => `${n} of 5 stickers. One sticker for each day with a finished mission. Missing a day is fine.`,
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    freeTitle: "Free practice", freeSub: "Pick any tables. Quiz or flash cards.",
    quiz: "Quiz", cards: "Flash cards", tables: "Tables", upTo: "Multiply up to", perRound: "Cards per round", all: "All",
    startPrac: "Start practice", showAns: "Show answer", again: "Again", knew: "I knew it",
    flashHint: "Think of the answer, then tap the card", pickTable: "Pick at least one table.",
    chaseTitle: t => `Bug Chase · ${t}s`, chaseHow: "Answer fast! Each right answer moves Bit closer to the vault. Don't let the Glitch Bug catch him!",
    chaseGo: "Go!", caught: "The Bug got a byte! Try again?", escaped: "Bit made it to the vault! You beat the Glitch Bug! 🏁",
    tryAgain: "Try again", backBtn: "Back", chaseOff: "Speed games are switched off in the parents area.",
    rechargeTitle: "Bit needs to recharge", rechargeText: "Great work today! See you tomorrow.",
    rechargeParent: "A grown-up can change the daily limit in the parents area.",
    parentsTitle: "Parents & settings", progressH: "Progress", vaultsOpen: n => `Vaults open: ${n}`, rankNow: r => `Rank: ${r}`,
    weakH: "Needs practice", none: "Nothing right now.", gridH: "All facts (×1 to ×12)",
    strong: "Strong", getting: "Getting there", needs: "Needs practice",
    settingsH: "Settings", langS: "Language", limitS: "Daily limit", off: "Off", min: "min",
    speedS: "Speed games (timer, Bug Chase)", on: "On", startS: "Start with",
    backupH: "Backup", backupNote: "Progress is saved only in this browser. Save a backup now and then, for example to Google Drive.",
    saveBk: "Save backup", loadBk: "Load backup", codeBk: "Copy backup code", restoreCode: "Restore from code",
    codePh: "Paste a backup code here", restored: "Progress restored.", badBackup: "This backup could not be read.",
    copied: "Backup code copied.", copyFail: "Copy the code from the box below.",
    reset: "Reset all progress", resetSure: "Tap again to clear all progress", cleared: "Progress cleared.",
    privacyNote: "Practice data never leaves this device. We count page visits anonymously (GoatCounter), without cookies.",
    pigLink: "Pigpen key"
  };

  const de = {
    firstHi: "Hallo, ich bin Bit!", firstText: "Lass uns zusammen das Einmaleins üben. Das dauert etwa 5 Minuten.", firstBtn: "Los geht's",
    firstTip: "Tippe die Antwort mit den Zahlen-Tasten, dann tippe auf ✓.",
    okFirst: ["Richtig! Gut gemacht!", "Ja! Das stimmt.", "Super! Weiter geht's.", "Piep! Richtig!"],
    by: "von Little Turing Press", menuLbl: "Menü", gearLbl: "Eltern & Einstellungen",
    mToday: "Rätsel des Tages", mLab: "Code-Labor", mTimes: "Einmaleins mit Bit", mKnobeln: "Knobeln mit Bit", mLearn: "Lernen", mMyst: "Mini-Krimis", mBooks: "Bücher", mSite: "Little Turing Press Website", mParents: "Eltern & Lehrkräfte",
    tToday: "Heute", tLab: "Code-Labor", tLearn: "Lernen", tMyst: "Krimis", tBooks: "Bücher",
    siteHref: "../de/", parentsHref: "../de/#eltern", bookHref: "../de/#buch", bookImg: "../assets/img/cover-de.webp", bookTitle: "Die kleinen Turing-Codeknacker und der Roboter mit Wackelkontakt",
    desc: "Einmaleins mit Bit: eine 5-Minuten-Mission am Tag, Tresore öffnen und einen Krimi lösen. Für Kinder von 7 bis 11. Ohne Werbung, ohne Anmeldung, der Fortschritt bleibt auf dem Gerät.",
    back: "← Zurück zur App", title: "Einmaleins", tabMission: "🔐 Mission", tabPractice: "✏️ Üben", tabParents: "👪 Eltern",
    practiceIdle: "Wähle unten die Reihen und tippe auf „Üben starten“.", bookTag: "Das Buch",
    bookText: "Erscheint bald: drei Krimis und 24 Rätsel mit Leo, Poppy und Bit.",
    privacy: "Keine Werbung. Kein Konto. Der Fortschritt bleibt auf diesem Gerät.",
    ranks: ["Neuling", "Agent", "Codeknacker", "Meister-Codeknacker"], bonusBadge: "11er- & 12er-Abzeichen",
    nextRankOpen: (r, miss) => `Nächster Rang: ${r}, öffne ${miss.length > 1 ? "die Tresore" : "den Tresor"} ${miss.join(", ").replace(/, (\d+)$/, " und $1")}`,
    nextRankMore: (r, k) => `Nächster Rang: ${r}, öffne noch ${k} ${k > 1 ? "Tresore" : "Tresor"}`,
    rankTop: "Höchster Rang! Bonus: Öffne den 11er- und den 12er-Tresor.", rankAllDone: "Höchster Rang und alle Bonus-Tresore. Super!",
    ranksH: "Ränge (sie steigen nur, wenn sich Tresore öffnen)",
    rankRules: ["der Start", "die Tresore 2, 5 und 10 sind offen", "6 Tresore sind offen", "alle Tresore von 2 bis 10 sind offen"],
    weekPill: n => `Woche ${n}/5 ⭐`,
    missionTitle: "Mission des Tages", missionSub: "Etwa 5 Minuten. Bit sucht die Aufgaben für dich aus.",
    missionBtn: "Mission starten", missionAgain: "Noch eine Mission", missionDone: "Mission heute geschafft ✓",
    nowVault: t => `Neue Aufgaben aus dem ${t}er-Tresor`, allOpen: "Alle Tresore sind offen! Bit mischt alles zum Wiederholen.",
    cardOf: (i, n) => `Karte ${i}/${n}`,
    tagNew: "Neue Aufgabe", tagMiss: "Zahl fehlt", tagGlitch: "Bit hat einen Fehler!",
    introText: "Schau genau hin und merk es dir. Bit fragt gleich danach.", introBtn: "Verstanden!",
    typeHint: "Tippe deine Antwort", tagChoice: "Wähle die Antwort",
    easyS: "Leichter Modus (Antwort-Auswahl)", easyNote: "Neue und schwierige Aufgaben kommen zuerst mit 4 Antworten zur Auswahl, dann zum Eintippen. Nur getippte Antworten zählen für die Tresore.", glitchQ: "Hat Bit recht, oder ist es ein Fehler?",
    rightBtn: "✓ Richtig", glitchBtn: "✗ Fehler!",
    okLines: ["Richtig! Wieder ein Buchstabe geknackt.", "Piep! Das stimmt.", "Ja! Du bist ein echter Codeknacker.", "Super! Mein Code öffnet sich."],
    streakLine: n => `Piep piep! ${n} richtig hintereinander. Meine Schaltkreise summen!`,
    wrongLine: (a, b, c) => `Hoppla, ein Fehler! ${a} × ${b} = ${c}.`, wrongMiss: (a, b, c) => `Hoppla! ${a} × ${b} = ${c}, also fehlt die ${a}.`,
    later: "Die Aufgabe kommt später noch mal.",
    glitchCaught: "Du hast den Fehler gefunden! Danke!", glitchTrue: "Richtig, das hat gestimmt!",
    glitchMissed: (a, b, c) => `Das war ein Fehler! ${a} × ${b} = ${c}.`, glitchWrongly: (a, b, c) => `Diesmal hatte Bit recht: ${a} × ${b} = ${c}.`,
    hello: "Hallo, ich bin Bit! Meine Nachricht ist in Geheimschrift. Jede richtige Antwort knackt einen Buchstaben.",
    keyLbl: "Dein Schlüssel:", riddleLbl: "Bits Rätsel:", jokeLbl: "Bits Witz:",
    guessPh: "Geknackt? Lösung tippen", guessBtn: "Prüfen",
    guessOk: "Bonus! Du hast es früh geknackt! ⭐ Mach weiter.", guessNo: "Noch nicht. Rechne weiter!",
    endTitle: (s, n) => `${s} von ${n}`, perfectTitle: "🌟 Perfekte Mission! 🌟", perfectBit: "Kein einziger Fehler! Ich mache meinen Roboter-Freudentanz!",
    endGreat: "Du hast meine Nachricht geknackt! Ich bin sehr stolz auf dich.", endGood: "Gut gemacht! Hier ist meine Nachricht.", endTry: "Übe weiter. Jeder Codeknacker fängt mal klein an!",
    stickerGot: "Neuer Sticker für diese Woche!", learnedLbl: "Neue Aufgaben heute:",
    btnAgain: "Noch mal", btnMistakes: "Fehler üben", btnDone: "Fertig",
    vaultOpened: t => `Der ${t}er-Tresor ist offen!`,
    vaultsTitle: "Tresor-Karte", vaultsSub: "Kannst du alle Aufgaben einer Reihe (×1 bis ×10) sicher, öffnet sich ihr Tresor.",
    vLocked: "Zu", vNow: "Jetzt", vOpen: "Offen", strongOf: n => `${n}/10 sicher`, bonus: "Bonus",
    vaultH: t => `Der ${t}er-Tresor`,
    gridBtn: "Bilder-Gitter", gridSub: t => `Male alle Vielfachen von ${t} an`,
    certBtn: "Urkunde", certSub: "Zum Ausdrucken für den Kühlschrank",
    chaseBtn: "Käfer-Jagd", chaseSub: "Renn dem Glitch-Käfer davon", chaseLocked: "Ab 8/10 sicher",
    pracBtn: "Diese Reihe üben", pracSub: "10 schnelle Karten",
    lockedNote: "Dieser Tresor ist noch zu. Übe seine Aufgaben, dann geht er auf.",
    gridTitle: t => `Finde alle Vielfachen von ${t}`, gridFound: (f, n) => `${f} von ${n} gefunden`, gridDone: "Muster fertig! Schau dir die Form an.",
    certTitle: "Urkunde", certName: "Vorname (wird nur gedruckt, nie gespeichert)", certPrint: "Drucken",
    certHead: "Geprüfte Codeknackerin / Geprüfter Codeknacker", certBody: "kann alle Aufgaben der", certOf: t => `${t}er-Reihe`,
    certFoot: "Little Turing Press · Mehr Codes in unserem Buch · littleturingpress.com",
    weekTitle: "Diese Woche", weekSub: n => `${n} von 5 Stickern. Ein Sticker für jeden Tag mit fertiger Mission. Ein Tag Pause ist kein Problem.`,
    days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    freeTitle: "Freies Üben", freeSub: "Wähle beliebige Reihen. Quiz oder Karteikarten.",
    quiz: "Quiz", cards: "Karteikarten", tables: "Reihen", upTo: "Malnehmen bis", perRound: "Karten pro Runde", all: "Alle",
    startPrac: "Üben starten", showAns: "Lösung zeigen", again: "Noch mal", knew: "Wusste ich",
    flashHint: "Denk dir die Antwort, dann tippe auf die Karte", pickTable: "Wähle mindestens eine Reihe.",
    chaseTitle: t => `Käfer-Jagd · ${t}er`, chaseHow: "Rechne schnell! Jede richtige Antwort bringt Bit näher zum Tresor. Lass den Glitch-Käfer nicht gewinnen!",
    chaseGo: "Los!", caught: "Der Käfer hat ein Byte erwischt! Noch mal?", escaped: "Bit ist im Tresor! Du hast den Glitch-Käfer geschlagen! 🏁",
    tryAgain: "Noch mal", backBtn: "Zurück", chaseOff: "Tempo-Spiele sind im Eltern-Bereich ausgeschaltet.",
    rechargeTitle: "Bit muss aufladen", rechargeText: "Toll gemacht heute! Bis morgen.",
    rechargeParent: "Ein Erwachsener kann das Tageslimit im Eltern-Bereich ändern.",
    parentsTitle: "Eltern & Einstellungen", progressH: "Fortschritt", vaultsOpen: n => `Offene Tresore: ${n}`, rankNow: r => `Rang: ${r}`,
    weakH: "Muss noch geübt werden", none: "Gerade nichts.", gridH: "Alle Aufgaben (×1 bis ×12)",
    strong: "Sicher", getting: "Fast sicher", needs: "Noch üben",
    settingsH: "Einstellungen", langS: "Sprache", limitS: "Tageslimit", off: "Aus", min: "Min.",
    speedS: "Tempo-Spiele (Zeit, Käfer-Jagd)", on: "An", startS: "Anfangen mit",
    backupH: "Sicherung", backupNote: "Der Fortschritt ist nur in diesem Browser gespeichert. Mach ab und zu eine Sicherung, zum Beispiel in Google Drive.",
    saveBk: "Sicherung speichern", loadBk: "Sicherung laden", codeBk: "Sicherungs-Code kopieren", restoreCode: "Aus Code wiederherstellen",
    codePh: "Sicherungs-Code hier einfügen", restored: "Fortschritt wiederhergestellt.", badBackup: "Diese Sicherung konnte nicht gelesen werden.",
    copied: "Sicherungs-Code kopiert.", copyFail: "Kopiere den Code aus dem Feld unten.",
    reset: "Alles zurücksetzen", resetSure: "Noch mal tippen, um alles zu löschen", cleared: "Fortschritt gelöscht.",
    privacyNote: "Die Übungsdaten verlassen dieses Gerät nie. Wir zählen Seitenbesuche anonym (GoatCounter), ohne Cookies.",
    pigLink: "Geheimschrift-Schlüssel"
  };

  // Riddles and jokes: [setup, answer]. Answers use only A–Z and spaces (pigpen has no umlauts).
  const riddles = {
    en: [
      ["What has keys but can't open locks?", "A PIANO"], ["What has hands but cannot clap?", "A CLOCK"],
      ["What gets wetter the more it dries?", "A TOWEL"], ["What has a neck but no head?", "A BOTTLE"],
      ["What has one eye but cannot see?", "A NEEDLE"], ["What can you catch but not throw?", "A COLD"],
      ["What goes up but never comes down?", "YOUR AGE"], ["What has many teeth but cannot bite?", "A COMB"],
      ["What has legs but cannot walk?", "A TABLE"], ["What is full of holes but still holds water?", "A SPONGE"],
      ["What has words but never speaks?", "A BOOK"], ["Why did the robot go on holiday?", "TO RECHARGE"],
      ["What is a robot's favourite snack?", "MICROCHIPS"], ["Why was six afraid of seven?", "SEVEN EIGHT NINE"],
      ["Why did the kid do times tables on the floor?", "NO TABLES"], ["What did the zero say to the eight?", "NICE BELT"],
      ["What has a thumb and four fingers but is not alive?", "A GLOVE"], ["What travels around the world but stays in a corner?", "A STAMP"],
      ["What has a head and a tail but no body?", "A COIN"], ["What has cities but no houses?", "A MAP"],
      ["What gets bigger the more you take away from it?", "A HOLE"], ["What belongs to you, but others use it more?", "YOUR NAME"],
      ["What did one maths book say to the other?", "I HAVE PROBLEMS"], ["Why did the computer go to the doctor?", "IT HAD A VIRUS"],
      ["What kind of band never plays music?", "A RUBBER BAND"], ["What can fill a room but takes up no space?", "LIGHT"],
      ["What did the triangle say to the circle?", "YOU ARE POINTLESS"], ["How do you make seven even?", "TAKE AWAY THE S"],
      ["What is a computer's favourite beat?", "AN ALGO RHYTHM"], ["What building has the most stories?", "THE LIBRARY"],
      ["What comes down but never goes up?", "RAIN"], ["What has a bottom at the top?", "YOUR LEGS"],
      ["What do you call a sleeping dinosaur?", "A DINO SNORE"], ["What runs but never walks?", "A RIVER"],
      ["Which room has no doors or windows?", "A MUSHROOM"]
    ],
    de: [
      ["Was hat Tasten, kann aber keine Tür öffnen?", "EIN KLAVIER"], ["Was hat Zeiger, aber keine Hände?", "EINE UHR"],
      ["Was wird nasser, je mehr es trocknet?", "EIN HANDTUCH"], ["Was hat einen Hals, aber keinen Kopf?", "EINE FLASCHE"],
      ["Was hat ein Auge, kann aber nicht sehen?", "EINE NADEL"], ["Was hat viele Zähne, kann aber nicht beißen?", "EIN KAMM"],
      ["Was hat vier Beine, kann aber nicht laufen?", "EIN TISCH"], ["Was hat Blätter, ist aber kein Baum?", "EIN BUCH"],
      ["Was läuft, hat aber keine Beine?", "DIE NASE"], ["Was ist voller Löcher und hält trotzdem Wasser?", "EIN SCHWAMM"],
      ["Warum macht der Roboter Urlaub?", "ZUM AUFLADEN"], ["Was isst ein Roboter am liebsten?", "MIKROCHIPS"],
      ["Wo haben Flüsse kein Wasser und Städte keine Häuser?", "AUF DER KARTE"], ["Was wird größer, je mehr man wegnimmt?", "EIN LOCH"],
      ["Was gehört dir, aber andere benutzen es öfter?", "DEIN NAME"], ["Was hat einen Daumen und vier Finger, lebt aber nicht?", "EIN HANDSCHUH"],
      ["Was fällt immer, tut sich aber nie weh?", "DER REGEN"], ["Warum ging der Computer zum Arzt?", "ER HATTE EINEN VIRUS"],
      ["Was reist um die ganze Welt und bleibt doch in der Ecke?", "EINE BRIEFMARKE"], ["Was ist grün und klopft an die Tür?", "EIN KLOPFSALAT"],
      ["Was sagt ein Mathebuch zum anderen?", "ICH HABE PROBLEME"], ["Was ist das Ende von allem?", "DER BUCHSTABE M"],
      ["Was hat einen Kopf, kann aber nicht denken?", "EIN NAGEL"], ["Welcher Hahn kräht nie?", "DER WASSERHAHN"],
      ["Welche Bank hat kein Geld?", "DIE PARKBANK"], ["Welches Tier trägt sein Haus immer mit?", "DIE SCHNECKE"]
    ]
  };

  // Strategy hints. a × b; pick the easier table as x.
  const EASY = [1, 10, 2, 5, 11, 9, 4, 3, 8, 6, 7, 12];
  function pickXY(a, b) {
    const ra = EASY.indexOf(a), rb = EASY.indexOf(b);
    const sa = ra < 0 ? 99 + a : ra, sb = rb < 0 ? 99 + b : rb;
    return sa <= sb ? [a, b] : [b, a];
  }
  function hint(a, b, lang) {
    const [x, y] = pickXY(a, b), p = a * b, D = lang === "de";
    const swap = x !== a ? (D ? `${a} × ${b} ist dasselbe wie ${x} × ${y}. ` : `${a} × ${b} is the same as ${x} × ${y}. `) : "";
    let s;
    switch (x) {
      case 1: s = D ? `Mal 1 bleibt gleich: ${p}.` : `Times 1 stays the same: ${p}.`; break;
      case 10: s = D ? `Häng eine 0 an: ${y} → ${p}.` : `Put a 0 on the end: ${y} → ${p}.`; break;
      case 2: s = D ? `Verdopple: ${y} + ${y} = ${p}.` : `Double it: ${y} + ${y} = ${p}.`; break;
      case 5: s = D ? `Die Hälfte von 10 × ${y}: ${10 * y} : 2 = ${p}.` : `Half of 10 × ${y}: half of ${10 * y} is ${p}.`; break;
      case 11: s = y <= 9 ? (D ? `Schreib die Ziffer zweimal: ${p}.` : `Write the digit twice: ${p}.`) : `10 × ${y} + ${y} = ${10 * y} + ${y} = ${p}.`; break;
      case 9: s = D ? `10 × ${y} minus ${y}: ${10 * y} − ${y} = ${p}.` : `10 × ${y} minus ${y}: ${10 * y} − ${y} = ${p}.`; break;
      case 4: s = D ? `Verdopple zweimal: ${y} → ${2 * y} → ${p}.` : `Double, then double again: ${y} → ${2 * y} → ${p}.`; break;
      case 3: s = D ? `Verdopple und nimm noch einmal ${y} dazu: ${2 * y} + ${y} = ${p}.` : `Double it, then add one more ${y}: ${2 * y} + ${y} = ${p}.`; break;
      case 8: s = D ? `Verdopple dreimal: ${y} → ${2 * y} → ${4 * y} → ${p}.` : `Double three times: ${y} → ${2 * y} → ${4 * y} → ${p}.`; break;
      case 6: s = D ? `5 × ${y} plus noch einmal ${y}: ${5 * y} + ${y} = ${p}.` : `5 × ${y} plus one more ${y}: ${5 * y} + ${y} = ${p}.`; break;
      case 7: s = `5 × ${y} + 2 × ${y} = ${5 * y} + ${2 * y} = ${p}.`; break;
      case 12: s = `10 × ${y} + 2 × ${y} = ${10 * y} + ${2 * y} = ${p}.`; break;
      default: s = `10 × ${y} + ${x - 10} × ${y} = ${10 * y} + ${(x - 10) * y} = ${p}.`;
    }
    return "Trick: " + swap + s;
  }

  return { en, de, riddles, hint };
})();

// ---------- Mystery map: "Who took the Number Machine?" (clue order follows the path in the map picture) ----------
window.LTT.places = [ // x, y in % of the map picture
  { id: "station", x: 20, y: 80 }, { id: "tower", x: 57, y: 74 }, { id: "bakery", x: 84, y: 72 },
  { id: "museum", x: 84, y: 50 }, { id: "park", x: 50, y: 48 }, { id: "library", x: 21, y: 41 },
  { id: "harbour", x: 71, y: 33 }, { id: "observatory", x: 22, y: 16 }, { id: "lab", x: 59, y: 14 }
];
window.LTT.bonusPlaces = [{ id: "tunnel", v: 11, x: 38, y: 39 }, { id: "rooftop", v: 12, x: 38, y: 60 }];
window.LTT.suspectIds = ["bruno", "lina", "max", "stella"];
window.LTT.culprit = "lina";
window.LTT.caseText = {
  en: {
    title: "Case: Who took the Number Machine?",
    intro: "Professor Pennywhistle built the Number Machine for tomorrow's Maths Fair. Tonight it vanished from the Robot Lab! Every vault you open shows you a new clue.",
    locked: "Finish your first mission to start a real case!",
    firstClue: "First clue: open your first vault.",
    suspectsH: "Suspects", crossHint: "Tap a suspect to cross them out.",
    cluesH: "Clues", nextClue: "Next clue: open your next vault.", newClue: "New clue!",
    word: "Secret word:", show: "Show", accuse: "Name the thief!", accuseH: "Who took the Number Machine?",
    wrong: "Hmm, check the clues again!", solvedH: "Case closed! 🔍", solvedBadge: "Case closed",
    ending: "It was Lina the Librarian! She took the Number Machine through the old tunnel to sort 10,000 books before the fair. She wanted to bring it back in the morning. Lina says sorry. Now the machine helps the fair AND the library!",
    bonusNote: "Bonus places: open the 11 and 12 vaults for the secret tunnel and the rooftop.",
    places: { station: "Train station", tower: "Clock tower", bakery: "Bakery", museum: "Museum", park: "Park", library: "Library", harbour: "Harbour", observatory: "Observatory", lab: "Robot Lab", tunnel: "Secret tunnel", rooftop: "Rooftop" },
    suspects: {
      bruno: ["🥖", "Bruno the Baker", "Red scarf · no glasses · red bike", "Wants to count 1,000 buns faster"],
      lina: ["📚", "Lina the Librarian", "Green scarf · glasses · walks", "Wants to sort 10,000 books"],
      max: ["⚓", "Captain Max", "Blue cap · no glasses · his boat", "Wants to count the waves"],
      stella: ["🔭", "Dr. Stella Starling", "Purple coat · glasses · scooter", "Wants to count the stars"]
    },
    why: { bruno: "Bruno was baking all evening (clue 3).", max: "Max doesn't wear glasses (clue 5).", stella: "Stella is in every telescope photo (clue 8)." },
    clues: {
      station: ["The station clock says the machine vanished between 2 × 9 and 2 × 10 o'clock. When is that?", "TIME"],
      tower: ["Bit's camera on the clock tower spotted a purple thread on the lab door.", "THREAD"],
      bakery: ["Bruno baked with his helpers until 5 × 4 o'clock. They never left the bakery.", "ALIBI"],
      museum: ["The museum shop sold 6 × 4 purple scarves today. Lots of people in town wear purple now!", "SCARF"],
      park: ["Under the park bench: a cloth for cleaning glasses. The thief wears glasses!", "GLASSES"],
      library: ["Lina locked the library at 3 × 6 o'clock and walked home alone. Nobody saw her after that.", "ALONE"],
      harbour: ["Captain Max saw someone walk past on foot at 9 × 2 o'clock, with glasses and a heavy bag.", "WITNESS"],
      observatory: ["Stella's telescope took a photo every 7 minutes all evening. She is in every photo!", "PHOTOS"],
      lab: ["The machine's screen still shows its last sum: 8 × 8. Library shelf number … ?", "SHELF"],
      tunnel: ["Behind the library is an old tunnel. It leads straight to the Robot Lab!", "TUNNEL"],
      rooftop: ["Maths Fair on the rooftop! The Number Machine is back, and Bit wins a prize. Want more cases? Leo, Poppy and Bit solve three in the book!", "FAIR"]
    }
  },
  de: {
    title: "Fall: Wer hat die Zahlenmaschine?",
    intro: "Professor Pfiffig hat die Zahlenmaschine für das Mathefest morgen gebaut. Heute Abend ist sie aus dem Roboter-Labor verschwunden! Jeder Tresor, den du öffnest, zeigt dir einen neuen Hinweis.",
    locked: "Schaffe deine erste Mission, dann startet ein echter Fall!",
    firstClue: "Erster Hinweis: Öffne deinen ersten Tresor.",
    suspectsH: "Verdächtige", crossHint: "Tippe auf Verdächtige, um sie durchzustreichen.",
    cluesH: "Hinweise", nextClue: "Nächster Hinweis: Öffne deinen nächsten Tresor.", newClue: "Neuer Hinweis!",
    word: "Geheimwort:", show: "Zeigen", accuse: "Nenne den Dieb!", accuseH: "Wer hat die Zahlenmaschine?",
    wrong: "Hmm, lies die Hinweise noch mal!", solvedH: "Fall gelöst! 🔍", solvedBadge: "Fall gelöst",
    ending: "Es war Bibliothekarin Lina! Sie hat die Zahlenmaschine durch den alten Tunnel geholt, um vor dem Fest 10.000 Bücher zu sortieren. Am Morgen wollte sie sie zurückbringen. Lina entschuldigt sich. Jetzt hilft die Maschine dem Fest UND der Bücherei!",
    bonusNote: "Bonus-Orte: Öffne den 11er- und den 12er-Tresor für den Geheimgang und das Dach.",
    places: { station: "Bahnhof", tower: "Uhrturm", bakery: "Bäckerei", museum: "Museum", park: "Park", library: "Bücherei", harbour: "Hafen", observatory: "Sternwarte", lab: "Roboter-Labor", tunnel: "Geheimgang", rooftop: "Dach" },
    suspects: {
      bruno: ["🥖", "Bäcker Bruno", "Roter Schal · keine Brille · rotes Fahrrad", "Will 1.000 Brötchen schneller zählen"],
      lina: ["📚", "Bibliothekarin Lina", "Grüner Schal · Brille · geht zu Fuß", "Will 10.000 Bücher sortieren"],
      max: ["⚓", "Kapitän Max", "Blaue Mütze · keine Brille · sein Boot", "Will die Wellen zählen"],
      stella: ["🔭", "Dr. Stella Stern", "Lila Mantel · Brille · Roller", "Will die Sterne zählen"]
    },
    why: { bruno: "Bruno hat den ganzen Abend gebacken (Hinweis 3).", max: "Max trägt keine Brille (Hinweis 5).", stella: "Stella ist auf jedem Teleskop-Foto (Hinweis 8)." },
    clues: {
      station: ["Die Bahnhofsuhr zeigt: Die Maschine verschwand zwischen 2 × 9 und 2 × 10 Uhr. Wann ist das?", "ZEIT"],
      tower: ["Bits Kamera auf dem Uhrturm hat einen lila Faden an der Labortür entdeckt.", "FADEN"],
      bakery: ["Bruno hat mit seinen Helfern bis 5 × 4 Uhr gebacken. Sie waren die ganze Zeit in der Bäckerei.", "ALIBI"],
      museum: ["Der Museumsladen hat heute 6 × 4 lila Schals verkauft. Viele in der Stadt tragen jetzt Lila!", "SCHAL"],
      park: ["Unter der Parkbank liegt ein Brillenputztuch. Der Dieb trägt eine Brille!", "BRILLE"],
      library: ["Lina hat die Bücherei um 3 × 6 Uhr abgeschlossen und ist allein nach Hause gegangen. Danach hat sie niemand gesehen.", "ALLEIN"],
      harbour: ["Kapitän Max hat um 9 × 2 Uhr jemanden zu Fuß gesehen, mit Brille und einer schweren Tasche.", "ZEUGE"],
      observatory: ["Stellas Teleskop hat den ganzen Abend alle 7 Minuten ein Foto gemacht. Sie ist auf jedem Foto!", "FOTOS"],
      lab: ["Auf dem Bildschirm der Maschine steht noch die letzte Rechnung: 8 × 8. Bücherei-Regal Nummer … ?", "REGAL"],
      tunnel: ["Hinter der Bücherei gibt es einen alten Tunnel. Er führt direkt zum Roboter-Labor!", "TUNNEL"],
      rooftop: ["Mathefest auf dem Dach! Die Zahlenmaschine ist zurück, und Bit gewinnt einen Preis. Mehr Fälle? Leo, Poppy und Bit lösen drei im Buch!", "FEST"]
    }
  }
};

// ---------- Story scenes: [who, line]. who = leo | poppy | bit | narr | a suspect id ----------
window.LTT.scenes = {
  en: {
    intro: [["narr", "The night before the Maths Fair. The Robot Lab."], ["poppy", "Leo, look! The glass case is empty!"], ["leo", "The Number Machine is gone!"], ["bit", "Beep… The thief left clues all over town."], ["leo", "Every vault we open leads us to the next clue. Codebreakers, let's go!"]],
    station: [["narr", "The train station. Trains rush in and out."], ["poppy", "The station clock sees everything. Bit, can you read its memory?"], ["bit", "Beep boop… reading… Found something!"]],
    tower: [["narr", "Up the clock tower. 132 steps!"], ["leo", "Phew! From up here we can see the whole town."], ["bit", "Zoom… zoom… There is something on the lab door!"]],
    bakery: [["narr", "The bakery smells of warm buns."], ["bruno", "Me? A thief? I was busy baking all evening!"], ["poppy", "Can anyone prove that?"], ["bruno", "Ask my helpers!"]],
    museum: [["narr", "The museum is quiet. Old clocks tick everywhere."], ["leo", "That purple thread… Is Stella our thief?"], ["poppy", "Wait! Look at the museum shop."]],
    park: [["narr", "The park is dark. Only one lamp is on."], ["bit", "Torch on! Beep!"], ["poppy", "Under the bench! Something small and soft…"]],
    library: [["narr", "The library. Thousands of books. Very, very quiet."], ["lina", "Shhh! This is a library. I locked up early and went home."], ["leo", "Did anyone see you?"], ["lina", "Er… no."]],
    harbour: [["narr", "The harbour. Waves splash against the boats."], ["max", "Ahoy, detectives! I saw something last night."], ["leo", "Tell us everything, Captain!"]],
    observatory: [["narr", "Up the hill to the observatory."], ["stella", "I was here all evening, counting stars!"], ["poppy", "Can you prove it?"], ["stella", "My telescope can!"]],
    lab: [["narr", "Back at the Robot Lab."], ["bit", "The machine's screen still has power. Let me look…"], ["leo", "The last sum it did… That's our last clue!"], ["poppy", "Now we have all the clues. Who did it?"]],
    tunnel: [["narr", "Behind the library, an old door creaks open."], ["leo", "A secret tunnel! Where does it go?"], ["bit", "My map says… straight to the Robot Lab!"]],
    rooftop: [["narr", "The next day. The Maths Fair on the rooftop!"], ["leo", "The Number Machine is back!"], ["bit", "And I won first prize! Beep beep hooray!"], ["poppy", "Another case closed, team."]],
    ending: [["narr", "The library. Shelf number 64."], ["poppy", "Here it is! The Number Machine!"], ["lina", "Oh dear… You found it. I only wanted to sort my 10,000 books before the fair."], ["lina", "I was going to bring it back. I'm sorry."], ["leo", "Next time, just ask! The machine can help the fair AND the library."], ["bit", "Case closed! Beep boop!"]]
  },
  de: {
    intro: [["narr", "Die Nacht vor dem Mathefest. Das Roboter-Labor."], ["poppy", "Leo, schau! Die Glasvitrine ist leer!"], ["leo", "Die Zahlenmaschine ist weg!"], ["bit", "Piep… Der Dieb hat in der ganzen Stadt Spuren hinterlassen."], ["leo", "Jeder Tresor, den wir öffnen, führt uns zum nächsten Hinweis. Codeknacker, los geht's!"]],
    station: [["narr", "Der Bahnhof. Züge fahren ein und aus."], ["poppy", "Die Bahnhofsuhr sieht alles. Bit, kannst du ihren Speicher lesen?"], ["bit", "Piep piep… lese… Ich habe etwas gefunden!"]],
    tower: [["narr", "Hoch auf den Uhrturm. 132 Stufen!"], ["leo", "Puh! Von hier oben sehen wir die ganze Stadt."], ["bit", "Zoom… zoom… An der Labortür ist etwas!"]],
    bakery: [["narr", "In der Bäckerei riecht es nach warmen Brötchen."], ["bruno", "Ich? Ein Dieb? Ich habe den ganzen Abend gebacken!"], ["poppy", "Kann das jemand bestätigen?"], ["bruno", "Fragt meine Helfer!"]],
    museum: [["narr", "Im Museum ist es still. Überall ticken alte Uhren."], ["leo", "Dieser lila Faden… Ist Stella die Diebin?"], ["poppy", "Warte! Schau mal in den Museumsladen."]],
    park: [["narr", "Der Park ist dunkel. Nur eine Lampe brennt."], ["bit", "Taschenlampe an! Piep!"], ["poppy", "Unter der Bank! Etwas Kleines, Weiches…"]],
    library: [["narr", "Die Bücherei. Tausende Bücher. Ganz, ganz leise."], ["lina", "Pssst! Das ist eine Bücherei. Ich habe früh abgeschlossen und bin nach Hause gegangen."], ["leo", "Hat dich jemand gesehen?"], ["lina", "Äh… nein."]],
    harbour: [["narr", "Der Hafen. Wellen klatschen an die Boote."], ["max", "Ahoi, Detektive! Ich habe gestern Abend etwas gesehen."], ["leo", "Erzählen Sie alles, Kapitän!"]],
    observatory: [["narr", "Den Hügel hinauf zur Sternwarte."], ["stella", "Ich war den ganzen Abend hier und habe Sterne gezählt!"], ["poppy", "Können Sie das beweisen?"], ["stella", "Mein Teleskop kann es!"]],
    lab: [["narr", "Zurück im Roboter-Labor."], ["bit", "Der Bildschirm der Maschine hat noch Strom. Ich schaue mal…"], ["leo", "Die letzte Rechnung… Das ist unser letzter Hinweis!"], ["poppy", "Jetzt haben wir alle Hinweise. Wer war es?"]],
    tunnel: [["narr", "Hinter der Bücherei knarrt eine alte Tür."], ["leo", "Ein Geheimgang! Wohin führt er?"], ["bit", "Meine Karte sagt… direkt zum Roboter-Labor!"]],
    rooftop: [["narr", "Am nächsten Tag. Das Mathefest auf dem Dach!"], ["leo", "Die Zahlenmaschine ist zurück!"], ["bit", "Und ich habe den ersten Preis gewonnen! Piep piep hurra!"], ["poppy", "Wieder ein Fall gelöst, Team."]],
    ending: [["narr", "Die Bücherei. Regal Nummer 64."], ["poppy", "Da ist sie! Die Zahlenmaschine!"], ["lina", "Oje… Ihr habt sie gefunden. Ich wollte nur vor dem Fest meine 10.000 Bücher sortieren."], ["lina", "Ich wollte sie wieder zurückbringen. Es tut mir leid."], ["leo", "Frag nächstes Mal einfach! Die Maschine kann dem Fest UND der Bücherei helfen."], ["bit", "Fall gelöst! Piep piep!"]]
  }
};
window.LTT.sceneUi = {
  en: { next: "Next ▶", clue: "Show the clue 🔍", close: "Close", skip: "Skip", start: "▶ Start the story", replay: "▶ Story", names: { leo: "Leo", poppy: "Poppy", bit: "Bit", bruno: "Bruno", lina: "Lina", max: "Captain Max", stella: "Dr. Stella" } },
  de: { next: "Weiter ▶", clue: "Hinweis zeigen 🔍", close: "Schließen", skip: "Überspringen", start: "▶ Geschichte starten", replay: "▶ Geschichte", names: { leo: "Leo", poppy: "Poppy", bit: "Bit", bruno: "Bruno", lina: "Lina", max: "Kapitän Max", stella: "Dr. Stella" } }
};
