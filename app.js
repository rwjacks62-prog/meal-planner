/* Dinners: shared meal planner.
   The shared plan lives in a private GitHub repo (meal-planner-data/plan.json).
   Each phone keeps its own GitHub key in this browser's storage; the key is never in this code. */
(function () {
  "use strict";

  var DATA = { owner: "rwjacks62-prog", repo: "meal-planner-data", path: "plan.json", branch: "main" };
  var API = "https://api.github.com/repos/" + DATA.owner + "/" + DATA.repo;
  var POLL_MS = 15000;
  var K = { token: "mp_key", cache: "mp_cache", timer: "mp_timer", demo: "mp_demo", who: "mp_who" };

  var MEALS = window.MEALS, PRODUCTS = window.PRODUCTS, AISLES = window.AISLES, REGULARS = window.REGULARS;
  var MEAL = {};
  MEALS.forEach(function (m) { MEAL[m.id] = m; });

  // ---------- small helpers ----------
  function $(id) { return document.getElementById(id); }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  function svg(markup) { var s = document.createElement("span"); s.innerHTML = markup; return s.firstChild; } // static markup only
  var TICK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch (e) {} }
  function load(k, json) { try { var v = localStorage.getItem(k); return json ? (v ? JSON.parse(v) : null) : v; } catch (e) { return null; } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // ---------- dates (local, noon to dodge clock changes) ----------
  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) { var p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2], 12); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  function todayISO() { return iso(new Date()); }
  function fmt(s, o) { return parse(s).toLocaleDateString("en-GB", o); }
  function dayName(s) { return fmt(s, { weekday: "long" }); }
  function fullDate(s) { return fmt(s, { weekday: "long", day: "numeric", month: "long" }); }
  function nextFriday(from) { var d = parse(from); var diff = (5 - d.getDay() + 7) % 7; d.setDate(d.getDate() + diff); return iso(d); }
  function weekRange(start) {
    var end = addDays(start, 6);
    return fmt(start, { weekday: "short", day: "numeric", month: "short" }) + " to " + fmt(end, { weekday: "short", day: "numeric", month: "short" });
  }

  // ---------- oven ----------
  var GAS = { 160: 3, 170: 3, 180: 4, 190: 5, 200: 6, 210: 6, 220: 7, 230: 8 };
  function ovenAlt(fan) { var c = fan + 20; return c + "°C without fan, gas " + (GAS[c] || "?"); }

  // ---------- nutrition (worked out in meals.js, per portion) ----------
  function kcalLine(m) { return m && m.kcal ? m.kcal + " kcal, " + m.prot + " g protein" : ""; }
  function nutritionPanel(m) {
    if (!m.kcal) return h("p", { class: "note", text: "Nutrition: not known yet for this meal." });
    return h("section", { class: "nutri", "aria-label": "Nutrition per portion" },
      h("div", { class: "nrow" }, [[m.kcal, "kcal"], [m.prot + " g", "protein"], [m.carb + " g", "carbs"], [m.fat + " g", "fat"]].map(function (x) {
        return h("div", null, h("b", { text: String(x[0]) }), h("span", { text: x[1] }));
      })),
      h("p", { text: "Per portion (half the recipe)" + (m.est ? ". Partly estimated." : ".") })
    );
  }

  // ---------- weekly suggestion ----------
  function usesThighs(m) { return m.items.some(function (i) { return i[0] === "thighs"; }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function suggestWeek(prev) {
    prev = prev || [];
    var fresh = function (m) { return prev.indexOf(m.id) < 0; };
    var byFresh = function (list) { return shuffle(list.filter(fresh)).concat(shuffle(list.filter(function (m) { return !fresh(m); }))); };
    var fish = byFresh(MEALS.filter(function (m) { return m.protein === "fish"; }))[0];
    var rest = byFresh(MEALS.filter(function (m) { return !m.treat && m.protein !== "fish"; }));
    var chosen = [fish], thighs = 0;
    rest.forEach(function (m) {
      if (chosen.length >= 6) return;
      if (usesThighs(m)) { if (thighs >= 4) return; thighs++; }
      chosen.push(m);
    });
    var days = shuffle(chosen.map(function (m) { return m.id; }));
    var treat = MEALS.filter(function (m) { return m.treat; })[0];
    return [treat.id].concat(days); // Friday is curry night
  }
  function newDoc(start, prev) {
    return { version: 1, week: { start: start, days: suggestWeek(prev) }, ticks: {}, extras: [], notes: [], updatedAt: new Date().toISOString() };
  }

  // ---------- state ----------
  var S = {
    tab: "tonight",
    viewDate: null,            // date shown on Tonight
    doc: null,                 // what the page shows (remote + pending changes)
    remote: null,              // { doc, sha } last seen on GitHub
    pending: [],               // changes not yet saved
    saving: false,
    sync: "local",
    lastSync: null,
    token: load(K.token),
    demo: load(K.demo) === "1",
    dirty: false
  };

  // ---------- GitHub ----------
  function GhError(kind, status) { this.kind = kind; this.status = status; }
  function headers() {
    return { "Authorization": "Bearer " + S.token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  }
  function b64encode(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64decode(b64) {
    var bin = atob(b64.replace(/\s/g, "")), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function request(url, opts) {
    return fetch(url, opts).catch(function () { throw new GhError("offline"); });
  }
  function ghGet() {
    return request(API + "/contents/" + DATA.path + "?ref=" + DATA.branch, { headers: headers(), cache: "no-store" }).then(function (r) {
      if (r.status === 401) throw new GhError("badkey", 401);
      if (r.status === 404) {
        // Either the file isn't there yet or the key can't see the repo.
        return request(API, { headers: headers(), cache: "no-store" }).then(function (r2) {
          if (r2.status === 401) throw new GhError("badkey", 401);
          if (!r2.ok) throw new GhError("noaccess", r2.status);
          return { doc: null, sha: null };
        });
      }
      if (r.status === 403) throw new GhError("noaccess", 403);
      if (!r.ok) throw new GhError("http", r.status);
      return r.json().then(function (j) { return { doc: JSON.parse(b64decode(j.content)), sha: j.sha }; });
    });
  }
  function ghPut(doc, sha) {
    var body = { message: "Update meal plan", content: b64encode(JSON.stringify(doc, null, 1)), branch: DATA.branch };
    if (sha) body.sha = sha;
    return request(API + "/contents/" + DATA.path, {
      method: "PUT", headers: Object.assign({ "Content-Type": "application/json" }, headers()), body: JSON.stringify(body)
    }).then(function (r) {
      if (r.status === 409 || r.status === 422) throw new GhError("conflict", r.status);
      if (r.status === 401) throw new GhError("badkey", 401);
      if (r.status === 403 || r.status === 404) throw new GhError("noaccess", r.status);
      if (!r.ok) throw new GhError("http", r.status);
      return r.json().then(function (j) { return j.content.sha; });
    });
  }

  function setSync(s) {
    S.sync = s;
    var el = $("sync");
    el.dataset.s = s;
    el.textContent = { ok: "Up to date", saving: "Saving", offline: "Offline", error: "Can't save", local: "Not shared" }[s];
  }
  function cacheIt() { if (S.remote) store(K.cache, { doc: S.remote.doc, sha: S.remote.sha, pending: [] }); }

  function rebuild() {
    var d = clone(S.remote.doc);
    S.pending.forEach(function (p) { applyOp(d, p); });
    S.doc = d;
  }

  // Changes are stored as small "operations" so two phones editing at once both win.
  function applyOp(d, op) {
    if (op.t === "tick") { if (op.v) d.ticks[op.k] = true; else delete d.ticks[op.k]; }
    else if (op.t === "swap") { if (d.week.start === op.start) d.week.days[op.i] = op.meal; }
    else if (op.t === "addx") { if (!d.extras.some(function (x) { return x.id === op.x.id; })) d.extras.push(op.x); }
    else if (op.t === "tickx") { d.extras.forEach(function (x) { if (x.id === op.id) x.done = op.v; }); }
    else if (op.t === "delx") { d.extras = d.extras.filter(function (x) { return x.id !== op.id; }); }
    else if (op.t === "addnote") { d.notes = d.notes || []; if (!d.notes.some(function (x) { return x.id === op.n.id; })) d.notes.push(op.n); }
    else if (op.t === "delnote") { d.notes = (d.notes || []).filter(function (x) { return x.id !== op.id; }); }
    else if (op.t === "newweek") { if (d.week.start === op.from) { d.week = op.week; d.ticks = {}; d.extras = []; } }
  }
  function act(op) {
    applyOp(S.doc, op);
    if (S.demo) { store(K.cache, { doc: S.doc, sha: null }); render(); return; }
    S.pending.push(op);
    store(K.cache, { doc: S.remote.doc, sha: S.remote.sha, pending: S.pending });
    render();
    clearTimeout(act.t);
    act.t = setTimeout(flush, 700);
  }

  function flush() {
    if (S.saving || !S.pending.length || S.demo) return Promise.resolve();
    S.saving = true; setSync("saving");
    var ops = S.pending.slice();
    var attempt = 0;
    function tryPut() {
      var base = clone(S.remote.doc);
      ops.forEach(function (p) { applyOp(base, p); });
      base.updatedAt = new Date().toISOString();
      return ghPut(base, S.remote.sha).then(function (sha) {
        S.remote = { doc: base, sha: sha };
        S.pending = S.pending.slice(ops.length);
      }).catch(function (e) {
        if (e.kind === "conflict" && attempt++ < 4) {
          return ghGet().then(function (r) { if (r.doc) S.remote = r; return tryPut(); });
        }
        throw e;
      });
    }
    return tryPut().then(function () {
      S.saving = false; S.lastSync = new Date();
      rebuild(); cacheIt(); setSync("ok"); render();
      if (S.pending.length) flush();
    }).catch(function (e) {
      S.saving = false;
      setSync(e.kind === "offline" ? "offline" : "error");
      store(K.cache, { doc: S.remote.doc, sha: S.remote.sha, pending: S.pending });
      setTimeout(flush, 10000);
    });
  }

  function poll() {
    if (S.demo || !S.token || S.saving || document.hidden) return Promise.resolve();
    return ghGet().then(function (r) {
      if (!r.doc) { // first run: create the shared plan
        var d = newDoc(nextFriday(todayISO()));
        return ghPut(d, null).then(function (sha) { S.remote = { doc: d, sha: sha }; after(); });
      }
      var changed = !S.remote || r.sha !== S.remote.sha;
      S.remote = r;
      if (changed) after(); else { S.lastSync = new Date(); setSync(S.pending.length ? "saving" : "ok"); }
      function after() {
        S.lastSync = new Date(); rebuild(); cacheIt(); setSync(S.pending.length ? "saving" : "ok");
        if (S.pending.length) flush();
        softRender();
      }
    }).catch(function (e) {
      setSync(e.kind === "offline" ? "offline" : "error");
      if (e.kind === "badkey" || e.kind === "noaccess") S.keyProblem = e.kind;
    });
  }
  // Don't redraw while someone is typing.
  function softRender() {
    var a = document.activeElement;
    if (a && a.tagName === "INPUT" && $("main").contains(a)) { S.dirty = true; return; }
    render();
  }

  // ---------- timer ----------
  var actx = null, beepLoop = null, wake = null;
  function getTimer() { return load(K.timer, true); }
  function ensureAudio() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback"; // play even on silent (newer iPhones)
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
    } catch (e) {}
  }
  function beep(n) {
    if (!actx) return;
    var t0 = actx.currentTime + 0.02;
    for (var i = 0; i < n; i++) {
      var o = actx.createOscillator(), g = actx.createGain(), s = t0 + i * 0.32;
      o.type = "square"; o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.25, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.22);
      o.connect(g); g.connect(actx.destination); o.start(s); o.stop(s + 0.25);
    }
  }
  function keepAwake(on) {
    try {
      if (on && navigator.wakeLock && !wake) navigator.wakeLock.request("screen").then(function (w) { wake = w; w.addEventListener("release", function () { wake = null; }); }).catch(function () {});
      if (!on && wake) { wake.release(); wake = null; }
    } catch (e) {}
  }
  function startTimer(meal, date) {
    ensureAudio(); beep(1);
    var t = { mealId: meal.id, date: date, mins: meal.mins, endAt: Date.now() + meal.mins * 60000, stageFired: false, done: false };
    store(K.timer, t); keepAwake(true); render(); tickTimer();
  }
  function stopTimer() { store(K.timer, null); clearInterval(beepLoop); beepLoop = null; keepAwake(false); render(); }
  function addFive() { var t = getTimer(); if (!t) return; t.endAt = Math.max(Date.now(), t.endAt) + 5 * 60000; t.done = false; store(K.timer, t); clearInterval(beepLoop); beepLoop = null; render(); }
  function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + pad(s % 60); }
  function tickTimer() {
    var t = getTimer(), bar = $("timerbar");
    if (!t) { bar.classList.add("hidden"); return; }
    var left = t.endAt - Date.now();
    var meal = MEAL[t.mealId];
    if (meal && meal.stage && !t.stageFired && left <= meal.stage.minsLeft * 60000 && left > 0) {
      t.stageFired = true; store(K.timer, t); beep(4); toast(meal.stage.text, 9000);
    }
    if (left <= 0 && !t.done) {
      t.done = true; store(K.timer, t); keepAwake(false);
      beep(6); clearInterval(beepLoop);
      var n = 0; beepLoop = setInterval(function () { if (++n > 20 || !getTimer()) { clearInterval(beepLoop); return; } beep(3); }, 3000);
      render();
    }
    // Update the dial in place if it's on screen
    var count = document.querySelector(".dial .count");
    if (count) count.textContent = t.done ? "Ready" : mmss(left);
    var ring = document.querySelector(".dial .ring");
    if (ring) { var c = 2 * Math.PI * 60, f = Math.min(1, Math.max(0, left / (t.mins * 60000))); ring.style.strokeDashoffset = String(c * (1 - f)); }
    var onTonight = S.tab === "tonight" && S.viewDate === t.date;
    bar.classList.toggle("hidden", onTonight);
    $("tb-count").textContent = t.done ? "Ready" : mmss(left);
    $("tb-label").textContent = meal ? meal.name : "Oven timer";
  }
  setInterval(tickTimer, 500);

  // ---------- toast & sheet ----------
  function toast(msg, ms) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var t = h("div", { class: "toast", role: "status", text: msg, onclick: function () { t.remove(); } });
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, ms || 2600);
  }
  function openSheet(build) {
    closeSheet();
    var scrim = h("div", { class: "scrim", onclick: closeSheet });
    var sheet = h("div", { class: "sheet", role: "dialog", "aria-modal": "true" }, h("div", { class: "grab" }));
    var inner = h("div", { class: "wrap" });
    sheet.appendChild(inner);
    build(inner);
    document.body.appendChild(scrim); document.body.appendChild(sheet);
    var f = sheet.querySelector("button"); if (f) f.focus({ preventScroll: true });
  }
  function closeSheet() { document.querySelectorAll(".scrim,.sheet").forEach(function (e) { e.remove(); }); }

  // ---------- views ----------
  function weekDates() { var s = S.doc.week.start; return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return addDays(s, i); }); }
  function mealOn(date) { var i = weekDates().indexOf(date); return i < 0 ? null : MEAL[S.doc.week.days[i]]; }

  // Load the page again, skipping any copy the phone has saved.
  function hardReload() { location.replace(location.pathname + "?r=" + Date.now()); }

  function render() {
    S.dirty = false;
    document.querySelectorAll(".tab").forEach(function (b) {
      if (b.dataset.tab === S.tab) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    $("title").textContent = { tonight: "Tonight", week: "This week", shop: "Shopping list" }[S.tab];
    var main = $("main");
    main.textContent = "";
    if (!S.doc) { main.appendChild(h("p", { class: "lede", text: "Loading your plan…" })); return; }
    // The plan names a dinner this copy of the page doesn't know: the phone has old files saved. Reload once.
    var unknown = S.doc.week.days.some(function (id) { return id && !MEAL[id]; });
    try {
      if (unknown && !sessionStorage.getItem("mp_reload")) { sessionStorage.setItem("mp_reload", "1"); hardReload(); return; }
      if (!unknown) sessionStorage.removeItem("mp_reload");
    } catch (e) {}
    if (S.tab === "tonight") viewTonight(main);
    if (S.tab === "week") viewWeek(main);
    if (S.tab === "shop") viewShop(main);
    tickTimer();
  }

  function viewTonight(main) {
    var dates = weekDates(), today = todayISO();
    var first = dates[0], last = dates[6];
    if (!S.viewDate || dates.indexOf(S.viewDate) < 0) {
      S.viewDate = dates.indexOf(today) >= 0 ? today : (today < first ? first : null);
    }
    if (!S.viewDate) {
      main.appendChild(h("div", { class: "card" },
        h("p", { style: "margin-top:0", text: "This week's plan finished on " + fullDate(last) + "." }),
        h("button", { class: "btn glow", type: "button", text: "Plan next week", onclick: function () { S.tab = "week"; render(); confirmNewWeek(); } })
      ));
      return;
    }
    var i = dates.indexOf(S.viewDate), date = S.viewDate, meal = mealOn(date);
    if (today < first && date === first) {
      main.appendChild(h("p", { class: "banner", text: "Your week starts " + fullDate(first) + ". Here's that day's dinner." }));
    }
    var isToday = date === today;
    main.appendChild(h("div", { class: "daynav" },
      h("button", { type: "button", "aria-label": "Previous day", disabled: i === 0, onclick: function () { S.viewDate = dates[i - 1]; render(); } }, "‹ " + (i > 0 ? fmt(dates[i - 1], { weekday: "short" }) : "")),
      h("div", { class: "day", text: (isToday ? "Tonight, " : "") + fullDate(date) }),
      h("button", { type: "button", "aria-label": "Next day", disabled: i === 6, onclick: function () { S.viewDate = dates[i + 1]; render(); } }, (i < 6 ? fmt(dates[i + 1], { weekday: "short" }) : "") + " ›")
    ));
    if (!meal) {
      main.appendChild(h("div", { class: "card" },
        h("p", { style: "margin-top:0", text: "This phone has an older copy of the recipes, so it can't show this dinner yet." }),
        h("button", { class: "btn glow", type: "button", text: "Refresh the page", onclick: hardReload })
      ));
      return;
    }
    var notes = mealNotes(meal.id);
    var tomorrow = isToday && i < 6 ? mealOn(dates[i + 1]) : null;
    if (tomorrow && tomorrow.before) {
      main.appendChild(h("p", { class: "banner", text: "For tomorrow (" + tomorrow.name + "): " + tomorrow.before }));
    }
    main.appendChild(h("div", { class: "meal-name", text: meal.name }));
    if (meal.treat) main.appendChild(h("span", { class: "tag", text: "Treat night" }));
    if (meal.source === "new") main.appendChild(h("span", { class: "tag", text: "New idea" }));

    main.appendChild(nutritionPanel(meal));

    // Oven panel with the timer dial
    var t = getTimer();
    var mine = t && t.mealId === meal.id && t.date === date;
    var c = 2 * Math.PI * 60;
    var dial;
    if (mine) {
      var left = t.endAt - Date.now(), f = Math.min(1, Math.max(0, left / (t.mins * 60000)));
      dial = h("button", { class: "dial running" + (t.done ? " done" : ""), type: "button", "aria-label": t.done ? "Dinner is ready. Tap to stop the alarm" : "Timer running", onclick: function () { if (t.done) stopTimer(); } },
        svg('<svg viewBox="0 0 132 132" aria-hidden="true"><circle class="ring-bg" cx="66" cy="66" r="60" fill="none" stroke-width="9"/><circle class="ring" cx="66" cy="66" r="60" fill="none" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - f)).toFixed(1) + '"/></svg>'),
        h("span", null, h("span", { class: "count", text: t.done ? "Ready" : mmss(left) }), h("span", { class: "sub", text: t.done ? "Tap to stop" : "left" }))
      );
    } else {
      dial = h("button", { class: "dial", type: "button", onclick: function () {
        if (t && !t.done) { toast("Another timer is running. Stop it first."); return; }
        startTimer(meal, date);
      } }, h("span", null, "Start timer", h("span", { class: "sub", text: meal.mins + " min" })));
    }
    var panel = h("section", { class: "oven", "aria-label": "Oven" },
      h("div", null,
        h("div", { class: "temp" }, String(meal.fan), h("small", { text: "°C" })),
        h("div", { class: "mode", text: "Fan oven" }),
        h("div", { class: "alt", text: ovenAlt(meal.fan) }),
        h("div", { class: "time", text: meal.mins + " minutes" }),
        meal.checkPack ? h("div", { class: "pack", text: "Shop-bought: check the pack in case it differs." }) : null
      ),
      dial
    );
    if (mine) {
      panel.appendChild(h("div", { class: "timer-actions" },
        h("button", { type: "button", text: "Add 5 min", onclick: addFive }),
        h("button", { type: "button", text: "Stop timer", onclick: stopTimer })
      ));
    }
    main.appendChild(panel);

    main.appendChild(h("h2", { text: "Prep (10 minutes)" }));
    main.appendChild(h("ol", { class: "steps" }, meal.prep.map(function (s) { return h("li", { text: s }); })));
    main.appendChild(h("p", { class: "serve", text: meal.serve }));
    var waiting = notes.filter(function (n) { return !n.done; });
    if (waiting.length) {
      main.appendChild(h("div", { class: "banner" }, h("strong", { text: "Feedback waiting to go into this recipe" }), noteList(waiting)));
    }

    main.appendChild(h("h2", { text: "You'll need" }));
    main.appendChild(h("div", { class: "card" }, h("ul", { class: "ing" }, meal.items.map(function (it) {
      var p = PRODUCTS[it[0]];
      return h("li", null, h("span", { text: p.name }), p.staple ? h("span", { class: "amt", text: "cupboard" }) : h("span", { class: "amt", text: amount(it[1], p) }));
    }))));

    main.appendChild(h("button", { class: "btn glow", type: "button", style: "margin-top:18px", text: "Feedback on this meal", onclick: function () { feedbackSheet(meal); } }));
    var past = notes.filter(function (n) { return n.done; });
    if (past.length) {
      main.appendChild(h("h2", { text: "Already added to the recipe" }));
      main.appendChild(h("div", { class: "card" }, noteList(past)));
    }
  }

  // ---------- feedback ----------
  function mealNotes(id) { return (S.doc.notes || []).filter(function (n) { return n.meal === id; }); }
  function noteList(list) {
    return h("ul", { class: "notes" }, list.map(function (n) {
      return h("li", null,
        h("span", null, h("span", { class: "who", text: n.who + ", " + fmt(n.at.slice(0, 10), { day: "numeric", month: "short" }) }), h("span", { text: n.text })),
        n.done ? null : h("button", { class: "x", type: "button", "aria-label": "Remove this feedback", text: "×", onclick: function () { act({ t: "delnote", id: n.id }); } })
      );
    }));
  }
  function feedbackSheet(meal) {
    openSheet(function (w) {
      var who = load(K.who);
      w.appendChild(h("h3", { text: "Feedback" }));
      w.appendChild(h("p", { class: "lede", text: meal.name }));
      var nameBox = h("input", { type: "text", class: "fbinput", placeholder: "Your first name", "aria-label": "Your first name", autocomplete: "off", maxlength: "20" });
      var box = h("textarea", { class: "fbinput", rows: "5", maxlength: "500", placeholder: "e.g. We used frozen mince. A small bread roll on the side would be good.", "aria-label": "Your feedback" });
      var err = h("p", { class: "err hidden", role: "alert" });
      if (!who) { w.appendChild(h("p", { class: "note", text: "Who is this from? Your name is saved on this phone." })); w.appendChild(nameBox); }
      w.appendChild(box); w.appendChild(err);
      w.appendChild(h("button", { class: "btn glow", type: "button", text: "Save feedback", onclick: function () {
        var name = who || nameBox.value.trim().slice(0, 20), text = box.value.trim();
        if (!name) { err.textContent = "Add your name first."; err.classList.remove("hidden"); return; }
        if (!text) { err.textContent = "Type your feedback first."; err.classList.remove("hidden"); return; }
        store(K.who, name);
        closeSheet();
        act({ t: "addnote", n: { id: uid(), meal: meal.id, who: name, text: text.slice(0, 500), at: new Date().toISOString(), done: false } });
        toast("Feedback saved");
      } }));
      w.appendChild(h("button", { class: "btn quiet", type: "button", text: "Cancel", onclick: closeSheet }));
      setTimeout(function () { (who ? box : nameBox).focus(); }, 50);
    });
  }
  function amount(use, p) {
    if (use >= 1) return use === 1 ? "1 pack" : use + " packs";
    if (use >= 0.6) return "about ⅔ pack";
    if (use >= 0.45) return "half a pack";
    if (use >= 0.3) return "about ⅓ pack";
    return "a little";
  }

  function viewWeek(main) {
    var dates = weekDates(), today = todayISO();
    main.appendChild(h("p", { class: "lede", text: weekRange(S.doc.week.start) + ". Tap a day to swap its dinner." }));
    var ul = h("ul", { class: "days" });
    dates.forEach(function (d, i) {
      var m = MEAL[S.doc.week.days[i]];
      ul.appendChild(h("li", null, h("button", { class: "dayrow" + (d === today ? " today" : ""), type: "button", onclick: function () { swapSheet(i); } },
        h("div", { class: "date" }, h("span", { text: fmt(d, { weekday: "short" }) }), h("b", { text: fmt(d, { day: "numeric" }) })),
        h("div", { class: "what" }, h("strong", { text: m ? m.name : "Not chosen" }), h("span", { text: m ? (d === today ? "Tonight. " : "") + m.fan + "°C fan, " + m.mins + " min" : "" }), kcalLine(m) ? h("span", { class: "kc", text: kcalLine(m) }) : null),
        h("span", { class: "swap", text: "Swap" })
      )));
    });
    main.appendChild(ul);
    main.appendChild(h("h2", { text: "Next week" }));
    main.appendChild(h("button", { class: "btn quiet", type: "button", text: "Plan next week", onclick: confirmNewWeek }));
    main.appendChild(h("p", { class: "note", text: "This suggests 7 dinners for " + weekRange(addDays(S.doc.week.start, 7)) + ". You can swap any of them." }));
  }

  function swapSheet(i) {
    var date = weekDates()[i], current = S.doc.week.days[i];
    openSheet(function (w) {
      w.appendChild(h("h3", { text: fullDate(date) }));
      w.appendChild(h("p", { class: "lede", text: "Now: " + (MEAL[current] ? MEAL[current].name : "nothing") }));
      w.appendChild(h("button", { class: "btn quiet", type: "button", text: "See the recipe", onclick: function () { closeSheet(); S.tab = "tonight"; S.viewDate = date; render(); window.scrollTo(0, 0); } }));
      if (MEAL[current]) w.appendChild(h("button", { class: "btn quiet", type: "button", text: "Feedback on this meal", onclick: function () { feedbackSheet(MEAL[current]); } }));
      [["orders", "From your orders"], ["new", "New ideas"]].forEach(function (g) {
        w.appendChild(h("h2", { text: g[1] }));
        MEALS.filter(function (m) { return m.source === g[0]; }).forEach(function (m) {
          var count = S.doc.week.days.filter(function (x) { return x === m.id; }).length;
          w.appendChild(h("button", { class: "pick", type: "button", "aria-current": m.id === current ? "true" : null, onclick: function () {
            closeSheet();
            if (m.id === current) return;
            act({ t: "swap", start: S.doc.week.start, i: i, meal: m.id });
            toast(dayName(date) + " is now " + m.name);
          } }, h("strong", { text: m.name }), h("span", { text: m.fan + "°C fan, " + m.mins + " min" + (m.treat ? ". Treat night" : "") + (count && m.id !== current ? ". Already on " + count + " day this week" : "") }), kcalLine(m) ? h("span", { class: "kc", text: kcalLine(m) }) : null));
        });
      });
      w.appendChild(h("button", { class: "btn quiet", type: "button", text: "Cancel", onclick: closeSheet, style: "margin-top:8px" }));
    });
  }

  function confirmNewWeek() {
    var from = S.doc.week.start, start = addDays(from, 7);
    openSheet(function (w) {
      w.appendChild(h("h3", { text: "Plan next week?" }));
      w.appendChild(h("p", { text: "This starts a new week, " + weekRange(start) + ", with 7 suggested dinners. It also clears the shopping list ticks and any items you added." }));
      w.appendChild(h("button", { class: "btn glow", type: "button", text: "Plan next week", onclick: function () {
        closeSheet();
        act({ t: "newweek", from: from, week: { start: start, days: suggestWeek(S.doc.week.days) } });
        S.viewDate = null;
        toast("New week planned");
      } }));
      w.appendChild(h("button", { class: "btn quiet", type: "button", text: "Cancel", onclick: closeSheet }));
    });
  }

  function shoppingList() {
    var tot = {}, forMeals = {};
    S.doc.week.days.forEach(function (id) {
      var m = MEAL[id]; if (!m) return;
      m.items.forEach(function (it) {
        var k = it[0];
        tot[k] = (tot[k] || 0) + (it[1] || 0);
        forMeals[k] = forMeals[k] || [];
        if (forMeals[k].indexOf(m.name) < 0) forMeals[k].push(m.name);
      });
    });
    return Object.keys(tot).map(function (k) {
      var p = PRODUCTS[k];
      var n = p.staple ? 0 : Math.max(1, Math.ceil(tot[k] - 0.1));
      return { key: k, p: p, n: n, meals: forMeals[k] };
    });
  }
  var SHORT = {
    "bbq-chicken": "BBQ chicken", "garlic-chicken": "Garlic chicken", "fajita-bowls": "Fajita bowls",
    "korean-chicken": "Korean chicken", "cajun-chicken": "Cajun chicken", "butter-chicken": "Butter chicken",
    "thai-chicken": "Thai curry", "tagine": "Tagine", "hunters": "Hunter's chicken", "burgers": "Burgers",
    "steak": "Steak", "ribs": "Ribs", "curry-night": "Curry night", "pesto-salmon": "Salmon",
    "cod-chorizo": "Cod and chorizo", "halloumi-chicken": "Halloumi traybake", "meatball-bake": "Meatball bake",
    "sausage-traybake": "Sausage traybake", "thigh-veg-traybake": "Chicken traybake", "bb-butter-chicken": "Bom Bahia curry",
    "lamb-courgette-bake": "Lamb bake", "fajita-lettuce": "Fajita lettuce cups", "salmon-asparagus": "Salmon",
    "ribs-beans": "Ribs", "roast-chicken-breast": "Roast chicken"
  };
  function shortName(n) {
    var m = MEALS.filter(function (x) { return x.name === n; })[0];
    return m && SHORT[m.id] ? SHORT[m.id] : n;
  }

  // ---------- Asda links ----------
  // Each item's Asda button opens Asda in a new tab, signed in as whoever is using the phone.
  // A product with an Asda product number goes straight to that product; otherwise it opens
  // Asda's search for the exact name and pack size. Nothing is added to the basket automatically.
  var ASDA = "https://www.asda.com/groceries/";
  var REGULAR_SEARCH = window.REGULAR_SEARCH || {};
  function asdaSearch(text) { return ASDA + "search/" + encodeURIComponent(String(text).trim()); }
  function asdaFor(p) {
    if (p.asda) return ASDA + "product/" + encodeURIComponent(p.asda);
    var weight = /\d\s*(g|kg|ml|l)\b/i.test(p.pack || "");
    return asdaSearch(p.q || (p.name + (weight ? " " + p.pack : "")));
  }
  function asdaBtn(href, n, label) {
    return h("a", { class: "asda", href: href, target: "_blank", rel: "noopener", "aria-label": "Open " + label + " at Asda" + (n > 1 ? ", " + n + " needed" : "") },
      h("span", { text: "Asda ↗" }),
      n > 1 ? h("small", { text: "need " + n }) : null
    );
  }

  function viewShop(main) {
    var list = shoppingList(), ticks = S.doc.ticks;
    var buy = list.filter(function (x) { return !x.p.staple; });
    var done = buy.filter(function (x) { return ticks[x.key]; }).length;
    main.appendChild(h("p", { class: "lede", text: "For " + weekRange(S.doc.week.start) + ". " + done + " of " + buy.length + " ticked. Prices will come from the price book later." }));
    main.appendChild(h("p", { class: "banner", text: "Tap Asda ↗ on an item to open it at Asda, press Add there, then come back and tick it." }));

    AISLES.forEach(function (aisle) {
      var rows = list.filter(function (x) { return x.p.aisle === aisle; });
      if (!rows.length) return;
      rows.sort(function (a, b) { return (ticks[a.key] ? 1 : 0) - (ticks[b.key] ? 1 : 0); });
      var staple = aisle === "Check the cupboard";
      main.appendChild(h("section", { class: "aisle" },
        h("h2", { text: aisle }),
        staple ? h("p", { class: "note", text: "Only buy these if you've run out." }) : null,
        h("ul", { class: "items" }, rows.map(function (x) {
          var on = !!ticks[x.key];
          var qty = x.n ? x.n + " × " + x.p.pack : (x.p.pack ? x.p.pack : "");
          var meta = (qty ? qty + (x.p.isNew ? " (new, check the size)" : "") + ". " : "") + "For " + x.meals.map(shortName).join(", ");
          return h("li", { class: "item" + (on ? " done" : "") },
            h("button", { class: "tick", type: "button", role: "checkbox", "aria-checked": on ? "true" : "false", onclick: function () { act({ t: "tick", k: x.key, v: !on }); } },
              h("span", { class: "box" }, svg(TICK_SVG)),
              h("span", null, h("span", { class: "t", text: x.p.name }), h("span", { class: "m", text: meta }))
            ),
            asdaBtn(asdaFor(x.p), x.n, x.p.name));
        }))
      ));
    });

    // Extras: regulars and anything else
    main.appendChild(h("h2", { text: "Other things to get" }));
    var input = h("input", { type: "text", placeholder: "Add an item, e.g. kitchen roll", "aria-label": "Add an item", autocomplete: "off", enterkeyhint: "done" });
    function addText(text) {
      text = (text || "").trim(); if (!text) return;
      act({ t: "addx", x: { id: uid(), text: text.slice(0, 80), done: false } });
    }
    main.appendChild(h("form", { class: "addrow", onsubmit: function (e) { e.preventDefault(); addText(input.value); input.value = ""; } },
      input, h("button", { class: "btn", type: "submit", text: "Add" })
    ));
    var extras = S.doc.extras.slice().sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0); });
    if (extras.length) {
      main.appendChild(h("ul", { class: "items", style: "margin-bottom:14px" }, extras.map(function (x) {
        return h("li", { class: "item" + (x.done ? " done" : "") },
          h("button", { class: "tick", type: "button", role: "checkbox", "aria-checked": x.done ? "true" : "false", onclick: function () { act({ t: "tickx", id: x.id, v: !x.done }); } },
            h("span", { class: "box" }, svg(TICK_SVG)), h("span", null, h("span", { class: "t", text: x.text }))),
          asdaBtn(asdaSearch(REGULAR_SEARCH[x.text] || x.text), 0, x.text),
          h("button", { class: "x", type: "button", "aria-label": "Remove " + x.text, text: "×", onclick: function () { act({ t: "delx", id: x.id }); } })
        );
      })));
    }
    main.appendChild(h("p", { class: "note", text: "Your usual items. Tap any you need this week:" }));
    var have = S.doc.extras.map(function (x) { return x.text; });
    main.appendChild(h("div", { class: "chips" }, REGULARS.map(function (r) {
      var added = have.indexOf(r) >= 0;
      return h("button", { class: "chip", type: "button", disabled: added, text: added ? r + " ✓" : "+ " + r, onclick: function () { addText(r); } });
    })));
  }

  // ---------- setup & settings ----------
  function viewSetup(problem) {
    $("title").textContent = "Dinners";
    var main = $("main"); main.textContent = "";
    var input = h("input", { type: "password", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: "Paste the key here", "aria-label": "Meal planner key" });
    var err = h("p", { class: "err hidden", role: "alert" });
    if (problem) { err.textContent = problemText(problem); err.classList.remove("hidden"); }
    var go = h("button", { class: "btn glow", type: "submit", text: "Connect" });
    main.appendChild(h("form", { class: "setup card", onsubmit: function (e) {
      e.preventDefault();
      var key = input.value.trim();
      if (!key) { err.textContent = "Paste the key first."; err.classList.remove("hidden"); return; }
      go.disabled = true; go.textContent = "Checking…";
      S.token = key;
      ghGet().then(function () {
        store(K.token, key); store(K.demo, null); S.demo = false; S.remote = null; S.pending = [];
        start();
      }).catch(function (e2) {
        S.token = null; go.disabled = false; go.textContent = "Connect";
        err.textContent = problemText(e2.kind); err.classList.remove("hidden");
      });
    } },
      h("h2", { style: "margin-top:0", text: "Connect this phone to your shared plan" }),
      h("p", { text: "Paste the meal planner key. It's saved on this phone only, so you only do this once." }),
      input, err, go
    ));
    main.appendChild(h("button", { class: "linkish", type: "button", text: "Look around first (changes stay on this phone)", onclick: function () {
      store(K.demo, "1"); S.demo = true; start();
    } }));
  }
  function problemText(kind) {
    return {
      badkey: "That key didn't work. Check you copied all of it, or make a new one.",
      noaccess: "That key can't open the meal-planner-data repo. Make it again with that repo chosen and Contents set to Read and write.",
      offline: "No internet connection. Try again when you're online.",
      http: "GitHub didn't answer properly. Try again in a minute."
    }[kind] || "Something went wrong. Try again.";
  }
  function settingsSheet() {
    openSheet(function (w) {
      w.appendChild(h("h3", { text: "Sharing" }));
      if (S.demo) {
        w.appendChild(h("p", { text: "This phone isn't connected, so changes aren't shared." }));
        w.appendChild(h("button", { class: "btn glow", type: "button", text: "Connect with a key", onclick: function () { closeSheet(); store(K.demo, null); S.demo = false; store(K.cache, null); S.doc = null; viewSetup(); } }));
      } else {
        var msg = { ok: "Up to date with the shared plan.", saving: "Saving your changes…", offline: "You're offline. Changes will save when you're back online.", error: S.keyProblem ? problemText(S.keyProblem) : "Changes couldn't be saved. Check the key." }[S.sync] || "";
        w.appendChild(h("p", { text: msg + (S.lastSync ? " Last checked at " + S.lastSync.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + "." : "") }));
        w.appendChild(h("button", { class: "btn", type: "button", text: "Check for changes now", onclick: function () { closeSheet(); poll().then(flush); } }));
        w.appendChild(h("button", { class: "btn danger", type: "button", text: "Remove the key from this phone", onclick: function () {
          closeSheet(); store(K.token, null); store(K.cache, null); S.token = null; S.doc = null; S.remote = null; S.pending = []; setSync("local"); viewSetup();
        } }));
      }
      w.appendChild(h("button", { class: "btn quiet", type: "button", text: "Close", onclick: closeSheet }));
    });
  }

  // ---------- start ----------
  function start() {
    var cached = load(K.cache, true);
    if (S.demo) {
      S.doc = cached && cached.doc ? cached.doc : newDoc(nextFriday(todayISO()));
      store(K.cache, { doc: S.doc, sha: null });
      setSync("local"); render(); return;
    }
    if (!S.token) { setSync("local"); viewSetup(); return; }
    if (cached && cached.doc) {
      S.remote = { doc: cached.doc, sha: cached.sha };
      S.pending = cached.pending || [];
      rebuild(); render();
    } else { render(); }
    poll().then(function () {
      if (S.doc) return;
      if (S.keyProblem) { viewSetup(S.keyProblem); return; }
      var main = $("main"); main.textContent = "";
      main.appendChild(h("p", { class: "lede", text: S.sync === "offline" ? "You're offline. Your plan will load when you're back online." : "Couldn't load the plan. It will try again in a few seconds." }));
    });
  }
  // When the page is opened or returned to, check whether a newer version has been published and load it.
  function checkVersion() {
    var me = document.querySelector('script[src^="app.js?v="]'), now = me && +me.getAttribute("src").split("v=")[1];
    if (!now || document.hidden) return;
    fetch("index.html?c=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
      var m = /app\.js\?v=(\d+)/.exec(t), a = document.activeElement;
      if (!m || +m[1] <= now || getTimer() || S.pending.length || S.saving || document.querySelector(".sheet") || (a && /^(INPUT|TEXTAREA)$/.test(a.tagName))) return;
      try { if (sessionStorage.getItem("mp_ver") === m[1]) return; sessionStorage.setItem("mp_ver", m[1]); } catch (e) { return; }
      hardReload();
    }).catch(function () {});
  }
  // Wake the sound up on any tap while a timer runs (needed after the page reloads).
  document.addEventListener("click", function () { if (getTimer()) ensureAudio(); }, true);

  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!S.doc) return;
      S.tab = b.dataset.tab;
      if (S.tab === "tonight") S.viewDate = null;
      render(); window.scrollTo(0, 0);
    });
  });
  $("sync").addEventListener("click", settingsSheet);
  $("tb-open").addEventListener("click", function () { var t = getTimer(); if (!t) return; S.tab = "tonight"; S.viewDate = t.date; render(); window.scrollTo(0, 0); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { poll(); checkVersion(); tickTimer(); if (getTimer()) keepAwake(true); } });
  document.addEventListener("focusout", function () { setTimeout(function () { if (S.dirty) softRender(); }, 50); });
  setInterval(poll, POLL_MS);
  start();
  checkVersion();
})();
