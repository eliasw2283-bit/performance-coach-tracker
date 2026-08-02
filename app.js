/* ---------------------------------------------------------------
   DATA — identisch aus tracker.jsx übernommen (Performance Coach,
   Coach: Colin Wilkens).
------------------------------------------------------------------*/

const MEALS = [
  {
    id: 'intra', label: 'Intra-Workout', tag: null,
    items: [
      { id: 'intra-1', name: 'Cluster Dextrin', amount: '30 g' },
      { id: 'intra-2', name: 'EAA', amount: '25 g' },
    ],
  },
  {
    id: 'post', label: 'Post-Workout', tag: null,
    items: [
      { id: 'post-1', name: 'Reis weiß', amount: '80 g' },
      { id: 'post-2', name: 'Whey Protein', amount: '40 g' },
      { id: 'post-3', name: 'Banane', amount: '120 g' },
      { id: 'post-4', name: 'Mandelmuß', amount: '25 g' },
    ],
  },
  {
    id: 'meal3', label: 'Meal 3', tag: 'Trainingsblock',
    items: [
      { id: 'm3-1', name: 'Kartoffeln', amount: '250 g' },
      { id: 'm3-2', name: 'Rind Hüftsteak', amount: '150 g' },
      { id: 'm3-3', name: 'Tomaten', amount: '100 g' },
      { id: 'm3-4', name: 'Olivenöl', amount: '10 g' },
      { id: 'm3-5', name: 'Eier', amount: '100 g' },
    ],
  },
  {
    id: 'meal4', label: 'Meal 4', tag: 'Trainingsblock',
    items: [
      { id: 'm4-1', name: 'Reis weiß', amount: '80 g' },
      { id: 'm4-2', name: 'Hähnchenbrust', amount: '100 g' },
      { id: 'm4-3', name: 'Eier', amount: '100 g' },
      { id: 'm4-4', name: 'Gemüsemix TK', amount: '100 g' },
    ],
  },
  {
    id: 'prebed', label: 'Pre-Bed / Pre-Workout', tag: 'Trainingsblock',
    items: [
      { id: 'pb-1', name: 'Griechischer Joghurt', amount: '300 g' },
      { id: 'pb-2', name: 'Whey Protein', amount: '20 g' },
      { id: 'pb-3', name: 'Apfel', amount: '150 g' },
      { id: 'pb-4', name: 'Mandelmuß', amount: '30 g' },
    ],
  },
];

