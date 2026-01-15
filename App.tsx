
import React, { useState } from 'react';
import { 
  QrCode, 
  Users, 
  Timer as TimerIcon, 
  Dices, 
  Home,
  ChevronLeft
} from 'lucide-react';
import QRGenerator from './components/QRGenerator';
import RandomPicker from './components/RandomPicker';
import ClassroomTimer from './components/ClassroomTimer';
import DiceRoller from './components/DiceRoller';

type Tool = 'home' | 'qr' | 'random' | 'timer' | 'dice';

const App: React.FC = () => {
  const [currentTool, setCurrentTool] = useState<Tool>('home');

  const renderTool = () => {
    switch (currentTool) {
      case 'qr': return <QRGenerator onBack={() => setCurrentTool('home')} />;
      case 'random': return <RandomPicker onBack={() => setCurrentTool('home')} />;
      case 'timer': return <ClassroomTimer onBack={() => setCurrentTool('home')} />;
      case 'dice': return <DiceRoller onBack={() => setCurrentTool('home')} />;
      default: return renderHome();
    }
  };

  const renderHome = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">교실 만능 도구함</h1>
      <p className="text-slate-600 mb-12">선생님과 학생을 위한 스마트한 교실 도구</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <MenuCard 
          icon={<QrCode size={48} className="text-blue-500" />}
          title="QR 생성기"
          description="URL을 입력하면 즉석에서 QR 코드가 생성됩니다."
          onClick={() => setCurrentTool('qr')}
        />
        <MenuCard 
          icon={<Users size={48} className="text-green-500" />}
          title="랜덤 뽑기"
          description="명단을 입력하고 무작위로 학생을 뽑습니다."
          onClick={() => setCurrentTool('random')}
        />
        <MenuCard 
          icon={<TimerIcon size={48} className="text-orange-500" />}
          title="스탑워치"
          description="최대 60분까지 정밀한 타이머 기능을 지원합니다."
          onClick={() => setCurrentTool('timer')}
        />
        <MenuCard 
          icon={<Dices size={48} className="text-purple-500" />}
          title="주사위 뽑기"
          description="교실 활동에 필요한 디지털 주사위를 굴립니다."
          onClick={() => setCurrentTool('dice')}
        />
      </div>
      
      <footer className="mt-16 text-slate-400 text-sm">
        © 2024 Classroom Toolkit - Built for Education
      </footer>
    </div>
  );

  return (
    <div className="antialiased text-slate-900">
      {renderTool()}
    </div>
  );
};

interface MenuCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ icon, title, description, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-xl hover:-translate-y-1 active:scale-95 group"
  >
    <div className="mb-4 transform transition-transform group-hover:scale-110">
      {icon}
    </div>
    <h2 className="text-xl font-bold text-slate-800 mb-2">{title}</h2>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </button>
);

export default App;
