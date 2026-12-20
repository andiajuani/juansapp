// Juan's App — web version. Plain JavaScript, no build step: every screen is a function that returns HTML.
import { EXERCISES } from "./data.js";
import * as S from "./store.js";

const { state } = S;
const $ = (sel, root = document) => root.querySelector(sel);
const app = $("#app");

// ---------- Icons ----------
const I = {
  chevL: '<svg class="stroke" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  chevR: '<svg class="chev stroke" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  up: '<svg class="stroke" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg class="stroke" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  updown: '<svg class="chev stroke updown" viewBox="0 0 24 24"><path d="M7 9l5-5 5 5M7 15l5 5 5-5"/></svg>',
  plus: '<svg class="stroke" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg class="stroke" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
  check: '<svg class="stroke" viewBox="0 0 24 24" style="stroke-width:3.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  trash: '<svg class="stroke" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
  video: '<svg class="stroke" viewBox="0 0 24 24" style="stroke-width:2"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
  search: '<svg class="stroke" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 1.5-4s.5 2 2 2.5C10.5 7 12 2 12 2z"/></svg>',
  scale: '<svg class="stroke" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 9a5 5 0 0 1 8 0l-3 3"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24"><rect x="1.5" y="9" width="3" height="6" rx="1"/><rect x="4.5" y="6.5" width="3.5" height="11" rx="1.2"/><rect x="8" y="10.8" width="8" height="2.4"/><rect x="16" y="6.5" width="3.5" height="11" rx="1.2"/><rect x="19.5" y="9" width="3" height="6" rx="1"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  stretch: '<svg viewBox="0 0 24 24"><circle cx="15.5" cy="4.5" r="2.3"/><path d="M14 8l-4.5 4.5L4 11v2.4l6.4 1.6L13 13l1.5 3.2L11 21h2.8l3.4-4.4-1.6-4.3L18 10.5l3 2.3V10l-3.6-2.8z"/></svg>',
};
const catIcon = (c) => I[S.CATEGORIES[c].icon];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const fmtDate = (d, opts) => new Date(d).toLocaleDateString("en-GB", opts);

// ---------- UI state (not saved) ----------
const ui = {
  period: "week",
  lastTab: "home",
  explore: { query: "", category: null, duration: "any", equipment: null },
  draft: newDraft(),
  libFilter: null,
  savedTitle: null,
  done: null, // summary shown after finishing a workout
};
function newDraft() {
  return { name: "", category: "strength", rounds: 1, items: [] };
}

// ---------- Router ----------
function route() {
  const parts = (location.hash || "#/home").slice(2).split("/");
  return { name: parts[0] || "home", id: parts[1] ? decodeURIComponent(parts[1]) : null };
}

function render() {
  const r = route();
  const tabs = ["home", "explore", "create", "progress"];
  if (tabs.includes(r.name)) ui.lastTab = r.name;
  document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === ui.lastTab));
  app.classList.toggle("flush", r.name === "w");
  const view = { home, explore, create, progress, w: detail, ex: exerciseHistory, plan: planEditor }[r.name] ?? home;
  app.innerHTML = view(r.id);
  document.title = "Juan's App";
}

function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function back(fallback) {
  if (ui.navigated) history.back(); // came here from inside the app
  else go(fallback || "#/" + ui.lastTab);
}

window.addEventListener("hashchange", () => {
  ui.navigated = true;
  render();
  window.scrollTo(0, 0);
});

// ---------- Shared pieces ----------
function workoutRow(w, title, subtitle) {
  return `<a class="wrow" href="#/w/${encodeURIComponent(w.id)}">
    <div class="tile" style="background:${S.CATEGORIES[w.category].color}">${catIcon(w.category)}</div>
    <div class="spacer"><div class="t">${esc(title)}</div><div class="s">${esc(subtitle)}</div></div>${I.chevR}</a>`;
}
function staticRow(category, title, subtitle) {
  return `<div class="wrow"><div class="tile" style="background:${S.CATEGORIES[category].color}">${catIcon(category)}</div>
    <div class="spacer"><div class="t">${esc(title)}</div><div class="s">${esc(subtitle)}</div></div></div>`;
}
function unitPicker() {
  return `<div class="segmented on-surface" role="group" aria-label="Weight unit">${["kg", "lb"]
    .map((u) => `<button data-act="unit" data-unit="${u}" class="${state.unit === u ? "on" : ""}" aria-pressed="${state.unit === u}">${u}</button>`)
    .join("")}</div>`;
}
const backBtn = (fallback) => `<button class="icon-btn" data-act="back" data-fallback="${fallback}" aria-label="Back">${I.chevL}</button>`;

// ---------- Home ----------
function home() {
  return `
    ${installHint()}
    <header class="home-header">
      <div><div class="eyebrow">${fmtDate(new Date(), { weekday: "long", day: "numeric", month: "short" })}</div>
      <h1 class="display h1">Hey Juan</h1></div>
      <div class="streak" aria-label="${S.streak()} day streak">${I.flame}${S.streak()} <small>day streak</small></div>
    </header>
    ${todaySection()}
    ${goalsCard()}
    ${weekSection()}
    ${programSection()}
    ${latestSection()}`;
}

function installHint() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (standalone || !ios || localStorage.getItem("juansapp.hideInstall")) return "";
  return `<div class="card install" style="margin-bottom:18px">
    <div class="row"><b class="spacer">Install on your iPhone</b><button class="link" data-act="hide-install">Hide</button></div>
    <p class="muted small" style="margin:6px 0 0">In Safari tap <b>Share</b>, then <b>Add to Home Screen</b>. It opens full screen and works offline.</p></div>`;
}

