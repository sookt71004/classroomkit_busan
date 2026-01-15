
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Home, Download, Copy, Check } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const QRGenerator: React.FC<Props> = ({ onBack }) => {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="flex items-center justify-between p-4 border-b">
        <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors">
          <Home size={20} className="mr-2" />
          <span className="font-medium">홈으로</span>
        </button>
        <h2 className="text-xl font-bold">QR 생성기</h2>
        <div className="w-20"></div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
        <div className="w-full space-y-8">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 text-center">
              연결할 URL을 입력하세요
            </label>
            <div className="relative">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full p-4 pr-12 text-lg border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all shadow-inner"
              />
              <button 
                onClick={handleCopy}
                disabled={!url}
                className="absolute right-3 top-3 p-2 text-slate-400 hover:text-blue-500 disabled:opacity-30"
              >
                {copied ? <Check size={24} className="text-green-500" /> : <Copy size={24} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center bg-slate-50 p-12 rounded-3xl border-2 border-dashed border-slate-200 min-h-[350px]">
            {url ? (
              <div className="bg-white p-6 rounded-2xl shadow-lg animate-in fade-in zoom-in duration-300">
                <QRCodeSVG value={url} size={256} includeMargin={true} />
              </div>
            ) : (
              <div className="text-center text-slate-400 space-y-2">
                <div className="flex justify-center mb-4 opacity-20">
                  <Download size={80} />
                </div>
                <p>URL을 입력하면 이곳에 QR 코드가 표시됩니다.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default QRGenerator;
