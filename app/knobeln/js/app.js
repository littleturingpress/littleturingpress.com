{
  const view = document.getElementById("view"), homeBtn = document.getElementById("homeBtn");
  const bar = document.getElementById("bar"), scroller = document.getElementById("scroller");
  const toTop = () => scroller.scrollTo(0, 0);
  function setBar(html, label) { bar.innerHTML = html; bar.setAttribute("aria-label", label || ""); bar.hidden = !html; }
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = "ABCDE";
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let timer = null;

  // ---- progress (this device only) ----
  const KEY = "knobel-progress-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} };
  // right = correct on first try without a hint; hinted = correct on first try after using the hint
  function record(topic, right, hinted) {
    const p = load(); const t = Object.assign({ seen: 0, right: 0, hinted: 0 }, p[topic]);
    t.seen++;
    if (right && hinted) t.hinted++; else if (right) t.right++;
    p[topic] = t; save(p);
  }

  // ---- question supply ----
  // Picks the least-used problem type, never one of the last few, and never an exact repeat of a recent text.
  // Usage counts are saved on this device, so a reload does not start from zero.
  const SEEN = "knobel-seen-v1";
  const seen = (() => { try { return JSON.parse(localStorage.getItem(SEEN)) || {}; } catch { return {}; } })();
  const markSeen = (k) => { seen[k] = (seen[k] || 0) + 1; try { localStorage.setItem(SEEN, JSON.stringify(seen)); } catch {} };
  const recent = [], recentTexts = [];
  function remember(key, text) {
    recent.push(key); if (recent.length > 5) recent.shift();
    recentTexts.push(text); if (recentTexts.length > 60) recentTexts.shift();
    markSeen(key);
  }
  const sig = (q) => q.text + (q.svg || ""); // same text with a different picture is a different problem
  function fresh(gen) { // a generated problem that was not shown recently
    let q; for (let i = 0; i < 15; i++) { q = generate(gen); if (!recentTexts.includes(sig(q))) break; }
    return q;
  }
  function nextQuestion(topic) {
    const cands = [
      ...STATIC_QUESTIONS.filter((q) => !topic || q.topic === topic).map((q) => ({ key: q.id, q, w: seen[q.id] || 0 })),
      // a generator has many variants, so it may come up 3 times as often as one written problem
      ...GENERATORS.filter((g) => !topic || g.topic === topic).map((g) => ({ key: "gen:" + g.key, g, w: (seen["gen:" + g.key] || 0) / 3 })),
    ];
    let pool = cands.filter((c) => !recent.includes(c.key));
    if (!pool.length) pool = cands;
    const min = Math.min(...pool.map((c) => c.w));
    const best = pool.filter((c) => c.w < min + 1);
    const c = best[Math.floor(Math.random() * best.length)];
    const q = c.q || fresh(c.g);
    remember(c.key, sig(q));
    return q;
  }
  // A new problem of the same type: same generator, or else another problem of the same topic.
  function similarTo(q) {
    const key = q.source === "gen" ? q.gen : q.similar;
    const g = key && GENERATORS.find((x) => x.key === key);
    if (g) { const q2 = fresh(g); remember("gen:" + g.key, sig(q2)); return { q: q2, same: true }; }
    const pool = STATIC_QUESTIONS.filter((x) => x.topic === q.topic && x.id !== q.id && !recent.includes(x.id));
    const gens = GENERATORS.filter((x) => x.topic === q.topic);
    const pickQ = pool.length && Math.random() < 0.5 ? pool[Math.floor(Math.random() * pool.length)] : generate(gens[Math.floor(Math.random() * gens.length)]);
    return { q: pickQ, same: false };
  }
  function buildExam() {
    const list = [];
    for (const p of [3, 4, 5]) {
      const part = shuffle(STATIC_QUESTIONS.filter((q) => q.points === p)).slice(0, 8);
      const gens = shuffle(GENERATORS.filter((g) => g.points === p));
      let guard = 0;
      while (part.length < 8 && guard++ < 200) {
        const q = generate(gens[guard % gens.length]); // rotate so one template does not repeat back to back
        if (!part.some((x) => x.text === q.text)) part.push(q);
      }
      list.push(...shuffle(part));
    }
    return list;
  }

  // ---- rewards: stars, streak, sound, confetti, badges (this device only) ----
  const getN = (k, d = 0) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
  const setN = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let stars = getN("knobel-stars", 0), streak = getN("knobel-streak", 0), soundOn = getN("knobel-sound", true);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOPIC_ICON = { "Zahlen": "numbers", "Sachaufgaben": "basket", "Logik": "brain", "Kombinatorik": "arrows-split", "Zeit": "clock",
    "Muster": "grid-dots", "Geometrie": "triangle-square-circle", "Würfel & Raum": "cube", "Falten & Spiegeln": "flip-vertical", "Wege": "route" };
  const BADGE_AT = 10; // problems solved first try without a hint, per topic
  function updateStats() {
    document.getElementById("stats").innerHTML =
      `<span title="Richtig hintereinander">${ic("flame")} ${streak}</span><span title="Gesammelte Sterne">${ic("star")} ${stars}</span>`;
    document.getElementById("sndMenu").innerHTML = `${ic(soundOn ? "volume" : "volume-off")} Ton: ${soundOn ? "an" : "aus"}`;
  }
  let actx = null;
  function beep(kind) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === "ok" ? [[660, 0], [880, 0.11]] : kind === "badge" ? [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]] : [[220, 0]];
      for (const [f, t] of notes) {
        const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + t;
        o.type = kind === "bad" ? "triangle" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
        o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.3);
      }
    } catch {}
  }
  function confetti() {
    if (reduce) return;
    const box = document.createElement("div"); box.className = "confetti";
    const cols = ["#ffd166", "#ef476f", "#06a77d", "#3a6ff7", "#7b61ff"];
    box.innerHTML = Array.from({ length: 36 }, (_, i) =>
      `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * 0.25}s;animation-duration:${0.9 + Math.random() * 0.7}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join("");
    document.body.appendChild(box); setTimeout(() => box.remove(), 1900);
  }
  function toast(html) {
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2800);
  }
  function badgeCheck(topic) { // a badge when a topic reaches BADGE_AT clean solves
    const p = load()[topic]; if (!p || p.right !== BADGE_AT) return;
    beep("badge"); toast(`${ic("trophy")} Neues Abzeichen: <b>${esc(topic)}</b>`);
  }

  // ---- shared pieces ----
  function source(q) {
    if (q.source === "kaenguru") return `© Mathematikwettbewerb Känguru e.V. · <a href="https://www.mathe-kaenguru.de">mathe-kaenguru.de</a>`;
    return q.source === "gen" ? "Eigene Aufgabe (automatisch erzeugt)" : "Eigene Aufgabe";
  }
  function qBlock(q, label) {
    return `<div class="qhead"><span class="tag p">${ic("star")} ${q.points} Punkte</span><span class="tag">${ic(TOPIC_ICON[q.topic] || "puzzle")} ${esc(q.topic)}</span>${label || ""}</div>
      <p class="qtext">${esc(q.text)}</p>
      ${q.svg ? `<div class="fig">${q.svg}</div>` : ""}
      <div class="opts${q.optSvg ? " pics" : ""}">${q.options.map((o, i) => `<button class="opt" data-i="${i}" aria-label="Antwort ${L[i]}"><b>${L[i]}</b><span>${q.optSvg ? o : esc(o)}</span></button>`).join("")}</div>`;
  }
  const barBtn = (id, icon, label, cls = "") => `<button id="${id}" class="${cls}">${ic(icon)}<span>${label}</span></button>`;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  let keyHandler = null;
  document.addEventListener("keydown", (e) => { if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey) keyHandler(e); });
  const keyToIndex = (k) => { const i = "abcde".indexOf(k.toLowerCase()); return i >= 0 ? i : "12345".indexOf(k); };

  // ---- home ----
  function home() {
    stopTimer(); keyHandler = null; window.onbeforeunload = null; homeBtn.hidden = true; setBar(""); toTop();
    const p = load();
    const bars = TOPICS.map((t) => {
      const s = Object.assign({ seen: 0, right: 0, hinted: 0 }, p[t]);
      const pct = s.seen ? Math.round((100 * s.right) / s.seen) : 0, hp = s.seen ? Math.round((100 * s.hinted) / s.seen) : 0;
      const badge = s.right >= BADGE_AT ? `<span class="trophy" title="Abzeichen">${ic("trophy")}</span>` : "";
      return `<div class="bar"><span>${ic(TOPIC_ICON[t])} ${t}${badge}</span><div class="t"><div class="f" style="width:${pct}%"></div><div class="h" style="width:${hp}%"></div></div><span>${s.seen ? pct + " %" : "–"}</span></div>`;
    }).join("");
    view.innerHTML = `
      <a class="back" href="/de/">${ic("arrow-left")} Zur Startseite von Little Turing Press</a>
      <div class="hero">
        <div class="card big"><h2>Üben</h2><p>Eine Aufgabe nach der anderen. Ohne Zeitdruck. Du darfst so oft probieren, bis es stimmt.</p>
          <div class="chips" id="topics"><button class="chip" aria-pressed="true" data-t="">${ic("puzzle")} Alle Themen</button>${TOPICS.map((t) => `<button class="chip" aria-pressed="false" data-t="${t}">${ic(TOPIC_ICON[t])} ${t}</button>`).join("")}</div>
          <div><button class="go" id="go">Los geht's ${ic("player-play")}</button></div></div>
        <div class="card"><h2>Probe-Wettbewerb</h2><p>24 Aufgaben in 75 Minuten. Du startest mit 24 Punkten. Richtig: +3, +4 oder +5. Falsch: ein Viertel davon weg. Leer lassen: 0.</p>
          <div><button class="btn" id="exam">${ic("hourglass")} Prüfung starten</button></div></div>
      </div>
      <h2 style="font-size:26px;margin-bottom:10px">Dein Fortschritt</h2>
      <p style="margin:0 0 10px;font-size:15px">Die Zahl zeigt: beim ersten Versuch richtig, <b>ohne Tipp</b>. Nach ${BADGE_AT} solchen Aufgaben gibt es ein Abzeichen ${ic("trophy")}.</p>
      <p class="legend"><span class="k f"></span> ohne Tipp richtig <span class="k h"></span> mit Tipp richtig</p>
      <div class="bars">${bars}</div>
      <p class="levels">Klassenstufe 3/4 ist aktiv. Klassenstufen 5/6, 7/8, 9/10 und 11–13 kommen bald.</p>
      <p class="note">Testversion mit eigenen, neu entwickelten Aufgaben und automatisch erzeugten Aufgaben. Kostenlos, ohne Werbung, ohne Anmeldung. Der Lernfortschritt bleibt nur auf diesem Gerät.<br>Ein Angebot von <a href="/de/">Little Turing Press</a> · <a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a></p>`;
    let topic = "";
    view.querySelector("#topics").onclick = (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      topic = b.dataset.t; view.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    };
    view.querySelector("#go").onclick = () => practice(topic);
    view.querySelector("#exam").onclick = exam;
  }

  // ---- practice (Option B: fixed app bar with Zurück, Tipp, Ähnlich, Weiter) ----
  function practice(topic, first, firstNote) {
    homeBtn.hidden = false;
    const hist = [], entry = (q, note) => ({ q, note, tries: 0, wrong: [], done: false, hint: false, help: false, earned: 0 });
    let pos = -1;
    const goNew = (q, note) => { hist.splice(pos + 1); hist.push(entry(q, note)); pos = hist.length - 1; render(); };

    function render(anim) {
      const e = hist[pos], q = e.q;
      const starsHtml = e.done ? `<span class="earned">${[1, 2, 3].map((n) => `<span class="${n <= e.earned ? "on" : ""}">${ic("star")}</span>`).join("")}</span>` : "";
      let fb = "";
      if (e.done) {
        const msg = e.tries > 1 ? "Jetzt stimmt es!" : e.hint ? "Richtig – mit Tipp!" : "Super, richtig!";
        fb = `<div class="fb ok"><strong>${ic("check")} ${msg}</strong> ${starsHtml}<br>${esc(q.explanation)}</div>`;
      } else if (e.wrong.length) {
        fb = `<div class="fb bad"><strong>${ic("x")} Noch nicht.</strong> Versuch es noch einmal.
          ${e.help ? `<div class="help"><strong>So gehst du vor:</strong><ol>${q.steps.map((t) => `<li>${esc(t)}</li>`).join("")}</ol><p>Jetzt bist du dran: Probiere es noch einmal!</p></div>`
                  : `<div class="row" style="margin-top:10px"><button id="helpBtn">${ic("lifebuoy")} Hilfe: So geht's</button></div>`}</div>`;
      }
      view.innerHTML = `${qBlock(q, `<span class="tag n">Aufgabe ${pos + 1}</span>`)}
        ${e.hint ? `<div class="fb hint"><strong>${ic("bulb")} Tipp:</strong> ${esc(q.hint)}</div>` : ""}
        <div id="fb">${fb}</div>
        ${e.note ? `<p class="src">${e.note}</p>` : ""}<p class="src">${source(q)}</p>`;
      setBar(`${barBtn("prev", "arrow-left", "Zurück", pos ? "" : "off")}
          ${barBtn("hintBtn", "bulb", e.hint ? "Tipp ✓" : "Tipp", "tip" + (e.done || e.hint ? " off" : ""))}
          ${barBtn("sim", "refresh", "Ähnlich", "sim")}
          ${barBtn("next", "arrow-right", "Weiter", "nextb" + (e.done ? " pulse" : ""))}`, "Aufgabe");
      e.wrong.forEach((i) => view.querySelector(`.opt[data-i="${i}"]`).classList.add("bad"));
      if (e.done) view.querySelector(`.opt[data-i="${q.answer}"]`).classList.add("ok");
      if (anim && anim.shake !== undefined && !reduce) { const b = view.querySelector(`.opt[data-i="${anim.shake}"]`); b.classList.add("shake"); }
      if (anim && anim.pop && !reduce) view.querySelector(`.opt[data-i="${q.answer}"]`).classList.add("pop");
      if (anim || e.help) view.querySelector("#fb").scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });

      view.querySelector(".opts").onclick = (ev) => { const b = ev.target.closest(".opt"); if (b) answer(+b.dataset.i); };
      const hb = view.querySelector("#helpBtn"); if (hb) hb.onclick = () => { e.help = true; render(); };
      bar.querySelector("#prev").onclick = prev;
      bar.querySelector("#hintBtn").onclick = hint;
      bar.querySelector("#sim").onclick = similar;
      bar.querySelector("#next").onclick = next;
    }
    function answer(i) {
      const e = hist[pos], q = e.q;
      if (e.done || e.wrong.includes(i)) return;
      e.tries++;
      if (i === q.answer) {
        e.done = true; e.earned = e.tries > 1 ? 1 : e.hint ? 2 : 3;
        stars += e.earned; setN("knobel-stars", stars);
        if (e.tries === 1) { streak++; setN("knobel-streak", streak); record(q.topic, true, e.hint); badgeCheck(q.topic); }
        beep("ok"); confetti(); updateStats(); render({ pop: true });
      } else {
        e.wrong.push(i);
        if (e.tries === 1) { record(q.topic, false, e.hint); streak = 0; setN("knobel-streak", streak); updateStats(); } // starts again quietly
        beep("bad"); render({ shake: i });
      }
    }
    function prev() { if (pos > 0) { pos--; render(); } }
    function next() { if (pos < hist.length - 1) { pos++; render(); } else goNew(nextQuestion(topic)); toTop(); }
    function hint() { const e = hist[pos]; if (e.done || e.hint) return; e.hint = true; render(); }
    function similar() {
      const r = similarTo(hist[pos].q);
      goNew(r.q, r.same ? "Neue Aufgabe vom gleichen Typ." : `Für diesen Typ gibt es noch keine Varianten. Hier ist eine andere Aufgabe zum Thema „${esc(hist[pos].q.topic)}“.`);
      toTop();
    }
    keyHandler = (ev) => {
      const i = keyToIndex(ev.key);
      if (i >= 0) answer(i); else if (ev.key === "ArrowLeft") prev(); else if (ev.key === "ArrowRight" || ev.key === "Enter") next();
      else if (ev.key.toLowerCase() === "t") hint(); else if (ev.key.toLowerCase() === "s") similar();
    };
    goNew(first || nextQuestion(topic), firstNote);
  }

  // ---- exam ----
  function exam() {
    homeBtn.hidden = false;
    const qs = buildExam(), answers = Array(qs.length).fill(null);
    const endAt = Date.now() + 75 * 60 * 1000;
    window.onbeforeunload = (e) => { e.preventDefault(); e.returnValue = ""; }; // the browser asks before leaving a running exam
    let cur = 0, confirmEnd = false, over = false;
    function render() {
      const q = qs[cur], left = answers.filter((a) => a === null).length;
      view.innerHTML = `<div class="row" style="margin-top:0"><h2 style="font-size:24px">Aufgabe ${cur + 1} von ${qs.length}</h2><span class="timer">${ic("hourglass")} <span id="tm"></span></span></div>
        <div class="nav">${qs.map((_, i) => `<button data-n="${i}" class="${answers[i] !== null ? "done" : ""} ${i === cur ? "cur" : ""}">${i + 1}</button>`).join("")}</div>
        ${qBlock(q)}
        ${confirmEnd ? `<div class="fb hint"><strong>${ic("flag")} Wirklich abgeben?</strong> ${left ? `${left} Aufgabe${left > 1 ? "n sind" : " ist"} noch leer.` : "Alle Aufgaben sind beantwortet."}
          <div class="row" style="margin-top:10px"><button class="btn" id="yes">${ic("check")} Ja, abgeben</button><button id="no">${ic("x")} Weiter rechnen</button></div></div>` : ""}`;
      setBar(`${barBtn("prev", "arrow-left", "Zurück", cur ? "" : "off")}
          ${barBtn("clear", "eraser", "Löschen", answers[cur] === null ? "off" : "")}
          ${barBtn("nxt", "arrow-right", cur < qs.length - 1 ? "Weiter" : "Ende", "")}
          ${barBtn("end", "flag", "Abgeben", "nextb")}`, "Prüfung");
      if (answers[cur] !== null) view.querySelector(`.opt[data-i="${answers[cur]}"]`).classList.add("sel");
      if (confirmEnd) view.querySelector(".fb.hint").scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
      tick(); if (over) return;
      view.querySelector(".opts").onclick = (e) => { const b = e.target.closest(".opt"); if (b) pickAns(+b.dataset.i); };
      view.querySelector(".nav").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; cur = +b.dataset.n; render(); };
      bar.querySelector("#prev").onclick = () => { if (cur) { cur--; render(); } };
      bar.querySelector("#clear").onclick = () => { answers[cur] = null; render(); };
      bar.querySelector("#nxt").onclick = () => { if (cur < qs.length - 1) { cur++; render(); } else { confirmEnd = true; render(); } };
      bar.querySelector("#end").onclick = () => { confirmEnd = true; render(); };
      const y = view.querySelector("#yes"); if (y) y.onclick = finish;
      const n = view.querySelector("#no"); if (n) n.onclick = () => { confirmEnd = false; render(); };
    }
    function pickAns(i) { answers[cur] = i; confirmEnd = false; render(); }
    function tick() {
      const left = Math.max(0, endAt - Date.now()), el = document.getElementById("tm");
      if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
      if (!left) finish();
    }
    function finish() {
      if (over) return; over = true; stopTimer(); keyHandler = null; window.onbeforeunload = null;
      let score = 24;
      const rows = qs.map((q, i) => {
        const a = answers[i], right = a === q.answer;
        if (a !== null) { score += right ? q.points : -q.points / 4; record(q.topic, right, false); }
        const cls = a === null ? "nil" : right ? "ok" : "bad";
        const what = a === null ? "leer" : right ? `richtig (+${q.points})` : `falsch (−${String(q.points / 4).replace(".", ",")})`;
        const sim = right ? "" : `<br><button class="sim small" data-q="${i}">${ic("refresh")} Ähnliche Aufgabe üben</button>`;
        return `<div class="${cls}"><strong>${i + 1}</strong><span>${esc(q.text)}<br><small>Lösung: ${L[q.answer]} – ${q.optSvg ? "siehe Bild" : esc(q.options[q.answer])}. ${esc(q.explanation)}</small>${sim}</span><span>${what}</span></div>`;
      }).join("");
      setBar("");
      const nRight = qs.filter((q, i) => answers[i] === q.answer).length;
      if (nRight >= 12) confetti();
      view.innerHTML = `<h2 style="font-size:30px">${ic("trophy")} Geschafft!</h2>
        <p class="score">${String(score).replace(".", ",")} <span>von 120 Punkten</span></p>
        <p>${nRight} von ${qs.length} Aufgaben richtig.</p>
        <div class="row"><button class="btn" id="again">${ic("refresh")} Neue Prüfung</button><button id="back">${ic("home")} Zum Start</button></div>
        <div class="res">${rows}</div>`;
      view.querySelector("#again").onclick = exam;
      view.querySelector("#back").onclick = home;
      view.querySelector(".res").onclick = (e) => {
        const b = e.target.closest(".sim"); if (!b) return;
        const r = similarTo(qs[+b.dataset.q]);
        practice("", r.q, r.same ? "Neue Aufgabe vom gleichen Typ wie in der Prüfung." : "Eine andere Aufgabe zum gleichen Thema.");
      };
      toTop();
    }
    keyHandler = (ev) => {
      const i = keyToIndex(ev.key);
      if (i >= 0) pickAns(i);
      else if (ev.key === "ArrowLeft" && cur) { cur--; render(); }
      else if (ev.key === "ArrowRight" && cur < qs.length - 1) { cur++; render(); }
    };
    timer = setInterval(tick, 1000);
    render();
  }

  { // site menu: open/close like on the times tables page
    const btn = document.getElementById("menuBtn"), nav = document.getElementById("site-menu");
    const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
    btn.onclick = () => set(btn.getAttribute("aria-expanded") !== "true");
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("click", (e) => { if (!e.target.closest("header")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    document.getElementById("sndMenu").onclick = () => { soundOn = !soundOn; setN("knobel-sound", soundOn); updateStats(); if (soundOn) beep("ok"); };
  }
  homeBtn.onclick = home;
  updateStats();
  home();
}