function todaySection() {
  const today = S.planWeek()[S.weekdayIndex(new Date())];
  const w = today.workout;
  let body;
  if (w) {
    body = `<a class="card today ${today.done ? "done" : ""}" href="#/w/${encodeURIComponent(w.id)}">
      <div class="spacer stack" style="gap:6px">
        <div class="eyebrow" style="color:${today.done ? "var(--volt)" : "var(--orange)"}">${today.name} · ${today.done ? "Done" : "Planned"}</div>
        <div class="display h2">${esc(w.title)}</div>
        <div class="muted small" style="font-weight:600">${S.minutes(w)} min · ${plural(w.items.length, "exercise")} · ${S.EQUIPMENT[S.equipmentOf(w)].label}</div>
      </div>
      <div class="round-cta ${today.done ? "done" : ""}">${today.done ? I.check : I.play}</div></a>`;
  } else {
    body = `<div class="card stack" style="gap:10px">
      <div class="eyebrow" style="color:var(--sky)">${today.name} · Free day${today.done ? " · Done" : ""}</div>
      <div class="display" style="font-size:26px">${today.done ? "Nice, you trained today." : "Pick anything you feel like"}</div>
      <div class="muted" style="font-size:14px">${today.done ? "Nothing else planned. Rest up or add a stretch." : "Nothing planned for today. Do a stretch, a home session or rest."}</div>
      <a class="btn-outline" href="#/explore">Browse workouts</a></div>`;
  }
  return `<section class="section"><div class="section-head"><h2 class="display h2">Today</h2></div>${body}</section>`;
}

function goalsCard() {
  const goals = S.progress(ui.period);
  const overall = goals.reduce((t, g) => t + g.fraction, 0) / goals.length;
  const pace = S.elapsed(ui.period);
  const tag = goals.every((g) => !g.remaining) ? "Goals hit" : overall >= pace - 0.05 ? "On track" : "Behind pace";
  const parts = [];
  if (goals[0].remaining) parts.push(plural(goals[0].remaining, "workout"));
  if (goals[1].remaining) parts.push(`${goals[1].remaining} active minutes`);
  if (goals[2].remaining) parts.push(plural(goals[2].remaining, "stretch session"));
  const span = ui.period === "week" ? "this week" : "this month";
  const text = parts.length
    ? `${parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts.at(-1) : parts[0]} left to hit ${span}’s goals.`
    : `Every goal hit ${span}. Great work.`;
  const pct = Math.round(overall * 100);
  const C = 2 * Math.PI * 46;
  const dots = ui.period === "week"
    ? `<div class="dots" aria-label="${S.weekDots().filter((d) => d.done).length} training days this week">${S.weekDots()
        .map((d) => `<div class="dot"><i class="${d.done ? "done" : d.isToday ? "today" : ""}">${d.done ? I.check : ""}</i>${d.label}</div>`)
        .join("")}</div>`
    : "";
  return `<section class="card section" style="border-radius:24px;padding:20px">
    <div class="goals-top"><h2 class="display" style="font-size:24px">Goals vs results</h2>
      <div class="segmented">${["week", "month"].map((p) => `<button data-act="period" data-period="${p}" class="${ui.period === p ? "on" : ""}">${p === "week" ? "Week" : "Month"}</button>`).join("")}</div></div>
    <div class="ring-row">
      <div class="ring" role="img" aria-label="${pct} percent of goals reached"><svg viewBox="0 0 104 104">
        <circle cx="52" cy="52" r="46" fill="none" stroke="var(--track)" stroke-width="12"/>
        <circle cx="52" cy="52" r="46" fill="none" stroke="var(--volt)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - overall)}"/></svg>
        <span>${pct}%</span></div>
      <div class="stack" style="gap:6px"><div class="eyebrow volt">${tag}</div><div style="font-size:15px;color:var(--text2)">${text}</div></div>
    </div>
    <div class="bars">${goals.map((g) => `<div><div class="bar-label"><span>${g.label}</span><span><b>${g.value}${g.unit}</b> <span class="muted">/ ${g.goal}${g.unit}</span></span></div>
      <div class="bar ${g.fraction >= pace - 0.05 ? "" : "orange"}"><i style="width:${g.fraction * 100}%"></i></div></div>`).join("")}</div>
    ${dots}</section>`;
}

function weekSection() {
  const rows = S.planWeek().map((d) => {
    const inner = `<span class="day ${d.isToday ? "is-today" : ""}">${d.name.slice(0, 3)}</span>
      ${d.workout ? `<span class="cat-dot" style="background:${S.CATEGORIES[d.workout.category].color}"></span><span class="title spacer" style="${d.isToday ? "font-weight:700" : ""}">${esc(S.shortTitle(d.workout))}</span>`
        : `<span class="title free spacer">Free day</span>`}
      ${d.done ? `<span class="check" aria-label="Done">${I.check}</span>` : d.workout ? I.chevR : ""}`;
    return d.workout ? `<a class="plan-row" href="#/w/${encodeURIComponent(d.workout.id)}">${inner}</a>` : `<div class="plan-row">${inner}</div>`;
  });
  return `<section class="section"><div class="section-head"><h2 class="display h2">This week</h2><a class="link" href="#/plan">Edit plan</a></div>
    <div class="list-card">${rows.join("")}</div></section>`;
}

function programSection() {
  const p = S.programWorkout();
  const done = S.programDone();
  return `<section class="section"><div class="section-head"><h2 class="display h2">Program</h2></div>
    <a class="program" href="#/w/${p.id}">
      <div class="row" style="align-items:flex-start"><div class="spacer"><div class="eyebrow">Program · Day ${Math.min(done + 1, S.PROGRAM_LENGTH)} of ${S.PROGRAM_LENGTH}</div>
        <div class="display" style="font-size:34px;margin-top:4px">${p.title}</div></div><div class="play-dark">${I.play}</div></div>
      <div class="program-meta"><span>${S.minutes(p)} min</span><span>Beginner</span><span>${S.EQUIPMENT[S.equipmentOf(p)].label}</span></div>
      <div class="bar"><i style="width:${(done / S.PROGRAM_LENGTH) * 100}%"></i></div>
      <div style="font-size:12px;font-weight:600;margin-top:6px">${done} of ${S.PROGRAM_LENGTH} sessions done</div></a></section>`;
}

