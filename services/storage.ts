import { AppState, Task, DayLog } from '../types';

const STORAGE_KEY = 'stewards_watch_v2';

const defaultState: AppState = {
  streak: 0,
  lastPowerHourDate: null,
  tasks: [],
  logs: [],
  nightShiftStartTime: null,
};

export const loadState = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaultState, ...JSON.parse(stored) } : defaultState;
  } catch (e) {
    console.error("Failed to load state", e);
    return defaultState;
  }
};

export const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state", e);
  }
};

export const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const checkReset = (state: AppState): AppState => {
  // Check if we need to process "Carry Over" logic or streak resets on load
  // Logic: If lastPowerHourDate was NOT yesterday and NOT today, streak breaks to 0
  // (unless it's the very first use)
  
  if (!state.lastPowerHourDate) return state;

  const today = new Date();
  const lastDate = new Date(state.lastPowerHourDate);
  const diffTime = Math.abs(today.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

  let newStreak = state.streak;
  
  // If user missed a day (diffDays > 1 means they skipped a full day in between)
  // Note: diffDays=1 means consecutive days.
  // We accept simple logic: if last date is not today and not yesterday, streak resets.
  // Actually, simplified: Streak is just a counter. We reset it if they explicitly miss the ritual.
  // For now, let's just return state. The logic is handled in the components.
  
  return state;
};