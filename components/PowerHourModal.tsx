import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, CheckCircle, ArrowRight, ChevronLeft, BookOpen, Check } from 'lucide-react';

interface PowerHourModalProps {
  onComplete: (vision: string, gratitude: string[]) => void;
}

// Data: Heart States & Scriptural Identities
const IDENTITY_MAP = [
  {
    id: 'war',
    icon: '⚔️',
    label: 'Ready for War',
    scriptures: [
      {
        text: "I am anointed to build and occupy. The Lord establishes the work of my hands.",
        ref: "Psalm 90:17 / Luke 19:13"
      },
      {
        text: "I do not move by might, nor by power, but by the Spirit of the Living God.",
        ref: "Zechariah 4:6"
      },
      {
        text: "I am head and not the tail; I lend to many nations and borrow from none.",
        ref: "Deuteronomy 28:12-13"
      }
    ]
  },
  {
    id: 'weary',
    icon: '🕯️',
    label: 'Weary / Tired',
    scriptures: [
      {
        text: "My strength is being renewed like the eagle's. I will run and not grow weary.",
        ref: "Isaiah 40:31"
      },
      {
        text: "I labor not in my own strength, but with the energy Christ powerfully works within me.",
        ref: "Colossians 1:29"
      },
      {
        text: "The joy of the Lord is my strength and my fortress.",
        ref: "Nehemiah 8:10"
      }
    ]
  },
  {
    id: 'foggy',
    icon: '🌫️',
    label: 'Unfocused',
    scriptures: [
      {
        text: "I have the mind of Christ. I hold the thoughts, feelings, and purposes of His heart.",
        ref: "1 Corinthians 2:16"
      },
      {
        text: "My steps are ordered by the Lord; He delights in my way.",
        ref: "Psalm 37:23"
      },
      {
        text: "I commit my works to the Lord, and my plans will be established.",
        ref: "Proverbs 16:3"
      }
    ]
  },
  {
    id: 'anxious',
    icon: '😰',
    label: 'Anxious / Pressured',
    scriptures: [
      {
        text: "I have not been given a spirit of fear, but of Power, Love, and a Sound Mind.",
        ref: "2 Timothy 1:7"
      },
      {
        text: "I possess the peace of God which surpasses all understanding, guarding my heart and mind.",
        ref: "Philippians 4:7"
      },
      {
        text: "I cast all my cares upon Him, for He cares for me. I am light.",
        ref: "1 Peter 5:7"
      }
    ]
  },
  {
    id: 'discouraged',
    icon: '🧱',
    label: 'Hit a Wall',
    scriptures: [
      {
        text: "I am more than a conqueror through Him who loved me.",
        ref: "Romans 8:37"
      },
      {
        text: "He who began a good work in me will bring it to completion.",
        ref: "Philippians 1:6"
      },
      {
        text: "I am God's handiwork, created in Christ Jesus to do good works.",
        ref: "Ephesians 2:10"
      }
    ]
  },
  {
    id: 'grateful',
    icon: '🕊️',
    label: 'Peaceful / Grateful',
    scriptures: [
      {
        text: "I am chosen, royal, and holy. I declare the praises of Him who called me out of darkness.",
        ref: "1 Peter 2:9"
      },
      {
        text: "I enter His gates with thanksgiving and His courts with praise.",
        ref: "Psalm 100:4"
      },
      {
        text: "I am rooted and established in love, grasping how wide and long and high and deep is Christ's love.",
        ref: "Ephesians 3:17-18"
      }
    ]
  }
];

const STEPS = [
  { num: 1, label: 'Identity' },
  { num: 2, label: 'Silence' },
  { num: 3, label: 'Order' },
  { num: 4, label: 'Invest' },
  { num: 5, label: 'Launch' },
];

