import React, { useState } from 'react';
import { useFitness } from '../../context/FitnessContext';
import { Card, SectionTitle, Button, Select, Input, Badge, Alert } from '../ui';
import { workoutIcon, workoutColor, getDayLabel, formatDuration } from '../../utils/helpers';
import './workout.css';

const WORKOUT_TYPES = ['Running','Cycling','Strength Training','HIIT','Yoga','Swimming','Walking','Pilates','Boxing','CrossFit','Rowing','Jump Rope','Other'];
const INTENSITIES   = ['Low','Moderate','High','Max'];

const PLANS = [
  { name:'Foundation Strength', level:'Beginner', color:'#00E6A8', days:'3 days/week', duration:'45–60 min', desc:'8-week program building core strength and fundamental movement patterns for beginners.' },
  { name:'5K to 10K Runner',    level:'Intermediate', color:'#00D4FF', days:'4 days/week', duration:'30–75 min', desc:'12-week progressive running plan with speed work, tempo runs, and endurance sessions.' },
  { name:'HIIT Power Burn',     level:'Advanced', color:'#FF6B6B', days:'5 days/week', duration:'30–45 min', desc:'Intense 6-week HIIT protocol maximising calorie burn, VO₂ max, and metabolic rate.' },
  { name:'30-Day Yoga Flow',    level:'All Levels', color:'#00E6A8', days:'7 days/week', duration:'20–30 min', desc:'Daily yoga improving flexibility, balance, and mindfulness. Perfect complement to cardio.' },
  { name:'Hybrid Athlete',      level:'Intermediate', color:'#00D4FF', days:'5 days/week', duration:'60–75 min', desc:'10-week program blending strength and cardio for well-rounded athletic performance.' },
  { name:'Marathon Prep',       level:'Elite', color:'#FF6B6B', days:'6 days/week', duration:'45–180 min', desc:'16-week marathon training with periodisation, long runs, and race strategy tapering.' },
];

const SUGGESTIONS = [
  { type:'Yoga', duration:'30', intensity:'Low', icon:'🧘', note:'You trained hard yesterday — recovery day recommended' },
  { type:'Strength Training', duration:'45', intensity:'Moderate', icon:'💪', note:'Push/pull day — balanced muscle groups' },
  { type:'Cycling', duration:'60', intensity:'High', icon:'🚴', note:'Zone 2 cardio — build aerobic base efficiently' },
  { type:'HIIT', duration:'30', intensity:'Max', icon:'🔥', note:'Short & intense — maximize fat burn in 30 min' },
];

