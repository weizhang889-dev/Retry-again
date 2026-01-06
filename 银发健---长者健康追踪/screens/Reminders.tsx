
import React, { useState } from 'react';

interface RemindersProps {
  onBack: () => void;
}

const Reminders: React.FC<RemindersProps> = ({ onBack }) => {
  const [isMorningEnabled, setIsMorningEnabled] = useState(true);
  const [isQuoteEnabled, setIsQuoteEnabled] = useState(true);

  return (
    <div className="animate-in slide-in-from-left duration-300">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm px-4 pt-6 pb-2">
        <div className="flex items-center justify-between h-14">
          <button onClick={onBack} className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-black/5 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">运动提醒</h1>
          <div className="w-12"></div>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <p className="text-subtext-light text-lg px-2">
          设置每日运动时间。我们会准时提醒您保持活力！
        </p>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/20 text-primary-dark shrink-0">
                <span className="material-symbols-outlined text-3xl">wb_sunny</span>
              </div>
              <div>
                <h2 className="text-lg font-bold">晨间运动</h2>
                <p className="text-sm text-subtext-light">每天</p>
              </div>
            </div>
            <button 
              onClick={() => setIsMorningEnabled(!isMorningEnabled)}
              className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${isMorningEnabled ? 'bg-primary' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 left-1 bg-white size-6 rounded-full transition-transform ${isMorningEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="p-6">
            <div className="flex justify-center items-center relative h-48">
              <div className="absolute w-full h-14 bg-primary/10 rounded-xl pointer-events-none border border-primary/30 z-10"></div>
              <div className="flex-1 flex flex-col items-center justify-center space-y-4 opacity-40">
                <div className="text-2xl font-bold">上午</div>
                <div className="text-2xl font-bold text-slate-900 opacity-100">下午</div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                <div className="text-2xl font-medium opacity-20">08</div>
                <div className="text-4xl font-bold text-slate-900">09</div>
                <div className="text-2xl font-medium opacity-20">10</div>
              </div>
              <div className="text-3xl font-bold text-slate-300 mx-2">:</div>
              <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                <div className="text-2xl font-medium opacity-20">50</div>
                <div className="text-4xl font-bold text-slate-900">00</div>
                <div className="text-2xl font-medium opacity-20">10</div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold ml-1">周期</h3>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex justify-between gap-1">
              {['日', '一', '二', '三', '四', '五', '六'].map((day, idx) => (
                <button key={idx} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  [1, 3, 5].includes(idx) ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-slate-50 text-slate-400'
                }`}>
                  {day}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm text-center text-subtext-light">周一, 周三, 周五</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold ml-1">偏好设置</h3>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
            <div className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-600">
                  <span className="material-symbols-outlined">notifications_active</span>
                </div>
                <div>
                  <span className="block text-base font-medium">提醒音效</span>
                  <span className="text-sm text-subtext-light">温和的钟声</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
            <div 
              className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
              onClick={() => setIsQuoteEnabled(!isQuoteEnabled)}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600">
                  <span className="material-symbols-outlined">format_quote</span>
                </div>
                <div>
                  <span className="block text-base font-medium">每日金句</span>
                  <span className="text-sm text-subtext-light">在通知中显示鼓励的话</span>
                </div>
              </div>
              <button 
                className={`w-11 h-6 rounded-full relative transition-colors duration-300 ${isQuoteEnabled ? 'bg-primary' : 'bg-slate-200'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsQuoteEnabled(!isQuoteEnabled);
                }}
              >
                <div className={`absolute top-1 left-1 bg-white size-4 rounded-full transition-transform ${isQuoteEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </section>

        <button className="w-full bg-primary text-white font-bold text-lg h-14 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">check_circle</span>
          保存设置
        </button>
      </main>
    </div>
  );
};

export default Reminders;
