import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Chart, registerables } from 'chart.js';
import { useAuth } from '../../context/AuthContext';
import { useFitness } from '../../context/FitnessContext';
import { Card, StatCard, SectionTitle, Badge, Skeleton } from '../ui';
import { formatNumber, workoutIcon, workoutColor, getDayLabel, chartDefaults, makeChartGradient, last7Days } from '../../utils/helpers';
import './dashboard.css';

Chart.register(...registerables);

export default function Dashboard() {
  const { user } = useAuth();
  const { workouts, activityLog, weeklySummary, loading } = useFitness();
  const navigate = useNavigate();

  const weeklyChartRef = useRef(null);
  const hrChartRef     = useRef(null);
  const weeklyInstance = useRef(null);
  const hrInstance     = useRef(null);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning ☀️';
    if (h < 17) return 'Good afternoon 🌤';
    return 'Good evening 🌙';
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'PF';

  // Build weekly steps data (mock fallback)
  const stepData = [7200, 9800, 6500, 8642, 11200, 5400, 8100];

  useEffect(() => {
    if (weeklyChartRef.current) {
      if (weeklyInstance.current) weeklyInstance.current.destroy();
      const ctx = weeklyChartRef.current.getContext('2d');
      const grad = makeChartGradient(ctx, 'rgba(0,212,255,0.32)', 'rgba(0,212,255,0)');
      weeklyInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: last7Days(),
          datasets: [
            {
              label: 'Steps',
              data: stepData,
              borderColor: '#00D4FF',
              backgroundColor: grad,
              tension: 0.42,
              pointBackgroundColor: '#00D4FF',
              pointRadius: 4, pointHoverRadius: 6,
              fill: true, borderWidth: 2,
            },
            {
              label: 'Goal',
              data: Array(7).fill(10000),
              borderColor: 'rgba(0,230,168,0.35)',
              borderDash: [5,5], tension: 0,
              pointRadius: 0, fill: false, borderWidth: 1.5,
            },
          ],
        },
        options: chartDefaults,
      });
    }

    if (hrChartRef.current) {
      if (hrInstance.current) hrInstance.current.destroy();
      const ctx = hrChartRef.current.getContext('2d');
      const grad = makeChartGradient(ctx, 'rgba(255,107,107,0.32)', 'rgba(255,107,107,0)', 110);
      hrInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [1,2,3,4,5,6,7,8,9,10],
          datasets: [{ data: [68,72,74,80,76,73,74,70,74,72], borderColor: '#FF6B6B', backgroundColor: grad, tension: 0.5, pointRadius: 0, fill: true, borderWidth: 2 }],
        },
        options: { ...chartDefaults, scales: { x: { display: false }, y: { display: false } } },
      });
    }

    return () => {
      weeklyInstance.current?.destroy();
      hrInstance.current?.destroy();
    };
  }, []);

  const today = activityLog;
  const recentWorkouts = workouts.slice(0, 3);

  return (
    <div>
      {/* Top bar */}
      <div className="topbar">
        <div>
          <div className="topbar-greeting">{greeting()}</div>
          <h1 className="page-title">Dashboard</h1>
        </div>
        <div className="topbar-right">
          <span className="topbar-date">{new Date().toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' })}</span>
          <button className="avatar-btn" onClick={() => navigate('/profile')}>{initials}</button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4 mb-20">
        {loading.activity ? (
          [1,2,3,4].map(i => <Skeleton key={i} height={110} borderRadius={16} />)
        ) : (
          <>
            <StatCard label="Steps Today"     value={formatNumber(today?.steps || 8642)}
                      color="grad" change="↑ 12% vs yesterday" changeType="up"
                      icon="⚡" />
            <StatCard label="Calories Burned" value={formatNumber(today?.caloriesBurned || 2384)}
                      unit="kcal" color="green" change="↑ 8% vs target" changeType="up"
                      icon="🔥" />
            <StatCard label="Heart Rate"      value={today?.heartRate?.avg || 74}
                      unit="bpm" color="red" change="Resting — Optimal" changeType="neutral"
                      icon="❤️" />
            <StatCard label="Active Minutes"  value={today?.activeMinutes || 47}
                      unit="min" color="aqua" change="Goal: 60 min" changeType="neutral"
                      icon="⏱" />
          </>
        )}
      </div>

      {/* Charts row */}
      <div className="grid-2-1 mb-20">
        <Card>
          <SectionTitle action="View all →" onAction={() => navigate('/metrics')}>
            Weekly Activity
          </SectionTitle>
          <div className="chart-wrap">
            <canvas ref={weeklyChartRef} />
          </div>
        </Card>

        <Card>
          <SectionTitle>Activity Rings</SectionTitle>
          <div className="rings-center">
            <svg width="170" height="170" viewBox="0 0 170 170">
              <circle cx="85" cy="85" r="72" fill="none" stroke="rgba(255,107,107,0.14)" strokeWidth="12"/>
              <circle cx="85" cy="85" r="72" fill="none" stroke="#FF6B6B" strokeWidth="12" strokeLinecap="round" strokeDasharray="452" strokeDashoffset="110" transform="rotate(-90 85 85)"/>
              <circle cx="85" cy="85" r="56" fill="none" stroke="rgba(0,230,168,0.14)" strokeWidth="12"/>
              <circle cx="85" cy="85" r="56" fill="none" stroke="#00E6A8" strokeWidth="12" strokeLinecap="round" strokeDasharray="352" strokeDashoffset="140" transform="rotate(-90 85 85)"/>
              <circle cx="85" cy="85" r="40" fill="none" stroke="rgba(0,212,255,0.14)" strokeWidth="12"/>
              <circle cx="85" cy="85" r="40" fill="none" stroke="#00D4FF" strokeWidth="12" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="50" transform="rotate(-90 85 85)"/>
              <text x="85" y="79" textAnchor="middle" fontFamily="Syne,sans-serif" fontSize="20" fontWeight="700" fill="white">78%</text>
              <text x="85" y="97" textAnchor="middle" fontFamily="DM Sans,sans-serif" fontSize="10" fill="rgba(255,255,255,0.45)">daily goal</text>
            </svg>
          </div>
          <div className="ring-legend">
            {[['#FF6B6B','Move','432 / 600 kcal'],['#00E6A8','Exercise','47 / 60 min'],['#00D4FF','Stand','9 / 12 hrs']].map(([c,l,v]) => (
              <div key={l} className="ring-row">
                <div className="ring-dot" style={{ background: c }} />
                <span className="text-muted flex-1">{l}</span>
                <span style={{ fontSize: 12 }}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Workouts + HR */}
      <div className="grid-2">
        <Card>
          <SectionTitle action="Log workout →" onAction={() => navigate('/workout')}>
            Recent Workouts
          </SectionTitle>
          {loading.workouts ? (
            [1,2,3].map(i => <Skeleton key={i} height={64} borderRadius={12} className="mb-8" />)
          ) : recentWorkouts.length > 0 ? (
            recentWorkouts.map(w => (
              <div className="workout-item" key={w._id}>
                <div className="workout-icon-wrap">{workoutIcon(w.type)}</div>
                <div className="flex-1">
                  <div className="workout-name">{w.type}</div>
                  <div className="workout-meta">{w.duration} min · {w.intensity} · {getDayLabel(w.date)}</div>
                </div>
                <Badge color={workoutColor(w.type)}>{w.caloriesBurned} kcal</Badge>
              </div>
            ))
          ) : (
            /* Demo workouts when no real data */
            [{ type:'Running', duration:28, intensity:'High', cal:376, day:'Today' },
             { type:'Strength Training', duration:45, intensity:'Moderate', cal:312, day:'Yesterday' },
             { type:'Yoga', duration:30, intensity:'Low', cal:145, day:'Tue' }].map(w => (
              <div className="workout-item" key={w.type}>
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

        <Card>
          <SectionTitle>
            Heart Rate
            <Badge color="red">LIVE</Badge>
          </SectionTitle>
          <div className="hr-display">74</div>
          <div className="hr-label">bpm — Resting</div>
          <HRPulseBars />
          <div className="chart-wrap chart-wrap--sm mt-8">
            <canvas ref={hrChartRef} />
          </div>
        </Card>
      </div>
    </div>
  );
}

/* Animated HR pulse bars */
function HRPulseBars() {
  const wrapRef = useRef(null);
  const pattern = [4,5,7,5,22,42,30,18,10,6,4,6,5,4,6,7,5,22,44,32,20,12,6,4,5,6,4,22,40,26];

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const bars = wrap.querySelectorAll('.hr-bar');
    let t = 0;
    const interval = setInterval(() => {
      bars.forEach((b, i) => {
        const h = pattern[(i + t) % pattern.length];
        b.style.height = h + 'px';
        b.style.opacity = (0.35 + h / 60).toFixed(2);
      });
      t = (t + 1) % pattern.length;
    }, 115);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hr-pulse-wrap" ref={wrapRef}>
      {pattern.map((h, i) => (
        <div key={i} className="hr-bar" style={{ height: h, opacity: 0.35 + h/60 }} />
      ))}
    </div>
  );
}