export default function Workout() {
  const { workouts, createWorkout, loading } = useFitness();
  const [activeTab, setActiveTab] = useState('log');

  // Log form state
  const [form, setForm]         = useState({ type:'Running', duration:'', intensity:'Moderate', notes:'' });
  const [saving, setSaving]     = useState(false);
  const [saved, setSaved]       = useState(false);
  const [logError, setLogError] = useState('');

  // Plans state
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleLog = async (e) => {
    e.preventDefault();
    if (!form.duration || form.duration < 1) return setLogError('Please enter duration');
    setLogError('');
    setSaving(true);
    try {
      await createWorkout({ ...form, duration: Number(form.duration) });
      setSaved(true);
      setForm({ type: 'Running', duration: '', intensity: 'Moderate', notes: '' });
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setLogError(err.response?.data?.message || 'Failed to save workout');
    } finally {
      setSaving(false);
    }
  };

  const applySuggestion = (s) => {
    setForm({ type: s.type, duration: s.duration, intensity: s.intensity, notes: '' });
    setActiveTab('log');
  };

  return (
    <div>
      <div className="topbar">
        <div>
          <h1 className="page-title">Workouts</h1>
          <p className="page-subtitle">Log sessions and follow structured plans</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabbar mb-20">
        {['log','plans','history'].map(t => (
          <div key={t} className={`tab ${activeTab === t ? 'tab--active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}{t === 'history' ? ` (${workouts.length})` : ''}
          </div>
        ))}
      </div>

      {/* ── Log Tab ── */}
      {activeTab === 'log' && (
        <div className="grid-2">
          <Card>
            <SectionTitle>Log a Workout</SectionTitle>
            <form onSubmit={handleLog}>
              <Select label="Workout Type" id="type" value={form.type} onChange={handleChange} options={WORKOUT_TYPES} />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                <Input label="Duration (min)" id="duration" type="number" placeholder="e.g. 45"
                       value={form.duration} onChange={handleChange} min="1" max="300" />
                <Select label="Intensity" id="intensity" value={form.intensity} onChange={handleChange} options={INTENSITIES} />
              </div>
              <Input label="Notes (optional)" id="notes" placeholder="How did it feel?"
                     value={form.notes} onChange={handleChange} />
              <Button type="submit" full disabled={saving}>
                {saving ? 'Saving…' : '+ Save Workout'}
              </Button>
              {logError && <Alert type="error" message={logError} show />}
              {saved    && <Alert type="success" message="✓ Workout logged! Keep crushing it 💪" show />}
            </form>
          </Card>

          <Card>
            <SectionTitle>Smart Suggestions</SectionTitle>
            <p className="text-muted" style={{ fontSize:13, marginBottom:16 }}>Based on your recent activity patterns</p>
            {SUGGESTIONS.map(s => (
              <div className="workout-item" key={s.type} onClick={() => applySuggestion(s)}>
                <div className="workout-icon-wrap">{s.icon}</div>
                <div className="flex-1">
                  <div className="workout-name">{s.type}</div>
                  <div className="workout-meta">{s.note}</div>
                </div>
                <Badge color={workoutColor(s.type)}>{s.duration}m</Badge>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* ── Plans Tab ── */}
      {activeTab === 'plans' && (
        <>
          <div className="plans-grid">
            {PLANS.map(p => (
              <div key={p.name}
                   className={`plan-card ${selectedPlan === p.name ? 'plan-card--selected' : ''}`}
                   onClick={() => setSelectedPlan(p.name)}>
                <div className="plan-level" style={{ color: p.color }}>● {p.level}</div>
                <div className="plan-name">{p.name}</div>
                <div className="plan-desc">{p.desc}</div>
                <div className="plan-meta">{p.days} · {p.duration}</div>
              </div>
            ))}
          </div>
          {selectedPlan && (
            <Card style={{ marginTop: 0, textAlign:'center' }}>
              <div style={{ fontSize:28, marginBottom:10 }}>🎯</div>
              <div style={{ fontFamily:'var(--font-head)', fontSize:18, fontWeight:700, marginBottom:6 }}>{selectedPlan}</div>
              <p className="text-muted" style={{ fontSize:13 }}>Plan activated! Your first session starts tomorrow. Stay consistent — you've got this.</p>
            </Card>
          )}
        </>
      )}

      {/* ── History Tab ── */}
      {activeTab === 'history' && (
        <Card>
          <SectionTitle>Session History</SectionTitle>
          {loading.workouts ? (
            [1,2,3,4].map(i => <div key={i} className="skeleton mb-8" style={{ height:64, borderRadius:12 }} />)
          ) : workouts.length > 0 ? (
            workouts.map(w => (
              <div className="workout-item" key={w._id}>
                <div className="workout-icon-wrap">{workoutIcon(w.type)}</div>
                <div className="flex-1">
                  <div className="workout-name">{w.type}</div>
                  <div className="workout-meta">{formatDuration(w.duration)} · {w.intensity} · {getDayLabel(w.date)}</div>
                </div>
                <Badge color={workoutColor(w.type)}>{w.caloriesBurned} kcal</Badge>
              </div>
            ))
          ) : (
            /* Demo data */
            [
              { type:'Running',          duration:28, intensity:'High',     cal:376, day:'Today'     },
              { type:'Strength Training',duration:45, intensity:'Moderate', cal:312, day:'Yesterday' },
              { type:'Yoga',             duration:30, intensity:'Low',      cal:145, day:'Tue'       },
              { type:'Cycling',          duration:55, intensity:'High',     cal:480, day:'Mon'       },
            ].map((w,i) => (
              <div className="workout-item" key={i}>
                <div className="workout-icon-wrap">{workoutIcon(w.type)}</div>
                <div className="flex-1">
                  <div className="workout-name">{w.type}</div>
                  <div className="workout-meta">{w.duration} min · {w.intensity} · {w.day}</div>
                </div>
                <Badge color={workoutColor(w.type)}>{w.cal} kcal</Badge>
              </div>
            ))
          )}
        </Card>
      )}
    </div>
  );
}