const TRAINING_DAYS = [
  {
    id: 'torsoA', short: 'Tag 1', label: 'Torso A',
    exercises: [
      { id: 't1-1', name: 'Seitenheben Maschine', sets: 3, top: '10-15', back: '10-15', warmup: 2, note: 'Tempo: 1/1/2/1' },
      { id: 't1-2', name: 'Butterfly Reverse', sets: 3, top: '8-12', back: '8-12', warmup: 2, note: 'Tempo: 1/1/2/1' },
      { id: 't1-3', name: 'Butterfly Maschine', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Tempo: 1/1/3/1' },
      { id: 't1-4', name: 'High-Incline Press', sets: 2, top: '10-15', back: '10-15', warmup: 1, note: 'An Maschine oder Multipresse' },
      { id: 't1-5', name: 'Illiac-Pulldown SA*', sets: 2, top: '8-12', back: '8-12', warmup: 2, note: 'SA* = Single Arm' },
      { id: 't1-6', name: 'Low-Row Maschine', sets: 2, top: '8-12', back: '8-12', warmup: 2, note: 'Ellenbogen vom Körper abspreizen' },
    ],
  },
  {
    id: 'limbsA', short: 'Tag 2', label: 'Limbs A',
    exercises: [
      { id: 't2-1', name: 'Bizepsmaschine', sets: 3, top: '10-15', back: '10-15', warmup: 2, note: 'Tempo: 1/1/2/1' },
      { id: 't2-2', name: 'Trizepsstrecken am Kabel', sets: 3, top: '10-15', back: '10-15', warmup: 1, note: 'Mit Seil, einarmig oder überkreuzt' },
      { id: 't2-3', name: 'Wadenheben stehend', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Einen Moment in Dehnung halten' },
      { id: 't2-4', name: 'Beinstrecker Maschine', sets: 2, top: '10-15', back: '10-15', warmup: 2, note: 'Einen Moment in Kontraktion halten' },
      { id: 't2-5', name: 'Pendulum / Hack-Squat', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Tempo: 1/1/3/1' },
      { id: 't2-6', name: 'Hyperextensions', sets: 2, top: '8-12', back: '8-12', warmup: 1, note: 'Ggf. mit Zusatzgewicht' },
    ],
  },
  {
    id: 'torsoB', short: 'Tag 3', label: 'Torso B',
    exercises: [
      { id: 't3-1', name: 'Seitenheben sitzend überkreuzt', sets: 3, top: '10-15', back: '10-15', warmup: 2, note: 'Am Kabel mit Schlaufen' },
      { id: 't3-2', name: 'Hintere Schulter sitzend überkreuzt', sets: 2, top: '10-15', back: '10-15', warmup: 1, note: 'Am Kabel mit Schlaufen' },
      { id: 't3-3', name: 'Latziehen breit', sets: 2, top: '8-12', back: '8-12', warmup: 1, note: 'Nicht mitschwingen / bis Nasenspitze' },
      { id: 't3-4', name: 'Aufgelegte T-Bar Maschine', sets: 3, top: '6-10', back: '6-10', warmup: 2, note: 'Breiter Griff / Ellenbogen abspreizen' },
      { id: 't3-5', name: 'Kabelziehen von oben', sets: 2, top: '10-15', back: '10-15', warmup: 1, note: 'Leicht vorgelehnt, Tempo: 1/1/3/1' },
      { id: 't3-6', name: 'Brustpresse gerade', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Tempo: 1/1/3/1' },
    ],
  },
  {
    id: 'limbsB', short: 'Tag 4', label: 'Limbs B',
    exercises: [
      { id: 't4-1', name: 'Wadenheben stehend', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Einen Moment in Dehnung halten' },
      { id: 't4-2', name: 'Beinbeuger liegend', sets: 2, top: '8-12', back: '8-12', warmup: 2, note: 'Tempo: 1/1/3/1' },
      { id: 't4-3', name: 'Beinstrecker Maschine', sets: 2, top: '10-15', back: '10-15', warmup: 2, note: 'Einen Moment in Kontraktion halten' },
      { id: 't4-4', name: 'Beinpresse', sets: 2, top: '6-10', back: '6-10', warmup: 2, note: 'Tempo: 1/1/3/1' },
      { id: 't4-5', name: 'Bizepsmaschine', sets: 2, top: '10-15', back: '10-15', warmup: 1, note: 'Tempo: 1/1/2/1' },
      { id: 't4-6', name: 'Trizepsstrecken über Kopf SA*', sets: 2, top: '8-12', back: '8-12', warmup: 1, note: 'Am Kabel ausführen' },
      { id: 't4-7', name: 'Hammercurls', sets: 1, top: '10-15', back: '10-15', warmup: 0, note: 'Mit Seil am Kabel oder mit KH' },
    ],
  },
];

const RHYTHM = ['torsoA', 'limbsA', 'REST', 'torsoB', 'limbsB', 'REST'];

/* ---------------------------------------------------------------
   ICONS — kleine inline SVGs (lucide-artig), keine externe Lib.
------------------------------------------------------------------*/

const ICONS = {
  meals: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7a2 2 0 0 0 2 2 2 2 0 0 0 2-2V2"/><path d="M5 12v10"/><path d="M19 2c-1.5 3-2 5-2 8a2 2 0 0 0 2 2 2 2 0 0 0 2-2c0-3-.5-5-2-8Z"/><path d="M19 12v10"/></svg>',
  training: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="1" y="9" width="4" height="6" rx="1"/><rect x="19" y="9" width="4" height="6" rx="1"/><rect x="6" y="7" width="2" height="10" rx="1"/><rect x="16" y="7" width="2" height="10" rx="1"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
  progress: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 6"/><polyline points="14 6 21 6 21 13"/></svg>',
  colin: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  award: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  send: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
};

const TABS = [
  { id: 'meals', label: 'Ernährung', icon: ICONS.meals },
  { id: 'training', label: 'Training', icon: ICONS.training },
  { id: 'progress', label: 'Fortschritt', icon: ICONS.progress },
  { id: 'colin', label: 'Für Colin', icon: ICONS.colin },
];

/* ---------------------------------------------------------------
   DATE HELPERS
------------------------------------------------------------------*/

// NOTE: dates are built and read back in local time throughout (never routed
// through Date#toISOString, which serializes in UTC) — for timezones ahead of
// UTC that round trip silently shifts the date back a day, which turned
// isoRange's increment into an infinite loop.
function dateToLocalISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function todayISO() {
  return dateToLocalISO(new Date());
}

function displayDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: 'short' });
}

function isoMinusDays(iso, n) {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() - n);
  return dateToLocalISO(d);
}

function formatDDMM(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
}

function isoRange(startIso, endIso) {
  const out = [];
  let cur = startIso;
  while (cur <= endIso) {
    out.push(cur);
    const d = new Date(cur + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    cur = dateToLocalISO(d);
  }
  return out;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

/* ---------------------------------------------------------------
   STORAGE — reines localStorage, keine externe API.
------------------------------------------------------------------*/

const STORAGE_KEYS = { meals: 'meals-log', weight: 'weight-log', training: 'training-log' };

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

/* ---------------------------------------------------------------
   APP STATE
------------------------------------------------------------------*/

const state = {
  tab: 'meals',
  mealsLog: {},
  weightLog: [],
  trainingLog: [],
  syncStatus: 'idle',
  loadError: false,
  colinDays: 14,
  colinCopied: false,
};

let syncStatusTimer = null;

function setSyncStatus(status) {
  state.syncStatus = status;
  const el = document.getElementById('sync-status');
  if (el) {
    el.textContent = status === 'saving' ? 'speichert …' : status === 'saved' ? 'gespeichert ✓' : status === 'error' ? 'FEHLER — nicht gespeichert' : '';
    el.className = 'sync' + (status === 'saved' ? ' saved' : status === 'error' ? ' error' : '');
  }
  if (syncStatusTimer) clearTimeout(syncStatusTimer);
  if (status === 'saved') {
    syncStatusTimer = setTimeout(() => setSyncStatus('idle'), 1500);
  }
}

function persist(kind, value) {
  setSyncStatus('saving');
  const ok = saveJSON(STORAGE_KEYS[kind], value);
  setSyncStatus(ok ? 'saved' : 'error');
  return ok;
}

/* ---------------------------------------------------------------
   TRAINING LOGIC (identisch zu tracker.jsx)
------------------------------------------------------------------*/

function findLastSession(log, dayId, exerciseId, excludeDate) {
  const sessions = log
    .filter((s) => s.dayId === dayId && s.date !== excludeDate && s.sets && s.sets[exerciseId])
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  if (sessions.length === 0) return null;
  return sessions[0].sets[exerciseId];
}

function bestSet(sets) {
  if (!sets || sets.length === 0) return null;
  let best = null;
  sets.forEach((s) => {
    const w = parseFloat(s.weight);
    if (!isNaN(w) && (best === null || w > best.weight)) {
      best = { weight: w, reps: parseFloat(s.reps) || 0 };
    }
  });
  return best;
}

function sessionHasExercise(session, exId) {
  return !!(session.sets && session.sets[exId] && session.sets[exId].some(
    (s) => s.weight !== null && s.weight !== undefined && s.weight !== '' && !isNaN(parseFloat(s.weight))
  ));
}

/* ---------------------------------------------------------------
   RENDER: APP SHELL (Header + Tabs)
------------------------------------------------------------------*/

function render() {
  const today = todayISO();
  const app = document.getElementById('app');
  const activeTab = TABS.find((t) => t.id === state.tab);

  app.innerHTML = `
    <div class="app-header">
      <div class="eyebrow"><div class="rule"></div><span>PERFORMANCE COACH · ELIAS WAHL</span></div>
      <h1>${activeTab.label}</h1>
      <div class="subrow">
        <span class="date">Body Recomp · ${displayDate(today)}</span>
        <span class="sync" id="sync-status"></span>
      </div>
      ${state.loadError ? '<div class="load-error">Gespeicherte Daten konnten nicht geladen werden.</div>' : ''}
      <div class="tab-bar">
        ${TABS.map((t) => `
          <button class="tab-btn ${t.id === state.tab ? 'active' : ''}" data-tab="${t.id}">
            ${t.icon} <span>${t.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
    <div class="content" id="tab-content"></div>
  `;

  setSyncStatus(state.syncStatus);

  app.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      render();
    });
  });

  const content = document.getElementById('tab-content');
  if (state.tab === 'meals') renderMealsTab(content);
  else if (state.tab === 'training') renderTrainingTab(content);
  else if (state.tab === 'progress') renderProgressTab(content);
  else if (state.tab === 'colin') renderColinTab(content);
}

/* ---------------------------------------------------------------
   MEALS TAB
------------------------------------------------------------------*/

function renderMealsTab(container) {
  const today = todayISO();
  const checked = state.mealsLog[today] || {};
  const totalItems = MEALS.reduce((n, m) => n + m.items.length, 0);
  const doneItems = Object.values(checked).filter(Boolean).length;
  const remaining = totalItems - doneItems;

  container.innerHTML = `
    <div class="meals-summary">${remaining === 0 ? 'Alles erledigt für heute ✓' : `Noch ${remaining} von ${totalItems} offen`}</div>
    ${MEALS.map((meal) => `
      <div class="meal-block">
        <div class="label-bar">
          <span class="label-text">${escapeHtml(meal.label)}</span>
          ${meal.tag ? `<span class="label-tag">${escapeHtml(meal.tag)}</span>` : ''}
        </div>
        <div class="meal-items">
          ${meal.items.map((item, i) => {
            const isChecked = !!checked[item.id];
            return `
              <div class="meal-row ${i % 2 === 1 ? 'alt' : ''}" data-item="${item.id}">
                <div class="meal-name-col">
                  <span class="meal-name ${isChecked ? 'checked' : ''}">${escapeHtml(item.name)}</span>
                  <span class="meal-amount">${escapeHtml(item.amount)}</span>
                </div>
                <div class="meal-check ${isChecked ? 'checked' : ''}" data-check="${item.id}">
                  ${isChecked ? `<span class="tick">✓</span>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('')}
  `;

  container.querySelectorAll('[data-item]').forEach((row) => {
    row.addEventListener('click', () => toggleMealItem(row.dataset.item));
  });
}

function toggleMealItem(itemId) {
  const today = todayISO();
  const dayChecked = { ...(state.mealsLog[today] || {}) };
  dayChecked[itemId] = !dayChecked[itemId];
  state.mealsLog = { ...state.mealsLog, [today]: dayChecked };

  renderMealsTab(document.getElementById('tab-content'));

  if (dayChecked[itemId]) {
    const checkEl = document.querySelector(`[data-check="${itemId}"]`);
    if (checkEl) {
      checkEl.classList.add('animate');
      setTimeout(() => checkEl.classList.remove('animate'), 400);
    }
  }

  persist('meals', state.mealsLog);
}

/* ---------------------------------------------------------------
   TRAINING TAB
------------------------------------------------------------------*/

let trainingUI = {
  selectedDay: TRAINING_DAYS[0].id,
  setsState: {},
  lastSessions: {},
  saveTimer: null,
};

function scaffoldSetsForDay(dayId) {
  const today = todayISO();
  const dayData = TRAINING_DAYS.find((d) => d.id === dayId);
  const existing = state.trainingLog.find((s) => s.date === today && s.dayId === dayId);
  const scaffold = {};
  const lastSessions = {};
  dayData.exercises.forEach((ex) => {
    const savedSets = existing && existing.sets && existing.sets[ex.id];
    scaffold[ex.id] = savedSets
      ? savedSets.map((s) => ({ weight: s.weight === null || s.weight === undefined ? '' : String(s.weight), reps: s.reps === null || s.reps === undefined ? '' : String(s.reps) }))
      : Array.from({ length: ex.sets }, () => ({ weight: '', reps: '' }));
    lastSessions[ex.id] = findLastSession(state.trainingLog, dayId, ex.id, today);
  });
  trainingUI.setsState = scaffold;
  trainingUI.lastSessions = lastSessions;
}

function renderTrainingTab(container) {
  scaffoldSetsForDay(trainingUI.selectedDay);
  const dayData = TRAINING_DAYS.find((d) => d.id === trainingUI.selectedDay);

  container.innerHTML = `
    <div class="day-selector">
      ${TRAINING_DAYS.map((d) => `
        <button class="day-btn ${d.id === trainingUI.selectedDay ? 'active' : ''}" data-day="${d.id}">${d.short} · ${d.label}</button>
      `).join('')}
    </div>
    <div class="rhythm-row">
      <span class="rhythm-label">Rotation:</span>
      ${RHYTHM.map((r) => {
        if (r === 'REST') return `<span class="rhythm-chip rest"></span>`;
        const chipLabel = TRAINING_DAYS.find((d) => d.id === r).short.slice(-1);
        return `<span class="rhythm-chip ${r === trainingUI.selectedDay ? 'active' : ''}">${chipLabel}</span>`;
      }).join('')}
    </div>
    <div class="warmup-note">Warm-up: 10–15 Min vor dem Training. Rotatoren am Kabel (SA) vor Oberkörper-Tagen.</div>
    <div id="exercise-cards"></div>
  `;

  container.querySelectorAll('[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (trainingUI.saveTimer) clearTimeout(trainingUI.saveTimer);
      trainingUI.selectedDay = btn.dataset.day;
      renderTrainingTab(container);
    });
  });

  const cardsEl = document.getElementById('exercise-cards');
  dayData.exercises.forEach((ex) => {
    cardsEl.appendChild(buildExerciseCard(dayData.id, ex));
  });
}

function buildExerciseCard(dayId, exercise) {
  const wrap = document.createElement('div');
  wrap.className = 'exercise-card';

  const last = bestSet(trainingUI.lastSessions[exercise.id]);
  const sets = trainingUI.setsState[exercise.id];
  const current = bestSet(sets);
  const isPR = !!(last && current && (
    current.weight > last.weight ||
    (current.weight === last.weight && current.reps > last.reps)
  ));

  const head = document.createElement('div');
  head.className = 'exercise-head';
  head.innerHTML = `
    <div class="exercise-title-row">
      <span class="exercise-name">${escapeHtml(exercise.name)}</span>
      <span class="pr-badge" id="pr-badge-${exercise.id}" style="display:${isPR ? 'flex' : 'none'}">${ICONS.award} NEUER PR</span>
    </div>
    <div class="exercise-note">${escapeHtml(exercise.note)} · Warm-up: ${exercise.warmup}</div>
    ${last ? `<div class="exercise-last">Letztes Mal (Top-Satz): ${last.weight} kg × ${last.reps}</div>` : ''}
  `;
  wrap.appendChild(head);

  sets.forEach((s, idx) => {
    const isTop = idx === 0;
    const range = isTop ? exercise.top : exercise.back;
    const rowLabel = isTop ? 'Top-Satz' : `Back-off ${idx}`;

    const row = document.createElement('div');
    row.className = 'set-row' + (idx % 2 === 1 ? ' alt' : '');
    row.innerHTML = `
      <span class="set-label">${rowLabel} <span class="range">(${range})</span></span>
      <input class="set-input weight" type="number" inputmode="decimal" placeholder="kg" value="${s.weight}">
      <span class="set-x">×</span>
      <input class="set-input reps" type="number" inputmode="numeric" placeholder="Wdh" value="${s.reps}">
    `;
    const weightInput = row.querySelector('.weight');
    const repsInput = row.querySelector('.reps');
    weightInput.addEventListener('input', () => handleSetChange(dayId, exercise, idx, 'weight', weightInput.value));
    repsInput.addEventListener('input', () => handleSetChange(dayId, exercise, idx, 'reps', repsInput.value));
    wrap.appendChild(row);
  });

  return wrap;
}

function handleSetChange(dayId, exercise, idx, field, value) {
  const arr = trainingUI.setsState[exercise.id];
  arr[idx] = { ...arr[idx], [field]: value };

  const last = bestSet(trainingUI.lastSessions[exercise.id]);
  const current = bestSet(arr);
  const isPR = !!(last && current && (
    current.weight > last.weight ||
    (current.weight === last.weight && current.reps > last.reps)
  ));
  const badge = document.getElementById(`pr-badge-${exercise.id}`);
  if (badge) badge.style.display = isPR ? 'flex' : 'none';

  if (trainingUI.saveTimer) clearTimeout(trainingUI.saveTimer);
  trainingUI.saveTimer = setTimeout(() => {
    const today = todayISO();
    const cleanSets = {};
    Object.entries(trainingUI.setsState).forEach(([exId, setArr]) => {
      cleanSets[exId] = setArr.map((s) => ({
        weight: s.weight === '' ? null : parseFloat(s.weight),
        reps: s.reps === '' ? null : parseFloat(s.reps),
      }));
    });
    saveTrainingDay(today, dayId, cleanSets);
  }, 500);
}

function saveTrainingDay(date, dayId, sets) {
  const idx = state.trainingLog.findIndex((s) => s.date === date && s.dayId === dayId);
  if (idx >= 0) {
    state.trainingLog = state.trainingLog.map((s, i) => (i === idx ? { date, dayId, sets } : s));
  } else {
    state.trainingLog = [...state.trainingLog, { date, dayId, sets }];
  }
  persist('training', state.trainingLog);
}

/* ---------------------------------------------------------------
   PROGRESS TAB
------------------------------------------------------------------*/

function renderProgressTab(container) {
  const sorted = [...state.weightLog].sort((a, b) => (a.date < b.date ? -1 : 1));
  const chartData = sorted.map((w) => ({ date: w.date.slice(5), kg: w.kg }));

  container.innerHTML = `
    <div class="label-bar"><span class="label-text">Körpergewicht</span></div>
    <div class="panel-body progress-section">
      <div class="weight-input-row">
        <input class="weight-input" id="weight-input" type="number" inputmode="decimal" placeholder="kg heute">
        <button class="btn-primary" id="weight-save">Speichern</button>
      </div>
      <div id="chart-holder">
        ${chartData.length > 1
          ? `<div class="chart-wrap" id="chart-wrap">${buildWeightChartSVG(chartData)}<div class="chart-tooltip" id="chart-tooltip"></div></div>`
          : `<div class="chart-empty">Trage mindestens zwei Werte ein, um den Verlauf zu sehen.</div>`}
      </div>
    </div>
    <div class="reset-row"><button class="link-btn" id="reset-all">Alle Daten zurücksetzen</button></div>
  `;

  const input = document.getElementById('weight-input');
  const submit = () => {
    const v = parseFloat(input.value.replace(',', '.'));
    if (isNaN(v)) return;
    addWeight(todayISO(), v);
    input.value = '';
  };
  document.getElementById('weight-save').addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  document.getElementById('reset-all').addEventListener('click', resetAll);

  if (chartData.length > 1) attachChartInteractions();
  bindChartDismiss();
}

/* ---------------------------------------------------------------
   Tippen auf einen Punkt im Gewichtschart zeigt den Wert an
   (Hover-Tooltip via <title> greift auf dem iPhone nicht).
------------------------------------------------------------------*/

let chartDismissBound = false;

function attachChartInteractions() {
  const wrap = document.getElementById('chart-wrap');
  const tooltip = document.getElementById('chart-tooltip');
  if (!wrap || !tooltip) return;

  wrap.querySelectorAll('circle').forEach((circle) => {
    circle.addEventListener('click', (e) => {
      e.stopPropagation();
      showChartTooltip(circle, wrap, tooltip);
    });
  });
}

function showChartTooltip(circle, wrap, tooltip) {
  wrap.querySelectorAll('circle').forEach((c) => c.setAttribute('r', c === circle ? '4.5' : '3'));

  tooltip.textContent = `${circle.dataset.date} · ${circle.dataset.kg} kg`;
  tooltip.style.display = 'block';

  const wrapRect = wrap.getBoundingClientRect();
  const circleRect = circle.getBoundingClientRect();
  const tipWidth = tooltip.offsetWidth;
  const rawX = circleRect.left - wrapRect.left + circleRect.width / 2;
  const clampedX = Math.min(Math.max(rawX, tipWidth / 2 + 4), wrapRect.width - tipWidth / 2 - 4);

  tooltip.style.left = `${clampedX}px`;
  tooltip.style.top = `${circleRect.top - wrapRect.top}px`;
}

function hideChartTooltip() {
  const wrap = document.getElementById('chart-wrap');
  const tooltip = document.getElementById('chart-tooltip');
  if (tooltip) tooltip.style.display = 'none';
  if (wrap) wrap.querySelectorAll('circle').forEach((c) => c.setAttribute('r', '3'));
}

function bindChartDismiss() {
  if (chartDismissBound) return;
  chartDismissBound = true;
  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('chart-wrap');
    if (wrap && !wrap.contains(e.target)) hideChartTooltip();
  });
}

function addWeight(date, kg) {
  const idx = state.weightLog.findIndex((w) => w.date === date);
  if (idx >= 0) state.weightLog = state.weightLog.map((w, i) => (i === idx ? { date, kg } : w));
  else state.weightLog = [...state.weightLog, { date, kg }];
  persist('weight', state.weightLog);
  renderProgressTab(document.getElementById('tab-content'));
}

function resetAll() {
  if (!window.confirm('Wirklich alle gespeicherten Daten löschen?')) return;
  state.mealsLog = {};
  state.weightLog = [];
  state.trainingLog = [];
  persist('meals', {});
  persist('weight', []);
  persist('training', []);
  render();
}

function buildWeightChartSVG(chartData) {
  const W = 300, H = 180;
  const padL = 34, padR = 10, padT = 10, padB = 22;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const values = chartData.map((d) => d.kg);
  const rawMin = Math.min(...values), rawMax = Math.max(...values);
  const min = rawMin - 1, max = rawMax + 1;
  const span = max - min || 1;

  const n = chartData.length;
  const xAt = (i) => padL + (n === 1 ? plotW / 2 : (plotW * i) / (n - 1));
  const yAt = (v) => padT + plotH - ((v - min) / span) * plotH;

  const tickCount = 4;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => min + (span * i) / tickCount);

  const gridLines = yTicks.map((t) => `
    <line x1="${padL}" y1="${yAt(t).toFixed(1)}" x2="${W - padR}" y2="${yAt(t).toFixed(1)}" stroke="#DDD7C8" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="${padL - 6}" y="${(yAt(t) + 3).toFixed(1)}" text-anchor="end" font-family="Inter, sans-serif" font-size="9" fill="#5B5850">${t.toFixed(1)}</text>
  `).join('');

  const xLabels = chartData.map((d, i) => `
    <text x="${xAt(i).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#5B5850">${escapeHtml(d.date)}</text>
  `).join('');

  const points = chartData.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.kg).toFixed(1)}`).join(' ');

  const dots = chartData.map((d, i) => `
    <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.kg).toFixed(1)}" r="3" fill="#C22A2E"
      data-date="${escapeHtml(d.date)}" data-kg="${d.kg}" style="cursor:pointer">
      <title>${escapeHtml(d.date)}: ${d.kg} kg</title>
    </circle>
  `).join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      ${gridLines}
      ${xLabels}
      <polyline points="${points}" fill="none" stroke="#C22A2E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
    </svg>
  `;
}