export const PowerHourModal: React.FC<PowerHourModalProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [vision, setVision] = useState('');
  
  // Step 1 Internal State
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(null);

  const [timer, setTimer] = useState(300); // 300 seconds = 5 minutes
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [environmentChecked, setEnvironmentChecked] = useState(false);
  const [gratitude, setGratitude] = useState(['', '', '']);

  // Timer Logic
  useEffect(() => {
    let interval: number;
    if (isTimerActive && timer > 0) {
      interval = window.setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  const handleNext = () => {
    setStep(s => s + 1);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const updateGratitude = (index: number, val: string) => {
    const newG = [...gratitude];
    newG[index] = val;
    setGratitude(newG);
  };

  const handleIdentitySelect = (text: string, ref: string) => {
    setVision(`${text} (${ref})`);
    handleNext();
  };

  const selectedMoodData = IDENTITY_MAP.find(m => m.id === selectedMoodId);

  return (
    <div className="fixed inset-0 z-50 bg-steward-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-steward-800 border border-steward-gold rounded-lg shadow-2xl overflow-hidden relative flex flex-col max-h-[90vh]">
        
        {/* NEW STEPPER HEADER */}
        <div className="bg-steward-900/50 border-b border-steward-800 p-6 shrink-0">
          <div className="flex items-center justify-between relative px-2">
            {/* Background Line */}
            <div className="absolute left-0 top-4 transform -translate-y-1/2 w-full h-0.5 bg-steward-800 -z-0 mx-2"></div>
            
            {/* Active Progress Line */}
            <div 
               className="absolute left-0 top-4 transform -translate-y-1/2 h-0.5 bg-steward-gold/50 -z-0 transition-all duration-500 mx-2"
               style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            ></div>

            {STEPS.map((s) => {
                const isCompleted = step > s.num;
                const isActive = step === s.num;
                
                return (
                    <div key={s.num} className="relative z-10 flex flex-col items-center group cursor-default">
                        <div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-mono text-xs font-bold ${
                                isActive 
                                    ? 'bg-steward-gold border-steward-gold text-steward-900 scale-110 shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
                                    : isCompleted
                                        ? 'bg-steward-900 border-steward-gold text-steward-gold'
                                        : 'bg-steward-900 border-steward-700 text-gray-600'
                            }`}
                        >
                            {isCompleted ? <Check className="w-4 h-4" /> : s.num}
                        </div>
                        <span className={`absolute -bottom-5 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-all duration-300 ${isActive ? 'text-steward-gold opacity-100 translate-y-0' : 'text-gray-600 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                            {s.label}
                        </span>
                    </div>
                );
            })}
          </div>
        </div>

        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar flex flex-col justify-between">
          
          {/* STEP 1: IDENTITY SELECTION */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
              
              {!selectedMoodId ? (
                <>
                  <div className="shrink-0">
                    <div className="flex items-center space-x-3 text-steward-gold mb-2">
                      <Sparkles className="w-6 h-6" />
                      <h2 className="text-xl font-bold uppercase tracking-widest">The Check-In</h2>
                    </div>
                    <p className="text-gray-400">How is your spirit today? Select to receive your anchor.</p>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 overflow-y-auto pr-2 custom-scrollbar">
                    {IDENTITY_MAP.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedMoodId(item.id)}
                        className="flex flex-col items-center justify-center p-6 bg-steward-900 border border-steward-700 hover:border-steward-gold hover:bg-steward-800 rounded-lg transition-all group min-h-[140px]"
                      >
                        <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</span>
                        <span className="text-sm font-bold text-gray-300 group-hover:text-white uppercase tracking-wider text-center">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                   {/* HEADER */}
                   <div className="flex items-center justify-between text-steward-gold mb-2 shrink-0">
                    <div className="flex items-center space-x-3">
                      <BookOpen className="w-6 h-6" />
                      <h2 className="text-xl font-bold uppercase tracking-widest">Your Identity</h2>
                    </div>
                    <button 
                      onClick={() => setSelectedMoodId(null)}
                      className="text-gray-500 hover:text-white flex items-center text-xs uppercase tracking-widest transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> Back
                    </button>
                  </div>

                  {/* SCREENSHOT MATCHING DASHED BOX */}
                  <div className="flex-1 border-2 border-dashed border-steward-700/60 rounded-xl p-6 relative flex flex-col overflow-hidden">
                    <p className="text-gray-400 mb-6 shrink-0">Select the truth that anchors you today:</p>

                    <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                      {selectedMoodData?.scriptures.map((scripture, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleIdentitySelect(scripture.text, scripture.ref)}
                          className="w-full text-left p-6 bg-steward-900 border border-steward-800 hover:border-steward-gold hover:bg-steward-900 rounded-lg transition-all group shadow-sm hover:shadow-md"
                        >
                           <p className="text-lg text-gray-100 font-serif leading-relaxed mb-3 group-hover:text-white transition-colors">
                              "{scripture.text}"
                           </p>
                           <p className="text-xs text-steward-gold font-mono uppercase tracking-widest font-bold">
                              {scripture.ref}
                           </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 2: MEDITATION */}
          {step === 2 && (
            <div className="space-y-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 my-auto">
               <div className="flex justify-center text-steward-gold mb-4">
                <Brain className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold uppercase tracking-widest text-white">The Silence</h2>
              <p className="text-gray-400">Be still. Let that truth sink deep. Listen for strategy.</p>
              
              <div className="text-6xl font-mono text-steward-gold font-bold tracking-tighter">
                {formatTime(timer)}
              </div>

              <div className="flex justify-center space-x-4">
                {!isTimerActive && timer > 0 && (
                   <button 
                   onClick={() => setIsTimerActive(true)}
                   className="px-8 py-3 bg-steward-700 text-white font-bold rounded hover:bg-steward-600 transition-colors uppercase tracking-widest"
                 >
                   Begin Silence
                 </button>
                )}
                 {isTimerActive && (
                   <div className="px-8 py-3 text-steward-gold animate-pulse-slow uppercase tracking-widest text-sm">
                     Listening...
                   </div>
                )}
                {(timer === 0 || !isTimerActive) && (
                   <button 
                   onClick={handleNext}
                   className="px-6 py-3 border border-steward-700 text-gray-400 hover:text-white rounded transition-colors text-sm uppercase"
                 >
                   Skip (Grace)
                 </button>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: ENVIRONMENT */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 my-auto">
               <h2 className="text-xl font-bold uppercase tracking-widest text-steward-gold text-center">The Environment</h2>
               <div className="p-8 bg-steward-900 border border-steward-700 rounded-lg flex flex-col items-center justify-center space-y-6">
                  <p className="text-2xl text-white font-serif italic text-center">"Order precedes Increase."</p>
                  <p className="text-gray-400 text-center max-w-sm">Is your physical workspace clear and ready for war? Do not build on chaos.</p>
                  
                  <button 
                    onClick={() => setEnvironmentChecked(!environmentChecked)}
                    className={`flex items-center space-x-3 px-8 py-4 rounded-full border-2 transition-all duration-300 ${environmentChecked ? 'border-steward-success bg-steward-success/10 text-steward-success' : 'border-gray-600 text-gray-500 hover:border-steward-gold hover:text-white'}`}
                  >
                    <CheckCircle className={`w-6 h-6 ${environmentChecked ? 'fill-current' : ''}`} />
                    <span className="font-bold uppercase tracking-wider">{environmentChecked ? 'My Space is Holy' : 'Confirm Order'}</span>
                  </button>
               </div>
               <div className="flex justify-center pt-4">
                <button 
                  onClick={handleNext}
                  disabled={!environmentChecked}
                  className="px-8 py-3 bg-steward-gold text-steward-900 font-bold rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: GRATITUDE */}
          {step === 4 && (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col justify-center">
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-steward-gold mb-2">The Investment</h2>
                <p className="text-gray-400 text-sm">List 3 wins from yesterday to invest in today's confidence.</p>
              </div>
              
              <div className="space-y-4">
                {gratitude.map((g, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="text-steward-gold font-mono font-bold text-xl">0{i+1}</span>
                    <input 
                      type="text"
                      value={g}
                      onChange={(e) => updateGratitude(i, e.target.value)}
                      className="flex-1 bg-steward-900 border-b-2 border-steward-700 focus:border-steward-gold text-white px-4 py-3 focus:outline-none transition-colors text-lg"
                      placeholder="Win..."
                      autoFocus={i===0}
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-8">
                <button 
                  onClick={handleNext}
                  disabled={gratitude.some(g => g.length < 3)}
                  className="px-8 py-3 bg-steward-gold text-steward-900 font-bold rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Finalize
                </button>
              </div>
             </div>
          )}

          {/* STEP 5: LAUNCH */}
          {step === 5 && (
            <div className="space-y-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center justify-center h-full">
              <h2 className="text-3xl font-bold uppercase tracking-widest text-white">Prayer for Guidance</h2>
              <p className="text-gray-400 italic font-serif max-w-md mx-auto text-lg leading-relaxed">
                "Lord, establish the work of my hands. Give me the strategy of Heaven for the marketplace of Earth. I am your steward."
              </p>
              
              <button 
                onClick={() => onComplete(vision, gratitude)}
                className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-steward-900 transition-all duration-200 bg-steward-gold font-pj focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-steward-gold rounded hover:bg-white hover:scale-105"
              >
                <span>Amen. Let's Build.</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute -inset-3 rounded-lg bg-steward-gold opacity-20 group-hover:opacity-40 blur-lg transition-opacity duration-200" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};