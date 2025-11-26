import React, { useState, useEffect } from 'react';
import { PowerHourModal } from './components/PowerHourModal';
import { Dashboard } from './components/Dashboard';
import { loadState, saveState, getTodayString } from './services/storage';
import { AppState, Task, DayLog } from './types';
import { Loader } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState | null>(null);
  const [showPowerHour, setShowPowerHour] = useState(false);
  const [previousIncompleteTasks, setPreviousIncompleteTasks] = useState<Task[]>([]);
  const [showCarryOverModal, setShowCarryOverModal] = useState(false);

  useEffect(() => {
    // 1. Load Data
    const loadedState = loadState();
    const today = getTodayString();

    // 2. Check Power Hour Status
    const isNewDay = loadedState.lastPowerHourDate !== today;
    
    // 3. Check for incomplete tasks from previous sessions if it's a new day logic
    // (Simplified: We just check if there are unchecked tasks in the list when the app loads on a new day)
    if (isNewDay && loadedState.tasks.some(t => !t.completed)) {
      setPreviousIncompleteTasks(loadedState.tasks.filter(t => !t.completed));
      setShowCarryOverModal(true);
      // We temporarily clear tasks in state to force user to decide, 
      // but simpler is just to let them exist and CarryOverModal handles the move.
    }

    setState(loadedState);
    setShowPowerHour(isNewDay);

    // 4. Night Shift Auto-End Check
    if (loadedState.nightShiftStartTime) {
      const now = Date.now();
      const endTime = loadedState.nightShiftStartTime + (4 * 60 * 60 * 1000);
      if (now > endTime) {
        // Shift ended while away
        alert("Night Shift Complete. Rest well.");
        const updated = { ...loadedState, nightShiftStartTime: null };
        setState(updated);
        saveState(updated);
      }
    }
  }, []);

  const handlePowerHourComplete = (vision: string, gratitude: string[]) => {
    if (!state) return;

    const today = getTodayString();
    
    // Streak Logic: If last date was yesterday, increment. Else reset (or set to 1).
    // For simplicity in this version, we just increment if they show up today.
    // Real strict logic would check `differenceInDays(today, lastDate) === 1`.
    const newStreak = state.streak + 1;

    const newLog: DayLog = {
      date: today,
      vision,
      gratitude,
      completed: true
    };

    const newState: AppState = {
      ...state,
      lastPowerHourDate: today,
      streak: newStreak,
      logs: [...state.logs, newLog]
    };

    setState(newState);
    saveState(newState);
    setShowPowerHour(false);
  };

  const addTask = (text: string) => {
    if (!state) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now()
    };
    const newState = { ...state, tasks: [newTask, ...state.tasks] };
    setState(newState);
    saveState(newState);
  };

  const toggleTask = (id: string) => {
    if (!state) return;
    const newState = {
      ...state,
      tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    };
    setState(newState);
    saveState(newState);
  };

  const deleteTask = (id: string) => {
    if (!state) return;
    const newState = {
      ...state,
      tasks: state.tasks.filter(t => t.id !== id)
    };
    setState(newState);
    saveState(newState);
  };

  const startNightShift = () => {
    if (!state) return;
    const newState = { ...state, nightShiftStartTime: Date.now() };
    setState(newState);
    saveState(newState);
  };

  const endNightShift = () => {
    if (!state) return;
    const newState = { ...state, nightShiftStartTime: null };
    setState(newState);
    saveState(newState);
  };

  // Carry Over Logic
  const handleCarryOver = (keep: boolean) => {
    if (!state) return;
    
    let updatedTasks = [];
    if (keep) {
      // Keep incomplete tasks, maybe add a label?
      updatedTasks = [...previousIncompleteTasks.map(t => ({...t, text: `(Carry Over) ${t.text}`}))]; 
    }
    // If discard, we start with empty tasks (or just kept completed ones? Usually clear slate).
    // Let's assume clear slate for a new day unless carried over.
    
    // Current simple implementation: The state.tasks were loaded. 
    // If it's a new day, we usually want to wipe the board unless carried over.
    // So if showCarryOverModal is true, it means we have old data.
    
    const newState = {
      ...state,
      tasks: updatedTasks
    };
    
    setState(newState);
    saveState(newState);
    setShowCarryOverModal(false);
  };

  if (!state) return <div className="h-screen bg-steward-900 flex items-center justify-center text-steward-gold"><Loader className="animate-spin w-8 h-8" /></div>;

  // Render Carry Over Modal if needed before Power Hour
  if (showCarryOverModal) {
    return (
      <div className="fixed inset-0 z-[60] bg-steward-900 flex items-center justify-center p-4">
        <div className="bg-steward-800 border border-steward-700 p-8 rounded-lg max-w-md w-full text-center">
           <h2 className="text-xl font-bold text-white mb-4">Unfinished Business</h2>
           <p className="text-gray-400 mb-6">You left {previousIncompleteTasks.length} missions incomplete yesterday. Do you want to carry them over?</p>
           <div className="flex gap-4 justify-center">
             <button onClick={() => handleCarryOver(false)} className="px-4 py-2 border border-steward-700 text-gray-400 hover:text-red-400 rounded">Discard (Clean Slate)</button>
             <button onClick={() => handleCarryOver(true)} className="px-4 py-2 bg-steward-gold text-steward-900 font-bold rounded hover:bg-white">Carry Over</button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {showPowerHour ? (
        <PowerHourModal onComplete={handlePowerHourComplete} />
      ) : (
        <Dashboard 
          state={state}
          onAddTask={addTask}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onStartNightShift={startNightShift}
          onEndNightShift={endNightShift}
        />
      )}
    </>
  );
};

export default App;