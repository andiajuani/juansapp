// App state, saved in the browser's local storage. No server, no account.
import { EXERCISES, WORKOUTS, PROGRAM_ID, PROGRAM_LENGTH, DEFAULT_PLAN } from "./data.js";

const KEY = "juansapp.v1";
const KG_PER_LB = 0.45359237;

export const CATEGORIES = {
  strength: { label: "Strength", color: "#D4FF3F", icon: "dumbbell" },
  home: { label: "Home", color: "#FF7A1A", icon: "home" },
  stretching: { label: "Stretching", color: "#7CC4FF", icon: "stretch" },
};
export const EQUIPMENT = {
  bodyweight: { label: "No equipment", short: "None", rank: 0 },
  dumbbells: { label: "Dumbbells", short: "Dumbbells", rank: 1 },
  gym: { label: "Gym", short: "Gym", rank: 2 },
};
export const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const exerciseIndex = new Map(EXERCISES.map((e) => [e.id, e]));

export function exercise(id) {
  return exerciseIndex.get(id) ?? { id, en: "Unknown exercise", es: "Ejercicio desconocido", category: "home",
    equipment: "bodyweight", note: "", cue: "", cueEn: "", timed: false };
}

/** Loaded moves (machines, cables, dumbbells) get a weight field in the player. */
export const tracksWeight = (ex) => !ex.timed && ex.equipment !== "bodyweight";

export function youtube(query) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
}
export const videoURL = (ex) => youtube(ex.en + " proper form");

// ---------- Workout maths ----------

/** Rough time estimate: 3 s per rep, 10 s setup, plus rest. */
export function itemSeconds(item) {
  const ex = exercise(item.ex);
  return item.sets * ((ex.timed ? item.amount : item.amount * 3) + 10 + item.rest);
}
export function minutes(w) {
  const total = w.rounds * w.items.reduce((s, i) => s + itemSeconds(i), 0);
  return Math.max(1, Math.round(total / 60));
}
export const totalSets = (w) => w.rounds * w.items.reduce((s, i) => s + i.sets, 0);
export const calories = (w) => minutes(w) * (w.category === "stretching" ? 4 : 7);
export function equipmentOf(w) {
  let best = "bodyweight";
  for (const i of w.items) {
    const e = exercise(i.ex).equipment;
    if (EQUIPMENT[e].rank > EQUIPMENT[best].rank) best = e;
  }
  return best;
}
export const amountLabel = (item) => (exercise(item.ex).timed ? `${item.amount} s` : `${item.amount} reps`);
export const metaLine = (w) =>
  `${CATEGORIES[w.category].label} · ${minutes(w)} min · Beginner · ${EQUIPMENT[equipmentOf(w)].label}`;
export const shortTitle = (w) => w.title.split(":")[0];

// ---------- Weight units ----------

export const unitStep = (unit) => (unit === "kg" ? 2.5 : 5);
export function fromKg(kg, unit) {
  const v = unit === "kg" ? kg : kg / KG_PER_LB;
  return Math.round(v * 10) / 10;
}
export const toKg = (value, unit) => (unit === "kg" ? value : value * KG_PER_LB);
export function num(v) {
  const r = Math.round(v * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}
export const fmtWeight = (kg, unit) => `${num(fromKg(kg, unit))} ${unit}`;
export const fmtSet = (set, unit) => `${fmtWeight(set.kg, unit)} × ${set.reps}`;

// ---------- Dates ----------

export function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
export const sameDay = (a, b) => startOfDay(a).getTime() === startOfDay(b).getTime();
export function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
/** Monday = 0 … Sunday = 6. */
export const weekdayIndex = (d) => (new Date(d).getDay() + 6) % 7;
export function weekStart(now = new Date()) {
  return addDays(startOfDay(now), -weekdayIndex(now));
}
function interval(period, now = new Date()) {
  if (period === "week") {
    const start = weekStart(now);
    return [start, addDays(start, 7)];
  }
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  return [start, new Date(now.getFullYear(), now.getMonth() + 1, 1)];
}

// ---------- Store ----------

function freshState() {
  return {
    version: 1,
    customWorkouts: [],
    sessions: [],
    goals: { workoutsPerWeek: 4, minutesPerWeek: 150, stretchPerWeek: 3 },
    unit: "kg",
    weekPlan: [...DEFAULT_PLAN],
    active: null,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...freshState(), ...JSON.parse(raw) };
  } catch (e) {
    console.error("Could not read saved data", e);
  }
  return freshState();
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Save failed", e);
    alert("Couldn't save your data. Your phone may be out of storage.");
  }
}

/** Ask the browser not to clear our data when space runs low. */
export function requestPersistence() {
  navigator.storage?.persist?.().catch(() => {});
}

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());

export const allWorkouts = () => [...state.customWorkouts, ...WORKOUTS];
export const workoutById = (id) => (id ? allWorkouts().find((w) => w.id === id) : undefined);
export const programWorkout = () => workoutById(PROGRAM_ID);
export const programDone = () =>
  Math.min(PROGRAM_LENGTH, state.sessions.filter((s) => s.workoutId === PROGRAM_ID).length);