function latestSection() {
  const list = S.recentSessions().slice(0, 4);
  const rows = list.length
    ? list.map((s) => {
        const sub = `${fmtDate(s.date, { weekday: "short" })} · ${s.minutes} min · ${s.calories} kcal`;
        const w = S.workoutById(s.workoutId);
        return w ? workoutRow(w, s.title, sub) : staticRow(s.category, s.title, sub);
      }).join("")
    : `<div class="card empty">Finish a workout and it shows up here.</div>`;
  return `<section class="section"><div class="section-head"><h2 class="display h2">Latest workouts</h2><a class="link" href="#/explore">See all</a></div>${rows}</section>`;
}

// ---------- Explore ----------
const DURATIONS = { any: "Any", short: "15 min or less", medium: "15–30 min", long: "30+ min" };
function matchesDuration(m, d) {
  return d === "any" || (d === "short" && m <= 15) || (d === "medium" && m > 15 && m <= 30) || (d === "long" && m > 30);
}
function exploreResults() {
  const f = ui.explore;
  const q = f.query.trim().toLowerCase();
  return S.allWorkouts().filter((w) =>
    (!f.category || w.category === f.category) &&
    matchesDuration(S.minutes(w), f.duration) &&
    (!f.equipment || S.equipmentOf(w) === f.equipment) &&
    (!q || w.title.toLowerCase().includes(q) ||
      w.items.some((i) => { const e = S.exercise(i.ex); return e.es.toLowerCase().includes(q) || e.en.toLowerCase().includes(q); })));
}
function resultsHTML() {
  const list = exploreResults();
  const rows = list.length
    ? list.map((w) => workoutRow(w, w.isCustom ? `${w.title} · Mine` : w.title, S.metaLine(w))).join("")
    : `<div class="card stack" style="gap:12px"><div class="empty">No workouts match these filters.</div><button class="btn-outline" data-act="clear-filters">Clear filters</button></div>`;
  return `<div class="section-head"><h2 class="display h2">All workouts</h2><span class="muted small">${plural(list.length, "workout")}</span></div>${rows}`;
}

function explore() {
  const f = ui.explore;
  const fresh = S.allWorkouts().filter((w) => w.isNew);
  const chip = (label, on, act, val) => `<button class="chip ${on ? "on" : ""}" data-act="${act}" data-val="${val ?? ""}" aria-pressed="${on}">${label}</button>`;
  return `
    <h1 class="display h1">Explore</h1>
    <label class="search">${I.search}<input type="search" placeholder="Search workouts or exercises" value="${esc(f.query)}" data-input="query" autocomplete="off" aria-label="Search workouts or exercises"></label>
    <section class="section"><div class="row" style="margin-bottom:12px"><h2 class="display h2">New this week</h2><span class="badge">${fresh.length} NEW</span></div>
      <div class="carousel">${fresh.map((w) => `<a class="fresh" style="background:${S.CATEGORIES[w.category].color}" href="#/w/${w.id}">${catIcon(w.category)}
        <div class="display">${esc(w.title)}</div><div class="s">${S.CATEGORIES[w.category].label} · ${S.minutes(w)} min · ${S.EQUIPMENT[S.equipmentOf(w)].label}</div></a>`).join("")}</div></section>
    <section class="section"><a class="create-card" href="#/create"><span class="plus-circle">${I.plus}</span>
      <span><b style="font-size:16px">Create a workout</b><br><span class="muted small">Pick exercises, sets, rest and rounds</span></span></a></section>
    <section class="section">
      <div class="eyebrow filter-label">Category</div><div class="chips">${chip("All", !f.category, "f-cat", "")}${Object.entries(S.CATEGORIES).map(([k, c]) => chip(c.label, f.category === k, "f-cat", k)).join("")}</div>
      <div class="eyebrow filter-label">Duration</div><div class="chips">${Object.entries(DURATIONS).map(([k, l]) => chip(l, f.duration === k, "f-dur", k)).join("")}</div>
      <div class="eyebrow filter-label">Equipment</div><div class="chips">${chip("Any", !f.equipment, "f-eq", "")}${Object.entries(S.EQUIPMENT).map(([k, e]) => chip(e.short, f.equipment === k, "f-eq", k)).join("")}</div>
    </section>
    <section class="section" id="results">${resultsHTML()}</section>`;
}

// ---------- Workout detail ----------
function detail(id) {
  const w = S.workoutById(id);
  if (!w) return `<div style="padding:calc(var(--safe-top) + 20px) 20px">${backBtn("#/explore")}<p class="empty">This workout no longer exists.</p></div>`;
  const isProgram = w.id === S.PROGRAM_ID;
  const eyebrow = isProgram ? `Program · Day ${Math.min(S.programDone() + 1, S.PROGRAM_LENGTH)} of ${S.PROGRAM_LENGTH}` : w.isCustom ? "My workout" : S.CATEGORIES[w.category].label;
  const list = w.items.map((item, i) => {
    const ex = S.exercise(item.ex);
    const last = S.tracksWeight(ex) ? S.lastSet(ex.id) : null;
    return `<div class="ex-row"><div class="num">${i + 1}</div>
      <div class="spacer"><div class="n">${esc(ex.es)}</div><div class="en">${esc(ex.en)}</div>
        <div class="m">${item.sets} × ${S.amountLabel(item)} · ${item.rest} s rest</div>
        ${last ? `<div class="last">Last: ${S.fmtSet(last, state.unit)}</div>` : ""}</div>
      <a class="play-ring" href="${S.videoURL(ex)}" target="_blank" rel="noopener" aria-label="Watch ${esc(ex.es)} form video on YouTube">${I.play}</a></div>`;
  }).join("");
  return `
    <header class="detail-head" style="background:${S.CATEGORIES[w.category].color}">
      <div class="row">${backBtn("#/explore")}<span class="spacer"></span>
        ${w.isCustom ? `<button class="icon-btn" data-act="delete-workout" data-id="${esc(w.id)}" aria-label="Delete workout">${I.trash}</button>` : ""}</div>
      <div class="eyebrow" style="margin-top:18px">${eyebrow}</div>
      <h1 class="display">${esc(w.title)}</h1>
      <div class="flow"><span>${S.minutes(w)} min</span><span>Beginner</span><span>${S.EQUIPMENT[S.equipmentOf(w)].label}</span><span>~${S.calories(w)} kcal</span>${w.rounds > 1 ? `<span>${w.rounds} rounds</span>` : ""}</div>
      <a class="follow" href="${S.youtube("beginner " + w.title + " workout")}" target="_blank" rel="noopener"><i style="color:${S.CATEGORIES[w.category].color}">${I.play.replace("<svg", '<svg fill="currentColor"')}</i>Watch a follow-along on YouTube</a>
    </header>
    <div class="detail-body">
      <h2 class="display h2" style="margin-bottom:12px">${plural(w.items.length, "exercise")}${w.rounds > 1 ? ` · ${w.rounds} rounds` : ""}</h2>
      ${list}
      <p class="muted small" style="margin-top:14px">Play buttons open each move’s form video on YouTube.</p>
      <div style="height:84px"></div>
    </div>
    <div class="sticky-cta"><div><button class="btn-primary" data-act="start" data-id="${esc(w.id)}" ${w.items.length ? "" : "disabled"}>Start workout</button></div></div>`;
}

