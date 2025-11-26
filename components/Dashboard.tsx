import React, { useState, useEffect } from 'react';
import { Task, DayPhase, AppState } from '../types';
import { 
  Sun, Moon, Flame, CheckSquare, Plus, Trash2, 
  ArrowRight, Shield, Clock, AlertTriangle 
} from 'lucide-react';

interface DashboardProps {
  state: AppState;
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onStartNightShift: () => void;
  onEndNightShift: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  state,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onStartNightShift,
  onEndNightShift
}) => {
  const [newTask, setNewTask] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeLeft, setTimeLeft] = useState<string>('');

  // Clock & Phase Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Night Shift Countdown Logic
      if (state.nightShiftStartTime) {
        const endTime = state.nightShiftStartTime + (4 * 60 * 60 * 1000); // 4 hours
        const diff = endTime - now.getTime();
        
        if (diff <= 0) {
          setTimeLeft('00:00:00');
          // Ideally trigger end callback here or just show 0
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          setTimeLeft(`${hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`);
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [state.nightShiftStartTime]);

  const getPhase = (): { name: string, icon: React.ReactNode, color: string } => {
    if (state.nightShiftStartTime) return { name: "The Night Watch", icon: <Moon className="w-5 h-5" />, color: "text-blue-400" };
    
    const h = currentTime.getHours();
    const m = currentTime.getMinutes();
    
    // First Fruits: 10:00 - 10:30
    if (h === 10 && m < 30) return { name: "The First Fruits", icon: <Flame className="w-5 h-5" />, color: "text-steward-gold" };
    
    // Sun Watch: 10:30 - 14:30 (2:30 PM)
    if ((h === 10 && m >= 30) || (h > 10 && h < 14) || (h === 14 && m < 30)) {
      return { name: "The Sun Watch", icon: <Sun className="w-5 h-5" />, color: "text-steward-gold" };
    }
    
    return { name: "Flexible / Prep", icon: <Shield className="w-5 h-5" />, color: "text-gray-400" };
  };

  const phase = getPhase();
  const currentLog = state.logs.find(l => l.date === new Date().toISOString().split('T')[0]);

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      onAddTask(newTask);
      setNewTask('');
    }
  };

  return (
    <div className="min-h-screen bg-steward-900 text-steward-100 p-4 md:p-8 flex flex-col">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-steward-800 pb-4">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className={`p-2 rounded-lg bg-steward-800 border border-steward-700 ${phase.color}`}>
            {phase.icon}
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-wider uppercase">{phase.name}</h1>
            <p className="text-xs text-gray-500 font-mono">{currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-center">
             <span className="block text-xs uppercase text-gray-500 tracking-widest">Streak</span>
             <span className="text-2xl font-mono font-bold text-steward-success">{state.streak} <span className="text-sm text-gray-600">Days</span></span>
          </div>
          <div className="w-px h-8 bg-steward-800 hidden md:block"></div>
          <div className="text-right hidden md:block">
            <span className="block text-xs uppercase text-gray-500 tracking-widest">Vision</span>
            <span className="text-sm text-steward-gold italic max-w-xs truncate block">"{currentLog?.vision || 'Loading...'}"</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT GRID */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: THE LEDGER */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-lg font-bold text-gray-300 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-steward-gold" />
              THE LEDGER
            </h2>
            <span className="text-xs text-gray-500 font-mono">
              {state.tasks.filter(t => t.completed).length}/{state.tasks.length} COMPLETE
            </span>
          </div>

          {/* Task Input */}
          <form onSubmit={handleTaskSubmit} className="relative">
            <input 
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add a mission objective..."
              className="w-full bg-steward-800 border-none rounded-lg py-4 pl-4 pr-12 text-white focus:ring-1 focus:ring-steward-gold placeholder-gray-600"
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 p-2 bg-steward-700 hover:bg-steward-gold text-white hover:text-steward-900 rounded transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-2">
            {state.tasks.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-steward-800 rounded-lg">
                <p className="text-gray-600">No active missions.</p>
              </div>
            ) : (
              state.tasks.map(task => (
                <div 
                  key={task.id}
                  className={`group flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                    task.completed 
                      ? 'bg-steward-900 border-steward-800 opacity-50' 
                      : 'bg-steward-800 border-steward-700 hover:border-steward-gold/50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={() => onToggleTask(task.id)}
                      className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${
                        task.completed 
                          ? 'bg-steward-success border-steward-success text-steward-900' 
                          : 'border-gray-500 hover:border-steward-gold'
                      }`}
                    >
                      {task.completed && <div className="w-3 h-3 bg-steward-900 rounded-sm" />}
                    </button>
                    <span className={`font-mono text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                      {task.text}
                    </span>
                  </div>
                  <button 
                    onClick={() => onDeleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-500 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT: CONTROL PANEL */}
        <div className="space-y-8">
          
          {/* Night Shift Module */}
          <div className={`p-6 rounded-xl border ${state.nightShiftStartTime ? 'bg-steward-midnight border-blue-500/50 shadow-[0_0_30px_rgba(30,27,75,0.5)]' : 'bg-steward-800 border-steward-700'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold uppercase tracking-widest ${state.nightShiftStartTime ? 'text-blue-400' : 'text-gray-400'}`}>
                Night Watch
              </h3>
              <Moon className={`w-5 h-5 ${state.nightShiftStartTime ? 'text-blue-400 fill-current' : 'text-gray-600'}`} />
            </div>
            
            {state.nightShiftStartTime ? (
              <div className="text-center space-y-4">
                <div className="text-4xl font-mono font-bold text-white tracking-widest">
                  {timeLeft}
                </div>
                <p className="text-xs text-blue-300 animate-pulse">ARCHITECTURE MODE ACTIVE</p>
                <button 
                  onClick={onEndNightShift}
                  className="w-full py-2 border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 rounded uppercase text-xs font-bold tracking-wider"
                >
                  End Shift Early
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-gray-500">The house is silent. Time for architecture.</p>
                <button 
                  onClick={onStartNightShift}
                  className="w-full py-3 bg-steward-900 hover:bg-steward-midnight border border-steward-700 hover:border-blue-500/50 text-gray-300 hover:text-white rounded transition-all uppercase text-xs font-bold tracking-wider flex items-center justify-center gap-2 group"
                >
                  <Clock className="w-4 h-4 group-hover:text-blue-400" />
                  Start Night Shift
                </button>
              </div>
            )}
          </div>

          {/* Daily Brief */}
          <div className="p-6 rounded-xl bg-steward-800/50 border border-steward-700">
             <h3 className="text-xs uppercase tracking-widest text-steward-gold mb-3">Previous Wins</h3>
             <ul className="space-y-2">
               {currentLog?.gratitude.map((win, i) => (
                 <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                   <span className="text-steward-700 font-bold">•</span>
                   {win}
                 </li>
               )) || <span className="text-xs text-gray-600">No data for today.</span>}
             </ul>
          </div>

        </div>
      </div>
    </div>
  );
};