import React from 'react';
import './ui.css';

/* ── Card ─────────────────────────────────────────────────── */
export const Card = ({ children, className = '', style }) => (
  <div className={`card ${className}`} style={style}>{children}</div>
);

/* ── Section Title ───────────────────────────────────────── */
export const SectionTitle = ({ children, action, onAction }) => (
  <div className="section-title">
    <span>{children}</span>
    {action && <span className="section-action" onClick={onAction}>{action}</span>}
  </div>
);

/* ── Stat Card ───────────────────────────────────────────── */
export const StatCard = ({ label, value, unit, change, changeType = 'neutral', icon, color = 'aqua' }) => (
  <div className="stat-card">
    {icon && <div className="stat-icon">{icon}</div>}
    <div className="stat-label">{label}</div>
    <div className={`stat-value stat-value--${color}`}>
      {value}
      {unit && <span className="stat-unit">{unit}</span>}
    </div>
    {change && <div className={`stat-change stat-change--${changeType}`}>{change}</div>}
  </div>
);

/* ── Button ──────────────────────────────────────────────── */
export const Button = ({ children, variant = 'primary', size = 'md', full = false, onClick, disabled, type = 'button', className = '' }) => (
  <button
    type={type}
    className={`btn btn--${variant} btn--${size} ${full ? 'btn--full' : ''} ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

/* ── Badge ───────────────────────────────────────────────── */
export const Badge = ({ children, color = 'aqua' }) => (
  <span className={`badge badge--${color}`}>{children}</span>
);

/* ── Input ───────────────────────────────────────────────── */
export const Input = ({ label, id, type = 'text', placeholder, value, onChange, required, min, max }) => (
  <div className="input-group">
    {label && <label className="input-label" htmlFor={id}>{label}</label>}
    <input
      className="input-field"
      id={id} type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      min={min} max={max}
    />
  </div>
);

/* ── Select ──────────────────────────────────────────────── */
export const Select = ({ label, id, value, onChange, options = [] }) => (
  <div className="input-group">
    {label && <label className="input-label" htmlFor={id}>{label}</label>}
    <select className="input-field" id={id} value={value} onChange={onChange}>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
      ))}
    </select>
  </div>
);

/* ── Toggle ──────────────────────────────────────────────── */
export const Toggle = ({ checked, onChange }) => (
  <div className={`toggle-track ${checked ? 'toggle-track--on' : ''}`} onClick={onChange}>
    <div className="toggle-thumb" />
  </div>
);

/* ── Progress Bar ────────────────────────────────────────── */
export const ProgressBar = ({ value, max, color = 'gradient' }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress-bar">
      <div className={`progress-fill progress-fill--${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
};

/* ── Skeleton ────────────────────────────────────────────── */
export const Skeleton = ({ height = 20, width = '100%', borderRadius = 8, className = '' }) => (
  <div className={`skeleton ${className}`} style={{ height, width, borderRadius }} />
);

/* ── Alert ───────────────────────────────────────────────── */
export const Alert = ({ type = 'success', message, show }) => {
  if (!show || !message) return null;
  return <div className={`alert alert--${type}`}>{message}</div>;
};