// ---------- Weekly plan editor ----------
function planEditor() {
  const options = (selected) => `<option value="" ${!selected ? "selected" : ""}>Free day</option>` +
    Object.entries(S.CATEGORIES).map(([k, c]) => `<optgroup label="${c.label}">${S.allWorkouts().filter((w) => w.category === k)
      .map((w) => `<option value="${esc(w.id)}" ${selected === w.id ? "selected" : ""}>${esc(w.title)} · ${S.minutes(w)} min</option>`).join("")}</optgroup>`).join("");
  const today = S.weekdayIndex(new Date());
  const days = S.DAY_NAMES.map((name, i) => {
    const w = S.workoutById(state.weekPlan[i]);
    return `<label class="plan-day" style="${w ? `border-color:${S.CATEGORIES[w.category].color}99` : ""}">
      <div class="eyebrow" style="${i === today ? "color:var(--volt)" : ""}">${name}${i === today ? " · Today" : ""}</div>
      <div style="font-size:16px;font-weight:600;margin-top:4px;${w ? "" : "color:var(--muted)"}">${w ? esc(w.title) : "Free day"}</div>
      ${w ? `<div class="muted small" style="margin-top:4px">${S.CATEGORIES[w.category].label} · ${S.minutes(w)} min · ${S.EQUIPMENT[S.equipmentOf(w)].label}</div>` : ""}
      ${I.updown}
      <select data-change="plan" data-day="${i}" aria-label="${name}">${options(state.weekPlan[i])}</select></label>`;
  }).join("");
  return `${backBtn("#/home")}
    <h1 class="display h1" style="margin-top:18px">Weekly plan</h1>
    <p class="muted" style="font-size:15px">Choose a workout for each day. Free days are open: do whatever you feel like, or rest.</p>
    <div style="margin-top:18px">${days}</div>
    <button class="btn-outline" style="margin-top:18px" data-act="reset-plan">Reset to Push / Pull / Legs</button>`;
}

// ---------- Create ----------
function create() {
  const d = ui.draft;
  const draftW = { ...d, title: d.name || "Untitled workout" };
  const libList = EXERCISES.filter((e) => !ui.libFilter || e.category === ui.libFilter);
  const step = (label, value, act, idx) => `<div class="stepper-row"><span class="lbl">${label}</span>
    <button class="icon-btn" data-act="${act}" data-idx="${idx}" data-dir="-1" aria-label="Less ${label.toLowerCase()}">${I.minus}</button>
    <span class="val">${value}</span>
    <button class="icon-btn" data-act="${act}" data-idx="${idx}" data-dir="1" aria-label="More ${label.toLowerCase()}">${I.plus}</button></div>`;
  const items = d.items.length
    ? d.items.map((item, i) => {
        const ex = S.exercise(item.ex);
        return `<div class="card tight" style="margin-top:10px">
          <div class="row" style="gap:6px"><span class="num" style="width:28px;height:28px;font-size:16px;border-radius:8px">${i + 1}</span>
            <div class="spacer"><div style="font-weight:600;font-size:15px">${esc(ex.es)}</div><div class="muted" style="font-size:12px">${esc(ex.en)}</div></div>
            <button class="icon-btn sm" data-act="move" data-idx="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} aria-label="Move up">${I.up}</button>
            <button class="icon-btn sm" data-act="move" data-idx="${i}" data-dir="1" ${i === d.items.length - 1 ? "disabled" : ""} aria-label="Move down">${I.down}</button>
            <button class="icon-btn sm" data-act="remove" data-idx="${i}" style="color:var(--orange)" aria-label="Remove ${esc(ex.es)}">${I.trash}</button></div>
          <div style="margin-top:10px">${step("Sets", item.sets, "st-sets", i)}${step(ex.timed ? "Seconds" : "Reps", item.amount, "st-amount", i)}${step("Rest", item.rest + " s", "st-rest", i)}</div>
          <a class="video-link" style="font-size:13px" href="${S.videoURL(ex)}" target="_blank" rel="noopener">${I.video}Form video on YouTube</a></div>`;
      }).join("")
    : `<div class="card empty" style="margin-top:10px">Add exercises from the library below.</div>`;
  return `
    <div class="row"><h1 class="display h1 spacer">Create</h1><button class="btn-pill" data-act="save-draft">Save</button></div>
    ${ui.savedTitle ? `<div class="banner" style="margin-top:16px">✓ “${esc(ui.savedTitle)}” saved to My workouts. Find it in Explore.</div>` : ""}
    <div class="section"><div class="eyebrow" style="margin-bottom:8px">Workout name</div>
      <input class="field" data-input="draft-name" placeholder="e.g. Upper body at home" value="${esc(d.name)}" enterkeyhint="done"></div>
    <div class="section" style="margin-top:20px"><div class="eyebrow" style="margin-bottom:8px">Category</div>
      <div class="chips">${Object.entries(S.CATEGORIES).map(([k, c]) => `<button class="chip ${d.category === k ? "on" : ""}" data-act="draft-cat" data-val="${k}">${c.label}</button>`).join("")}</div></div>
    <div class="two-col section" style="margin-top:20px">
      <div class="card tight"><div class="eyebrow">Rounds</div><div class="row" style="margin-top:8px">
        <button class="icon-btn" data-act="rounds" data-dir="-1" aria-label="Fewer rounds">${I.minus}</button>
        <span class="display spacer" style="font-size:32px;text-align:center">${d.rounds}</span>
        <button class="icon-btn" data-act="rounds" data-dir="1" aria-label="More rounds">${I.plus}</button></div></div>
      <div class="estimate"><div class="eyebrow">Estimated</div><div class="display" style="font-size:32px;margin-top:4px">${d.items.length ? S.minutes(draftW) : 0} min</div>
        <div style="font-size:12px;font-weight:600">${S.totalSets(draftW)} sets in total</div></div></div>
    <section class="section"><h2 class="display h2">Exercises (${d.items.length})</h2>${items}</section>
    <section class="section"><h2 class="display h2" style="margin-bottom:12px">Exercise library</h2>
      <div class="chips">${[["", "All"], ...Object.entries(S.CATEGORIES).map(([k, c]) => [k, c.label])].map(([k, l]) =>
        `<button class="chip ${(ui.libFilter || "") === k ? "on" : ""}" data-act="lib-filter" data-val="${k}">${l}</button>`).join("")}</div>
      <div style="margin-top:8px">${libList.map((ex) => {
        const added = d.items.some((i) => i.ex === ex.id);
        return `<div class="lib-row"><div class="spacer"><div style="font-weight:600;font-size:15px">${esc(ex.es)}</div><div class="muted" style="font-size:12px">${esc(ex.en)} · ${esc(ex.note)}</div></div>
          <a class="icon-btn" style="background:none" href="${S.videoURL(ex)}" target="_blank" rel="noopener" aria-label="Watch ${esc(ex.es)} on YouTube"><span class="muted">${I.video}</span></a>
          <button class="add-btn ${added ? "added" : ""}" data-act="add-ex" data-id="${ex.id}">${added ? "Added" : "+ Add"}</button></div>`;
      }).join('<div style="border-top:1px solid var(--surface2)"></div>')}</div></section>`;
}