/* ---------------------------------------------------------------
   COLIN REPORT TAB
------------------------------------------------------------------*/

function buildColinReport({ weightLog, trainingLog, mealsLog, startDate, endDate }) {
  const lines = [];
  lines.push(`UPDATE – ELIAS WAHL`);
  lines.push(`Zeitraum: ${formatDDMM(startDate)}. – ${formatDDMM(endDate)}.`);
  lines.push('');
  lines.push('KÖRPERGEWICHT');
  const weightRows = weightLog
    .filter((w) => w.date >= startDate && w.date <= endDate)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  if (weightRows.length === 0) {
    lines.push('  Keine Einträge in diesem Zeitraum');
  } else {
    weightRows.forEach((w) => lines.push(`  ${formatDDMM(w.date)}  ${w.kg} kg`));
    if (weightRows.length >= 2) {
      const delta = (weightRows[weightRows.length - 1].kg - weightRows[0].kg);
      const sign = delta > 0 ? '+' : '';
      lines.push(`  Trend: ${sign}${delta.toFixed(1)} kg über ${weightRows.length} Einträge`);
    }
  }
  lines.push('');
  lines.push('TRAINING – TOP-SÄTZE');
  let anyTraining = false;
  TRAINING_DAYS.forEach((day) => {
    const dayLines = [];
    day.exercises.forEach((ex) => {
      const sessions = trainingLog
        .filter((s) => s.dayId === day.id && s.date >= startDate && s.date <= endDate && sessionHasExercise(s, ex.id))
        .sort((a, b) => (a.date < b.date ? -1 : 1));
      if (sessions.length === 0) return;
      const first = bestSet(sessions[0].sets[ex.id]);
      const last = bestSet(sessions[sessions.length - 1].sets[ex.id]);
      let line = `  ${ex.name}: ${last.weight} kg × ${last.reps}`;
      if (sessions.length > 1 && first) {
        line += ` (zuvor ${first.weight} kg × ${first.reps})`;
      } else {
        line += ` (erste Erfassung im Zeitraum)`;
      }
      dayLines.push(line);
    });
    if (dayLines.length > 0) {
      anyTraining = true;
      lines.push(`${day.short} · ${day.label}`);
      dayLines.forEach((l) => lines.push(l));
    }
  });
  if (!anyTraining) lines.push('  Keine Trainingseinträge in diesem Zeitraum');
  lines.push('');
  lines.push('ERNÄHRUNG');
  const totalItems = MEALS.reduce((n, m) => n + m.items.length, 0);
  const rangeDates = isoRange(startDate, endDate);
  const completeDays = rangeDates.filter((d) => {
    const checked = mealsLog[d] || {};
    const count = Object.values(checked).filter(Boolean).length;
    return totalItems > 0 && count === totalItems;
  }).length;
  lines.push(`  Plan vollständig eingehalten an ${completeDays} von ${rangeDates.length} Tagen`);
  return lines.join('\n');
}

