export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface DayLog {
  date: string; // YYYY-MM-DD
  vision: string;
  gratitude: string[];
  completed: boolean;
}

export interface AppState {
  streak: number;
  lastPowerHourDate: string | null;
  tasks: Task[];
  logs: DayLog[];
  nightShiftStartTime: number | null; // Timestamp or null if inactive
}

export enum DayPhase {
  FIRST_FRUITS = "The First Fruits",
  SUN_WATCH = "The Sun Watch",
  NIGHT_WATCH = "The Night Watch",
  OFF_DUTY = "Off Duty"
}