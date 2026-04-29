import React, { useState, useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useAuth } from '../../context/AuthContext';
import { Card, SectionTitle, Button, Input, Select, Toggle, Alert } from '../ui';
import { calcBMI, bmiCategory, chartDefaults } from '../../utils/helpers';
import api from '../../utils/api';
import './profile.css';

Chart.register(...registerables);

const FITNESS_LEVELS = [
  {value:'beginner',label:'Beginner'},{value:'intermediate',label:'Intermediate'},
  {value:'advanced',label:'Advanced'},{value:'elite',label:'Elite'},
];

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name||'', weight: user?.weight||'',
    height: user?.height||'', fitnessLevel: user?.fitnessLevel||'intermediate',
  });
  const [prefs, setPrefs] = useState({
    darkMode: user?.preferences?.darkMode??true,
    notifications: user?.preferences?.notifications??true,
    smartSuggestions: user?.preferences?.smartSuggestions??true,
    weeklyReports: user?.preferences?.weeklyReports??false,
  });
  const [saving,setSaving]=useState(false);
  const [saved,setSaved]=useState(false);
  const [saveErr,setSaveErr]=useState('');
  const histRef=useRef(null); const histInst=useRef(null);

  useEffect(()=>{
    if(histRef.current){
      if(histInst.current) histInst.current.destroy();
      const ctx=histRef.current.getContext('2d');
      histInst.current=new Chart(ctx,{type:'bar',data:{labels:['Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'],datasets:[{label:'Workouts',data:[12,15,18,14,10,16,20,22,19],backgroundColor:'rgba(0,212,255,0.48)',borderRadius:5,borderSkipped:false}]},options:chartDefaults});
    }
    return ()=>histInst.current?.destroy();
  },[]);

  const handleChange=(e)=>setForm({...form,[e.target.id]:e.target.value});
  const togglePref=(key)=>setPrefs(p=>({...p,[key]:!p[key]}));

  const handleSave=async(e)=>{
    e.preventDefault(); setSaveErr(''); setSaving(true);
    try{
      const {data}=await api.put('/users/profile',{name:form.name,weight:Number(form.weight),height:Number(form.height),fitnessLevel:form.fitnessLevel,preferences:prefs});
      updateUser(data.data); setSaved(true); setTimeout(()=>setSaved(false),2500);
    }catch(err){setSaveErr(err.response?.data?.message||'Failed to save');}
    finally{setSaving(false);}
  };

  const bmi=calcBMI(form.weight,form.height);
  const bmiInfo=bmi?bmiCategory(Number(bmi)):null;
  const initials=form.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)||'PF';

  return (
    <div>
      <div className="topbar"><div><h1 className="page-title">Profile</h1><p className="page-subtitle">Your personal fitness identity</p></div></div>
      <div className="grid-2 mb-20">
        <Card className="text-center">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-name">{form.name||'Your Name'}</div>
          <div className="profile-sub">Member since {new Date(user?.createdAt||Date.now()).toLocaleDateString('en-US',{month:'long',year:'numeric'})} · <span className="text-aqua">Pro</span></div>
          <div className="profile-stats-row">
            <div className="profile-stat"><div className="profile-stat-val grad-text">{form.weight||'–'}</div><div className="profile-stat-label">kg</div></div>
            <div className="profile-stat"><div className="profile-stat-val grad-text">{form.height||'–'}</div><div className="profile-stat-label">cm</div></div>
            <div className="profile-stat"><div className="profile-stat-val grad-text">{bmi||'–'}</div><div className="profile-stat-label">BMI</div></div>
          </div>
          {bmiInfo&&<div className="bmi-tag" style={{color:bmiInfo.color}}>{bmiInfo.label}</div>}
          <div className="profile-totals">
            <div><div className="profile-total-val text-aqua">127</div><div className="profile-total-label">Workouts</div></div>
            <div><div className="profile-total-val text-green">89h</div><div className="profile-total-label">Trained</div></div>
            <div><div className="profile-total-val text-red">342k</div><div className="profile-total-label">kcal</div></div>
          </div>
        </Card>
        <Card>
          <SectionTitle>Edit Profile</SectionTitle>
          <form onSubmit={handleSave}>
            <Input label="Full Name" id="name" placeholder="Your name" value={form.name} onChange={handleChange}/>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <Input label="Weight (kg)" id="weight" type="number" placeholder="70" value={form.weight} onChange={handleChange} min="30" max="250"/>
              <Input label="Height (cm)" id="height" type="number" placeholder="175" value={form.height} onChange={handleChange} min="100" max="250"/>
            </div>
            <Select label="Fitness Level" id="fitnessLevel" value={form.fitnessLevel} onChange={handleChange} options={FITNESS_LEVELS}/>
            <Button type="submit" full disabled={saving}>{saving?'Saving…':'Save Changes'}</Button>
            {saveErr&&<Alert type="error" message={saveErr} show/>}
            {saved&&<Alert type="success" message="✓ Profile updated!" show/>}
          </form>
        </Card>
      </div>
      <div className="grid-2">
        <Card>
          <SectionTitle>Workout History — 9 Months</SectionTitle>
          <div style={{position:'relative',height:180}}><canvas ref={histRef} style={{width:'100%',height:'100%'}}/></div>
        </Card>
        <Card>
          <SectionTitle>App Preferences</SectionTitle>
          {[{key:'darkMode',title:'Dark Mode',desc:'Premium aqua dark theme'},{key:'notifications',title:'Push Notifications',desc:'Workout reminders & goal alerts'},{key:'smartSuggestions',title:'Smart Suggestions',desc:'AI-powered recommendations'},{key:'weeklyReports',title:'Weekly Reports',desc:'Email summary every Sunday'}].map(p=>(
            <div className="pref-row" key={p.key}>
              <div><div className="pref-title">{p.title}</div><div className="pref-desc">{p.desc}</div></div>
              <Toggle checked={prefs[p.key]} onChange={()=>togglePref(p.key)}/>
            </div>
          ))}
          <div style={{marginTop:24}}><Button variant="danger" full onClick={logout}>Sign Out</Button></div>
        </Card>
      </div>
    </div>
  );
}