function renderColinTab(container) {
  const today = todayISO();
  const startDate = isoMinusDays(today, state.colinDays - 1);
  const report = buildColinReport({
    weightLog: state.weightLog, trainingLog: state.trainingLog, mealsLog: state.mealsLog,
    startDate, endDate: today,
  });

  container.innerHTML = `
    <div class="label-bar"><span class="label-text">Update für Colin</span></div>
    <div class="panel-body" style="border-radius:0 0 6px 6px;margin-bottom:16px;">
      <div class="days-selector">
        ${[7, 14, 30].map((n) => `<button class="days-btn ${state.colinDays === n ? 'active' : ''}" data-days="${n}">${n} Tage</button>`).join('')}
      </div>
      <pre class="report-pre" id="report-text">${escapeHtml(report)}</pre>
      <button class="copy-btn ${state.colinCopied ? 'copied' : ''}" id="copy-report">
        ${state.colinCopied ? `${ICONS.check} Kopiert` : `${ICONS.send} Für Colin kopieren`}
      </button>
      <div class="copy-hint">Text wird in die Zwischenablage kopiert — danach in WhatsApp oder Mail an Colin einfügen.</div>
    </div>
  `;

  container.querySelectorAll('[data-days]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.colinDays = parseInt(btn.dataset.days, 10);
      state.colinCopied = false;
      renderColinTab(container);
    });
  });

  document.getElementById('copy-report').addEventListener('click', () => copyReport(report, container));
}

async function copyReport(report, container) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(report);
    ok = true;
  } catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = report;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      ok = true;
    } catch (e2) { ok = false; }
  }
  if (ok) {
    state.colinCopied = true;
    renderColinTab(container);
    setTimeout(() => {
      state.colinCopied = false;
      if (state.tab === 'colin') renderColinTab(document.getElementById('tab-content'));
    }, 2000);
  }
}

/* ---------------------------------------------------------------
   INIT
------------------------------------------------------------------*/

function init() {
  state.mealsLog = loadJSON(STORAGE_KEYS.meals, {});
  state.weightLog = loadJSON(STORAGE_KEYS.weight, []);
  state.trainingLog = loadJSON(STORAGE_KEYS.training, []);
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

init();