// ---------- Progress ----------
function progress() {
  const list = S.loggedExercises();
  const rows = list.length
    ? `<p class="muted" style="font-size:14px">Weights you've logged, most recent first. Tap one to see its history.</p>` +
      list.map((ex) => {
        const days = S.history(ex.id);
        const last = S.topSet(days.at(-1).sets);
        const change = last.kg - S.topSet(days[0].sets).kg;
        return `<a class="prog-row" href="#/ex/${ex.id}"><div class="spacer"><div style="font-weight:600;font-size:15px">${esc(ex.es)}</div>
          <div class="muted" style="font-size:12px">${esc(ex.en)}</div>
          <div class="muted" style="font-size:12px;margin-top:3px">${plural(days.length, "session")} · last ${fmtDate(days.at(-1).date, { day: "numeric", month: "short" })}</div></div>
          <div style="text-align:right"><div class="display" style="font-size:20px">${S.fmtSet(last, state.unit)}</div>
          ${days.length > 1 ? `<div style="font-size:12px;font-weight:600;color:${change > 0 ? "var(--volt)" : "var(--muted)"}">${change === 0 ? "same as first" : `${change > 0 ? "+" : "−"}${S.fmtWeight(Math.abs(change), state.unit)} since first`}</div>` : ""}</div>${I.chevR}</a>`;
      }).join("")
    : `<div class="card stack" style="gap:10px"><span class="volt" style="width:30px">${I.scale}</span><div class="display h2">No weights yet</div>
        <div class="muted" style="font-size:15px">Start a gym workout and enter the weight and reps of each set. Your history and progress show up here.</div></div>`;
  return `<div class="row"><h1 class="display h1 spacer">Progress</h1>${unitPicker()}</div>
    <div style="margin-top:18px">${rows}</div>
    <section class="section card"><h2 class="display" style="font-size:22px">Backup</h2>
      <p class="muted small" style="margin:6px 0 14px">Your data lives only in this browser on this phone. Save a backup now and then, and restore it on a new phone.</p>
      <div class="two-col"><button class="btn-outline" data-act="export">Save backup</button><button class="btn-outline" data-act="import">Restore</button></div>
      <input type="file" id="import-file" accept="application/json,.json" hidden></section>`;
}

function chartSVG(days) {
  const W = 320, H = 200, pl = 36, pr = 14, pt = 22, pb = 26;
  const vals = days.map((d) => S.fromKg(S.topSet(d.sets).kg, state.unit));
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.15; lo -= pad; hi += pad;
  const x = (i) => (days.length === 1 ? (pl + W - pr) / 2 : pl + (i * (W - pl - pr)) / (days.length - 1));
  const y = (v) => pt + ((hi - v) * (H - pt - pb)) / (hi - lo);
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const grid = [hi, (hi + lo) / 2, lo].map((v) => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--track)"/>
    <text x="0" y="${y(v) + 4}" fill="var(--muted)" font-size="11">${S.num(v)}</text>`).join("");
  const labelIdx = days.length === 1 ? [0] : [0, days.length - 1];
  const xLabels = labelIdx.map((i) => `<text x="${x(i)}" y="${H - 6}" fill="var(--muted)" font-size="11" text-anchor="${days.length === 1 ? "middle" : i === 0 ? "start" : "end"}">${fmtDate(days[i].date, { day: "numeric", month: "short" })}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart of the heaviest set per session">${grid}
    ${days.length > 1 ? `<polyline points="${pts}" fill="none" stroke="var(--volt)" stroke-width="2.5" stroke-linejoin="round"/>` : ""}
    ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="var(--volt)"/><text x="${x(i)}" y="${y(v) - 10}" fill="var(--text2)" font-size="11" font-weight="600" text-anchor="middle">${S.num(v)}</text>`).join("")}
    ${xLabels}</svg>`;
}

