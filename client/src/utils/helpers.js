// Format large numbers: 10000 → "10,000"
export const formatNumber = (n) =>
  n == null ? '–' : Number(n).toLocaleString();

// Format km distance
export const formatDistance = (km) =>
  km == null ? '–' : `${Number(km).toFixed(1)} km`;

// Format duration (minutes → "1h 30m")
export const formatDuration = (minutes) => {
  if (!minutes) return '–';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

// Get relative day label
export const getDayLabel = (dateStr) => {
  const date  = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

// Workout type → emoji icon
export const workoutIcon = (type) => {
  const map = {
    Running: '🏃', Cycling: '🚴', 'Strength Training': '💪',
    HIIT: '🔥', Yoga: '🧘', Swimming: '🏊', Walking: '🚶',
    Pilates: '🤸', Boxing: '🥊', CrossFit: '⚡', Rowing: '🚣',
    'Jump Rope': '🪃', Other: '🏋️',
  };
  return map[type] || '🏋️';
};

// Workout type → color key
export const workoutColor = (type) => {
  const warm = ['Running', 'HIIT', 'Boxing', 'CrossFit', 'Jump Rope'];
  const cool = ['Swimming', 'Yoga', 'Pilates'];
  if (warm.includes(type)) return 'red';
  if (cool.includes(type)) return 'green';
  return 'aqua';
};

// Calculate BMI
export const calcBMI = (weight, height) => {
  if (!weight || !height) return null;
  return (weight / Math.pow(height / 100, 2)).toFixed(1);
};

// BMI category
export const bmiCategory = (bmi) => {
  if (bmi < 18.5) return { label: 'Underweight', color: 'var(--yellow)' };
  if (bmi < 25)   return { label: 'Normal',       color: 'var(--green)'  };
  if (bmi < 30)   return { label: 'Overweight',   color: 'var(--yellow)' };
  return            { label: 'Obese',         color: 'var(--red)'    };
};

// Last 7 day labels
export const last7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
  }
  return days;
};

// Generate gradient for Chart.js
export const makeChartGradient = (ctx, colorFrom, colorTo, height = 200) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, colorFrom);
  gradient.addColorStop(1, colorTo);
  return gradient;
};

// Shared Chart.js default options
export const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(8,8,8,0.92)',
      titleColor: '#fff',
      bodyColor: 'rgba(255,255,255,0.65)',
      borderColor: 'rgba(0,212,255,0.3)',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 10,
    },
  },
  scales: {
    x: {
      grid:  { color: 'rgba(255,255,255,0.04)', drawBorder: false },
      ticks: { color: 'rgba(255,255,255,0.38)', font: { size: 11, family: 'DM Sans' } },
    },
    y: {
      grid:  { color: 'rgba(255,255,255,0.04)', drawBorder: false },
      ticks: { color: 'rgba(255,255,255,0.38)', font: { size: 11, family: 'DM Sans' } },
    },
  },
};
