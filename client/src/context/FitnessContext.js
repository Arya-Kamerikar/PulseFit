import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const FitnessContext = createContext(null);

export const FitnessProvider = ({ children }) => {
  const { user } = useAuth();

  const [workouts,    setWorkouts]    = useState([]);
  const [activityLog, setActivityLog] = useState(null);
  const [weeklySummary, setWeeklySummary] = useState(null);
  const [goals,       setGoals]       = useState([]);
  const [loading,     setLoading]     = useState({ workouts: false, activity: false, goals: false });

  // Fetch all data when user logs in
  useEffect(() => {
    if (user) {
      fetchWorkouts();
      fetchTodayActivity();
      fetchGoals();
    }
  }, [user]);

  const fetchWorkouts = useCallback(async (params = {}) => {
    setLoading(p => ({ ...p, workouts: true }));
    try {
      const { data } = await api.get('/workouts', { params });
      setWorkouts(data.data);
    } catch (_) {}
    finally { setLoading(p => ({ ...p, workouts: false })); }
  }, []);

  const createWorkout = useCallback(async (workoutData) => {
    const { data } = await api.post('/workouts', workoutData);
    setWorkouts(prev => [data.data, ...prev]);
    return data.data;
  }, []);

  const deleteWorkout = useCallback(async (id) => {
    await api.delete(`/workouts/${id}`);
    setWorkouts(prev => prev.filter(w => w._id !== id));
  }, []);

  const fetchTodayActivity = useCallback(async () => {
    setLoading(p => ({ ...p, activity: true }));
    try {
      const [today, summary] = await Promise.all([
        api.get('/activity/today'),
        api.get('/activity/summary'),
      ]);
      setActivityLog(today.data.data);
      setWeeklySummary(summary.data.data);
    } catch (_) {}
    finally { setLoading(p => ({ ...p, activity: false })); }
  }, []);

  const fetchGoals = useCallback(async () => {
    setLoading(p => ({ ...p, goals: true }));
    try {
      const { data } = await api.get('/goals', { params: { completed: false } });
      setGoals(data.data);
    } catch (_) {}
    finally { setLoading(p => ({ ...p, goals: false })); }
  }, []);

  const createGoal = useCallback(async (goalData) => {
    const { data } = await api.post('/goals', goalData);
    setGoals(prev => [data.data, ...prev]);
    return data.data;
  }, []);

  const updateGoal = useCallback(async (id, updates) => {
    const { data } = await api.put(`/goals/${id}`, updates);
    setGoals(prev => prev.map(g => g._id === id ? data.data : g));
    return data.data;
  }, []);

  const deleteGoal = useCallback(async (id) => {
    await api.delete(`/goals/${id}`);
    setGoals(prev => prev.filter(g => g._id !== id));
  }, []);

  return (
    <FitnessContext.Provider value={{
      workouts, activityLog, weeklySummary, goals, loading,
      fetchWorkouts, createWorkout, deleteWorkout,
      fetchTodayActivity,
      fetchGoals, createGoal, updateGoal, deleteGoal,
    }}>
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const ctx = useContext(FitnessContext);
  if (!ctx) throw new Error('useFitness must be used within FitnessProvider');
  return ctx;
};
