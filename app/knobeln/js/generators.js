// Template generators: each builds a new problem and computes the answer itself.
// A generator returns the same shape as a static question, with source: "gen".
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NAMES = ["Emma", "Paul", "Lina", "Noah", "Mila", "Ben", "Ida", "Elias", "Sofia", "Jonas", "Aylin", "Luca"];

  // Build 5 distinct options: correct + plausible mistakes, filled with nearby values.
  function numOptions(ans, cands, fmt = String) {
    const set = [ans];
    for (const c of cands) if (Number.isInteger(c) && c >= 0 && !set.includes(c) && set.length < 5) set.push(c);
    for (let k = 1; set.length < 5; k++) {
      for (const c of [ans + k, ans - k]) if (c >= 0 && !set.includes(c) && set.length < 5) set.push(c);
    }
    const opts = shuffle(set);
    return { options: opts.map(fmt), answer: opts.indexOf(ans) };
  }
  function textOptions(correct, wrong) {
    const opts = shuffle([correct, ...wrong.filter((w) => w !== correct).slice(0, 4)]);
    return { options: opts, answer: opts.indexOf(correct) };
  }


  // ---- picture helpers for visual generators ----
  // A pattern is a list of [row, col] cells that are filled, on a grid of rows x cols.
  const key = (p) => p.map(([r, c]) => r * 10 + c).sort((a, b) => a - b).join(",");
  const T = {
    mirrorH: (p, R, C) => p.map(([r, c]) => [r, C - 1 - c]),            // mirror at a vertical line
    mirrorV: (p, R, C) => p.map(([r, c]) => [R - 1 - r, c]),            // mirror at a horizontal line
    rot180: (p, R, C) => p.map(([r, c]) => [R - 1 - r, C - 1 - c]),
    rotCW: (p, R, C) => p.map(([r, c]) => [c, R - 1 - r]),              // quarter turn clockwise (square grids)
    rotCCW: (p, R, C) => p.map(([r, c]) => [C - 1 - c, r]),
  };
  function gridSvg(p, R, C, s = 22, extra = "") {
    const w = C * s + 4, h = R * s + 4;
    let g = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const on = p.some(([a, b]) => a === r && b === c);
      g += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="${on ? "#13294b" : "#fff"}" stroke="#13294b" stroke-width="1.5"/>`;
    }
    return g + extra + `</svg>`;
  }
  function randomPattern(R, C, k) {
    const all = []; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) all.push([r, c]);
    return shuffle(all).slice(0, k);
  }
  // Isometric drawing of cube towers. H[y][x] = height; y = 0 is the back row.
  function isoSvg(H) {
    const s = 30, w = s * 0.866, h = s * 0.5, R = H.length, Cn = H[0].length;
    const ox = 10 + R * w, oy = 12 + 3 * s;
    const P = (X, Y, Z) => `${(ox + (X - Y) * w).toFixed(1)},${(oy + (X + Y) * h - Z * s).toFixed(1)}`;
    const cubes = [];
    for (let y = 0; y < R; y++) for (let x = 0; x < Cn; x++) for (let z = 0; z < H[y][x]; z++) cubes.push([x, y, z]);
    cubes.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    const W = Math.ceil((Cn + R) * w + 20), Ht = Math.ceil(oy + (Cn + R) * h + 10);
    let g = `<svg viewBox="0 0 ${W} ${Ht}" width="${W}" height="${Ht}" stroke="#13294b" stroke-width="1.5" stroke-linejoin="round">`;
    for (const [x, y, z] of cubes) {
      g += `<polygon fill="#ffe08a" points="${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}"/>`;
      g += `<polygon fill="#f4b740" points="${P(x + 1, y, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y, z + 1)}"/>`;
      g += `<polygon fill="#ffd166" points="${P(x, y + 1, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}"/>`;
    }
    return g + `</svg>`;
  }
  // options from 5 distinct patterns; returns null if two options would look the same
  function picOptions(correct, wrongs, R, C) {
    const all = [correct, ...wrongs];
    if (new Set(all.map(key)).size !== 5) return null;
    const order = shuffle([0, 1, 2, 3, 4]);
    return { options: order.map((i) => gridSvg(all[i], R, C)), answer: order.indexOf(0), optSvg: true };
  }

  const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
  const hhmm = (t) => `${Math.floor(t / 60) % 24}:${String(t % 60).padStart(2, "0")} Uhr`;

  const G = [
    { key: "weekday", points: 3, topic: "Zeit", make() {
      const s = rnd(0, 6), n = rnd(8, 20), a = (s + n) % 7;
      const wrong = shuffle(DAYS.filter((_, i) => i !== a));
      return { text: `Heute ist ${DAYS[s]}. Welcher Wochentag ist in ${n} Tagen?`, ...textOptions(DAYS[a], wrong),
        explanation: n % 7 === 0 ? `${n} Tage sind genau ${n / 7} Wochen. Also ist wieder ${DAYS[a]}.`
          : `Nach ${n - (n % 7)} Tagen ist wieder ${DAYS[s]}. Noch ${n % 7} ${n % 7 === 1 ? "Tag" : "Tage"} weiter ist ${DAYS[a]}.`,
        hint: "Nach 7 Tagen ist wieder derselbe Wochentag.",
        steps: [`Wie viele ganze Wochen stecken in ${n} Tagen? Nach jeder Woche ist wieder ${DAYS[s]}.`, `${n} = ${7 * Math.floor(n / 7)} + ${n % 7}. Es bleiben ${n % 7} Tage übrig.`, `Zähle von ${DAYS[s]} aus die übrigen Tage weiter.`] };
    } },
    { key: "sequence", points: 3, topic: "Muster", make() {
      const a = rnd(2, 9), d = rnd(2, 6), seq = [0, 1, 2, 3].map((i) => a + i * d), ans = a + 4 * d;
      return { text: `Welche Zahl kommt als Nächstes? ${seq.join(", ")}, …`, ...numOptions(ans, [ans - 1, ans + 1, ans + d, ans - 2]),
        explanation: `Es kommt immer ${d} dazu. ${seq[3]} + ${d} = ${ans}.`,
        hint: "Wie viel kommt von einer Zahl zur nächsten dazu?",
        steps: [`Von ${seq[0]} nach ${seq[1]}: +${d}. Von ${seq[1]} nach ${seq[2]}: +${d}.`, `Das Muster ist immer +${d}.`, `Rechne ${seq[3]} + ${d}.`] };
    } },
    { key: "symbols", points: 3, topic: "Zahlen", make() {
      const h = rnd(2, 9); let s; do s = rnd(1, 9); while (s === h);
      return { text: `♥ + ♥ = ${2 * h}  und  ♥ + ★ = ${h + s}. Wie viel ist ★?`, ...numOptions(s, [h, 2 * h, h + s, s + 1]),
        explanation: `♥ + ♥ = ${2 * h}, also ist ♥ = ${h}. Dann ist ★ = ${h + s} − ${h} = ${s}.`,
        hint: "Finde zuerst heraus, wie viel ♥ ist.",
        steps: [`Zwei gleiche Herzen ergeben ${2 * h}. Ein Herz ist die Hälfte davon.`, `Setze den Wert von ♥ in die zweite Rechnung ein.`, `Was fehlt noch bis ${h + s}? Das ist ★.`] };
    } },
    { key: "think", points: 4, topic: "Zahlen", make() {
      const x = rnd(2, 12), m = pick([2, 3]), k = rnd(1, 9), r = m * x + k, mw = m === 2 ? "verdoppelt" : "verdreifacht", who = pick(NAMES);
      return { text: `${who} hat eine Geheimzahl. ${who} ${mw} sie und addiert ${k}. Das Ergebnis ist ${r}. Wie heißt die Geheimzahl?`,
        ...numOptions(x, [r - k, Math.round((r + k) / m), x + 1, x - 1]),
        explanation: `Rückwärts rechnen: ${r} − ${k} = ${r - k}, und ${r - k} : ${m} = ${x}.`,
        hint: "Rechne rückwärts: Mache jeden Schritt rückgängig.",
        steps: [`Am Ende kommt ${r} heraus.`, `Vorher wurde ${k} addiert. Rückgängig: ${r} − ${k}.`, `Vorher wurde ${m === 2 ? "verdoppelt. Rückgängig: halbiere" : "verdreifacht. Rückgängig: teile durch 3"}.`] };
    } },
    { key: "outfits", points: 4, topic: "Kombinatorik", make() {
      const n = pick(NAMES), s = rnd(2, 5), p = rnd(2, 4);
      return { text: `${n} hat ${s} T-Shirts und ${p} Hosen. Wie viele verschiedene Kombinationen aus einem T-Shirt und einer Hose gibt es?`,
        ...numOptions(s * p, [s + p, s * p + 1, s * p - 1, s * p + s]),
        explanation: `Zu jedem der ${s} T-Shirts passen ${p} Hosen: ${s} · ${p} = ${s * p}.`,
        hint: "Lege jedes T-Shirt mit jeder Hose zusammen.",
        steps: [`Nimm ein T-Shirt. Es passt zu ${p} Hosen: das sind ${p} Kombinationen.`, `Bei jedem anderen T-Shirt ist es genauso.`, `Rechne: ${s} T-Shirts mal ${p} Hosen.`] };
    } },
    { key: "clock", points: 4, topic: "Zeit", make() {
      const start = rnd(8, 17) * 60 + rnd(6, 11) * 5, dh = rnd(0, 2), dm = rnd(4, 11) * 5, end = start + dh * 60 + dm;
      const noCarry = Math.floor(start / 60) * 60 + dh * 60 + ((start % 60) + dm) % 60; // forgot to carry the hour
      const dur = dh ? `${dh} Stunde${dh > 1 ? "n" : ""} und ${dm} Minuten` : `${dm} Minuten`;
      return { text: `Ein Ausflug beginnt um ${hhmm(start)} und dauert ${dur}. Wann endet er?`,
        ...numOptions(end, [noCarry, end + 60, end - 10, end + 10], hhmm),
        explanation: `${hhmm(start)} + ${dur} = ${hhmm(end)}.`,
        hint: "Rechne zuerst die ganzen Stunden dazu, dann die Minuten.",
        steps: [dh ? `${hhmm(start)} + ${dh} Stunde${dh > 1 ? "n" : ""} = ${hhmm(start + dh * 60)}.` : `Es gibt keine ganzen Stunden. Starte bei ${hhmm(start)}.`, `Jetzt noch ${dm} Minuten dazu: ${start % 60} + ${dm} = ${(start % 60) + dm} Minuten.`, `Achtung: Eine Stunde hat nur 60 Minuten. Sind es mehr als 60, wird daraus 1 Stunde und der Rest Minuten.`] };
    } },
    { key: "farm", points: 5, topic: "Sachaufgaben", make() {
      const h = rnd(6, 15), c = rnd(1, h - 1), legs = 2 * h + 2 * c;
      return { text: `Im Stall von ${pick(["Opa Karl", "Oma Gerda", "Bauer Timo", "Bäuerin Ines"])} stehen nur Hühner und Kühe. Zusammen haben sie ${h} Köpfe und ${legs} Beine. Wie viele Kühe sind es?`,
        ...numOptions(c, [h - c, c + 1, c - 1, c + 2]),
        explanation: `Hätten alle ${h} Tiere 2 Beine, wären es ${2 * h} Beine. Es fehlen ${legs - 2 * h} Beine. Jede Kuh hat 2 Beine mehr: ${legs - 2 * h} : 2 = ${c} Kühe.`,
        hint: "Stell dir vor, alle Tiere wären Hühner.",
        steps: [`${h} Hühner haben ${h} · 2 = ${2 * h} Beine.`, `Es sind aber ${legs} Beine. Wie viele Beine fehlen?`, `Jede Kuh hat 2 Beine mehr als ein Huhn. Wie viele Kühe braucht man für die fehlenden Beine?`] };
    } },
    { key: "ages", points: 5, topic: "Sachaufgaben", make() {
      let a, b; do { a = pick(NAMES); b = pick(NAMES); } while (a === b);
      const y = rnd(3, 12), d = rnd(1, 6), s = 2 * y + d;
      return { text: `${a} ist ${d} Jahre älter als ${b}. Zusammen sind beide ${s} Jahre alt. Wie alt ist ${b}?`,
        ...numOptions(y, [y + d, d, y + 1, y - 1]),
        explanation: `Ohne den Unterschied: ${s} − ${d} = ${2 * y}. Das sind zwei gleich alte Kinder: ${2 * y} : 2 = ${y}. ${b} ist ${y}, ${a} ist ${y + d}.`,
        hint: "Nimm den Altersunterschied zuerst weg.",
        steps: [`${a} ist ${d} Jahre älter. Nimm diese ${d} Jahre von der Summe weg: ${s} − ${d}.`, `Jetzt wären beide gleich alt.`, `Teile den Rest durch 2. Das ist das Alter von ${b}. Prüfe: Passt die Summe?`] };
    } },
    { key: "order", points: 3, topic: "Logik", make() {
      const n = shuffle(NAMES).slice(0, 3); // n[0] tallest, n[2] smallest
      const askTall = Math.random() < 0.5;
      const f1 = Math.random() < 0.5 ? `${n[0]} ist größer als ${n[1]}.` : `${n[1]} ist kleiner als ${n[0]}.`;
      const f2 = Math.random() < 0.5 ? `${n[2]} ist kleiner als ${n[1]}.` : `${n[1]} ist größer als ${n[2]}.`;
      const facts = Math.random() < 0.5 ? `${f1} ${f2}` : `${f2} ${f1}`;
      const ans = askTall ? n[0] : n[2];
      return { text: `${n[0]}, ${n[1]} und ${n[2]} sind unterschiedlich groß. ${facts} Wer ist am ${askTall ? "größten" : "kleinsten"}?`,
        ...textOptions(ans, shuffle([...n.filter((x) => x !== ans), "Alle sind gleich groß", "Das kann man nicht wissen"])),
        explanation: `Die Reihenfolge von groß nach klein ist: ${n[0]}, ${n[1]}, ${n[2]}. Am ${askTall ? "größten" : "kleinsten"} ist ${ans}.`,
        hint: "Male drei Striche untereinander: der größte oben, der kleinste unten.",
        steps: [`Lies den ersten Satz. Wer steht über wem?`, `Lies den zweiten Satz. Ergänze dein Bild.`, `Wer steht jetzt ganz ${askTall ? "oben" : "unten"}?`] };
    } },
    { key: "squares", points: 3, topic: "Geometrie", make() {
      const [r, c] = pick([[2, 2], [2, 3], [3, 2], [1, 3], [1, 4], [2, 4]]);
      let cnt = 0; for (let k = 1; k <= Math.min(r, c); k++) cnt += (r - k + 1) * (c - k + 1);
      const s = 36, w = c * s + 20, h = r * s + 20;
      let svg = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="10" y="10" width="${c * s}" height="${r * s}" fill="#ffd166" stroke="#13294b" stroke-width="3"/>`;
      for (let i = 1; i < c; i++) svg += `<line x1="${10 + i * s}" y1="10" x2="${10 + i * s}" y2="${10 + r * s}" stroke="#13294b" stroke-width="3"/>`;
      for (let i = 1; i < r; i++) svg += `<line x1="10" y1="${10 + i * s}" x2="${10 + c * s}" y2="${10 + i * s}" stroke="#13294b" stroke-width="3"/>`;
      svg += `</svg>`;
      const big = cnt - r * c;
      return { text: "Wie viele Quadrate siehst du im Bild? (Auch große Quadrate zählen!)", svg,
        ...numOptions(cnt, [r * c, cnt + 1, cnt - 1, cnt + 2]),
        explanation: `${r * c} kleine Quadrate${big ? ` und ${big} größere Quadrat${big > 1 ? "e" : ""} (aus 2 × 2 kleinen)` : ""}. Zusammen ${cnt}.`,
        hint: "Zähle erst die kleinen Quadrate. Suche dann größere Quadrate aus 2 × 2 Kästchen.",
        steps: ["Zähle die kleinen Kästchen.", "Ein größeres Quadrat besteht aus 2 × 2 Kästchen. Lege es gedanklich an jede mögliche Stelle.", "Achtung: Ein Rechteck aus 2 Kästchen nebeneinander ist kein Quadrat!", "Zähle alles zusammen."] };
    } },
    { key: "dice", points: 3, topic: "Würfel & Raum", make() {
      const t = rnd(1, 6), b = 7 - t;
      return { text: `Bei einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7. Oben liegt die ${t}. Welche Zahl liegt unten?`,
        ...numOptions(b, [t, 6 - t >= 1 ? 6 - t : 8 - t, b + 1, b - 1]),
        explanation: `${t} + ${b} = 7. Also liegt die ${b} unten.`,
        hint: `Welche Zahl ergibt mit ${t} zusammen 7?`,
        steps: ["Gegenüberliegende Seiten ergeben zusammen 7.", `Oben liegt ${t}. Unten liegt also 7 − ${t}.`, "Rechne es aus."] };
    } },
    { key: "pricediff", points: 4, topic: "Sachaufgaben", make() {
      const [big, small] = pick([["Bleistift", "Radiergummi"], ["Heft", "Lineal"], ["Saft", "Brötchen"], ["Ball", "Pfeife"]]);
      const c = rnd(1, 9) * 5, d = pick([50, 80, 100, 120]), tot = 2 * c + d;
      const eur = (x) => x < 100 ? `${x} Cent` : `${Math.floor(x / 100)},${String(x % 100).padStart(2, "0")} €`;
      const trap = tot - d;
      return { text: `Ein ${big} und ein ${small} kosten zusammen ${eur(tot)}. Der ${big} kostet ${eur(d)} mehr als der ${small}. Wie viel kostet der ${small}?`,
        ...numOptions(c, [trap, c + 5, c + 10, c > 5 ? c - 5 : c + 15], eur),
        explanation: `${small}: ${eur(c)}, ${big}: ${eur(c + d)}. Zusammen ${eur(tot)}, und der Unterschied ist ${eur(d)}.`,
        hint: `Achtung, Falle! ${eur(trap)} ist nicht richtig. Prüfe deine Antwort.`,
        steps: [`Nimm den Unterschied weg: ${eur(tot)} − ${eur(d)}.`, `Was übrig bleibt, sind zwei gleich teure Teile.`, `Teile durch 2. Prüfe: Kostet der ${big} genau ${eur(d)} mehr, und stimmt die Summe?`] };
    } },
    { key: "triangles", points: 4, topic: "Geometrie", make() {
      const k = rnd(1, 3), cnt = ((k + 1) * (k + 2)) / 2;
      let svg = `<svg viewBox="0 0 180 130" width="180" height="130"><polygon points="90,10 170,120 10,120" fill="#ffd166" stroke="#13294b" stroke-width="3" stroke-linejoin="round"/>`;
      for (let i = 1; i <= k; i++) { const x = 10 + (160 * i) / (k + 1); svg += `<line x1="90" y1="10" x2="${x}" y2="120" stroke="#13294b" stroke-width="3"/>`; }
      svg += `</svg>`;
      return { text: "Wie viele Dreiecke siehst du im Bild?", svg,
        ...numOptions(cnt, [k + 1, cnt - 1, cnt + 1, 2 * (k + 1)]),
        explanation: `Es gibt ${k + 1} kleine Dreiecke. Dazu kommen Dreiecke aus mehreren kleinen, bis zum großen. Zusammen ${cnt}.`,
        hint: "Zähle auch Dreiecke, die aus mehreren kleinen Dreiecken bestehen.",
        steps: [`Zähle die kleinen Dreiecke: ${k + 1}.`, "Zähle Dreiecke aus 2 kleinen nebeneinander, dann aus 3, und so weiter.", "Vergiss das große Dreieck außen nicht. Zähle alles zusammen."] };
    } },
    { key: "growth", points: 5, topic: "Muster", make() {
      const a = rnd(1, 4), d = rnd(2, 4), N = rnd(6, 12), ans = a + (N - 1) * d;
      return { text: `Figur 1 hat ${a} Steine, Figur 2 hat ${a + d} Steine, Figur 3 hat ${a + 2 * d} Steine. So geht es weiter. Wie viele Steine hat Figur ${N}?`,
        ...numOptions(ans, [a + N * d, N * d, ans + d, ans - d]),
        explanation: `Jedes Mal kommen ${d} Steine dazu. Von Figur 1 bis Figur ${N} kommen ${N - 1}-mal ${d} Steine dazu: ${a} + ${N - 1} · ${d} = ${ans}.`,
        hint: "Wie viele Steine kommen von einer Figur zur nächsten dazu?",
        steps: [`Von Figur 1 zu Figur 2 kommen ${d} Steine dazu. Von Figur 2 zu Figur 3 auch.`, `Von Figur 1 bis Figur ${N} gibt es ${N - 1} Schritte.`, `Rechne: ${a} + ${N - 1} · ${d}.`] };
    } },

    { key: "mirror", points: 3, topic: "Falten & Spiegeln", make() {
      for (;;) {
        const p = randomPattern(3, 3, 4), m = T.mirrorH(p, 3, 3);
        const o = picOptions(m, [p, T.mirrorV(p, 3, 3), T.rot180(p, 3, 3), T.rotCW(p, 3, 3)], 3, 3);
        if (!o) continue;
        const svg = gridSvg(p, 3, 3, 30, "").replace("</svg>", "") + `</svg>`;
        const withMirror = `<svg viewBox="0 0 130 100" width="130" height="100">${svg.replace(/<svg[^>]*>/, "").replace("</svg>", "")}<rect x="104" y="0" width="8" height="96" fill="#9ec5ff" stroke="#13294b" stroke-width="1.5"/></svg>`;
        return { text: "Rechts neben die Karte wird ein Spiegel gestellt. Was ist im Spiegel zu sehen?", svg: withMirror, ...o,
          meta: { p, R: 3, C: 3, kind: "mirrorH" },
          explanation: "Im Spiegel wird links und rechts vertauscht. Was ganz rechts auf der Karte ist, ist im Spiegelbild ganz links. Oben bleibt oben.",
          hint: "Oben bleibt oben, unten bleibt unten. Nur links und rechts werden vertauscht.",
          steps: ["Schau dir die rechte Spalte der Karte an. Im Spiegel wird sie zur linken Spalte.", "Die mittlere Spalte bleibt in der Mitte.", "Die linke Spalte wird zur rechten. Welches Bild passt?"] };
      }
    } },
    { key: "rotate", points: 4, topic: "Falten & Spiegeln", make() {
      for (;;) {
        const p = randomPattern(3, 3, 4), a = T.rotCW(p, 3, 3);
        const o = picOptions(a, [T.rotCCW(p, 3, 3), T.rot180(p, 3, 3), T.mirrorH(p, 3, 3), p], 3, 3);
        if (!o) continue;
        const card = gridSvg(p, 3, 3, 30).replace(/<svg[^>]*>/, "").replace("</svg>", "");
        const svg = `<svg viewBox="0 0 150 100" width="150" height="100">${card}<path d="M112 30 A26 26 0 0 1 132 70" fill="none" stroke="#ef476f" stroke-width="4"/><polygon points="126,70 138,70 132,82" fill="#ef476f"/></svg>`;
        return { text: "Die Karte wird eine Vierteldrehung im Uhrzeigersinn gedreht (wie der Pfeil zeigt). Wie sieht sie danach aus?", svg, ...o,
          meta: { p, R: 3, C: 3, kind: "rotCW" },
          explanation: "Bei einer Vierteldrehung im Uhrzeigersinn wird die oberste Zeile zur rechten Spalte. Die linke Spalte wird zur obersten Zeile.",
          hint: "Drehe das Blatt in Gedanken – oder drehe wirklich ein Stück Papier!",
          steps: ["Schau dir die oberste Zeile an. Nach der Drehung steht sie rechts – von oben nach unten.", "Die linke Spalte wandert nach oben – von rechts nach links gelesen.", "Prüfe jedes schwarze Feld einzeln."] };
      }
    } },
    { key: "foldfoil", points: 4, topic: "Falten & Spiegeln", make() {
      for (;;) {
        const left = randomPattern(3, 2, rnd(2, 3)), rightLocal = randomPattern(3, 2, rnd(2, 3));
        const right = rightLocal.map(([r, c]) => [r, c + 2]);
        const folded = right.map(([r, c]) => [r, 3 - c]);           // right half flipped onto the left half
        const union = (a, b) => { const m = new Map(); [...a, ...b].forEach((x) => m.set(x[0] * 10 + x[1], x)); return [...m.values()]; };
        const ans = union(left, folded);
        if (ans.length < 4 || ans.length > 5) continue;
        const o = picOptions(ans, [left, folded, union(left, rightLocal), rightLocal], 3, 2);
        if (!o) continue;
        let svg = gridSvg([...left, ...right], 3, 4, 26).replace("</svg>", "");
        svg += `<line x1="54" y1="0" x2="54" y2="84" stroke="#ef476f" stroke-width="3" stroke-dasharray="6 4"/></svg>`;
        return { text: "Die Karte ist aus klarem Plastik, man kann hindurchsehen. Klappe die rechte Hälfte an der roten Linie nach links. Welches Bild entsteht?", svg, ...o,
          meta: { left, right, kind: "foldfoil" },
          explanation: "Die rechte Hälfte wird gespiegelt und auf die linke gelegt. Weil die Folie durchsichtig ist, sieht man die Felder beider Hälften.",
          hint: "Die Folie ist durchsichtig: Man sieht die Felder von beiden Hälften. Aber die rechte Hälfte liegt danach spiegelverkehrt.",
          steps: ["Die Spalte direkt an der Linie klappt auf die Spalte direkt links von der Linie.", "Die Spalte ganz rechts klappt auf die Spalte ganz links.", "Ein Feld ist schwarz, wenn es auf einer der beiden Hälften schwarz war."] };
      }
    } },
    { key: "cubes", points: 4, topic: "Würfel & Raum", make() {
      let H, total, cols;
      do {
        const R = rnd(2, 3), Cn = rnd(2, 3);
        H = Array.from({ length: R }, () => Array.from({ length: Cn }, () => rnd(1, 3)));
        for (let y = 0; y < R; y++) for (let x = 0; x < Cn; x++) {   // lower towards the front and the right, so no tower is hidden
          if (y > 0) H[y][x] = Math.min(H[y][x], H[y - 1][x]);
          if (x > 0) H[y][x] = Math.min(H[y][x], H[y][x - 1]);
        }
        total = H.flat().reduce((a, b) => a + b, 0); cols = R * Cn;
      } while (total < cols + 3 || total > 18);   // some stacked (partly hidden) cubes, but not too many to count
      return { text: "Ben stapelt Holzwürfel auf den Tisch. Unter jedem Würfel liegt ein anderer Würfel oder der Tisch. Wie viele Würfel hat er verbaut?", svg: isoSvg(H),
        ...numOptions(total, [cols, total - 1, total + 1, total + 2]), meta: { H },
        explanation: `Zähle Turm für Turm von oben: ${H.map((row) => row.join(" + ")).join(" + ")} = ${total} Würfel.`,
        hint: "Zähle nicht nur, was du siehst. Unter jedem oberen Würfel stehen noch Würfel bis zum Tisch.",
        steps: ["Schau von oben: Wie viele Türme gibt es?", "Wie hoch ist jeder Turm? Hintere Türme sind teilweise verdeckt, aber du siehst ihre Spitze.", "Zähle die Höhen aller Türme zusammen."] };
    } },
    { key: "path", points: 3, topic: "Wege", make() {
      const N = 5, A = { "→": [0, 1], "←": [0, -1], "↑": [-1, 0], "↓": [1, 0] };
      for (;;) {
        const start = [rnd(1, 3), rnd(0, 1)], moves = []; let cur = start.slice(), ok = true;
        const len = rnd(5, 7);
        while (moves.length < len) {
          const d = pick(["→", "→", "↑", "↓"]), n = [cur[0] + A[d][0], cur[1] + A[d][1]];
          if (n[0] < 0 || n[0] >= N || n[1] < 0 || n[1] >= N) continue;
          moves.push(d); cur = n;
        }
        const walk = (ms) => ms.reduce((p, d) => [p[0] + A[d][0], p[1] + A[d][1]], start);
        const flip = { "↑": "↓", "↓": "↑", "→": "→", "←": "←" };
        const cands = [walk(moves.map((d) => flip[d])), walk(moves.slice(0, -1)), walk([...moves, moves[moves.length - 1]]), [cur[0] + 1, cur[1]], [cur[0], cur[1] - 1], [cur[0] - 1, cur[1] + 1]];
        const k = (p) => p[0] * 10 + p[1], used = new Set([k(cur), k(start)]), wrong = [];
        for (const c of cands) if (c[0] >= 0 && c[0] < N && c[1] >= 0 && c[1] < N && !used.has(k(c)) && wrong.length < 4) { used.add(k(c)); wrong.push(c); }
        if (wrong.length < 4 || !ok) continue;
        const cells = shuffle([cur, ...wrong]), L = "ABCDE";
        const s = 34; let svg = `<svg viewBox="0 0 ${N * s + 4} ${N * s + 4}" width="${N * s + 4}" height="${N * s + 4}">`;
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) svg += `<rect x="${2 + c * s}" y="${2 + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#9aa9c7"/>`;
        svg += `<circle cx="${2 + start[1] * s + s / 2}" cy="${2 + start[0] * s + s / 2}" r="13" fill="#06a77d"/><text x="${2 + start[1] * s + s / 2}" y="${2 + start[0] * s + s / 2 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">S</text>`;
        cells.forEach((c, i) => { svg += `<text x="${2 + c[1] * s + s / 2}" y="${2 + c[0] * s + s / 2 + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#ef476f">${L[i]}</text>`; });
        svg += `</svg>`;
        const ans = cells.indexOf(cur);
        return { text: `Ein Roboter startet auf dem Feld S. Er geht immer ein Feld weit: ${moves.join(" ")}. Auf welchem Buchstaben bleibt er stehen?`, svg,
          options: ["A", "B", "C", "D", "E"], answer: ans, meta: { start, moves, cells },
          explanation: `Folge den Pfeilen Schritt für Schritt von S aus: ${moves.join(" ")}. Der Roboter landet auf ${L[ans]}.`,
          hint: "Lege deinen Finger auf S und gehe jeden Pfeil einzeln.",
          steps: ["Lege den Finger auf S.", "Gehe für jeden Pfeil genau ein Feld in diese Richtung. ↑ heißt nach oben.", "Hake jeden Pfeil ab, wenn du ihn gegangen bist. Wo bist du am Ende?"] };
      }
    } },
    { key: "wall", points: 4, topic: "Zahlen", make() {
      const a = rnd(2, 12), b = rnd(2, 12), c = rnd(2, 12), top = a + 2 * b + c;
      const B = (x, y, t, hl) => `<rect x="${x}" y="${y}" width="56" height="34" rx="4" fill="${hl ? "#ffd166" : "#fff"}" stroke="#13294b" stroke-width="2"/><text x="${x + 28}" y="${y + 23}" text-anchor="middle" font-size="18" font-weight="700" fill="#13294b">${t}</text>`;
      const svg = `<svg viewBox="0 0 180 112" width="180" height="112">${B(62, 4, top)}${B(34, 40, "")}${B(90, 40, "")}${B(6, 76, a)}${B(62, 76, "?", true)}${B(118, 76, c)}</svg>`;
      return { text: "Bei dieser Zahlenmauer ist jeder Stein die Summe der beiden Steine direkt darunter. Welche Zahl gehört in den gelben Stein?", svg,
        ...numOptions(b, [top - a - c, b + 1, b - 1, b + 2]), meta: { a, c, top },
        explanation: `Der mittlere Stein unten zählt doppelt nach oben: ${a} + ? + ? + ${c} = ${top}. Also ist ? + ? = ${top - a - c}, und ? = ${b}.`,
        hint: "Der gelbe Stein steckt in beiden Steinen der mittleren Reihe – er zählt für den obersten Stein doppelt.",
        steps: [`Mittlere Reihe links: ${a} + ?. Mittlere Reihe rechts: ? + ${c}.`, `Oben: (${a} + ?) + (? + ${c}) = ${top}. Das ? kommt zweimal vor.`, `Rechne ${top} − ${a} − ${c}. Das ist das ? zweimal.`, "Teile durch 2. Probiere zur Kontrolle aus."] };
    } },
  ];

  let counter = 0;
  window.GENERATORS = G;
  window.PIC = { gridSvg, isoSvg, key };
  window.generate = function (gen) {
    const q = gen.make();
    return { id: `gen-${gen.key}-${++counter}`, level: "3-4", source: "gen", gen: gen.key, points: gen.points, topic: gen.topic, ...q };
  };
})();
