// Times Tables v2 with Bit. Plain JS. All progress stays in this browser (localStorage).
(function () {
  "use strict";
  const X = window.LTT;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickOne = a => a[Math.random() * a.length | 0];
  const BIT = "../assets/img/bit.webp";

  // ---------- saved data (this device only) ----------
  const KEY = "lt-times-v2";
  const fresh = () => ({ v: 2, lang: null, f: {}, vaults: [], grid: {}, chase: {}, days: {}, bonus: 0, case: { seen: 0, out: [], solved: false },
    set: { limit: 10, speed: true, start: 0, easy: false }, free: { tables: [2, 3, 4, 5, 10], len: 20, maxB: 10, mode: "quiz" }, bag: {} });
  function normalize(s) {
    const d = fresh();
    for (const k of Object.keys(d)) if (s[k] === undefined || s[k] === null && k !== "lang") s[k] = d[k];
    s.set = Object.assign(d.set, s.set); s.free = Object.assign(d.free, s.free);
    if (!Array.isArray(s.vaults)) s.vaults = [];
    if (s.started === undefined) s.started = Object.keys(s.f || {}).length > 0;
    for (const k of Object.keys(s.f)) { const f = s.f[k]; if (!f || !Array.isArray(f.h)) delete s.f[k]; else { f.t = Array.isArray(f.t) ? f.t : []; f.d = f.d || 0; } }
    return s;
  }
  function migrateOld(s) { // the first version stored {r, w} counts per fact
    try {
      const old = JSON.parse(localStorage.getItem("cb-times-stats") || "null");
      if (old) for (const [k, v] of Object.entries(old)) {
        const m = /^(\d+)x(\d+)$/.exec(k); if (!m) continue;
        const key = fk(+m[1], +m[2]); if (s.f[key]) continue;
        const n = (v.r || 0) - (v.w || 0) * 2;
        if (n >= 3) s.f[key] = { h: [1, 1, 1], t: [], d: 0 };
        else if ((v.r || 0) > (v.w || 0)) s.f[key] = { h: [1], t: [], d: 0 };
        else if (v.w) s.f[key] = { h: [0], t: [], d: 0 };
      }
      const g = k => JSON.parse(localStorage.getItem("cb-times-" + k) || "null");
      if (Array.isArray(g("tables"))) s.free.tables = g("tables");
      if (g("len") !== null) s.free.len = g("len");
      if (g("maxB")) s.free.maxB = g("maxB");
    } catch (e) { /* ignore */ }
  }
  function load() {
    let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s || s.v !== 2) { s = fresh(); migrateOld(s); }
    return normalize(s);
  }
  let S;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }

  // ---------- language ----------
  let L = "en";
  const t = (k, ...a) => { const v = (X[L] && X[L][k] !== undefined) ? X[L][k] : X.en[k]; return typeof v === "function" ? v(...a) : v; };
  // Language: ?lang= in the link > the app's own choice > the choice on the website (ltp-lang) > the browser.
  const okLang = v => v === "de" || v === "en" ? v : null;
  const urlLang = (() => { try { return okLang(new URLSearchParams(location.search).get("lang")); } catch (e) { return null; } })();
  const siteLang = () => { try { return okLang(localStorage.getItem("ltp-lang")); } catch (e) { return null; } };
  function chooseLang(v) { S.lang = v; save(); try { localStorage.setItem("ltp-lang", v); } catch (e) { /* private mode */ } }
  function setLang() {
    L = S.lang || siteLang() || ((navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en");
    document.documentElement.lang = L;
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll("[data-ta]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.ta)); if (el.title) el.title = t(el.dataset.ta); });
    document.querySelectorAll("[data-th]").forEach(el => { el.setAttribute("href", t(el.dataset.th)); });
    document.querySelectorAll("[data-ts]").forEach(el => { el.setAttribute("src", t(el.dataset.ts)); });
    const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", t("desc"));
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === L));
    document.title = (L === "de" ? "Einmaleins" : "Times Tables") + " · Codebreakers";
  }

  // ---------- dates ----------
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dayN = (k = dayKey()) => Math.floor(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) / 864e5);
  function weekKeys() {
    const d = new Date(); const wd = (d.getDay() + 6) % 7; const out = [];
    for (let i = 0; i < 7; i++) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd + i); out.push(dayKey(x)); }
    return out;
  }
  const dayRec = () => { const k = dayKey(); return S.days[k] || (S.days[k] = { s: 0, m: 0 }); };
  function pruneDays() { const n = dayN(); for (const k of Object.keys(S.days)) if (n - dayN(k) > 60) delete S.days[k]; }
  const usedToday = () => (S.days[dayKey()] || { s: 0 }).s;
  const blocked = () => S.set.limit > 0 && usedToday() >= S.set.limit * 60;
  const weekCount = () => weekKeys().filter(k => S.days[k] && S.days[k].m > 0).length;
  const STICKERS = ["🤖", "🔑", "⭐", "🧩", "🚀", "🏆", "🎯"];

  // ---------- facts and mastery ----------
  function fk(a, b) { return a <= b ? a + "x" + b : b + "x" + a; }
  const fact = (a, b) => S.f[fk(a, b)];
  function rec(a, b, ok, ms) {
    const k = fk(a, b), f = S.f[k] || (S.f[k] = { h: [], t: [], d: 0 });
    f.h.push(ok ? 1 : 0); if (f.h.length > 6) f.h.shift();
    if (!ok) f.c = false;
    if (ok && ms && ms < 60000) { f.t.push(Math.round(ms)); if (f.t.length > 3) f.t.shift(); }
    f.d = dayN(); save();
  }
  const isStrong = f => !!f && f.h.length >= 3 && f.h.slice(-3).every(x => x === 1);
  function lvl(a, b) { const f = fact(a, b); if (!f || !f.h.length) return 0; if (isStrong(f)) return 3; return f.h[f.h.length - 1] ? 2 : 1; }
  const median = a => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };

  // ---------- vaults and ranks ----------
  const PATH = [2, 10, 5, 3, 4, 6, 9, 7, 8], BONUS = [11, 12], STARTS = [0, 3, 5, 7];
  const vStrong = v => { let n = 0; for (let b = 1; b <= 10; b++) if (lvl(v, b) === 3) n++; return n; };
  const isOpen = v => S.vaults.includes(v);
  function checkVaults() { const got = []; for (const v of PATH.concat(BONUS)) if (!isOpen(v) && vStrong(v) === 10) { S.vaults.push(v); got.push(v); } if (got.length) save(); return got; }
  function currentVault() {
    const st = STARTS[S.set.start] || 0, order = PATH.slice(st).concat(PATH.slice(0, st));
    for (const v of order) if (!isOpen(v)) return v;
    for (const v of BONUS) if (!isOpen(v)) return v;
    return null;
  }
  function rankIdx() {
    const n = PATH.filter(isOpen).length;
    if (n === PATH.length) return 3; if (n >= 6) return 2; if ([2, 5, 10].every(isOpen)) return 1; return 0;
  }
  const chaseOk = v => S.set.speed && (isOpen(v) || vStrong(v) >= 8);

  // ---------- pigpen (same key as the book and the Code Lab) ----------
  function pig(letter, size = 26, color = "currentColor") {
    const i0 = letter.toUpperCase().charCodeAt(0) - 65;
    if (i0 < 0 || i0 > 25) return "";
    const s = 40, p = 6; let body = "", idx = i0;
    if (idx < 18) {
      const dot = idx >= 9; if (dot) idx -= 9;
      const r = Math.floor(idx / 3), c = idx % 3, Ls = [];
      if (r > 0) Ls.push([p, p, s - p, p]);
      if (r < 2) Ls.push([p, s - p, s - p, s - p]);
      if (c > 0) Ls.push([p, p, p, s - p]);
      if (c < 2) Ls.push([s - p, p, s - p, s - p]);
      body = Ls.map(([a, b, c2, d]) => `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d}"/>`).join("");
      if (dot) body += `<circle cx="20" cy="20" r="3.6" fill="${color}" stroke="none"/>`;
    } else {
      let j = idx - 18; const dot = j >= 4; if (dot) j -= 4;
      const pts = [`${p},${p} 20,${s - p} ${s - p},${p}`, `${p},${p} ${s - p},20 ${p},${s - p}`, `${s - p},${p} ${p},20 ${s - p},${s - p}`, `${p},${s - p} 20,${p} ${s - p},${s - p}`][j];
      body = `<polyline points="${pts}" fill="none"/>`;
      if (dot) { const [x, y] = [[20, 13], [12, 20], [28, 20], [20, 27]][j]; body += `<circle cx="${x}" cy="${y}" r="3.4" fill="${color}" stroke="none"/>`; }
    }
    return `<svg class="pig" width="${size}" height="${size}" viewBox="0 0 40 40" stroke="${color}" stroke-width="3.4" stroke-linecap="square" aria-hidden="true">${body}</svg>`;
  }

  // ---------- Bit's riddles ----------
  function nextRiddle() {
    const list = X.riddles[L] || X.riddles.en, key = L + list.length;
    let bag = S.bag[key];
    if (!Array.isArray(bag) || !bag.length) bag = shuffle(list.map((_, i) => i));
    const i = bag.pop(); S.bag = { [key]: bag }; save();
    const [q, a] = list[i] || list[0];
    const letters = []; [...a].forEach((c, n) => { if (c !== " ") letters.push(n); });
    return { q, a, order: shuffle(letters), open: 0, just: -1, bonus: false };
  }

  // ---------- building rounds ----------
  const orient = (a, b) => Math.random() < .5 ? [a, b] : [b, a];
  function wrongShown(a, b) {
    const p = a * b, opts = [p + a, p - a, p + b, p - b, p + 1, p - 1, p + 10, p - 10].filter(x => x > 0 && x !== p);
    return pickOne(opts);
  }
  function makeCard(a, b, type) {
    [a, b] = orient(a, b);
    if (type === "miss" && (a < 2 || b < 2)) type = "ask";
    if (type === "glitch") { const tr = Math.random() < .45; return { type, a, b, tr, shown: tr ? a * b : wrongShown(a, b) }; }
    return { type, a, b };
  }
  function choiceOpts(a, b) { // the right answer + 3 near misses
    const p = a * b, near = [...new Set([p + a, p - a, p + b, p - b, p + 1, p - 1, p + 10, p - 10, p + 2, p - 2])].filter(x => x > 0 && x !== p);
    return shuffle([p].concat(shuffle(near).slice(0, 3)));
  }
  const mixType = () => { const r = Math.random(); return r < .2 ? "miss" : r < .35 ? "glitch" : "ask"; };
  function allFacts(max = 12) { const out = []; for (let a = 1; a <= max; a++) for (let b = a; b <= max; b++) out.push([a, b]); return out; }

  function buildMission() {
    const N = 20, cv = currentVault(), today = dayN();
    const seen = allFacts().filter(([a, b]) => fact(a, b));
    const weak = seen.filter(([a, b]) => lvl(a, b) < 3).sort((x, y) => lvl(...x) - lvl(...y) || fact(...x).d - fact(...y).d);
    const strongF = seen.filter(([a, b]) => lvl(a, b) === 3).sort((x, y) => fact(...x).d - fact(...y).d);
    const nNew = cv === null ? 0 : weak.length >= 8 ? 1 : weak.length >= 4 ? 2 : weak.length ? 3 : 4;
    const newF = [];
    if (cv !== null) for (const b of [2, 3, 4, 5, 6, 7, 8, 9, 10, 1]) if (newF.length < nNew && !fact(cv, b)) newF.push([cv, b]);
    const rest = [], used = new Set(newF.map(([a, b]) => fk(a, b)));
    const add = (a, b, type) => { rest.push(makeCard(a, b, type || mixType())); used.add(fk(a, b)); };
    const budget = N - newF.length * 3;
    for (const [a, b] of weak.slice(0, 9)) { if (rest.length >= budget) break; add(a, b, lvl(a, b) === 1 ? "ask" : null); if (lvl(a, b) === 1 && rest.length < budget) add(a, b); }
    for (const [a, b] of strongF.filter(([a, b]) => today - fact(a, b).d >= 1).slice(0, 4)) { if (rest.length >= budget) break; add(a, b); }
    if (cv !== null) for (let b = 1; b <= 10 && rest.length < budget; b++) if (fact(cv, b) && !used.has(fk(cv, b))) add(cv, b);
    const pool = shuffle(seen.filter(([a, b]) => !used.has(fk(a, b))));
    while (rest.length < budget && pool.length) add(...pool.pop());
    const starter = shuffle([[2, 2], [2, 3], [2, 4], [2, 5], [5, 5], [10, 3], [10, 5], [5, 2], [10, 2], [5, 3]]);
    while (rest.length < budget && starter.length) { const [a, b] = starter.pop(); if (!used.has(fk(a, b))) add(a, b, "ask"); }
    shuffle(rest);
    // new facts: show, ask a little later, ask again at the end part
    const cards = rest;
    newF.forEach(([a, b], i) => {
      const at = Math.min(i * 2, cards.length);
      cards.splice(at, 0, { type: "intro", a, b });
      cards.splice(Math.min(at + 3, cards.length), 0, { type: "choice", a, b, isNew: true, opts: choiceOpts(a, b) });
      cards.splice(Math.min(at + 9 + i, cards.length), 0, { type: "ask", a, b, isNew: true });
    });
    if (S.set.easy) cards.forEach((c, i) => {
      const f = fact(c.a, c.b);
      if (c.type === "ask" && !c.isNew && lvl(c.a, c.b) <= 1 && !(f && f.c)) cards[i] = { type: "choice", a: c.a, b: c.b, opts: choiceOpts(c.a, c.b) };
    });
    return { cards, learned: newF, vault: cv };
  }

  function weightedFree(list, n) {
    const w = ([a, b]) => ({ 0: 2, 1: 4, 2: 2, 3: 1 })[lvl(a, b)];
    const out = []; let pool = list.slice();
    while (out.length < n && list.length) {
      if (!pool.length) pool = list.slice();
      const tot = pool.reduce((s, x) => s + w(x), 0); let r = Math.random() * tot, i = 0;
      for (; i < pool.length; i++) { r -= w(pool[i]); if (r <= 0) break; }
      out.push(pool.splice(Math.min(i, pool.length - 1), 1)[0]);
    }
    return out;
  }

  // ---------- tabs: Mission · Practice · Parents ----------
  const TABS = ["mission", "practice", "parents"];
  let TAB = "mission"; // tabs were replaced by one mission page + ⚙️ panel
  function showTab(name, push) {
    if (!TABS.includes(name)) name = "mission";
    if (G && G.tab && ((G.tab !== name && name !== "parents") || (G.kind === "chase" && name !== "mission"))) { stopChase(); G = null; }
    TAB = name;
    document.querySelectorAll("[data-in]").forEach(el => { el.hidden = !el.dataset.in.split(" ").includes(name); });
    document.querySelectorAll("[data-tab]").forEach(b => { b.setAttribute("aria-pressed", b.dataset.tab === name); b.setAttribute("aria-selected", b.dataset.tab === name); });
    if (push && location.hash.slice(1) !== name) history.replaceState(null, "", "#" + name);
    renderGame();
  }


  // ---------- game state ----------
  let G = null, chaseTok = 0;
  const answerable = () => G.cards.filter(c => c.type !== "intro").length;

  function startRound(kind, cards, extra) {
    stopChase();
    if (blocked()) { G = { kind: "recharge" }; renderGame(); scrollToGame(); return; }
    G = Object.assign({ kind, cards, i: 0, score: 0, streak: 0, best: 0, missed: [], typed: "", fb: null,
      msg: nextRiddle(), say: { text: t("hello"), mood: "" }, t0: Date.now(), last: Date.now(), done: false, tab: TAB }, extra || {});
    renderGame(); scrollToGame();
  }
  function startMission() {
    const m = buildMission(), first = isFresh();
    startRound("mission", m.cards, { learned: m.learned, first });
    if (G && G.cards && first) { G.say = { text: t("firstTip"), mood: "" }; renderGame(); }
  }
  function startFree(list) {
    const F = S.free; let cards;
    if (list) cards = shuffle(list.slice()).map(([a, b]) => makeCard(a, b, F.mode === "cards" ? "flash" : "ask"));
    else {
      const all = []; for (const a of F.tables) for (let b = 1; b <= F.maxB; b++) all.push([a, b]);
      if (!all.length) { G = { kind: "empty" }; renderGame(); return; }
      cards = weightedFree(all, F.len || all.length).map(([a, b]) => makeCard(a, b, F.mode === "cards" ? "flash" : "ask"));
    }
    startRound("free", cards);
  }
  function startTable(v) {
    if (TAB !== "mission") showTab("mission", true);
    const list = []; for (let b = 1; b <= 10; b++) list.push([v, b]);
    startRound("free", weightedFree(list, 10).map(([a, b]) => makeCard(a, b, Math.random() < .25 ? "miss" : "ask")));
  }
  function scrollToGame() { const g = $("game"), top = g.getBoundingClientRect().top; if (top < 60 || top > 110) g.scrollIntoView({ behavior: "smooth", block: "start" }); }

  function tickTime() { const now = Date.now(); dayRec().s += Math.min(now - G.last, 30000) / 1000; G.last = now; save(); }
  function revealTo() {
    const m = G.msg, n = m.order.length, target = Math.min(n, Math.ceil(G.score / Math.max(1, answerable()) * n));
    if (target > m.open) { m.just = m.order[target - 1]; m.open = target; }
  }

  // ---------- first visit: language, one big start button, simple first mission ----------
  const isFresh = () => !S.started;
  const needLang = () => !S.lang && !siteLang() && !S.started;
  function langHTML() {
    return `<div class="start firstrun"><img src="${BIT}" width="110" height="110" alt="" style="margin:0 auto 8px">
      <h2>Hallo! · Hi!</h2><p>Wähle deine Sprache · Choose your language</p>
      <div class="langpick"><button class="btn btn-big" data-pick="de">🇩🇪 Deutsch</button><button class="btn btn-big" data-pick="en">🇬🇧 English</button></div></div>`;
  }
  function freshHTML() {
    return `<div class="start firstrun"><img src="${BIT}" width="120" height="120" alt="" style="margin:0 auto 8px">
      <h2>${esc(t("firstHi"))}</h2><p class="firstp">${esc(t("firstText"))}</p>
      <button class="btn btn-big" id="missionBtn">${esc(t("firstBtn"))} ▶</button></div>`;
  }

  // ---------- rendering the game card ----------
  function msgHTML() {
    if (G.first) return "";
    const m = G.msg, openSet = new Set(G.done || m.bonus ? m.order : m.order.slice(0, m.open));
    let i = 0;
    const words = m.a.split(" ").map(w => {
      const cells = [...w].map(c => { const n = i++; const op = openSet.has(n); return `<span class="pc${op ? " open" : ""}${n === m.just ? " just" : ""}"><span class="lt">${op ? c : ""}</span>${pig(c, 26)}</span>`; }).join("");
      i++; return `<span class="pw">${cells}</span>`;
    }).join("");
    const keyL = [...new Set([...openSet].map(n => m.a[n]))].sort();
    return `<p class="riddle">${esc(t("riddleLbl"))} ${esc(m.q)}</p>
      <div class="secret pigmsg" role="img" aria-label="${esc(G.done ? m.a : "Secret message in pigpen")}">${words}</div>
      ${keyL.length && !G.done ? `<div class="keyrow"><span>${esc(t("keyLbl"))}</span>${keyL.map(c => `<span class="k">${pig(c, 16)}${c}</span>`).join("")}</div>` : ""}`;
  }
  function sayHTML() { const s = G.say; return `<div class="say${s.mood === "happy" ? " happy" : ""}" id="bit"><img src="${BIT}" width="52" height="52" alt="Bit"><div class="bubble${s.mood === "happy" ? " ok" : s.mood === "sad" ? " no" : ""}" id="fb"><span>${s.html || esc(s.text)}</span></div></div>`; }
  const padHTML = dis => `<div class="pad" id="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-d="${n}"${dis}>${n}</button>`).join("")}<button class="del" data-a="del" aria-label="Delete"${dis}>⌫</button><button data-d="0"${dis}>0</button><button class="ok" data-a="ok" aria-label="Check"${dis}>✓</button></div>`;

  function renderGame() {
    const box = $("game"); renderStats();
    box.hidden = TAB === "parents" || (TAB === "practice" && !G);
    if (!G || G.kind === "recharge" || G.kind === "empty") { box.innerHTML = G && G.kind === "recharge" ? rechargeHTML() : G && G.kind === "empty" ? `<p>${esc(t("pickTable"))}</p>` : startHTML(); bindStart(); return; }
    if (G.kind === "chase") { renderChase(); return; }
    if (G.done) { box.innerHTML = endHTML(); bindEnd(); return; }
    const c = G.cards[G.i], n = G.cards.length, fb = G.fb;
    let face = "", ctl = "";
    const dis = fb ? " disabled" : "";
    if (c.type === "intro") {
      face = `<div><span class="tag new">${esc(t("tagNew"))}</span><div class="q">${c.a}<i> × </i>${c.b}<i> = </i>${c.a * c.b}</div><p class="small">${esc(t("introText"))}</p></div>`;
      ctl = `<div class="row"><button class="btn btn-big" id="introBtn">${esc(t("introBtn"))}</button></div>`;
    } else if (c.type === "glitch") {
      face = `<div><span class="tag glitch">${esc(t("tagGlitch"))}</span><div class="q glitchy">${c.a}<i> × </i>${c.b}<i> = </i>${c.shown}</div><p class="small">${esc(t("glitchQ"))}</p></div>`;
      ctl = `<div class="tf"><button data-tf="1" class="${fb && G.tfPick === "1" ? "picked" : ""}"${dis}>${esc(t("rightBtn"))}</button><button class="bad${fb && G.tfPick === "0" ? " picked" : ""}" data-tf="0"${dis}>${esc(t("glitchBtn"))}</button></div>`;
    } else if (c.type === "choice") {
      const slot = fb ? `<span class="slot ${fb.ok ? "right" : "wrong"}">${c.a * c.b}</span>` : `<span class="slot">?</span>`;
      face = `<div><span class="tag${c.isNew ? " new" : ""}">${esc(t("tagChoice"))}</span><div class="q">${c.a}<i> × </i>${c.b}</div>${slot}</div>`;
      ctl = `<div class="choices">${c.opts.map(o => `<button data-ch="${o}" class="${fb ? (o === c.a * c.b ? "right" : o === G.picked ? "wrong" : "") : ""}"${dis}>${o}</button>`).join("")}</div>`;
    } else if (c.type === "miss") {
      const slot = fb ? `<span class="slot ${fb.ok ? "right" : "wrong"}">${fb.ok ? c.a : esc(G.typed) + " → " + c.a}</span>` : `<span class="slot" id="ans">${esc(G.typed) || "?"}</span>`;
      face = `<div><span class="tag">${esc(t("tagMiss"))}</span><div class="q"><i>?</i><i> × </i>${c.b}<i> = </i>${c.a * c.b}</div>${slot}<p class="small">${esc(t("typeHint"))}</p></div>`;
      ctl = padHTML(dis);
    } else if (c.type === "flash") {
      face = `<div><div class="q">${c.a}<i> × </i>${c.b}</div><p class="small">${esc(t("flashHint"))}</p></div>`;
      ctl = G.flipped ? `<div class="row"><button class="btn btn-ghost" id="againBtn">${esc(t("again"))}</button><button class="btn" id="gotBtn">${esc(t("knew"))}</button></div>` : `<div class="row"><button class="btn" id="flipBtn">${esc(t("showAns"))}</button></div>`;
    } else {
      const slot = fb ? `<span class="slot ${fb.ok ? "right" : "wrong"}">${fb.ok ? c.a * c.b : esc(G.typed) + " → " + c.a * c.b}</span>` : `<span class="slot" id="ans">${esc(G.typed) || "?"}</span>`;
      face = `<div>${c.isNew ? `<span class="tag new">${esc(t("tagNew"))}</span>` : ""}<div class="q">${c.a}<i> × </i>${c.b}</div>${slot}<p class="small">${esc(t("typeHint"))}</p></div>`;
      ctl = padHTML(dis);
    }
    box.innerHTML = `<div class="card-top"><span class="tagline">${esc(G.kind === "mission" ? t("missionTitle") : t("freeTitle"))}</span><span class="pill">${esc(t("cardOf", G.i + 1, n))}</span></div>
      ${msgHTML()}
      <div class="bar"><i style="width:${G.i / n * 100}%"></i></div>
      <div class="scene"><div class="flash${G.flipped ? " flip" : ""}${fb ? (fb.ok ? " pop" : " shake") : ""}" id="card"><div class="face front">${face}</div><div class="face back">${c.type === "flash" ? `<div><p style="margin:0;font-weight:700">${c.a} × ${c.b} =</p><div class="big">${c.a * c.b}</div></div>` : ""}</div></div></div>
      ${sayHTML()}
      ${ctl}
      ${!G.msg.bonus && !G.first ? `<form class="guess" id="guess"><input id="gIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t("guessPh"))}" aria-label="${esc(t("guessPh"))}"><button class="btn btn-ghost" type="submit">${esc(t("guessBtn"))}</button></form>` : ""}`;
    G.msg.just = -1;
    if (!fb && !G.cardT0) G.cardT0 = Date.now();
    bindCard();
    if (fb && fb.ok && !fb.fx) { fb.fx = true; cheer(G.streak); }
  }

  function bindCard() {
    const box = $("game");
    const pad = $("pad"); if (pad) pad.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.d) typeDigit(b.dataset.d); else if (b.dataset.a === "del") del(); else submit(); };
    box.querySelectorAll("[data-tf]").forEach(b => b.onclick = () => { G.tfPick = b.dataset.tf; answerTF(b.dataset.tf === "1"); });
    box.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => answerChoice(+b.dataset.ch));
    const ib = $("introBtn"); if (ib) ib.onclick = nextCard;
    const fl = $("flipBtn"); if (fl) fl.onclick = flip;
    const cardEl = $("card"); if (cardEl) cardEl.onclick = () => { if (G.cards[G.i].type === "flash" && !G.flipped) flip(); };
    const gb = $("gotBtn"); if (gb) gb.onclick = () => judge(true);
    const ab = $("againBtn"); if (ab) ab.onclick = () => judge(false);
    const gf = $("guess"); if (gf) gf.onsubmit = e => { e.preventDefault(); guess($("gIn").value); };
  }

  function say(text, mood, html) { G.say = { text, mood, html }; }
  function typeDigit(d) { const c = G && !G.done && G.cards && G.cards[G.i]; if (!c || G.fb || !["ask", "miss"].includes(c.type) || G.typed.length >= 3) return; G.typed += d; const a = $("ans"); if (a) a.textContent = G.typed; }
  function del() { if (!G || G.fb || G.done || !G.cards) return; G.typed = G.typed.slice(0, -1); const a = $("ans"); if (a) a.textContent = G.typed || "?"; }
  function good() {
    G.score++; G.streak++; G.best = Math.max(G.best, G.streak); revealTo();
    say(G.streak >= 5 && G.streak % 5 === 0 ? t("streakLine", G.streak) : pickOne(G.first ? t("okFirst") : t("okLines")), "happy");
  }
  function bad(c, html) { G.streak = 0; G.missed.push([c.a, c.b]); say("", "sad", html); }
  function submit() {
    const c = G && !G.done && G.cards && G.cards[G.i]; if (!c || G.fb || !G.typed || !["ask", "miss"].includes(c.type)) return;
    const want = c.type === "miss" ? c.a : c.a * c.b, ok = +G.typed === want, ms = Date.now() - (G.cardT0 || Date.now());
    tickTime(); rec(c.a, c.b, ok, c.type === "ask" ? ms : 0);
    if (ok) good();
    else {
      const p = c.a * c.b;
      bad(c, esc(c.type === "miss" ? t("wrongMiss", c.a, c.b, p) : t("wrongLine", c.a, c.b, p)) + `<span class="hint">${esc(X.hint(c.a, c.b, L))}</span>`);
      if (G.kind === "mission") retryLater(c);
    }
    G.fb = { ok }; renderGame();
    setTimeout(nextCard, ok ? 650 : 2600);
  }
  function retryLater(c) {
    G.cards.splice(Math.min(G.i + 3 + (Math.random() * 2 | 0), G.cards.length), 0, { type: "choice", a: c.a, b: c.b, opts: choiceOpts(c.a, c.b) });
    G.cards.splice(Math.min(G.i + 8 + (Math.random() * 3 | 0), G.cards.length), 0, makeCard(c.a, c.b, "ask"));
  }
  function answerChoice(v) {
    const c = G.cards[G.i]; if (G.fb || c.type !== "choice") return;
    const p = c.a * c.b, ok = v === p; tickTime(); G.picked = v;
    if (ok) { // a right pick does not count towards "learned"; it unlocks the typed step in easier mode
      const k = fk(c.a, c.b), f = S.f[k] || (S.f[k] = { h: [], t: [], d: dayN() }); f.c = true; save(); good();
    } else {
      rec(c.a, c.b, false);
      bad(c, esc(t("wrongLine", c.a, c.b, p)) + `<span class="hint">${esc(X.hint(c.a, c.b, L))}</span>`);
      if (G.kind === "mission") G.cards.splice(Math.min(G.i + 4, G.cards.length), 0, makeCard(c.a, c.b, "ask"));
    }
    G.fb = { ok }; renderGame(); setTimeout(nextCard, ok ? 700 : 2600);
  }
  function answerTF(saysRight) {
    const c = G.cards[G.i]; if (G.fb) return;
    const ok = saysRight === c.tr, p = c.a * c.b; tickTime();
    if (ok) { good(); say(c.tr ? t("glitchTrue") : t("glitchCaught"), "happy"); }
    else { rec(c.a, c.b, false); bad(c, esc(c.tr ? t("glitchWrongly", c.a, c.b, p) : t("glitchMissed", c.a, c.b, p)) + `<span class="hint">${esc(X.hint(c.a, c.b, L))}</span>`); }
    G.fb = { ok }; renderGame(); setTimeout(nextCard, ok ? 800 : 2600);
  }
  function flip() { G.flipped = true; renderGame(); }
  function judge(ok) {
    const c = G.cards[G.i]; if (!G.flipped) return; tickTime(); rec(c.a, c.b, ok);
    if (ok) good(); else bad(c, esc(t("wrongLine", c.a, c.b, c.a * c.b)) + " " + esc(t("later")));
    nextCard();
  }
  function nextCard() {
    if (!G || G.done || !G.cards) return;
    G.i++; G.typed = ""; G.fb = null; G.flipped = false; G.cardT0 = 0; G.picked = null;
    if (G.i >= G.cards.length) finish(); else renderGame();
  }
  function guess(v) {
    const norm = s => String(s).toUpperCase().replace(/[^A-Z]/g, "");
    if (!norm(v)) return;
    if (norm(v) === norm(G.msg.a)) { G.msg.bonus = true; S.bonus = (S.bonus || 0) + 1; save(); say(t("guessOk"), "happy"); }
    else say(t("guessNo"), "");
    renderGame();
  }

  function finish() {
    G.done = true; tickTime();
    const n = answerable(), pct = G.score / Math.max(1, n);
    G.stars = pct >= .95 ? 3 : pct >= .8 ? 2 : pct >= .5 ? 1 : 0;
    G.perfect = G.kind === "mission" && G.missed.length === 0 && G.score === n && n > 0;
    if (G.perfect) { S.perfect = (S.perfect || 0) + 1; save(); }
    if (G.kind === "mission") { const d = dayRec(); G.sticker = d.m === 0; d.m++; S.started = true; save(); }
    G.newVaults = checkVaults();
    say(G.perfect ? t("perfectBit") : pct >= .8 ? t("endGreat") : pct >= .5 ? t("endGood") : t("endTry"), pct >= .5 ? "happy" : "");
    renderAll();
    if (G.perfect) bigCelebration();
    else { if (G.newVaults.length) confetti(); setTimeout(() => { const st = document.querySelector("#game .stars"); if (st && G.stars) burst(st, 10, 1); }, 150); }
    const cs = caseState();
    if (G.kind === "mission" && !cs.intro) setTimeout(() => { if (!$("modal")) playScene("intro", () => { cs.intro = true; save(); renderVaults(); }); }, G.perfect ? 3600 : 1800);
  }
  function endHTML() {
    const uniq = [...new Map(G.missed.map(m => [fk(...m), m])).values()];
    const st = STICKERS[(new Date().getDay() + 6) % 7];
    return `<div class="card-top"><span class="tagline">${esc(G.kind === "mission" ? t("missionTitle") : t("freeTitle"))}</span></div>
      ${msgHTML()}
      <div class="scene end-scene"><div class="flash"><div class="face front"><div class="end">
        ${G.perfect ? `<div class="perfect">${esc(t("perfectTitle"))}</div>` : ""}
        <div class="stars">${"★".repeat(G.stars)}${"☆".repeat(3 - G.stars)}</div>
        <h2>${esc(t("endTitle", G.score, answerable()))}</h2>
        ${G.sticker ? `<div class="sticker">${st}</div><p>${esc(t("stickerGot"))}</p>` : ""}
        ${uniq.length ? `<div class="missed">${uniq.slice(0, 8).map(([a, b]) => `<span>${a}×${b}=${a * b}</span>`).join("")}</div>` : ""}
      </div></div></div></div>
      ${sayHTML()}
      ${G.learned && G.learned.length ? `<p class="small" style="margin-top:8px"><b>${esc(t("learnedLbl"))}</b> ${G.learned.map(([a, b]) => `${a} × ${b} = ${a * b}`).join(" · ")}</p>` : ""}
      ${G.newVaults.map(v => `<button class="reward" data-vault="${v}" style="width:100%;margin-top:10px"><span class="ri">🔓</span><span><b>${esc(t("vaultOpened", v))}</b><small>${PATH.includes(v) ? "🔍 " + esc(C().newClue) + " · " : ""}${esc(t("gridBtn"))} · ${esc(t("certBtn"))}${chaseOk(v) ? " · " + esc(t("chaseBtn")) : ""}</small></span></button>`).join("")}
      <div class="row">${uniq.length ? `<button class="btn btn-ghost" id="redoBtn">${esc(t("btnMistakes"))}</button>` : ""}<button class="btn" id="againRound">${esc(G.kind === "mission" ? t("missionAgain") : t("btnAgain"))}</button></div>`;
  }
  function bindEnd() {
    const uniq = [...new Map(G.missed.map(m => [fk(...m), m])).values()];
    $("againRound").onclick = () => G.kind === "mission" ? startMission() : startFree();
    const r = $("redoBtn"); if (r) r.onclick = () => startFree(uniq.concat(uniq));
    $("game").querySelectorAll("[data-vault]").forEach(b => b.onclick = () => openVault(+b.dataset.vault));
  }
  function startHTML() {
    if (TAB === "practice") return `<div class="start"><img src="${BIT}" width="72" height="72" alt="" style="margin:0 auto 6px"><h2>${esc(t("freeTitle"))}</h2><p>${esc(t("practiceIdle"))}</p></div>`;
    if (needLang()) return langHTML();
    if (isFresh()) return freshHTML();
    const cv = currentVault(), d = S.days[dayKey()];
    return `<div class="start"><img src="${BIT}" width="96" height="96" alt="" style="margin:0 auto 8px">
      <h2>${esc(t("missionTitle"))}</h2><p>${esc(t("missionSub"))}</p>
      <button class="btn btn-big" id="missionBtn">${esc(d && d.m ? t("missionAgain") : t("missionBtn"))}</button><br>
      <button class="btn btn-ghost" id="freeBtn" style="margin-top:12px">✏️ ${esc(t("freeTitle"))}</button><br>
      <span class="goal">${cv === null ? esc(t("allOpen")) : "🔐 " + esc(t("nowVault", cv))}</span>
      ${d && d.m ? `<p class="small" style="margin-top:8px">${esc(t("missionDone"))}</p>` : ""}</div>`;
  }
  function rechargeHTML() {
    return `<div class="recharge"><div class="batt">🔋</div><h2>${esc(t("rechargeTitle"))}</h2><p>${esc(t("rechargeText"))}</p><p class="small">${esc(t("rechargeParent"))}</p></div>`;
  }
  function bindStart() {
    const b = $("missionBtn"); if (b) b.onclick = startMission;
    const fb = $("freeBtn"); if (fb) fb.onclick = openPractice;
    $("game").querySelectorAll("[data-pick]").forEach(x => x.onclick = () => { chooseLang(x.dataset.pick); renderAll(); });
  }

  // ---------- keyboard ----------
  document.addEventListener("keydown", e => {
    if (e.target.closest("input,textarea,select") || $("modal")) return;
    if (!G || G.done || !G.cards) return;
    if (G.kind === "chase") { if (/^[0-9]$/.test(e.key)) chaseDigit(e.key); else if (e.key === "Backspace") chaseDel(); else if (e.key === "Enter") chaseSubmit(); return; }
    const c = G.cards[G.i]; if (!c) return;
    if (c.type === "choice") { if (/^[1-4]$/.test(e.key) && c.opts) answerChoice(c.opts[+e.key - 1]); return; }
    if (/^[0-9]$/.test(e.key)) typeDigit(e.key);
    else if (e.key === "Backspace") del();
    else if (e.key === "Enter") { if (c.type === "intro") nextCard(); else if (c.type === "flash") G.flipped ? judge(true) : flip(); else submit(); }
    else if (c.type === "flash" && e.key === " ") { e.preventDefault(); G.flipped ? judge(true) : flip(); }
    else if (c.type === "glitch" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) answerTF(e.key === "ArrowLeft");
  });

  // ---------- Bug Chase ----------
  const BUG = `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2a0f5e" stroke-width="2.5" stroke-linecap="round"><path d="M40 18 L46 6" fill="none"/><path d="M47 20 L57 11" fill="none"/>
    <path d="M18 44 L12 54M28 47 L26 58M38 46 L42 57" fill="none"/></g><rect x="44" y="3" width="5" height="5" fill="#4cc9f0"/><rect x="55" y="8" width="5" height="5" fill="#ff4d8d"/>
    <ellipse cx="28" cy="36" rx="20" ry="14" fill="#9b6bff" stroke="#2a0f5e" stroke-width="2.5"/><path d="M28 22 v28" stroke="#2a0f5e" stroke-width="2"/>
    <circle cx="20" cy="32" r="3" fill="#ffd23f"/><circle cx="34" cy="40" r="3.4" fill="#ffd23f"/><circle cx="46" cy="28" r="10" fill="#b794ff" stroke="#2a0f5e" stroke-width="2.5"/>
    <circle cx="49" cy="26" r="3.6" fill="#fff"/><circle cx="50" cy="26.5" r="1.8" fill="#081230"/><path d="M45 33 q4 3 8 0" stroke="#2a0f5e" stroke-width="2" fill="none"/></svg>`;
  function startChase(v) {
    stopChase(); if (TAB !== "mission") showTab("mission", true);
    if (!S.set.speed) return;
    if (blocked()) { G = { kind: "recharge" }; renderGame(); scrollToGame(); return; }
    const times = []; for (let b = 1; b <= 10; b++) { const f = fact(v, b); if (f) times.push(...f.t); }
    const T = Math.min(7000, Math.max(1800, median(times) || 4000)), cf = (S.chase[v] && S.chase[v].f) || 1.3;
    const list = []; for (let b = 1; b <= 10; b++) list.push([v, b]);
    G = { kind: "chase", v, cards: shuffle(list).map(([a, b]) => makeCard(a, b, "ask")), i: 0, bit: 0, bug: -25, typed: "", fb: null,
      speed: 125 / (10 * T * cf + 1500), tab: "mission", state: "count", count: 3, tok: ++chaseTok, last: Date.now(), say: { text: t("chaseHow"), mood: "" }, done: false };
    renderGame(); scrollToGame();
    const tok = G.tok;
    const cd = () => { if (!G || G.tok !== tok) return; G.count--; if (G.count > 0) { renderChase(); setTimeout(cd, 800); } else { G.state = "run"; G.cardT0 = Date.now(); G.say = { text: t("chaseGo"), mood: "happy" }; renderChase(); G.ts = performance.now(); requestAnimationFrame(loop); } };
    setTimeout(cd, 900);
    function loop(ts) {
      if (!G || G.tok !== tok || G.state !== "run") return;
      const dt = Math.min(100, ts - G.ts); G.ts = ts;
      if (!document.hidden) G.bug += G.speed * dt;
      const el = $("bugR"); if (el) el.style.left = posX(G.bug) + "%";
      if (G.bug >= G.bit - 3) { endChase(false); return; }
      requestAnimationFrame(loop);
    }
  }
  function stopChase() { chaseTok++; }
  const posX = p => 5 + (p + 25) * 0.64; // bug starts at -25 (visible on the left), vault at 100
  function renderChase() {
    const box = $("game");
    if (G.state === "end") {
      box.innerHTML = `<div class="chase-top"><span>${esc(t("chaseTitle", G.v))}</span></div>
        <div class="track"><div class="lane"></div><div class="goalv">${G.win ? "🔓" : "🔒"}</div><div class="runner bug" id="bugR" style="left:${posX(G.bug)}%">${BUG}</div><div class="runner" style="left:${posX(G.bit)}%"><img src="${BIT}" alt="Bit"></div></div>
        ${sayHTML()}<div class="row"><button class="btn btn-ghost" id="chBack">${esc(t("backBtn"))}</button><button class="btn" id="chAgain">${esc(t("tryAgain"))}</button></div>`;
      $("chBack").onclick = () => { G = null; renderGame(); }; $("chAgain").onclick = () => startChase(G.v); return;
    }
    const c = G.cards[G.i % G.cards.length], fb = G.fb, dis = G.state !== "run" || fb ? " disabled" : "";
    const face = G.state === "count" ? `<div class="count">${G.count}</div>` :
      `<div><div class="q">${c.a}<i> × </i>${c.b}</div>${fb ? `<span class="slot ${fb.ok ? "right" : "wrong"}">${fb.ok ? c.a * c.b : esc(G.typed) + " → " + c.a * c.b}</span>` : `<span class="slot" id="ans">${esc(G.typed) || "?"}</span>`}</div>`;
    box.innerHTML = `<div class="chase-top"><span>${esc(t("chaseTitle", G.v))}</span><span class="pill">${Math.round(G.bit / 10)}/10</span></div>
      <div class="track"><div class="lane"></div><div class="goalv">🔒</div><div class="runner bug" id="bugR" style="left:${posX(G.bug)}%">${BUG}</div><div class="runner${fb && !fb.ok ? " stumble" : ""}" id="bitR" style="left:${posX(G.bit)}%"><img src="${BIT}" alt="Bit"></div></div>
      <div class="scene" style="height:clamp(150px,34vw,190px)"><div class="flash${fb ? (fb.ok ? " pop" : " shake") : ""}"><div class="face front">${face}</div><div class="face back"></div></div></div>
      ${sayHTML()}${padHTML(dis)}`;
    $("pad").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.d) chaseDigit(b.dataset.d); else if (b.dataset.a === "del") chaseDel(); else chaseSubmit(); };
  }
  function chaseDigit(d) { if (G.state !== "run" || G.fb || G.typed.length >= 3) return; G.typed += d; const a = $("ans"); if (a) a.textContent = G.typed; }
  function chaseDel() { if (G.state !== "run" || G.fb) return; G.typed = G.typed.slice(0, -1); const a = $("ans"); if (a) a.textContent = G.typed || "?"; }
  function chaseSubmit() {
    if (G.state !== "run" || G.fb || !G.typed) return;
    const c = G.cards[G.i % G.cards.length], ok = +G.typed === c.a * c.b, tok = G.tok;
    tickTime(); rec(c.a, c.b, ok, Date.now() - G.cardT0);
    if (ok) { G.bit += 10; G.say = { text: pickOne(t("okLines")), mood: "happy" }; }
    else { G.cards.push(makeCard(c.a, c.b, "ask")); G.say = { text: t("wrongLine", c.a, c.b, c.a * c.b), mood: "sad" }; }
    G.fb = { ok }; renderChase();
    if (ok) burst(document.querySelector("#game .slot.right") || $("bitR"), 7, 1);
    if (G.bit >= 100) { endChase(true); return; }
    setTimeout(() => { if (!G || G.tok !== tok || G.state !== "run") return; G.i++; G.typed = ""; G.fb = null; G.cardT0 = Date.now(); renderChase(); }, ok ? 300 : 1300);
  }
  function endChase(win) {
    G.state = "end"; G.win = win; stopChase();
    const r = S.chase[G.v] || { f: 1.3, w: 0 };
    if (win) { r.f = Math.max(.85, r.f * .93); r.w = (r.w || 0) + 1; G.say = { text: t("escaped"), mood: "happy" }; confetti(); }
    else { r.f = Math.min(1.8, r.f * 1.1); G.say = { text: t("caught"), mood: "" }; }
    S.chase[G.v] = r; save(); checkVaults(); renderChase(); renderVaults(); renderStats();
  }

  // ---------- header pills ----------
  function renderStats() {
    const r = rankIdx(), bonus = BONUS.every(isOpen);
    $("stats").innerHTML = `<span class="pill pill-rank">${esc(t("ranks")[r])}</span><span class="pill">${esc(t("weekPill", weekCount()))}</span>${bonus ? `<span class="pill">🏅 ${esc(t("bonusBadge"))}</span>` : ""}`;
  }

  function nextRankText(r) {
    const n = PATH.filter(isOpen).length, R = t("ranks");
    if (r === 0) { const miss = [2, 5, 10].filter(v => !isOpen(v)); return t("nextRankOpen", R[1], miss); }
    if (r === 1) return t("nextRankMore", R[2], 6 - n);
    if (r === 2) return t("nextRankMore", R[3], 9 - n);
    return BONUS.every(isOpen) ? t("rankAllDone") : t("rankTop");
  }
  // ---------- mystery map (town map + case) ----------
  const C = () => (X.caseText[L] || X.caseText.en);
  function caseState() {
    const cs = S.case || (S.case = { seen: 0, out: [], solved: false });
    if (!Array.isArray(cs.sp)) cs.sp = X.places.slice(0, cs.seen || 0).map(p => p.id).concat(cs.bseen || []); // places whose story was played
    return cs;
  }
  const played = id => caseState().sp.includes(id);
  function markPlayed(id) { const cs = caseState(); if (!cs.sp.includes(id)) { cs.sp.push(id); save(); renderVaults(); } }
  function mainOrder() { // place i shows the i-th vault opened; the rest follow the kid's path
    const st = STARTS[S.set.start] || 0, path = PATH.slice(st).concat(PATH.slice(0, st));
    const opened = S.vaults.filter(v => PATH.includes(v));
    return opened.concat(path.filter(v => !opened.includes(v)));
  }
  const cluesOpen = () => S.vaults.filter(v => PATH.includes(v)).length;
  function placeOf(v) {
    const b = X.bonusPlaces.find(p => p.v === v); if (b) return { place: b, bonus: true, unlocked: isOpen(v) };
    const i = mainOrder().indexOf(v); return { place: X.places[i], idx: i, unlocked: i < cluesOpen() };
  }
  const nb = s => String(s).replace(/(\d) × (\d)/g, "$1\u00a0×\u00a0$2");
  function clueHTML(pl, n) {
    const [txt, word] = C().clues[pl.id];
    return `<div class="clue"><div class="clue-top"><span class="tag">🔍 ${n ? n + " · " : ""}${esc(C().places[pl.id])}</span><button class="btn btn-ghost sbtn" data-replay="${pl.id}">${esc(UI().replay)}</button></div>
      <p>${esc(nb(txt))}</p><div class="cword"><span class="small">${esc(C().word)}</span> <span class="pigw">${[...word].map(c => pig(c, 22)).join("")}</span>
      <button class="link" data-show="${esc(word)}">${esc(C().show)}</button></div></div>`;
  }
  function bindShow(root) { root.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { b.outerHTML = `<b class="code-ans">${esc(b.dataset.show)}</b>`; }); }

  function renderVaults() {
    const cv = currentVault(), r = rankIdx(), order = mainOrder(), nOpen = cluesOpen(), cs = caseState(), CT = C();
    const mk = (pl, v, i, bonus) => {
      const o = isOpen(v), now = v === cv, fresh = o && !played(pl.id);
      return `<button class="mk${o ? " open" : now ? " now" : " lock"}${bonus ? " bonus" : ""}" style="left:${pl.x}%;top:${pl.y}%" data-v="${v}" aria-label="${esc(CT.places[pl.id])} · ${esc(t("vaultH", v))}">
        ${now ? `<img class="mkbit" src="${BIT}" alt="">` : ""}${v}${fresh ? '<span class="dot"></span>' : ""}${S.chase[v] && S.chase[v].w ? '<span class="flag">🏁</span>' : ""}</button>`;
    };
    const markers = X.places.map((pl, i) => mk(pl, order[i], i)).join("") + X.bonusPlaces.map(pl => mk(pl, pl.v, 0, true)).join("");
    let caseHTML;
    if (!nOpen && !cs.intro) caseHTML = `<p class="small" style="margin-top:12px">🔍 ${esc(CT.locked)}</p>`;
    else {
      const clues = X.places.slice(0, nOpen).map((pl, i) => `<li><button class="link" data-v="${order[i]}">${i + 1}. ${esc(CT.places[pl.id])}</button> ${played(pl.id) && cs.intro ? esc(nb(CT.clues[pl.id][0])) : `<button class="link newclue" data-v="${order[i]}">▶ ${esc(CT.newClue)}</button>`}</li>`).join("");
      caseHTML = `<div class="case"><h3>${cs.solved ? "✅ " : "🔍 "}${esc(CT.title)}</h3>
        ${cs.solved ? `<p><b>${esc(CT.solvedH)}</b> ${esc(CT.ending)}</p>` : `<p class="small">${esc(CT.intro)}</p>`}
        ${!cs.intro ? `<div class="row" style="justify-content:flex-start;margin:4px 0 10px"><button class="btn btn-big" id="storyStart">${esc(UI().start)}</button></div>`
          : `<div style="margin:2px 0 10px"><button class="btn btn-ghost sbtn" id="storyReplay">${esc(UI().replay)}</button></div>`}
        <span class="lbl">${esc(CT.suspectsH)}</span>${!cs.solved ? `<p class="note" style="margin-top:0">${esc(CT.crossHint)}</p>` : ""}
        <div class="suspects">${X.suspectIds.map(id => { const [ic, nm, look, why] = CT.suspects[id]; const out = cs.out.includes(id) || (cs.solved && id !== X.culprit);
          return `<button class="sus${out ? " out" : ""}${cs.solved && id === X.culprit ? " caught" : ""}" data-sus="${id}"><img class="sav" src="${PORTRAIT[id]}" alt="" loading="lazy"><span><b>${esc(nm)}</b><small>${esc(look)}</small><small><i>${esc(why)}</i></small></span></button>`; }).join("")}</div>
        <span class="lbl">${esc(CT.cluesH)} (${nOpen}/9)</span><ol class="clues">${clues}</ol>
        ${nOpen < 9 ? `<p class="note">${esc(nOpen ? CT.nextClue : CT.firstClue)}</p>` : !cs.solved ? `<div class="row"><button class="btn btn-big" id="accuse">${esc(CT.accuse)}</button></div>` : ""}
        <p class="note">${esc(CT.bonusNote)}</p></div>`;
    }
    $("vaultCard").innerHTML = `<h2>${esc(t("vaultsTitle"))}</h2><p class="small">${esc(t("vaultsSub"))}</p>
      <p class="rankline">🏅 <b>${esc(t("ranks")[r])}</b> · ${esc(nextRankText(r))}</p>
      <div class="map"><img src="../assets/img/town-map.webp" width="1200" height="1600" alt="">${markers}</div>${caseHTML}`;
    $("vaultCard").querySelectorAll("[data-v]").forEach(b => b.onclick = () => openVault(+b.dataset.v));
    $("vaultCard").querySelectorAll("[data-sus]").forEach(b => b.onclick = () => { if (cs.solved) return; const id = b.dataset.sus; cs.out = cs.out.includes(id) ? cs.out.filter(x => x !== id) : cs.out.concat(id); save(); renderVaults(); });
    const ac = $("accuse"); if (ac) ac.onclick = accuse;
    const ss = $("storyStart"); if (ss) ss.onclick = () => { const first = order.slice(0, nOpen).find((v, i) => !played(X.places[i].id)); if (first) openVault(first); else playScene("intro", () => { cs.intro = true; save(); renderVaults(); }); };
    const sr = $("storyReplay"); if (sr) sr.onclick = () => playScene(cs.solved ? "ending" : "intro");
  }
  // ---------- story scenes (tap through, characters + speech bubbles) ----------
  const PORTRAIT = { leo: "../assets/img/leo.webp", poppy: "../assets/img/poppy.webp", bit: BIT,
    bruno: "../assets/img/bruno.webp", lina: "../assets/img/lina.webp", max: "../assets/img/max.webp", stella: "../assets/img/stella.webp" };
  const UI = () => (X.sceneUi[L] || X.sceneUi.en);
  function playScene(key, done, lastLabel) {
    const lines = (X.scenes[L] || X.scenes.en)[key], U = UI();
    if (!lines) { if (done) done(); return; }
    const spot = X.places.concat(X.bonusPlaces).find(p => p.id === ({ intro: "lab", ending: "library" }[key] || key)) || { x: 50, y: 50 };
    closeModal();
    const m = document.createElement("div"); m.className = "modal story"; m.id = "modal"; document.body.appendChild(m);
    let i = 0;
    const finish = () => { m.remove(); if (done) done(); };
    const draw = () => {
      const [who, txt] = lines[i], last = i === lines.length - 1, side = who === "poppy" || who === "bit" ? "r" : "l";
      const fig = who === "narr" ? "" : PORTRAIT[who] ? `<img class="fig ${side}" src="${PORTRAIT[who]}" alt="">` : `<div class="fig emo ${side}" aria-hidden="true">${C().suspects[who][0]}</div>`;
      m.innerHTML = `<div class="story-box" role="dialog" aria-modal="true" aria-label="${esc(C().title)}" style="background-position:${spot.x}% ${spot.y}%">
        <button class="skip" id="sSkip">${esc(U.skip)} ⏭</button>
        <div class="stage">${fig}</div>
        ${who === "narr" ? `<div class="narr">${esc(txt)}</div>` : `<div class="sb ${side}"><b>${esc(U.names[who])}</b>${esc(nb(txt))}</div>`}
        <div class="sdots">${lines.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div>
        <button class="btn btn-big" id="sNext">${esc(last ? (lastLabel || U.close) : U.next)}</button></div>`;
      $("sNext").onclick = () => { if (last) finish(); else { i++; draw(); } };
      $("sSkip").onclick = finish; $("sNext").focus();
    };
    draw();
  }

  function accuse() {
    const CT = C(), cs = caseState();
    modal(CT.accuseH, `<div class="suspects" id="accList">${X.suspectIds.map(id => { const [ic, nm, look] = CT.suspects[id]; return `<button class="sus" data-acc="${id}"><img class="sav" src="${PORTRAIT[id]}" alt=""><span><b>${esc(nm)}</b><small>${esc(look)}</small></span></button>`; }).join("")}</div><p id="accMsg" role="status" style="margin-top:12px"></p>`, m => {
      m.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => {
        const id = b.dataset.acc;
        if (id === X.culprit) { cs.solved = true; save(); playScene("ending", () => { renderVaults(); confetti(); }); }
        else { $("accMsg").innerHTML = `${esc(CT.wrong)}<br><span class="small">${esc(CT.why[id])}</span>`; b.classList.add("out"); }
      });
    });
  }

  // ---------- modals ----------
  function modal(title, html, onBind) {
    closeModal();
    const m = document.createElement("div"); m.className = "modal"; m.id = "modal";
    m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head noprint"><h2>${esc(title)}</h2><button class="x" id="mx" aria-label="Close">✕</button></div>${html}</div>`;
    document.body.appendChild(m);
    m.addEventListener("click", e => { if (e.target === m) closeModal(); });
    $("mx").onclick = closeModal; $("mx").focus();
    if (onBind) onBind(m);
  }
  function closeModal() { const m = $("modal"); if (m) m.remove(); document.body.classList.remove("printing"); }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  function openVault(v, noStory) {
    const o = isOpen(v), co = chaseOk(v), P = placeOf(v), cs = caseState();
    if (!noStory && P.place && P.unlocked) {
      const key = P.place.id, isNew = !played(key);
      const go = () => playScene(key, () => { markPlayed(key); openVault(v, true); }, UI().clue);
      if (!cs.intro && !P.bonus) { playScene("intro", () => { cs.intro = true; save(); go(); }); return; }
      if (isNew) { go(); return; }
    }
    let top = "";
    if (P.place) {
      if (P.unlocked && played(P.place.id)) top = clueHTML(P.place, P.bonus ? 0 : P.idx + 1);
    }
    const title = P.place ? `${C().places[P.place.id]} · ${v} ×` : t("vaultH", v);
    const cells = Array.from({ length: 10 }, (_, i) => { const l = lvl(v, i + 1); return `<div class="${l ? "s" + l : ""}" title="${v} × ${i + 1} = ${v * (i + 1)}">${i + 1}</div>`; }).join("");
    const rw = (id, icon, title, sub, dis) => `<button class="reward" id="${id}"${dis ? " disabled" : ""}><span class="ri">${icon}</span><span><b>${esc(title)}</b><small>${esc(sub)}</small></span></button>`;
    modal(title, `${top}${o ? "" : `<p>${esc(t("lockedNote"))}</p>`}
      <div class="mastery" style="grid-template-columns:repeat(10,minmax(0,1fr));font-size:12px">${cells}</div>
      <p class="small" style="margin-top:6px">${esc(t("strongOf", vStrong(v)))}</p>
      <div class="rewards">
        ${rw("rPrac", "✏️", t("pracBtn"), t("pracSub"))}
        ${S.set.speed ? rw("rChase", "🐞", t("chaseBtn"), co ? t("chaseSub") : t("chaseLocked"), !co) : ""}
        ${rw("rGrid", "🎨", t("gridBtn"), t("gridSub", v), !o)}
        ${rw("rCert", "📜", t("certBtn"), t("certSub"), !o)}
      </div>`, () => {
      bindShow($("modal"));
      $("modal").querySelectorAll("[data-replay]").forEach(b => b.onclick = () => playScene(b.dataset.replay, () => openVault(v, true), UI().clue));
      $("rPrac").onclick = () => { closeModal(); startTable(v); };
      if ($("rChase")) $("rChase").onclick = () => { closeModal(); startChase(v); };
      $("rGrid").onclick = () => openGrid(v);
      $("rCert").onclick = () => openCert(v);
    });
  }

  function openGrid(v) {
    const hue = (v * 47) % 360, need = Math.floor(100 / v), found = new Set();
    const done = () => found.size === need;
    const draw = () => {
      const g = $("g100"); if (!g) return;
      g.innerHTML = Array.from({ length: 100 }, (_, i) => { const n = i + 1, h = found.has(n); return `<button data-n="${n}" class="${h ? "hit" : ""}" style="${h ? `background:hsl(${(hue + n * 3) % 360} 75% 52%)` : ""}">${n}</button>`; }).join("");
      g.classList.toggle("done", done());
      $("gInfo").textContent = done() ? t("gridDone") : t("gridFound", found.size, need);
    };
    modal(t("gridTitle", v), `<p class="small" id="gInfo"></p><div class="grid100" id="g100"></div>`, () => {
      draw();
      $("g100").onclick = e => {
        const b = e.target.closest("button"); if (!b || done()) return; const n = +b.dataset.n;
        if (n % v === 0) { found.add(n); if (done()) { S.grid[v] = true; save(); confetti(); } draw(); }
        else { b.classList.remove("miss"); void b.offsetWidth; b.classList.add("miss"); }
      };
    });
  }

  function openCert(v) {
    const date = new Date().toLocaleDateString(L === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    modal(t("certTitle"), `<div class="cert-name noprint"><input id="cName" maxlength="30" placeholder="${esc(t("certName"))}" aria-label="${esc(t("certName"))}"><button class="btn" id="cPrint">${esc(t("certPrint"))}</button></div>
      <div class="cert"><img src="${BIT}" alt=""><div class="small">LITTLE TURING PRESS</div><div class="ct">${esc(t("certHead"))}</div>
      <div class="cn" id="cOut"></div><div>${esc(t("certBody"))}</div><div class="cbig">${v} ×</div><div class="ct" style="font-size:1.3rem">${esc(t("certOf", v))}</div>
      <div class="small" style="margin-top:10px">${esc(date)}</div><div class="cfoot">${esc(t("certFoot"))}</div></div>`, () => {
      $("cName").oninput = e => { $("cOut").textContent = e.target.value; };
      $("cPrint").onclick = () => { document.body.classList.add("printing"); window.print(); };
    });
  }
  window.addEventListener("afterprint", () => document.body.classList.remove("printing"));

  // ---------- week ----------
  function renderWeek() {
    const ks = weekKeys(), today = dayKey();
    $("weekCard").innerHTML = `<h2>${esc(t("weekTitle"))}</h2><p class="small">${esc(t("weekSub", weekCount()))}</p>
      <div class="week">${ks.map((k, i) => { const got = S.days[k] && S.days[k].m > 0; return `<div class="${k === today ? "today" : ""}">${esc(t("days")[i])}<b class="${got ? "got" : ""}">${got ? STICKERS[i] : ""}</b></div>`; }).join("")}</div>`;
  }

  // ---------- free practice ----------
  function renderFree() {
    if (!$("freeCard")) return;
    const F = S.free;
    const seg = (id, items, cur, attr) => `<div class="seg" id="${id}">${items.map(([v, l]) => `<button data-${attr}="${v}" aria-pressed="${v === cur}">${esc(l)}</button>`).join("")}</div>`;
    $("freeCard").innerHTML = `<div class="card-top">${seg("fMode", [["quiz", t("quiz")], ["cards", t("cards")]], F.mode, "m")}</div>
      <p class="small">${esc(t("freeSub"))}</p>
      <span class="lbl">${esc(t("tables"))}</span>
      <div class="nums" id="fNums">${Array.from({ length: 20 }, (_, i) => i + 1).map(n => `<button data-t="${n}" aria-pressed="${F.tables.includes(n)}">${n}</button>`).join("")}</div>
      <div class="chips" id="fQuick"><button class="chip" data-set="2,5,10">2, 5, 10</button><button class="chip" data-set="3,4,6,7,8,9">3–9</button><button class="chip" data-set="1,2,3,4,5,6,7,8,9,10">1–10</button><button class="chip" data-set="11,12,13,14,15,16,17,18,19,20">11–20</button></div>
      <div class="opts" style="margin-top:6px">
        <div><span class="lbl">${esc(t("upTo"))}</span>${seg("fMax", [[10, "×10"], [12, "×12"], [20, "×20"]], F.maxB, "x")}</div>
        <div><span class="lbl">${esc(t("perRound"))}</span>${seg("fLen", [[10, "10"], [20, "20"], [30, "30"], [0, t("all")]], F.len, "n")}</div>
      </div>
      <div class="row" style="justify-content:flex-start"><button class="btn" id="fStart">${esc(t("startPrac"))}</button></div>`;
    const re = () => { save(); renderFree(); };
    $("fMode").onclick = e => { const b = e.target.closest("button"); if (b) { F.mode = b.dataset.m; re(); } };
    $("fNums").onclick = e => { const b = e.target.closest("button"); if (!b) return; const n = +b.dataset.t; F.tables = F.tables.includes(n) ? F.tables.filter(x => x !== n) : F.tables.concat(n).sort((a, b) => a - b); re(); };
    $("fQuick").onclick = e => { const b = e.target.closest("button"); if (b) { F.tables = b.dataset.set.split(",").map(Number); re(); } };
    $("fMax").onclick = e => { const b = e.target.closest("button"); if (b) { F.maxB = +b.dataset.x; re(); } };
    $("fLen").onclick = e => { const b = e.target.closest("button"); if (b) { F.len = +b.dataset.n; re(); } };
    $("fStart").onclick = () => { closeModal(); startFree(); };
  }

  // ---------- parents area ----------
  function renderParents() {
    if (!$("parents")) return;
    const P = $("parents");
    const weak = allFacts().filter(([a, b]) => lvl(a, b) === 1);
    let grid = '<div class="h">×</div>'; for (let b = 1; b <= 12; b++) grid += `<div class="h">${b}</div>`;
    for (let a = 1; a <= 12; a++) { grid += `<div class="h">${a}</div>`; for (let b = 1; b <= 12; b++) { const l = lvl(a, b); grid += `<div class="${l ? "s" + l : ""}" title="${a} × ${b} = ${a * b}"></div>`; } }
    const seg = (id, items, cur) => `<div class="seg sm" id="${id}">${items.map(([v, l]) => `<button data-v="${v}" aria-pressed="${String(v) === String(cur)}">${esc(l)}</button>`).join("")}</div>`;
    P.innerHTML = `
      <div class="setrow" style="margin-top:0"><span>🌐 ${esc(t("langS"))}</span>${seg("pLang", [["de", "🇩🇪 Deutsch"], ["en", "🇬🇧 English"]], L)}</div>
      <div class="pgroup"><h3>${esc(t("progressH"))}</h3>
        <p class="small">${esc(t("rankNow", t("ranks")[rankIdx()]))} · ${esc(t("vaultsOpen", S.vaults.length))} · ${esc(t("weekPill", weekCount()))}</p>
        <span class="lbl">${esc(t("ranksH"))}</span><ul class="ranklist">${t("ranks").map((x, i) => `<li class="${i <= rankIdx() ? "got" : ""}"><b>${esc(x)}</b> · ${esc(t("rankRules")[i])}</li>`).join("")}</ul>
        <span class="lbl">${esc(t("weakH"))}</span>
        <div class="weaklist">${weak.length ? weak.map(([a, b]) => `<span>${a}×${b}</span>`).join("") : `<span style="background:#e6f7ee;color:#11603a;font-family:Inter,sans-serif">${esc(t("none"))}</span>`}</div>
        <span class="lbl">${esc(t("gridH"))}</span><div class="mastery m12">${grid}</div>
        <div class="legend"><span><i style="background:var(--ok)"></i>${esc(t("strong"))}</span><span><i style="background:var(--signal)"></i>${esc(t("getting"))}</span><span><i style="background:var(--tang)"></i>${esc(t("needs"))}</span></div></div>
      <div class="pgroup"><h3>${esc(t("settingsH"))}</h3>

        <div class="setrow"><span>${esc(t("limitS"))}</span>${seg("pLimit", [[10, "10 " + t("min")], [15, "15 " + t("min")], [20, "20 " + t("min")], [0, t("off")]], S.set.limit)}</div>
        <div class="setrow"><span>${esc(t("speedS"))}</span>${seg("pSpeed", [[1, t("on")], [0, t("off")]], S.set.speed ? 1 : 0)}</div>
        <div class="setrow"><span>${esc(t("easyS"))}</span>${seg("pEasy", [[1, t("on")], [0, t("off")]], S.set.easy ? 1 : 0)}</div>
        <p class="note" style="margin-top:-4px">${esc(t("easyNote"))}</p>
        <div class="setrow"><span>${esc(t("startS"))}</span>${seg("pStart", [[0, "2·5·10"], [1, "3·4"], [2, "6·9"], [3, "7·8"]], S.set.start)}</div></div>
      <div class="pgroup"><h3>${esc(t("backupH"))}</h3><p class="note">${esc(t("backupNote"))}</p>
        <div class="row" style="justify-content:flex-start"><button class="btn" id="bSave">${esc(t("saveBk"))}</button><button class="btn btn-ghost" id="bLoad">${esc(t("loadBk"))}</button><button class="btn btn-ghost" id="bCode">${esc(t("codeBk"))}</button></div>
        <input type="file" id="bFile" accept=".json,application/json" hidden>
        <textarea class="code" id="bText" placeholder="${esc(t("codePh"))}" style="margin-top:12px"></textarea>
        <div class="row" style="justify-content:flex-start;margin-top:8px"><button class="btn btn-ghost" id="bRestore">${esc(t("restoreCode"))}</button></div>
        <p class="note" id="bMsg" role="status"></p>
        <button class="link" id="bReset">${esc(t("reset"))}</button>
        <p class="note">${esc(t("privacyNote"))}</p></div>`;
    const segOn = (id, fn) => { $(id).onclick = e => { const b = e.target.closest("button"); if (b) { fn(b.dataset.v); save(); renderAll(); } }; };
    segOn("pLang", v => { chooseLang(v); setTimeout(() => { setLang(); openSettings(); }, 0); });
    segOn("pLimit", v => { S.set.limit = +v; if (G && G.kind === "recharge" && !blocked()) G = null; });
    segOn("pSpeed", v => { S.set.speed = v === "1"; });
    segOn("pStart", v => { S.set.start = +v; });
    segOn("pEasy", v => { S.set.easy = v === "1"; });
    const msg = m => { $("bMsg").textContent = m; };
    $("bSave").onclick = () => saveBackup().catch(() => {});
    $("bLoad").onclick = () => $("bFile").click();
    $("bFile").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(tx => restore(JSON.parse(tx))).then(ok => msg(ok ? t("restored") : t("badBackup"))).catch(() => msg(t("badBackup"))); e.target.value = ""; };
    $("bCode").onclick = async () => { const c = await encode(); $("bText").value = c; try { await navigator.clipboard.writeText(c); msg(t("copied")); } catch (e) { $("bText").select(); msg(t("copyFail")); } };
    $("bRestore").onclick = async () => { try { const ok = restore(await decode($("bText").value)); msg(ok ? t("restored") : t("badBackup")); } catch (e) { msg(t("badBackup")); } };
    let sure = false;
    $("bReset").onclick = () => {
      if (!sure) { sure = true; $("bReset").textContent = t("resetSure"); setTimeout(() => { sure = false; const r = $("bReset"); if (r) r.textContent = t("reset"); }, 3000); return; }
      const keep = { lang: S.lang, set: S.set }; S = normalize(Object.assign(fresh(), keep)); save(); G = null; renderAll(); $("bMsg").textContent = t("cleared");
    };
  }

  // ---------- backup ----------
  const b64u = bytes => { let s = ""; bytes.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const unb64u = s => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
  function backupObj() { const o = JSON.parse(JSON.stringify(S)); delete o.bag; o.app = "lt-times"; o.saved = new Date().toISOString(); return o; }
  async function encode() {
    const raw = new TextEncoder().encode(JSON.stringify(backupObj()));
    if (window.CompressionStream) { try { return "LT2." + b64u(await pipe(raw, new CompressionStream("deflate-raw"))); } catch (e) { /* fall back */ } }
    return "LT1." + b64u(raw);
  }
  async function decode(code) {
    code = String(code).trim().replace(/\s+/g, "");
    const body = unb64u(code.slice(4));
    const bytes = code.startsWith("LT2.") ? await pipe(body, new DecompressionStream("deflate-raw")) : body;
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function restore(o) {
    if (!o || o.v !== 2 || typeof o.f !== "object") return false;
    S = normalize(o); save(); G = null; renderAll(); return true;
  }
  async function saveBackup() {
    const json = JSON.stringify(backupObj(), null, 1), name = "bit-progress.json";
    const file = new File([json], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file], title: "Bit times tables backup" }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ---------- small celebrations: star bursts, Bit hops, streaks ----------
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STAR_COL = ["#ffd23f", "#ffe680", "#4cc9f0", "#ff8c42"];
  function burst(el, n, scale, x0, y0) {
    if (calm() || !el) return;
    const r = el.getBoundingClientRect(), cx = x0 !== undefined ? x0 : r.left + r.width / 2, cy = y0 !== undefined ? y0 : r.top + r.height / 2;
    const box = document.createElement("div"); box.className = "burst"; box.style.left = cx + "px"; box.style.top = cy + "px";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * .4, d = (38 + Math.random() * 30) * scale;
      box.insertAdjacentHTML("beforeend", `<i style="--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;color:${STAR_COL[i % 4]};font-size:${(12 + Math.random() * 8) * Math.min(1.6, scale)}px;animation-delay:${Math.random() * 60}ms">★</i>`);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 800);
  }
  function bitMove(cls) { const b = document.querySelector("#bit img"); if (!b || calm()) return; b.classList.remove("hop", "spin"); void b.offsetWidth; b.classList.add(cls); }
  function cheer(streak) {
    const el = document.querySelector("#game .choices button.right, #game .slot.right, #game .tf button.picked") || document.querySelector("#game .q");
    if (streak > 0 && streak % 10 === 0) { // mini firework
      const card = document.querySelector("#game .scene") || el, r = card.getBoundingClientRect();
      [0, 160, 320].forEach((ms, k) => setTimeout(() => burst(card, 14, 1.3, r.left + r.width * (.25 + .25 * k), r.top + r.height * (.3 + .2 * (k % 2))), ms));
      bitMove("spin");
    } else if (streak > 0 && streak % 5 === 0) { burst(el, 18, 1.6); bitMove("spin"); }
    else if (streak >= 3) { burst(el, 12, 1.25); bitMove("hop"); }
    else { burst(el, 7, 1); bitMove("hop"); }
  }
  function bigCelebration() {
    confetti(); setTimeout(confetti, 700);
    const card = document.querySelector("#game .end") || $("game");
    [0, 250, 500, 750].forEach(ms => setTimeout(() => { const r = card.getBoundingClientRect(); burst(card, 16, 1.6, r.left + Math.random() * r.width, r.top + Math.random() * Math.min(r.height, 260)); }, ms));
    setTimeout(() => bitMove("spin"), 200);
  }

  // ---------- confetti ----------
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("div"); c.className = "confetti";
    c.innerHTML = Array.from({ length: 60 }, () => `<i style="left:${Math.random() * 100}%;background:${["#ffd23f", "#4cc9f0", "#ff8c42", "#2fbf71"][Math.random() * 4 | 0]};animation-delay:${Math.random() * .6}s"></i>`).join("");
    document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
  }

  // ---------- panels: free practice and the grown-ups' settings (⚙️) ----------
  function openPractice() { modal(t("freeTitle"), `<div id="freeCard"></div>`, () => renderFree()); }
  function openSettings() { modal(t("parentsTitle"), `<div id="parents"></div>`, () => renderParents()); }
  $("gearBtn").onclick = openSettings;
  if (location.hash === "#parents") setTimeout(openSettings, 0);

  // ---------- start ----------
  function renderAll() { setLang(); document.body.classList.toggle("fresh", isFresh()); renderVaults(); renderWeek(); renderFree(); renderParents(); showTab(TAB); }
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { showTab(b.dataset.tab, true); window.scrollTo({ top: 0 }); });
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { chooseLang(b.dataset.lang); if (G && G.msg && !G.done && G.kind !== "chase") G.msg = nextRiddle(); renderAll(); });
  S = load(); pruneDays(); checkVaults();
  if (urlLang) { S.lang = urlLang; try { localStorage.setItem("ltp-lang", urlLang); } catch (e) { /* private mode */ } }
  save();
  renderAll();
  // test hook (used by automated checks only)
  window.__ltt = { get S() { return S; }, get G() { return G; }, showTab, rec, checkVaults, renderAll, startChase, encode, decode, restore };
})();
