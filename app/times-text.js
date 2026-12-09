// Times Tables · all texts (English + German). German needs a native-speaker check.
window.LTT = (function () {
  "use strict";
  const en = {
    back: "← Back to the app", title: "Times Tables", tabMission: "🔐 Mission", tabPractice: "✏️ Practice", tabParents: "👪 Parents",
    practiceIdle: "Pick tables below and press Start practice.", bookTag: "The book",
    bookText: "More codes, puzzles and a mystery with Leo, Poppy and Bit.",
    privacy: "No ads. No accounts. Your child's progress stays on this device.",
    ranks: ["Rookie", "Agent", "Codebreaker", "Master Codebreaker"], bonusBadge: "11s & 12s badge",
    weekPill: n => `Week ${n}/5 ⭐`,
    missionTitle: "Today's mission", missionSub: "About 5 minutes. Bit picks the facts for you.",
    missionBtn: "Start mission", missionAgain: "Another mission", missionDone: "Mission done today ✓",
    nowVault: t => `New facts from the ${t} vault`, allOpen: "All vaults are open! Bit mixes everything for review.",
    cardOf: (i, n) => `Card ${i}/${n}`,
    tagNew: "New fact", tagMiss: "Missing number", tagGlitch: "Bit is glitching!",
    introText: "Look and remember. Bit will ask you soon.", introBtn: "Got it!",
    typeHint: "Type or tap your answer", glitchQ: "Is Bit right, or is it a glitch?",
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
    endTitle: (s, n) => `${s} out of ${n}`,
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
    parentsTitle: "Parents & backup", progressH: "Progress", vaultsOpen: n => `Vaults open: ${n}`, rankNow: r => `Rank: ${r}`,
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
    back: "← Zurück zur App", title: "Einmaleins", tabMission: "🔐 Mission", tabPractice: "✏️ Üben", tabParents: "👪 Eltern",
    practiceIdle: "Wähle unten die Reihen und tippe auf „Üben starten“.", bookTag: "Das Buch",
    bookText: "Mehr Codes, Rätsel und ein Krimi mit Leo, Poppy und Bit (auf Englisch).",
    privacy: "Keine Werbung. Kein Konto. Der Fortschritt bleibt auf diesem Gerät.",
    ranks: ["Neuling", "Agent", "Codeknacker", "Meister-Codeknacker"], bonusBadge: "11er- & 12er-Abzeichen",
    weekPill: n => `Woche ${n}/5 ⭐`,
    missionTitle: "Mission des Tages", missionSub: "Etwa 5 Minuten. Bit sucht die Aufgaben für dich aus.",
    missionBtn: "Mission starten", missionAgain: "Noch eine Mission", missionDone: "Mission heute geschafft ✓",
    nowVault: t => `Neue Aufgaben aus dem ${t}er-Tresor`, allOpen: "Alle Tresore sind offen! Bit mischt alles zum Wiederholen.",
    cardOf: (i, n) => `Karte ${i}/${n}`,
    tagNew: "Neue Aufgabe", tagMiss: "Zahl fehlt", tagGlitch: "Bit hat einen Fehler!",
    introText: "Schau genau hin und merk es dir. Bit fragt gleich danach.", introBtn: "Verstanden!",
    typeHint: "Tippe deine Antwort", glitchQ: "Hat Bit recht, oder ist es ein Fehler?",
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
    endTitle: (s, n) => `${s} von ${n}`,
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
    parentsTitle: "Eltern & Sicherung", progressH: "Fortschritt", vaultsOpen: n => `Offene Tresore: ${n}`, rankNow: r => `Rang: ${r}`,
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
