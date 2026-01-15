
import React, { useState, useCallback, useMemo } from 'react';
import { Home, UserPlus, RotateCcw, Trash2, List } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const RandomPicker: React.FC<Props> = ({ onBack }) => {
  const [inputText, setInputText] = useState('');
  const [candidates, setCandidates] = useState<string[]>([]);
  const [remaining, setRemaining] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [currentPick, setCurrentPick] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const applyList = () => {
    const list = inputText
      .split('\n')
      .map(name => name.trim())
      .filter(name => name !== '');
    
    setCandidates(list);
    setRemaining(list);
    setPicked([]);
    setCurrentPick(null);
  };

  const pickRandom = useCallback(() => {
    if (remaining.length === 0) return;
    
    setIsPicking(true);
    setCurrentPick(null);

    // Visual effect delay
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * remaining.length);
      const selected = remaining[randomIndex];
      
      setRemaining(prev => prev.filter((_, idx) => idx !== randomIndex));
      setPicked(prev => [selected, ...prev]);
      setCurrentPick(selected);
      setIsPicking(false);
    }, 600);
  }, [remaining]);

  const reset = () => {
    setRemaining([...candidates]);
    setPicked([]);
    setCurrentPick(null);
  };

  const clear = () => {
    setInputText('');
    setCandidates([]);
    setRemaining([]);
    setPicked([]);
    setCurrentPick(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="flex items-center justify-between p-4 bg-white border-b sticky top-0 z-10">
        <button onClick={onBack} className="flex items-center text-slate-600 hover:text-green-600 transition-colors">
          <Home size={20} className="mr-2" />
          <span className="font-medium">홈으로</span>
        </button>
        <h2 className="text-xl font-bold">랜덤 뽑기</h2>
        <div className="w-20"></div>
      </header>

      <main className="flex-1 p-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Setup */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border space-y-4">
          <h3 className="text-lg font-bold flex items-center">
            <List size={20} className="mr-2 text-green-500" />
            명단 입력
          </h3>
          <p className="text-sm text-slate-500">엑셀 명단을 복사해 붙여넣거나 한 줄에 한 명씩 이름을 입력하세요.</p>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="김철수&#10;이영희&#10;박지민..."
            className="w-full h-64 p-4 border rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none font-medium"
          />
          <div className="flex gap-2">
            <button
              onClick={applyList}
              className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all active:scale-95 shadow-lg shadow-green-100"
            >
              명단 적용하기
            </button>
            <button
              onClick={clear}
              className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
              title="초기화"
            >
              <Trash2 size={24} />
            </button>
          </div>
          <div className="pt-4 border-t">
            <p className="text-sm font-medium text-slate-600">전체 인원: {candidates.length}명</p>
          </div>
        </div>

        {/* Center: Picker */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border flex flex-col items-center justify-center min-h-[400px] text-center">
            {currentPick ? (
              <div className="animate-in zoom-in duration-300">
                <p className="text-green-600 font-bold text-xl mb-4">당첨!</p>
                <h4 className="text-7xl font-extrabold text-slate-800 tracking-tight break-all px-4">
                  {currentPick}
                </h4>
              </div>
            ) : isPicking ? (
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mb-6"></div>
                <p className="text-2xl font-bold text-slate-400 animate-pulse">두근두근... 뽑는 중!</p>
              </div>
            ) : candidates.length > 0 ? (
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-300 mb-8">준비되었습니다</p>
                <button
                  onClick={pickRandom}
                  disabled={remaining.length === 0}
                  className="px-12 py-6 bg-slate-800 text-white rounded-2xl text-2xl font-black hover:bg-slate-900 transition-all active:scale-95 shadow-2xl disabled:opacity-30"
                >
                  {remaining.length > 0 ? '학생 뽑기' : '모두 뽑았습니다'}
                </button>
              </div>
            ) : (
              <p className="text-slate-400 text-lg">왼쪽에서 명단을 먼저 입력해주세요</p>
            )}

            {remaining.length === 0 && candidates.length > 0 && !isPicking && (
              <button 
                onClick={reset}
                className="mt-8 flex items-center text-green-600 font-bold hover:underline"
              >
                <RotateCcw size={18} className="mr-1" />
                명단 다시 쓰기
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">남은 인원 ({remaining.length})</h5>
              <div className="flex flex-wrap gap-2">
                {remaining.length === 0 && <span className="text-sm text-slate-300 italic">없음</span>}
                {remaining.slice(0, 10).map((n, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">{n}</span>
                ))}
                {remaining.length > 10 && <span className="text-xs text-slate-400">외 {remaining.length - 10}명...</span>}
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">방금 뽑힌 명단 ({picked.length})</h5>
              <div className="flex flex-wrap gap-2">
                {picked.length === 0 && <span className="text-sm text-slate-300 italic">없음</span>}
                {picked.slice(0, 10).map((n, i) => (
                  <span key={i} className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs font-medium border border-green-100">{n}</span>
                ))}
                {picked.length > 10 && <span className="text-xs text-slate-400">외 {picked.length - 10}명...</span>}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RandomPicker;