function exerciseHistory(id) {
  const ex = S.exercise(id);
  const days = S.history(id);
  const u = state.unit;
  if (!days.length) return `${backBtn("#/progress")}<p class="empty">No sets logged for this exercise yet.</p>`;
  const best = S.topSet(days.map((d) => S.topSet(d.sets)));
  return `<div class="row">${backBtn("#/progress")}<span class="spacer"></span>${unitPicker()}</div>
    <h1 class="display" style="font-size:38px;margin-top:18px">${esc(ex.es)}</h1><div class="muted" style="font-size:14px;margin-top:4px">${esc(ex.en)}</div>
    <div class="stats section" style="margin-top:18px">
      <div class="stat"><b>${S.fmtSet(S.topSet(days.at(-1).sets), u)}</b><span>last top set</span></div>
      <div class="stat"><b>${S.fmtSet(best, u)}</b><span>best set</span></div>
      <div class="stat"><b>${days.length}</b><span>${days.length === 1 ? "session" : "sessions"}</span></div></div>
    <div class="card chart" style="margin-top:14px"><div class="eyebrow" style="margin-bottom:10px">Top set per session (${u})</div>${chartSVG(days)}</div>
    <section class="section"><h2 class="display h2" style="margin-bottom:12px">History</h2>
      ${[...days].reverse().map((d) => `<div class="hist"><div style="font-weight:600;font-size:14px">${fmtDate(d.date, { weekday: "long", day: "numeric", month: "long" })}</div>
        <div style="font-size:14px;color:var(--text2);margin-top:6px">${d.sets.map((s) => S.fmtSet(s, u)).join(" &nbsp;·&nbsp; ")}</div></div>`).join("")}</section>`;
}

// ---------- Player ----------
const playerEl = $("#player");
let ticker = null;
let wakeLock = null;

function steps(w) {
  const out = [];
  for (let r = 1; r <= Math.max(1, w.rounds); r++)
    for (const item of w.items)
      for (let s = 1; s <= Math.max(1, item.sets); s++) out.push({ item, round: r, set: s });
  return out;
}

function startWorkout(id) {
  const w = S.workoutById(id);
  if (!w || !w.items.length) return;
  state.active = { workout: w, stepIndex: 0, setsDone: 0, logs: [], startedAt: Date.now(), restEndsAt: null, weightText: "", reps: 0 };
  prepare(steps(w)[0]);
  S.save();
  ui.done = null;
  openPlayer();
}

/** Prefill weight and reps: the previous set in this workout, else the last time you did the move. */
function prepare(step) {
  const a = state.active;
  const ex = S.exercise(step.item.ex);
  if (!S.tracksWeight(ex)) return;
  a.reps = step.item.amount;
  const prev = [...a.logs].reverse().find((l) => l.ex === ex.id) ?? S.lastSet(ex.id);
  a.weightText = prev ? S.num(S.fromKg(prev.kg, state.unit)) : "";
}

function openPlayer() {
  playerEl.hidden = false;
  document.body.style.overflow = "hidden";
  keepAwake();
  renderPlayer();
  clearInterval(ticker);
  ticker = setInterval(tick, 250);
}

function closePlayer() {
  playerEl.hidden = true;
  playerEl.innerHTML = "";
  document.body.style.overflow = "";
  clearInterval(ticker);
  wakeLock?.release?.().catch(() => {});
  wakeLock = null;
  ui.done = null;
  render();
}

async function keepAwake() {
  try {
    if ("wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => (wakeLock = null));
    }
  } catch { /* not supported or denied */ }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && !playerEl.hidden) {
    keepAwake();
    tick();
  }
});

function restLeft() {
  const a = state.active;
  return a?.restEndsAt ? Math.max(0, Math.ceil((a.restEndsAt - Date.now()) / 1000)) : 0;
}

function tick() {
  const a = state.active;
  if (!a || !a.restEndsAt) return;
  const left = restLeft();
  if (left <= 0) {
    a.restEndsAt = null;
    S.save();
    navigator.vibrate?.(200);
    renderPlayer();
  } else {
    const el = $("#rest-num");
    if (el) el.textContent = left;
  }
}

function setLabel(w, step) {
  const s = `Set ${step.set} of ${step.item.sets}`;
  return w.rounds > 1 ? `Round ${step.round} of ${w.rounds} · ${s}` : s;
}

function renderPlayer() {
  if (ui.done) return (playerEl.innerHTML = doneHTML());
  const a = state.active;
  if (!a) return closePlayer();
  const w = a.workout;
  const all = steps(w);
  const cur = all[Math.min(a.stepIndex, all.length - 1)];
  const exNum = w.items.indexOf(w.items.find((i) => i === cur.item)) + 1;
  const resting = !!a.restEndsAt;
  const top = `<div class="player-top"><button class="end-btn" data-act="end">End</button>
    <span class="muted" style="font-weight:600;font-size:14px">Exercise ${exNum} of ${w.items.length}</span></div>
    <div class="bar" style="height:6px;background:var(--surface2)"><i style="width:${(a.stepIndex / all.length) * 100}%"></i></div>`;
  let body;
  if (resting) {
    const ex = S.exercise(cur.item.ex);
    body = `<div class="player-body" style="align-items:center;text-align:center">
        <div class="eyebrow" style="color:var(--orange)">Rest</div>
        <div class="rest-num" id="rest-num" aria-live="off">${restLeft()}</div>
        <div class="muted" style="font-size:15px">Up next: ${esc(ex.es)} · set ${cur.set}</div></div>
      <div class="rest-actions"><button class="btn-outline" data-act="rest-plus">+10 s</button><button class="btn-primary orange" data-act="rest-skip">Skip rest</button></div>`;
  } else {
    const ex = S.exercise(cur.item.ex);
    const tracked = S.tracksWeight(ex);
    body = `<div class="player-body">
        <div class="eyebrow volt">${setLabel(w, cur)}</div>
        <div><div class="display big-name">${esc(ex.es)}</div><div class="muted" style="font-size:14px;margin-top:4px">${esc(ex.en)}</div></div>
        ${tracked ? weightCard(cur, ex) : `<div class="amount">${S.amountLabel(cur.item)}</div>`}
        <div class="muted" style="font-size:15px;line-height:1.4">${esc(ex.cue)}</div>
        <a class="video-link" href="${S.videoURL(ex)}" target="_blank" rel="noopener">${I.video}Watch form video on YouTube</a></div>
      <button class="btn-primary big" data-act="complete-set">Complete set</button>`;
  }
  playerEl.innerHTML = `<div class="player-inner">${top}${body}</div>`;
}

