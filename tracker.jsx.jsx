import { useState, useEffect, useRef } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { UtensilsCrossed, Dumbbell, TrendingUp, Award, Send, Check } from 'lucide-react';

/* ---------------------------------------------------------------
   DATA — pulled directly from Elias's plan (Performance Coach,
   Coach: Colin Wilkens). Meal 6 / Meal 7 omitted — both were
   logged at 0g across the board in the source plan, i.e. inactive
   for this phase.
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
   DESIGN TOKENS — mirrors the coach's own document language:
   black label bars, thin red rule, condensed uppercase headers,
   monospace for logged numbers.
------------------------------------------------------------------*/

const C = {
  bg: '#EFEBE1',
  panel: '#FFFFFF',
  ink: '#141414',
  inkSoft: '#5B5850',
  red: '#C22A2E',
  gold: '#A9812E',
  line: '#DDD7C8',
  rowAlt: '#F7F4EC',
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
`;

function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 10);
}

function displayDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: 'short' });
}

function isoMinusDays(iso, n) {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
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
    cur = (() => { const d = new Date(cur + 'T00:00:00'); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); })();
  }
  return out;
}

/* ---------------------------------------------------------------
   SMALL UI PRIMITIVES
------------------------------------------------------------------*/

function LabelBar({ children, tag }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: C.ink, color: '#F5F2E9', padding: '9px 14px',
      borderLeft: `4px solid ${C.red}`,
    }}>
      <span style={{
        fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 14,
        letterSpacing: '0.06em', textTransform: 'uppercase',
      }}>{children}</span>
      {tag && (
        <span style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 10,
          letterSpacing: '0.04em', textTransform: 'uppercase',
          color: C.red, border: `1px solid ${C.red}`, borderRadius: 3,
          padding: '2px 6px',
        }}>{tag}</span>
      )}
    </div>
  );
}

function Stamp({ text = 'ERLEDIGT', animate }) {
  return (
    <span style={{
      display: 'inline-block', fontFamily: "'Oswald', sans-serif", fontWeight: 700,
      fontSize: 10, letterSpacing: '0.05em', color: C.red,
      border: `2px solid ${C.red}`, borderRadius: 4, padding: '2px 6px',
      transform: 'rotate(-6deg)', transformOrigin: 'center',
      animation: animate ? 'stampIn 0.35s ease-out' : 'none',
    }}>{text}</span>
  );
}

/* ---------------------------------------------------------------
   MEALS VIEW
------------------------------------------------------------------*/

function MealsView({ checked, onToggle, animating }) {
  const totalItems = MEALS.reduce((n, m) => n + m.items.length, 0);
  const doneItems = Object.values(checked).filter(Boolean).length;
  const remaining = totalItems - doneItems;

  return (
    <div>
      <div style={{
        fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.inkSoft,
        padding: '10px 4px 14px', fontWeight: 500,
      }}>
        {remaining === 0
          ? `Alles erledigt für heute ✓`
          : `Noch ${remaining} von ${totalItems} offen`}
      </div>

      {MEALS.map((meal) => (
        <div key={meal.id} style={{ marginBottom: 16, borderRadius: 6, overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
          <LabelBar tag={meal.tag}>{meal.label}</LabelBar>
          <div style={{ background: C.panel }}>
            {meal.items.map((item, i) => {
              const isChecked = !!checked[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => onToggle(item.id)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '13px 14px', cursor: 'pointer',
                    background: i % 2 === 1 ? C.rowAlt : C.panel,
                    borderBottom: `1px solid ${C.line}`,
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{
                      fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 15,
                      color: isChecked ? C.inkSoft : C.ink,
                      textDecoration: isChecked ? 'line-through' : 'none',
                    }}>{item.name}</span>
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.inkSoft,
                    }}>{item.amount}</span>
                  </div>
                  <div style={{
                    width: 30, height: 30, borderRadius: 6,
                    border: `2px solid ${isChecked ? C.red : C.line}`,
                    background: isChecked ? C.red : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    animation: animating.has(item.id) ? 'stampIn 0.35s ease-out' : 'none',
                    flexShrink: 0,
                  }}>
                    {isChecked && <span style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>✓</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------
   TRAINING VIEW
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

function ExerciseCard({ exercise, dayId, sets, onSetChange, lastSession }) {
  const last = bestSet(lastSession);
  const current = bestSet(sets);
  const isPR = last && current && (
    current.weight > last.weight ||
    (current.weight === last.weight && current.reps > last.reps)
  );

  return (
    <div style={{
      background: C.panel, borderRadius: 6, marginBottom: 12, overflow: 'hidden',
      boxShadow: '0 1px 2px rgba(0,0,0,0.06)', border: `1px solid ${C.line}`,
    }}>
      <div style={{ padding: '12px 14px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 15, color: C.ink }}>
            {exercise.name}
          </span>
          {isPR && (
            <span style={{
              display: 'flex', alignItems: 'center', gap: 3, color: C.gold,
              fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 10,
              border: `1px solid ${C.gold}`, borderRadius: 4, padding: '2px 6px',
              letterSpacing: '0.04em', flexShrink: 0, marginLeft: 8,
            }}>
              <Award size={11} /> NEUER PR
            </span>
          )}
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: C.inkSoft, marginTop: 2 }}>
          {exercise.note} · Warm-up: {exercise.warmup}
        </div>
        {last && (
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.inkSoft, marginTop: 4 }}>
            Letztes Mal (Top-Satz): {last.weight} kg × {last.reps}
          </div>
        )}
      </div>
      <div>
        {sets.map((s, idx) => {
          const isTop = idx === 0;
          const range = isTop ? exercise.top : exercise.back;
          const rowLabel = isTop ? 'Top-Satz' : `Back-off ${idx}`;
          return (
            <div key={idx} style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '7px 14px',
              borderTop: `1px solid ${C.line}`,
              background: idx % 2 === 1 ? C.rowAlt : C.panel,
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11.5, fontWeight: 500,
                color: C.inkSoft, width: 84, flexShrink: 0,
              }}>{rowLabel} <span style={{ opacity: 0.7 }}>({range})</span></span>
              <input
                type="number" inputMode="decimal" placeholder="kg"
                value={s.weight}
                onChange={(e) => onSetChange(dayId, exercise.id, idx, 'weight', e.target.value)}
                style={{
                  width: 62, fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                  border: `1px solid ${C.line}`, borderRadius: 4, padding: '5px 6px',
                  background: '#fff', color: C.ink,
                }}
              />
              <span style={{ color: C.inkSoft, fontSize: 12 }}>×</span>
              <input
                type="number" inputMode="numeric" placeholder="Wdh"
                value={s.reps}
                onChange={(e) => onSetChange(dayId, exercise.id, idx, 'reps', e.target.value)}
                style={{
                  width: 56, fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                  border: `1px solid ${C.line}`, borderRadius: 4, padding: '5px 6px',
                  background: '#fff', color: C.ink,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TrainingView({ trainingLog, onSaveDay }) {
  const [selectedDay, setSelectedDay] = useState(TRAINING_DAYS[0].id);
  const [setsState, setSetsState] = useState({});
  const today = todayISO();
  const saveTimer = useRef(null);

  const dayData = TRAINING_DAYS.find((d) => d.id === selectedDay);

  useEffect(() => {
    const existing = trainingLog.find((s) => s.date === today && s.dayId === selectedDay);
    const scaffold = {};
    dayData.exercises.forEach((ex) => {
      const savedSets = existing && existing.sets && existing.sets[ex.id];
      scaffold[ex.id] = savedSets
        ? savedSets.map((s) => ({ weight: String(s.weight ?? ''), reps: String(s.reps ?? '') }))
        : Array.from({ length: ex.sets }, () => ({ weight: '', reps: '' }));
    });
    setSetsState(scaffold);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDay]);

  const handleSetChange = (dayId, exerciseId, idx, field, value) => {
    setSetsState((prev) => {
      const next = { ...prev, [exerciseId]: prev[exerciseId].map((s, i) => (i === idx ? { ...s, [field]: value } : s)) };
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        const cleanSets = {};
        Object.entries(next).forEach(([exId, arr]) => {
          cleanSets[exId] = arr.map((s) => ({
            weight: s.weight === '' ? null : parseFloat(s.weight),
            reps: s.reps === '' ? null : parseFloat(s.reps),
          }));
        });
        onSaveDay(today, dayId, cleanSets);
      }, 500);
      return next;
    });
  };

  return (
    <div>
      <div style={{
        display: 'flex', gap: 6, marginBottom: 6, overflowX: 'auto', paddingBottom: 2,
      }}>
        {TRAINING_DAYS.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedDay(d.id)}
            style={{
              flexShrink: 0, fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12.5,
              letterSpacing: '0.03em', textTransform: 'uppercase',
              padding: '8px 12px', borderRadius: 5, border: 'none', cursor: 'pointer',
              background: d.id === selectedDay ? C.red : C.ink,
              color: '#F5F2E9',
            }}
          >
            {d.short} · {d.label}
          </button>
        ))}
      </div>

      <div style={{
        display: 'flex', gap: 4, marginBottom: 14, alignItems: 'center',
        fontFamily: "'Inter', sans-serif", fontSize: 10.5, color: C.inkSoft,
      }}>
        <span style={{ marginRight: 4 }}>Rotation:</span>
        {RHYTHM.map((r, i) => (
          <span key={i} style={{
            width: r === 'REST' ? 18 : 22, height: 18, borderRadius: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'JetBrains Mono', monospace", fontSize: 9.5, fontWeight: 600,
            background: r === selectedDay ? C.red : (r === 'REST' ? 'transparent' : C.line),
            color: r === selectedDay ? '#fff' : C.inkSoft,
            border: r === 'REST' ? `1px dashed ${C.line}` : 'none',
          }}>
            {r === 'REST' ? '·' : TRAINING_DAYS.find((d) => d.id === r).short.slice(-1)}
          </span>
        ))}
      </div>

      <div style={{
        fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.inkSoft,
        background: '#F7F4EC', border: `1px solid ${C.line}`, borderRadius: 5,
        padding: '8px 10px', marginBottom: 14,
      }}>
        Warm-up: 10–15 Min vor dem Training. Rotatoren am Kabel (SA) vor Oberkörper-Tagen.
      </div>

      {dayData.exercises.map((ex) => (
        <ExerciseCard
          key={ex.id}
          exercise={ex}
          dayId={selectedDay}
          sets={setsState[ex.id] || []}
          onSetChange={handleSetChange}
          lastSession={findLastSession(trainingLog, selectedDay, ex.id, today)}
        />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------
   PROGRESS VIEW
------------------------------------------------------------------*/

function ProgressView({ weightLog, onAddWeight, onReset }) {
  const [input, setInput] = useState('');
  const today = todayISO();
  const sorted = [...weightLog].sort((a, b) => (a.date < b.date ? -1 : 1));
  const chartData = sorted.map((w) => ({
    date: w.date.slice(5),
    kg: w.kg,
  }));

  const submit = () => {
    const v = parseFloat(input.replace(',', '.'));
    if (isNaN(v)) return;
    onAddWeight(today, v);
    setInput('');
  };

  return (
    <div>
      <LabelBar>Körpergewicht</LabelBar>
      <div style={{ background: C.panel, padding: 14, borderRadius: '0 0 6px 6px', marginBottom: 18, border: `1px solid ${C.line}`, borderTop: 'none' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <input
            type="number" inputMode="decimal" placeholder="kg heute"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              flex: 1, fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
              border: `1px solid ${C.line}`, borderRadius: 5, padding: '9px 10px', color: C.ink,
            }}
          />
          <button
            onClick={submit}
            style={{
              fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 13,
              letterSpacing: '0.03em', textTransform: 'uppercase',
              background: C.red, color: '#fff', border: 'none', borderRadius: 5, padding: '0 16px', cursor: 'pointer',
            }}
          >Speichern</button>
        </div>

        {chartData.length > 1 ? (
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={C.line} strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fontFamily: 'Inter', fill: C.inkSoft }} />
                <YAxis tick={{ fontSize: 10, fontFamily: 'Inter', fill: C.inkSoft }} domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip
                  contentStyle={{ fontFamily: 'Inter', fontSize: 12, borderRadius: 6, border: `1px solid ${C.line}` }}
                  formatter={(v) => [`${v} kg`, 'Gewicht']}
                />
                <Line type="monotone" dataKey="kg" stroke={C.red} strokeWidth={2} dot={{ r: 3, fill: C.red }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: C.inkSoft, padding: '10px 0' }}>
            Trage mindestens zwei Werte ein, um den Verlauf zu sehen.
          </div>
        )}
      </div>

      <div style={{ textAlign: 'right' }}>
        <button
          onClick={onReset}
          style={{
            fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.inkSoft,
            background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', padding: 4,
          }}
        >Alle Daten zurücksetzen</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   COLIN REPORT VIEW
------------------------------------------------------------------*/

function sessionHasExercise(session, exId) {
  return !!(session.sets && session.sets[exId] && session.sets[exId].some(
    (s) => s.weight !== null && s.weight !== undefined && s.weight !== '' && !isNaN(parseFloat(s.weight))
  ));
}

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

function ColinReportView({ weightLog, trainingLog, mealsLog }) {
  const [days, setDays] = useState(14);
  const [copied, setCopied] = useState(false);
  const today = todayISO();
  const startDate = isoMinusDays(today, days - 1);
  const report = buildColinReport({ weightLog, trainingLog, mealsLog, startDate, endDate: today });

  const handleCopy = async () => {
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
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      <LabelBar>Update für Colin</LabelBar>
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderTop: 'none', borderRadius: '0 0 6px 6px', padding: 14, marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
          {[7, 14, 30].map((n) => (
            <button
              key={n}
              onClick={() => setDays(n)}
              style={{
                flex: 1, fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12.5,
                padding: '8px 0', borderRadius: 5, border: 'none', cursor: 'pointer',
                background: days === n ? C.red : '#EFEBE1', color: days === n ? '#fff' : C.inkSoft,
              }}
            >{n} Tage</button>
          ))}
        </div>

        <pre style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, lineHeight: 1.6,
          background: '#F7F4EC', border: `1px solid ${C.line}`, borderRadius: 5,
          padding: 12, whiteSpace: 'pre-wrap', wordBreak: 'break-word',
          color: C.ink, maxHeight: 320, overflowY: 'auto', margin: 0,
        }}>{report}</pre>

        <button
          onClick={handleCopy}
          style={{
            marginTop: 12, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: '0.03em', textTransform: 'uppercase',
            background: copied ? '#4A5D4E' : C.red, color: '#fff', border: 'none', borderRadius: 6, padding: '12px 0', cursor: 'pointer',
          }}
        >
          {copied ? <><Check size={16} /> Kopiert</> : <><Send size={16} /> Für Colin kopieren</>}
        </button>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.inkSoft, marginTop: 8 }}>
          Text wird in die Zwischenablage kopiert — danach in WhatsApp oder Mail an Colin einfügen.
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   APP
------------------------------------------------------------------*/

export default function App() {
  const [tab, setTab] = useState('meals');
  const [loading, setLoading] = useState(true);
  const [mealsLog, setMealsLog] = useState({});
  const [weightLog, setWeightLog] = useState([]);
  const [trainingLog, setTrainingLog] = useState([]);
  const [animating, setAnimating] = useState(new Set());
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | saving | saved | error
  const [loadError, setLoadError] = useState(false);
  const today = todayISO();

  useEffect(() => {
    (async () => {
      let hadError = false;
      try {
        const m = await window.storage.get('meals-log', false);
        setMealsLog(m ? JSON.parse(m.value) : {});
      } catch (e) { setMealsLog({}); }
      try {
        const w = await window.storage.get('weight-log', false);
        setWeightLog(w ? JSON.parse(w.value) : []);
      } catch (e) { setWeightLog([]); }
      try {
        const t = await window.storage.get('training-log', false);
        setTrainingLog(t ? JSON.parse(t.value) : []);
      } catch (e) { setTrainingLog([]); }
      setLoadError(hadError);
      setLoading(false);
    })();
  }, []);

  // Generic write-then-verify helper: saves a key, then immediately reads it
  // back to confirm the write actually landed. Surfaces failures instead of
  // swallowing them, and retries once before giving up.
  const persist = async (key, value) => {
    setSyncStatus('saving');
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await window.storage.set(key, JSON.stringify(value), false);
        const check = await window.storage.get(key, false);
        if (check && check.value === JSON.stringify(value)) {
          setSyncStatus('saved');
          setTimeout(() => setSyncStatus('idle'), 1500);
          return true;
        }
      } catch (e) { /* try again */ }
    }
    setSyncStatus('error');
    return false;
  };

  const toggleMealItem = async (itemId) => {
    const dayChecked = { ...(mealsLog[today] || {}) };
    dayChecked[itemId] = !dayChecked[itemId];
    const next = { ...mealsLog, [today]: dayChecked };
    setMealsLog(next);
    if (dayChecked[itemId]) {
      setAnimating((prev) => new Set(prev).add(itemId));
      setTimeout(() => setAnimating((prev) => { const s = new Set(prev); s.delete(itemId); return s; }), 400);
    }
    await persist('meals-log', next);
  };

  const saveTrainingDay = async (date, dayId, sets) => {
    const idx = trainingLog.findIndex((s) => s.date === date && s.dayId === dayId);
    let next;
    if (idx >= 0) {
      next = trainingLog.map((s, i) => (i === idx ? { date, dayId, sets } : s));
    } else {
      next = [...trainingLog, { date, dayId, sets }];
    }
    setTrainingLog(next);
    await persist('training-log', next);
  };

  const addWeight = async (date, kg) => {
    const idx = weightLog.findIndex((w) => w.date === date);
    let next;
    if (idx >= 0) next = weightLog.map((w, i) => (i === idx ? { date, kg } : w));
    else next = [...weightLog, { date, kg }];
    setWeightLog(next);
    await persist('weight-log', next);
  };

  const resetAll = async () => {
    if (!window.confirm('Wirklich alle gespeicherten Daten löschen?')) return;
    setMealsLog({}); setWeightLog([]); setTrainingLog([]);
    await persist('meals-log', {});
    await persist('weight-log', []);
    await persist('training-log', []);
  };

  const TABS = [
    { id: 'meals', label: 'Ernährung', icon: UtensilsCrossed },
    { id: 'training', label: 'Training', icon: Dumbbell },
    { id: 'progress', label: 'Fortschritt', icon: TrendingUp },
    { id: 'colin', label: 'Für Colin', icon: Send },
  ];

  if (loading) {
    return (
      <div style={{ background: C.bg, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <style>{FONTS}</style>
        <span style={{ fontFamily: "'Oswald', sans-serif", color: C.ink, letterSpacing: '0.05em' }}>LÄDT …</span>
      </div>
    );
  }

  return (
    <div style={{ background: C.bg, minHeight: '100vh', paddingBottom: 40 }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        input:focus { outline: 2px solid ${C.red}; outline-offset: 1px; }
        button:focus-visible { outline: 2px solid ${C.red}; outline-offset: 2px; }
        @keyframes stampIn {
          0% { transform: scale(1.6) rotate(-14deg); opacity: 0; }
          60% { transform: scale(0.95) rotate(-4deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{ background: C.ink, color: '#F5F2E9', padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
          <div style={{ width: 4, height: 18, background: C.red }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, letterSpacing: '0.08em', color: '#B8B4A8' }}>
            PERFORMANCE COACH · ELIAS WAHL
          </span>
        </div>
        <div style={{
          fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 26,
          letterSpacing: '0.02em', textTransform: 'uppercase', marginBottom: 4,
        }}>
          {TABS.find((t) => t.id === tab).label}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 14,
        }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: '#B8B4A8' }}>
            Body Recomp · {displayDate(today)}
          </span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5,
            color: syncStatus === 'error' ? '#E86A5C' : syncStatus === 'saved' ? '#7CAE7A' : '#8C887C',
          }}>
            {syncStatus === 'saving' && 'speichert …'}
            {syncStatus === 'saved' && 'gespeichert ✓'}
            {syncStatus === 'error' && 'FEHLER — nicht gespeichert'}
          </span>
        </div>
        {loadError && (
          <div style={{
            fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: '#E86A5C',
            background: 'rgba(232,106,92,0.12)', border: '1px solid #E86A5C',
            borderRadius: 5, padding: '6px 10px', marginBottom: 12,
          }}>
            Gespeicherte Daten konnten nicht geladen werden.
          </div>
        )}

        <div style={{ display: 'flex', gap: 2, overflowX: 'auto' }}>
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                flex: '1 0 auto', minWidth: 74, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                padding: '9px 2px', border: 'none', cursor: 'pointer',
                borderBottom: `2px solid ${tab === id ? C.red : 'transparent'}`,
                background: 'transparent', color: tab === id ? '#fff' : '#8C887C',
                fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 11,
              }}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 14px 0', maxWidth: 520, margin: '0 auto' }}>
        {tab === 'meals' && (
          <MealsView checked={mealsLog[today] || {}} onToggle={toggleMealItem} animating={animating} />
        )}
        {tab === 'training' && (
          <TrainingView trainingLog={trainingLog} onSaveDay={saveTrainingDay} />
        )}
        {tab === 'progress' && (
          <ProgressView weightLog={weightLog} onAddWeight={addWeight} onReset={resetAll} />
        )}
        {tab === 'colin' && (
          <ColinReportView weightLog={weightLog} trainingLog={trainingLog} mealsLog={mealsLog} />
        )}
      </div>
    </div>
  );
}
