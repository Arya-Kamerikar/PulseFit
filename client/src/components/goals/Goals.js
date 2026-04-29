import React, { useState } from 'react';
import { useFitness } from '../../context/FitnessContext';
import { Card, SectionTitle, Button, Select, Input, ProgressBar, Alert, Skeleton } from '../ui';
import './goals.css';

const GOAL_TYPES = ['Daily Steps','Weekly Workouts','Calories Burned','Active Minutes','Distance (km)','Sleep Hours','Weight Loss'];
const UNIT_MAP   = { 'Daily Steps':'steps','Weekly Workouts':'sessions','Calories Burned':'kcal','Active Minutes':'min','Distance (km)':'km','Sleep Hours':'hrs','Weight Loss':'kg' };

const ACHIEVEMENTS = [
  { icon:'🏅', name:'First Workout',    earned:true  },{ icon:'🔥', name:'7-Day Streak',     earned:true  },
  { icon:'🚀', name:'100 Workouts',     earned:true  },{ icon:'⚡', name:'Speed Demon',      earned:false },
  { icon:'🏆', name:'Monthly Goal',     earned:true  },{ icon:'💎', name:'Elite Level',      earned:false },
  { icon:'🌙', name:'Night Owl',        earned:false },{ icon:'🎯', name:'Perfect Week',     earned:true  },
  { icon:'💧', name:'Hydration Hero',   earned:false },{ icon:'🌅', name:'Early Bird',       earned:true  },
  { icon:'🦁', name:'Beast Mode',       earned:false },{ icon:'🧬', name:'Consistency King', earned:true  },
];

const DEMO_GOALS = [
  { _id:'d1', type:'Daily Steps',     target:10000, current:8642, unit:'steps'    },
  { _id:'d2', type:'Weekly Workouts', target:5,     current:4,    unit:'sessions' },
  { _id:'d3', type:'Calories Burned', target:2500,  current:2384, unit:'kcal'     },
  { _id:'d4', type:'Active Minutes',  target:60,    current:47,   unit:'min'      },
];

export default function Goals() {
  const { goals, createGoal, deleteGoal, loading } = useFitness();
  const [form, setForm]     = useState({ type:'Daily Steps', target:'' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);
  const [err, setErr]       = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.target || Number(form.target) <= 0) return setErr('Please enter a valid target');
    setErr(''); setSaving(true);
    try {
      await createGoal({ type:form.type, target:Number(form.target), unit:UNIT_MAP[form.type]||'', current:0 });
      setForm({ type:'Daily Steps', target:'' });
      setSaved(true); setTimeout(()=>setSaved(false),2500);
    } catch(e) { setErr(e.response?.data?.message||'Failed to add goal'); }
    finally { setSaving(false); }
  };

  const displayGoals = goals.length > 0 ? goals : DEMO_GOALS;

  return (
    <div>
      <div className="topbar">
        <div>
          <h1 className="page-title">Goals &amp; Progress</h1>
          <p className="page-subtitle">Track what matters most to you</p>
        </div>
      </div>

      <div className="grid-2-1 mb-20">
        <Card>
          <SectionTitle>Active Goals</SectionTitle>
          {loading.goals ? [1,2,3].map(i=><Skeleton key={i} height={70} borderRadius={10} className="mb-12"/>)
          : displayGoals.map(g => {
            const pct = Math.min(100, Math.round(g.current/g.target*100));
            return (
              <div className="goal-item" key={g._id}>
                <div className="goal-header">
                  <span className="goal-name">{g.type}</span>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <span className="goal-pct" style={{color:pct>=100?'var(--green)':pct>=70?'var(--aqua)':'var(--yellow)'}}>{pct}%</span>
                    {!g._id.startsWith('d') && <button className="goal-delete" onClick={()=>deleteGoal(g._id)}>×</button>}
                  </div>
                </div>
                <ProgressBar value={g.current} max={g.target} color={pct>=100?'green':pct>=70?'gradient':'aqua'}/>
                <div className="goal-detail">{g.current.toLocaleString()} / {g.target.toLocaleString()} {g.unit}{pct>=100&&<span className="goal-complete-tag"> ✓ Complete!</span>}</div>
              </div>
            );
          })}
        </Card>

        <Card>
          <SectionTitle>Set a New Goal</SectionTitle>
          <form onSubmit={handleAdd}>
            <Select label="Goal Type" id="type" value={form.type} onChange={handleChange} options={GOAL_TYPES}/>
            <Input label={`Target (${UNIT_MAP[form.type]||'value'})`} id="target" type="number" placeholder="e.g. 10000" value={form.target} onChange={handleChange} min="1"/>
            <Button type="submit" full disabled={saving}>{saving?'Adding…':'+ Add Goal'}</Button>
            {err   && <Alert type="error"   message={err}                      show/>}
            {saved && <Alert type="success" message="✓ Goal added successfully!" show/>}
          </form>
        </Card>
      </div>

      <Card>
        <SectionTitle>Achievements</SectionTitle>
        <div className="achieve-grid">
          {ACHIEVEMENTS.map((a,i)=>(
            <div key={i} className={`achieve-item${a.earned?' achieve-item--earned':''}`}>
              <div className="achieve-icon">{a.icon}</div>
              <div className="achieve-name">{a.name}</div>
              {!a.earned && <div className="achieve-locked">Locked</div>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