export function addCustom(w) {
  state.customWorkouts.unshift({ ...w, id: uid(), isCustom: true });
  save();
}
export function deleteCustom(id) {
  state.customWorkouts = state.customWorkouts.filter((w) => w.id !== id);
  state.weekPlan = state.weekPlan.map((p) => (p === id ? null : p));
  save();
}

export function record(w, start, end, sets) {
  const mins = Math.max(1, Math.round((end - start) / 60000));
  state.sessions.push({
    id: uid(),
    workoutId: w.id,
    title: w.title,
    category: w.category,
    date: end.toISOString(),
    minutes: mins,
    calories: mins * (w.category === "stretching" ? 4 : 7),
    sets,
  });
  save();
}

export const recentSessions = () => [...state.sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

// ---------- Goals ----------

export function progress(period) {
  const [start, end] = interval(period);
  const inRange = state.sessions.filter((s) => {
    const d = new Date(s.date);
    return d >= start && d < end;
  });
  const scale = period === "week" ? 1 : 4;
  const g = state.goals;
  return [
    { label: "Workouts", value: inRange.filter((s) => s.category !== "stretching").length, goal: g.workoutsPerWeek * scale, unit: "" },
    { label: "Active minutes", value: inRange.reduce((t, s) => t + s.minutes, 0), goal: g.minutesPerWeek * scale, unit: " min" },
    { label: "Stretching sessions", value: inRange.filter((s) => s.category === "stretching").length, goal: g.stretchPerWeek * scale, unit: "" },
  ].map((p) => ({ ...p, fraction: p.goal ? Math.min(1, p.value / p.goal) : 0, remaining: Math.max(0, p.goal - p.value) }));
}

/** How far through the week or month we are, 0…1, to judge "on track". */
export function elapsed(period) {
  const [start, end] = interval(period);
  return Math.min(1, Math.max(0, (Date.now() - start) / (end - start)));
}

export function streak() {
  const days = new Set(state.sessions.map((s) => startOfDay(s.date).getTime()));
  let day = startOfDay(new Date());
  if (!days.has(day.getTime())) day = addDays(day, -1);
  let count = 0;
  while (days.has(day.getTime())) {
    count++;
    day = addDays(day, -1);
  }
  return count;
}

export function weekDots() {
  const start = weekStart();
  return ["M", "T", "W", "T", "F", "S", "S"].map((label, i) => {
    const day = addDays(start, i);
    return {
      label,
      done: state.sessions.some((s) => sameDay(s.date, day)),
      isToday: sameDay(day, new Date()),
    };
  });
}

// ---------- Weekly plan ----------

export function setPlan(day, workoutId) {
  state.weekPlan[day] = workoutId || null;
  save();
}
export function resetPlan() {
  state.weekPlan = [...DEFAULT_PLAN];
  save();
}

/** This week's plan with what has been done so far. */
export function planWeek() {
  const start = weekStart();
  return DAY_NAMES.map((name, i) => {
    const date = addDays(start, i);
    const workout = workoutById(state.weekPlan[i]);
    const thatDay = state.sessions.filter((s) => sameDay(s.date, date));
    const done = workout ? thatDay.some((s) => s.workoutId === workout.id) : thatDay.length > 0;
    return { index: i, name, date, workout, done, isToday: sameDay(date, new Date()) };
  });
}

// ---------- Weight history ----------

const heavier = (a, b) => (a.kg !== b.kg ? a.kg > b.kg : a.reps > b.reps);
export const topSet = (sets) => sets.reduce((best, s) => (heavier(s, best) ? s : best));

/** Every session where this exercise was logged, oldest first. */
export function history(exId) {
  return [...state.sessions]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((s) => ({ date: new Date(s.date), sets: (s.sets ?? []).filter((x) => x.ex === exId) }))
    .filter((d) => d.sets.length);
}

export function lastSet(exId) {
  const h = history(exId);
  return h.length ? h[h.length - 1].sets.at(-1) : undefined;
}

/** Exercises with logged sets, most recently trained first. */
export function loggedExercises() {
  const seen = [];
  for (const s of recentSessions()) {
    for (const set of s.sets ?? []) if (!seen.includes(set.ex)) seen.push(set.ex);
  }
  return seen.map(exercise);
}

// ---------- Backup ----------

export function exportData() {
  const { active, ...rest } = state;
  return JSON.stringify({ app: "juansapp", exportedAt: new Date().toISOString(), ...rest }, null, 2);
}

export function importData(text) {
  const data = JSON.parse(text);
  if (data.app !== "juansapp" || !Array.isArray(data.sessions)) throw new Error("This isn't a Juan's App backup file.");
  const next = { ...freshState(), ...data, active: null };
  delete next.app;
  delete next.exportedAt;
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, next);
  save();
}

export { PROGRAM_ID, PROGRAM_LENGTH };
