
import React, { useState } from 'react';

interface GoalSettingProps {
  onBack: () => void;
  onFinish: () => void;
}

const GoalSetting: React.FC<GoalSettingProps> = ({ onBack, onFinish }) => {
  const [days, setDays] = useState(3);
  const [selectedGoal, setSelectedGoal] = useState('平衡');

  const goals = [
    { name: '改善平衡', icon: 'accessibility_new', desc: '预防跌倒，行走更稳健。', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=200' },
    { name: '增强力量', icon: 'fitness_center', desc: '强健肌肉，轻松应对日常家务。', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=200' },
    { name: '提升灵活性', icon: 'directions_walk', desc: '让身体更舒展，减少僵硬感。', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=200' },
  ];

  return (
    <div className="animate-in slide-in-from-right duration-300">
      <div className="sticky top-0 z-50 flex items-center justify-between bg-white/95 dark:bg-card-dark/95 backdrop-blur-sm p-4 border-b border-gray-200">
        <button onClick={onBack} className="flex size-12 items-center justify-center rounded-full transition-colors active:bg-gray-100">
          <span className="material-symbols-outlined text-3xl">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold">设定健康目标</h1>
        <button className="text-primary font-bold px-4 h-12">说明</button>
      </div>

      <main className="p-4 space-y-8">
        <section>
          <h2 className="text-3xl font-bold mb-2">您最想关注哪方面？</h2>
          <p className="text-subtext-light text-lg">请选择一个您最希望优先改善的领域。</p>
        </section>

        <section className="space-y-4">
          {goals.map((goal) => (
            <label key={goal.name} className="block group cursor-pointer relative">
              <input 
                type="radio" 
                name="goal" 
                className="peer sr-only" 
                checked={selectedGoal === goal.name}
                onChange={() => setSelectedGoal(goal.name)}
              />
              <div className="flex items-center gap-4 rounded-2xl bg-white dark:bg-card-dark p-5 shadow-sm border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-primary text-3xl">{goal.icon}</span>
                    <p className="text-xl font-bold">{goal.name}</p>
                  </div>
                  <p className="text-subtext-light font-medium">{goal.desc}</p>
                </div>
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <img src={goal.img} alt={goal.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-1 opacity-0 scale-75 peer-checked:opacity-100 peer-checked:scale-100 transition-all">
                  <span className="material-symbols-outlined text-xl font-bold">check</span>
                </div>
              </div>
            </label>
          ))}
        </section>

        <section className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm text-center">
          <h3 className="text-xl font-bold mb-6">每周运动几天？</h3>
          <div className="flex items-center justify-center gap-8">
            <button 
              onClick={() => setDays(Math.max(1, days - 1))}
              className="size-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-3xl font-bold">remove</span>
            </button>
            <div className="flex flex-col items-center min-w-[100px]">
              <span className="text-5xl font-bold text-primary">{days}</span>
              <span className="text-base font-medium text-slate-400 mt-1">天</span>
            </div>
            <button 
              onClick={() => setDays(Math.min(7, days + 1))}
              className="size-14 rounded-full bg-primary flex items-center justify-center text-white shadow-md active:scale-95"
            >
              <span className="material-symbols-outlined text-3xl font-bold">add</span>
            </button>
          </div>
          <div className="mt-6 flex items-start gap-3 bg-primary/5 p-4 rounded-xl text-left">
            <span className="material-symbols-outlined text-primary shrink-0">tips_and_updates</span>
            <p className="text-sm font-medium text-slate-700">
              <span className="font-bold text-primary block mb-0.5">从小处开始！</span>
              我们建议初学者每周练习 2-3 天，这样既能养成习惯，又不会感到过于疲劳。
            </p>
          </div>
        </section>

        <button 
          onClick={onFinish}
          className="w-full bg-primary hover:bg-primary-dark text-white text-xl font-bold py-5 rounded-2xl shadow-lg transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
        >
          确认目标
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </main>
    </div>
  );
};

export default GoalSetting;
