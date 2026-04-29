import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Select } from '../ui';

const FITNESS_LEVELS = ['beginner', 'intermediate', 'advanced', 'elite'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    weight: '', height: '', fitnessLevel: 'intermediate',
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }
    setLoading(true);
    try {
      const { name, email, password, weight, height, fitnessLevel } = form;
      await register({ name, email, password, weight: Number(weight), height: Number(height), fitnessLevel });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">
            <svg width="26" height="15" viewBox="0 0 26 15" fill="none">
              <path d="M0 7.5H4.5L6.5 2L10 13L13 4.5L16 9.5L18.5 7H22L26 7.5"
                    stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="auth-logo-text grad-text">PulseFit</span>
        </div>

        <h2 className="auth-title">Create your account</h2>
        <p className="auth-subtitle">Start your premium fitness journey today</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <Input label="Full Name" id="name" placeholder="Alex Johnson"
                 value={form.name} onChange={handleChange} required />
          <Input label="Email" id="email" type="email" placeholder="you@example.com"
                 value={form.email} onChange={handleChange} required />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input label="Weight (kg)" id="weight" type="number" placeholder="70"
                   value={form.weight} onChange={handleChange} min="30" max="250" />
            <Input label="Height (cm)" id="height" type="number" placeholder="175"
                   value={form.height} onChange={handleChange} min="100" max="250" />
          </div>

          <Select label="Fitness Level" id="fitnessLevel"
                  value={form.fitnessLevel} onChange={handleChange}
                  options={FITNESS_LEVELS.map(l => ({ value: l, label: l.charAt(0).toUpperCase() + l.slice(1) }))} />

          <Input label="Password" id="password" type="password" placeholder="Min 6 characters"
                 value={form.password} onChange={handleChange} required />
          <Input label="Confirm Password" id="confirmPassword" type="password" placeholder="Repeat password"
                 value={form.confirmPassword} onChange={handleChange} required />

          <Button type="submit" full disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
