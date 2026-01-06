
import React from 'react';
import { HEALTH_STATS, DAILY_GOAL } from '../constants';
import { 
  LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, 
  AreaChart, Area 
} from 'recharts';

const muscleData = [
  { name: '一', val: 40 },
  { name: '二', val: 50 },
  { name: '三', val: 45 },
  { name: '四', val: 70 },
  { name: '五', val: 65 },
  { name: '六', val: 85 },
  { name: '日', val: 90 },
];

const balanceData = [
  { name: '一', val: 4 },
  { name: '二', val: 5 },
  { name: '三', val: 5 },
  { name: '四', val: 6 },
  { name: '五', val: 7 },
  { name: '六', val: 8 },
  { name: '日', val: 8 },
];

interface ProgressProps {
  onBack: () => void;
}

const Progress: React.FC<ProgressProps> = ({ onBack }) => {
  return (
    <div className="animate-in slide-in-from-right duration-300">
      <header className="flex items-center justify-between p-6 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-2xl font-bold tracking-tight">我的进度</h1>
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined text-3xl">settings</span>
        </button>
      </header>

      <div className="px-6 pb-2">
        <div className="flex h-14 w-full items-center justify-center rounded-xl bg-[#e7f2f3] dark:bg-card-dark p-1.5 shadow-inner">
          <button className="flex-1 h-full rounded-lg bg-white dark:bg-primary/20 shadow-sm transition-all">
            <span className="text-primary-dark dark:text-primary font-bold text-lg">本周</span>
          </button>
          <button className="flex-1 h-full rounded-lg transition-all">
            <span className="text-subtext-light dark:text-subtext-dark font-bold text-lg">本月</span>
          </button>
        </div>
      </div>

      <div className="px-6 py-4 text-center">
        <h2 className="text-2xl font-bold leading-snug">
          太棒了，玛莎！ <br/><span className="text-primary-dark dark:text-primary">你本周的体能提升了 15%</span>。
        </h2>
      </div>

      <div className="px-6 py-2 mb-6">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500 fill-current text-3xl">local_fire_department</span>
              <span className="text-xl font-bold">5 天连胜！</span>
            </div>
            <span className="text-sm font-medium text-subtext-light bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">10月12日 - 18日</span>
          </div>
          <div className="flex justify-between items-center px-1">
            {['一', '二', '三', '四', '五', '六', '日'].map((day, i) => (
              <div key={day} className={`flex flex-col items-center gap-2 ${i > 4 ? 'opacity-50' : ''}`}>
                <span className="text-xs font-semibold text-subtext-light">{day}</span>
                {i < 4 ? (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-md shadow-primary/30">
                    <span className="material-symbols-outlined text-lg">check</span>
                  </div>
                ) : i === 4 ? (
                  <div className="w-10 h-10 rounded-full border-4 border-primary flex items-center justify-center bg-white dark:bg-card-dark text-text-light dark:text-text-dark font-bold relative">
                    18
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <h3 className="text-lg font-bold mb-4 px-1">健康指标</h3>
        <div className="grid grid-cols-1 gap-5">
          {/* Muscle Card */}
          <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary-dark">fitness_center</span>
                  <p className="text-base font-medium text-subtext-light">肌肉质量</p>
                </div>
                <p className="text-3xl font-extrabold">良好</p>
              </div>
              <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_up</span> +5%
              </span>
            </div>
            <div className="h-24 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={muscleData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#13daec" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#13daec" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="val" stroke="#13daec" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Balance Card */}
          <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary-dark">accessibility_new</span>
                  <p className="text-base font-medium text-subtext-light">平衡能力</p>
                </div>
                <p className="text-3xl font-extrabold">8<span className="text-xl text-subtext-light">/10</span></p>
              </div>
              <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-base">trending_up</span> +10%
              </span>
            </div>
            <div className="h-24 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={balanceData}>
                  <Bar dataKey="val" fill="#13daec" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 bg-white dark:bg-card-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary-dark">directions_walk</span>
                <p className="text-sm font-medium text-subtext-light">灵活性</p>
              </div>
              <p className="text-xl font-bold leading-tight mb-2">日益轻松</p>
              <div className="h-1 w-full bg-slate-100 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-primary w-[75%] rounded-full"></div>
              </div>
            </div>
            <div className="flex-1 bg-white dark:bg-card-dark rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary-dark">bolt</span>
                <p className="text-sm font-medium text-subtext-light">核心力量</p>
              </div>
              <p className="text-xl font-bold leading-tight mb-2">第 2 级</p>
              <div className="flex gap-1 mt-2">
                <span className="h-2 w-2 rounded-full bg-primary"></span>
                <span className="h-2 w-2 rounded-full bg-primary"></span>
                <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700"></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <div className="relative overflow-hidden bg-primary/10 dark:bg-primary/5 rounded-2xl p-6 border-2 border-primary/20">
          <div className="flex justify-between items-center relative z-10">
            <div className="flex-1">
              <p className="text-sm font-bold text-primary-dark uppercase tracking-wide mb-1">今日挑战</p>
              <h4 className="text-2xl font-bold">{DAILY_GOAL.title}</h4>
              <p className="text-subtext-light mt-1 font-medium">已完成 {DAILY_GOAL.current}</p>
            </div>
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-primary/20" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray={`${DAILY_GOAL.percentage}, 100`} strokeLinecap="round" className="text-primary transition-all duration-1000" />
              </svg>
              <span className="absolute text-sm font-bold">{DAILY_GOAL.percentage}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">share</span>
          与家人分享进度
        </button>
      </div>
    </div>
  );
};

export default Progress;
