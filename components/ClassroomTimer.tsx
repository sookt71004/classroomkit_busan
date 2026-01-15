
import React, { useState, useEffect, useRef } from 'react';
import { Home, Play, Pause, RotateCcw, BellRing, Volume2, VolumeX } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const ClassroomTimer: React.FC<Props> = ({ onBack }) => {
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let interval: number | null = null;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      if (!isMuted && audioRef.current) {
        audioRef.current.play().catch(e => console.log('Audio play error:', e));
      }
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, isMuted]);

  const toggleTimer = () => {
    if (timeLeft > 0) {
      setIsActive(!isActive);
      setIsFinished(false);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(0);
    setIsFinished(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const setPreset = (mins: number) => {
    setTimeLeft(mins * 60);
    setIsActive(false);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progress = timeLeft === 0 ? 0 : (timeLeft / (60 * 60)) * 100; // Mock total max 60 min

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" loop />
      
      <header className="flex items-center justify-between p-4 bg-slate-800/50 backdrop-blur-md">
        <button onClick={onBack} className="flex items-center text-slate-300 hover:text-white transition-colors">
          <Home size={20} className="mr-2" />
          <span className="font-medium">홈으로</span>
        </button>
        <h2 className="text-xl font-bold text-orange-400">스탑워치</h2>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-full hover:bg-slate-700 transition-colors"
        >
          {isMuted ? <VolumeX /> : <Volume2 />}
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-xl space-y-12">
          
          {/* Display */}
          <div className={`relative flex flex-col items-center justify-center transition-all duration-500 ${isFinished ? 'scale-110' : ''}`}>
            {isFinished && (
              <div className="absolute -top-12 animate-bounce text-orange-400 flex items-center">
                <BellRing size={32} className="mr-2" />
                <span className="text-xl font-bold">시간 종료!</span>
              </div>
            )}
            
            <div className={`text-[12rem] md:text-[16rem] font-mono leading-none tracking-tighter ${isFinished ? 'text-red-500' : 'text-white'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-8">
            <button
              onClick={resetTimer}
              className="p-6 bg-slate-800 rounded-full hover:bg-slate-700 transition-all active:scale-90"
              title="리셋"
            >
              <RotateCcw size={40} />
            </button>
            <button
              onClick={toggleTimer}
              disabled={timeLeft === 0 && !isFinished}
              className={`p-10 rounded-full transition-all active:scale-95 shadow-2xl ${
                isActive 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-orange-500 hover:bg-orange-600'
              } disabled:opacity-30`}
            >
              {isActive ? <Pause size={48} fill="currentColor" /> : <Play size={48} fill="currentColor" className="ml-2" />}
            </button>
          </div>

          {/* Presets */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 pt-8">
            {[1, 3, 5, 10, 30, 60].map((m) => (
              <button
                key={m}
                onClick={() => setPreset(m)}
                className="py-3 px-4 bg-slate-800 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-all text-slate-400"
              >
                {m}분
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="h-2 w-full bg-slate-800 overflow-hidden">
        <div 
          className="h-full bg-orange-500 transition-all duration-1000 ease-linear"
          style={{ width: `${(timeLeft / 3600) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default ClassroomTimer;
