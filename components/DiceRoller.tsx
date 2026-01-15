
import React, { useState } from 'react';
import { Home, RefreshCw } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const DiceRoller: React.FC<Props> = ({ onBack }) => {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    
    // Animate random values before settling
    let counter = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      counter++;
      if (counter > 10) {
        clearInterval(interval);
        setDiceValue(Math.floor(Math.random() * 6) + 1);
        setIsRolling(false);
      }
    }, 80);
  };

  const DiceIcon = ({ value }: { value: number }) => {
    const dots = Array(9).fill(false);
    
    // Dot patterns for dice faces
    const patterns: Record<number, number[]> = {
      1: [4],
      2: [0, 8],
      3: [0, 4, 8],
      4: [0, 2, 6, 8],
      5: [0, 2, 4, 6, 8],
      6: [0, 2, 3, 5, 6, 8]
    };

    patterns[value].forEach(idx => dots[idx] = true);

    return (
      <div className={`w-48 h-48 bg-white rounded-3xl shadow-2xl p-6 grid grid-cols-3 gap-3 transition-transform duration-100 ${isRolling ? 'rotate-[360deg] scale-90' : 'rotate-0 scale-100'}`}>
        {dots.map((active, i) => (
          <div key={i} className="flex items-center justify-center">
            {active && <div className="w-8 h-8 bg-slate-800 rounded-full shadow-inner" />}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col">
      <header className="flex items-center justify-between p-4 bg-white border-b sticky top-0 z-10">
        <button onClick={onBack} className="flex items-center text-slate-600 hover:text-purple-600 transition-colors">
          <Home size={20} className="mr-2" />
          <span className="font-medium">홈으로</span>
        </button>
        <h2 className="text-xl font-bold">주사위 뽑기</h2>
        <div className="w-20"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center space-y-12">
          
          <div className={`transform transition-all duration-500 ${isRolling ? 'rotate-12 scale-110' : ''}`}>
             <DiceIcon value={diceValue} />
          </div>

          <div className="text-center space-y-4">
            <p className="text-6xl font-black text-purple-600">{diceValue}</p>
            <button
              onClick={rollDice}
              disabled={isRolling}
              className="group relative px-12 py-5 bg-purple-600 text-white rounded-full text-2xl font-bold hover:bg-purple-700 transition-all active:scale-95 shadow-xl shadow-purple-200 disabled:opacity-50"
            >
              <div className="flex items-center gap-3">
                <RefreshCw size={28} className={`${isRolling ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                주사위 굴리기
              </div>
            </button>
          </div>

          <div className="bg-white/50 backdrop-blur p-4 rounded-2xl border border-purple-100 text-purple-400 text-sm">
            화면을 누르거나 버튼을 클릭해서 주사위를 굴리세요!
          </div>
        </div>
      </main>
    </div>
  );
};

export default DiceRoller;
