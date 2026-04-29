import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Card, StatCard, SectionTitle } from '../ui';
import { chartDefaults, makeChartGradient, last7Days } from '../../utils/helpers';
import './metrics.css';

Chart.register(...registerables);

const SLEEP_DATA = [
  { day: 'M', pct: 75, color: 'rgba(0,212,255,0.65)' },
  { day: 'T', pct: 85, color: 'rgba(0,212,255,0.65)' },
  { day: 'W', pct: 58, color: 'rgba(0,212,255,0.45)' },
  { day: 'T', pct: 92, color: 'rgba(0,230,168,0.70)' },
  { day: 'F', pct: 78, color: 'rgba(0,212,255,0.65)' },
  { day: 'S', pct: 96, color: 'rgba(0,230,168,0.75)' },
  { day: 'S', pct: 88, color: 'rgba(0,230,168,0.70)' },
];

const STEP_DATA = [
  { day: 'Mon', val: 7200  },
  { day: 'Tue', val: 9800  },
  { day: 'Wed', val: 6500  },
  { day: 'Thu', val: 8642  },
  { day: 'Fri', val: 11200 },
  { day: 'Sat', val: 5400  },
  { day: 'Sun', val: 8100  },
];

export default function Metrics() {
  const hrRef   = useRef(null);
  const calRef  = useRef(null);
  const hrInst  = useRef(null);
  const calInst = useRef(null);

  useEffect(() => {
    // Heart rate 7-day chart
    if (hrRef.current) {
      if (hrInst.current) hrInst.current.destroy();
      const ctx = hrRef.current.getContext('2d');
      const g   = makeChartGradient(ctx, 'rgba(255,107,107,0.3)', 'rgba(255,107,107,0)');
      hrInst.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: last7Days(),
          datasets: [
            {
              label: 'Avg HR',
              data: [68, 72, 70, 74, 78, 66, 72],
              borderColor: '#FF6B6B',
              backgroundColor: g,
              tension: 0.42,
              pointBackgroundColor: '#FF6B6B',
              pointRadius: 4,
              fill: true,
              borderWidth: 2,
            },
            {
              label: 'Resting',
              data: [62, 64, 63, 65, 64, 62, 63],
              borderColor: 'rgba(0,212,255,0.5)',
              borderDash: [5, 5],
              tension: 0.4,
              pointRadius: 0,
              fill: false,
              borderWidth: 1.5,
            },
          ],
        },
        options: {
          ...chartDefaults,
          plugins: {
            ...chartDefaults.plugins,
            legend: {
              display: true,
              labels: { color: 'rgba(255,255,255,0.45)', font: { size: 11 }, boxWidth: 24 },
            },
          },
        },
      });
    }

    // Calories 30-day bar chart
    if (calRef.current) {
      if (calInst.current) calInst.current.destroy();
      const ctx     = calRef.current.getContext('2d');
      const calData = Array.from({ length: 30 }, (_, i) =>
        1800 + Math.round(Math.sin(i / 2.8) * 280 + (Math.random() - 0.5) * 180)
      );
      calInst.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: Array.from({ length: 30 }, (_, i) => (i % 5 === 0 ? `Day ${i + 1}` : '')),
          datasets: [{
            label: 'Calories',
            data: calData,
            backgroundColor: calData.map((_, i) =>
              i % 7 < 2 ? 'rgba(0,230,168,0.55)' : 'rgba(0,212,255,0.45)'
            ),
            borderRadius: 4,
            borderSkipped: false,
          }],
        },
        options: chartDefaults,
      });
    }

    return () => {
      hrInst.current?.destroy();
      calInst.current?.destroy();
    };
  }, []);

  const maxSteps = Math.max(...STEP_DATA.map(d => d.val));

  return (
    <div>
      <div className="topbar">
        <div>
          <h1 className="page-title">Health Metrics</h1>
          <p className="page-subtitle">Your body's data at a glance</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4 mb-20">
        <StatCard
          label="Avg Heart Rate" value="74" unit="bpm"
          color="red" change="Resting — healthy" changeType="neutral" icon="❤️"
        />
        <StatCard
          label="Calories Burned" value="2,384" unit="kcal"
          color="grad" change="↑ 8% this week" changeType="up" icon="🔥"
        />
        <StatCard
          label="Avg Sleep" value="7.4" unit="hrs"
          color="aqua" change="Quality: Good" changeType="up" icon="🌙"
        />
        <StatCard
          label="VO₂ Max" value="42" unit="ml/kg"
          color="green" change="Above average" changeType="up" icon="📈"
        />
      </div>

      {/* Charts Row */}
      <div className="grid-2 mb-20">
        <Card>
          <SectionTitle>Heart Rate — 7 Days</SectionTitle>
          <div className="chart-wrap">
            <canvas ref={hrRef} />
          </div>
        </Card>

        <Card>
          <SectionTitle>Calories — 30 Days</SectionTitle>
          <div className="chart-wrap">
            <canvas ref={calRef} />
          </div>
        </Card>
      </div>

      {/* Sleep + Steps */}
      <div className="grid-2">
        <Card>
          <SectionTitle>Sleep Quality — This Week</SectionTitle>
          <div className="sleep-bar-wrap">
            {SLEEP_DATA.map((s, i) => (
              <div className="sleep-seg" key={i}>
                <div
                  className="sleep-seg-bar"
                  style={{ height: `${s.pct}%`, background: s.color }}
                />
                <div className="sleep-seg-label">{s.day}</div>
              </div>
            ))}
          </div>
          <div className="sleep-legend">
            <span>Avg: <strong style={{ color: 'white' }}>7h 24m</strong></span>
            <span>Deep: <strong style={{ color: 'var(--aqua)' }}>1h 48m</strong></span>
            <span>REM: <strong style={{ color: 'var(--green)' }}>1h 52m</strong></span>
          </div>
        </Card>

        <Card>
          <SectionTitle>Daily Steps — This Week</SectionTitle>
          {STEP_DATA.map(s => (
            <div className="metric-row" key={s.day}>
              <div className="metric-day">{s.day}</div>
              <div className="metric-bar-wrap">
                <div
                  className="metric-bar"
                  style={{ width: `${Math.round((s.val / maxSteps) * 100)}%` }}
                />
              </div>
              <div className="metric-num">{(s.val / 1000).toFixed(1)}k</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