function weightCard(step, ex) {
  const a = state.active;
  const u = state.unit;
  const earlier = [...a.logs].reverse().find((l) => l.ex === ex.id);
  const lastTime = S.lastSet(ex.id);
  const hint = earlier ? `Previous set: ${S.fmtSet(earlier, u)}` : lastTime ? `Last time: ${S.fmtSet(lastTime, u)}` : "First time: pick a weight you can do with good form.";
  return `<div class="weight-card">
    <div class="row"><span class="eyebrow spacer">Target ${step.item.amount} reps</span>${unitPicker()}</div>
    <div class="wline"><span class="lbl">Weight</span><button class="icon-btn" data-act="w-nudge" data-dir="-1" aria-label="Less weight">${I.minus}</button>
      <label class="val"><input id="weight-input" inputmode="decimal" placeholder="0" value="${esc(a.weightText)}" data-input="weight" aria-label="Weight in ${u}"><span>${u}</span></label>
      <button class="icon-btn" data-act="w-nudge" data-dir="1" aria-label="More weight">${I.plus}</button></div>
    <div class="wline"><span class="lbl">Reps</span><button class="icon-btn" data-act="r-nudge" data-dir="-1" aria-label="Fewer reps">${I.minus}</button>
      <span class="val"><b>${a.reps}</b></span>
      <button class="icon-btn" data-act="r-nudge" data-dir="1" aria-label="More reps">${I.plus}</button></div>
    <div class="muted small">${hint}</div></div>`;
}

const parseWeight = (t) => {
  const v = parseFloat(String(t).replace(",", "."));
  return Number.isFinite(v) ? v : null;
};

function completeSet() {
  const a = state.active;
  const all = steps(a.workout);
  const cur = all[a.stepIndex];
  const ex = S.exercise(cur.item.ex);
  a.setsDone++;
  const v = parseWeight(a.weightText);
  if (S.tracksWeight(ex) && v > 0 && a.reps > 0) a.logs.push({ ex: ex.id, reps: a.reps, kg: S.toKg(v, state.unit) });
  if (a.stepIndex + 1 < all.length) {
    a.stepIndex++;
    prepare(all[a.stepIndex]);
    if (cur.item.rest > 0) a.restEndsAt = Date.now() + cur.item.rest * 1000;
    S.save();
    renderPlayer();
  } else {
    finish();
  }
}

function finish() {
  const a = state.active;
  const end = new Date();
  S.record(a.workout, new Date(a.startedAt), end, a.logs);
  ui.done = { setsDone: a.setsDone, minutes: Math.max(1, Math.round((end - a.startedAt) / 60000)), logs: a.logs };
  state.active = null;
  S.save();
  renderPlayer();
}

function doneHTML() {
  const d = ui.done;
  const week = S.progress("week")[0];
  const volume = d.logs.reduce((t, l) => t + l.kg * l.reps, 0);
  const stat = (v, l) => `<div class="stat"><b style="font-size:28px">${v}</b><span>${l}</span></div>`;
  return `<div class="player-inner">
    <div class="player-top"><button class="end-btn" data-act="close-player">Close</button><span class="muted" style="font-weight:600;font-size:14px">Complete</span></div>
    <div class="bar" style="height:6px;background:var(--surface2)"><i style="width:100%"></i></div>
    <div class="player-body" style="gap:18px">
      <div class="done-check">${I.check}</div>
      <div class="display" style="font-size:56px">Workout done</div>
      <div class="stats">${stat(d.setsDone, d.setsDone === 1 ? "set" : "sets")}${stat(d.minutes, "minutes")}${stat(`${week.value}/${week.goal}`, "weekly goal")}</div>
      ${d.logs.length ? `<div style="font-size:15px;color:var(--text2)">${d.logs.length} weighted ${d.logs.length === 1 ? "set" : "sets"} logged · ${S.fmtWeight(volume, state.unit)} total volume. See them in Progress.</div>` : ""}
      <div class="muted" style="font-size:15px">Saved to your history on this phone.</div></div>
    <button class="btn-primary big" data-act="close-player">Back to workout</button></div>`;
}

// ---------- Dialog ----------
const dialogEl = $("#dialog");
function showDialog(title, message, buttons) {
  dialogEl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h3>${esc(title)}</h3>${message ? `<p>${esc(message)}</p>` : ""}
    ${buttons.map((b, i) => `<button class="${b.primary ? "btn-primary" : "btn-outline"} ${b.danger ? "btn-danger" : ""}" data-dlg="${i}">${esc(b.label)}</button>`).join("")}
    <button class="btn-outline" data-dlg="cancel" style="border:0">${buttons.length ? "Cancel" : "OK"}</button></div>`;
  dialogEl.hidden = false;
  dialogEl.onclick = (e) => {
    const b = e.target.closest("[data-dlg]");
    if (!b && e.target !== dialogEl) return;
    dialogEl.hidden = true;
    if (b && b.dataset.dlg !== "cancel") buttons[+b.dataset.dlg].fn();
  };
}

// ---------- Actions ----------
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const actions = {
  back: (el) => back(el.dataset.fallback),
  period: (el) => { ui.period = el.dataset.period; render(); },
  "hide-install": () => { localStorage.setItem("juansapp.hideInstall", "1"); render(); },
  unit: (el) => {
    const old = state.unit, next = el.dataset.unit;
    if (old === next) return;
    const a = state.active;
    if (a && a.weightText) {
      const v = parseWeight(a.weightText);
      if (v != null) a.weightText = S.num(S.fromKg(S.toKg(v, old), next));
    }
    state.unit = next;
    S.save();
    playerEl.hidden ? render() : renderPlayer();
  },
  "f-cat": (el) => { ui.explore.category = el.dataset.val || null; render(); },
  "f-dur": (el) => { ui.explore.duration = el.dataset.val; render(); },
  "f-eq": (el) => { ui.explore.equipment = el.dataset.val || null; render(); },
  "clear-filters": () => { ui.explore = { query: "", category: null, duration: "any", equipment: null }; render(); },
  "reset-plan": () => { S.resetPlan(); render(); },
  "delete-workout": (el) => {
    const w = S.workoutById(el.dataset.id);
    showDialog(`Delete “${w.title}”?`, "This removes it from My workouts. Past sessions stay in your history.", [
      { label: "Delete workout", danger: true, fn: () => { S.deleteCustom(w.id); go("#/explore"); } },
    ]);
  },
  start: (el) => startWorkout(el.dataset.id),

  // Builder
  "draft-cat": (el) => { ui.draft.category = el.dataset.val; render(); },
  rounds: (el) => { ui.draft.rounds = clamp(ui.draft.rounds + +el.dataset.dir, 1, 10); ui.savedTitle = null; render(); },
  "lib-filter": (el) => { ui.libFilter = el.dataset.val || null; render(); },
  "add-ex": (el) => {
    const ex = S.exercise(el.dataset.id);
    ui.draft.items.push({ ex: ex.id, sets: ex.category === "stretching" ? 2 : 3, amount: ex.timed ? 30 : 10, rest: ex.category === "stretching" ? 10 : 60 });
    ui.savedTitle = null;
    render();
  },
  move: (el) => {
    const i = +el.dataset.idx, j = i + +el.dataset.dir, items = ui.draft.items;
    if (j < 0 || j >= items.length) return;
    [items[i], items[j]] = [items[j], items[i]];
    render();
  },
  remove: (el) => { ui.draft.items.splice(+el.dataset.idx, 1); render(); },
  "st-sets": (el) => { const it = ui.draft.items[+el.dataset.idx]; it.sets = clamp(it.sets + +el.dataset.dir, 1, 8); render(); },
  "st-amount": (el) => {
    const it = ui.draft.items[+el.dataset.idx];
    const timed = S.exercise(it.ex).timed;
    it.amount = clamp(it.amount + +el.dataset.dir * (timed ? 5 : 1), 1, timed ? 180 : 30);
    render();
  },
  "st-rest": (el) => { const it = ui.draft.items[+el.dataset.idx]; it.rest = clamp(it.rest + +el.dataset.dir * 15, 0, 180); render(); },
  "save-draft": () => {
    const d = ui.draft;
    if (!d.items.length) {
      showDialog("Add at least one exercise", "Pick moves from the exercise library, then save.", []);
      return;
    }
    const title = d.name.trim() || "Untitled workout";
    S.addCustom({ title, category: d.category, rounds: d.rounds, items: d.items, isNew: false });
    ui.draft = newDraft();
    ui.savedTitle = title;
    render();
    window.scrollTo(0, 0);
  },

  // Backup
  export: async () => {
    const text = S.exportData();
    const name = `juansapp-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([text], name, { type: "application/json" });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "Juan's App backup" }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  import: () => $("#import-file")?.click(),

  // Player
  end: () => {
    const a = state.active;
    if (a.setsDone === 0) {
      state.active = null;
      S.save();
      return closePlayer();
    }
    showDialog("End this workout?", null, [
      { label: "Finish and save", primary: true, fn: finish },
      { label: "End without saving", danger: true, fn: () => { state.active = null; S.save(); closePlayer(); } },
    ]);
  },
  "close-player": () => closePlayer(),
  "complete-set": () => completeSet(),
  "rest-plus": () => { state.active.restEndsAt += 10000; S.save(); tick(); },
  "rest-skip": () => { state.active.restEndsAt = null; S.save(); renderPlayer(); },
  "w-nudge": (el) => {
    const a = state.active;
    a.weightText = S.num(Math.max(0, (parseWeight(a.weightText) ?? 0) + +el.dataset.dir * S.unitStep(state.unit)));
    S.save();
    renderPlayer();
  },
  "r-nudge": (el) => { const a = state.active; a.reps = Math.max(0, a.reps + +el.dataset.dir); S.save(); renderPlayer(); },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled) return;
  e.preventDefault();
  actions[el.dataset.act]?.(el);
});

document.addEventListener("input", (e) => {
  const el = e.target;
  switch (el.dataset.input) {
    case "query":
      ui.explore.query = el.value;
      $("#results").innerHTML = resultsHTML();
      break;
    case "draft-name":
      ui.draft.name = el.value;
      if (ui.savedTitle) { ui.savedTitle = null; $(".banner")?.remove(); }
      break;
    case "weight":
      state.active.weightText = el.value;
      S.save();
      break;
  }
});

document.addEventListener("change", async (e) => {
  const el = e.target;
  if (el.dataset.change === "plan") {
    S.setPlan(+el.dataset.day, el.value);
    render();
  } else if (el.id === "import-file" && el.files[0]) {
    const text = await el.files[0].text();
    el.value = "";
    showDialog("Restore this backup?", "It replaces everything in the app now: history, weights, plan and your workouts.", [
      { label: "Replace my data", danger: true, fn: () => {
        try { S.importData(text); render(); showDialog("Backup restored", null, []); }
        catch (err) { showDialog("Couldn't restore", err.message, []); }
      } },
    ]);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("input")) e.target.blur();
  if (e.key === "Escape" && !dialogEl.hidden) dialogEl.hidden = true;
});

// ---------- Start ----------
S.requestPersistence();
render();
if (state.active) openPlayer(); // resume a workout if the app was closed mid-session
