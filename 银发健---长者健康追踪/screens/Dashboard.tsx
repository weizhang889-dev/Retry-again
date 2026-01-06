
import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import { EXERCISES } from '../constants';
import { getDailyEncouragement } from '../services/geminiService';

interface DashboardProps {
  onSelectExercise: (ex: Exercise) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectExercise }) => {
  const [encouragement, setEncouragement] = useState("太棒了，玛莎！您今天的精神头真好。");
  const nextExercise = EXERCISES.find(e => !e.completed) || EXERCISES[0];

  useEffect(() => {
    const fetchEncouragement = async () => {
      const msg = await getDailyEncouragement("玛莎", 40);
      setEncouragement(msg);
    };
    fetchEncouragement();
  }, []);

  const completedCount = EXERCISES.filter(e => e.completed).length;
  const totalCount = EXERCISES.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="flex items-center justify-between p-6 pt-8 pr-20">
        <div className="flex items-center gap-4">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-full border-2 border-primary">
            <img src="https://picsum.photos/id/1027/200/200" alt="头像" className="object-cover w-full h-full" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-subtext-light dark:text-subtext-dark">早安，</h2>
            <h1 className="text-2xl font-bold leading-tight">玛莎</h1>
          </div>
        </div>
      </header>

      <section className="px-6 pb-2">
        <h2 className="text-3xl font-bold">10月24日，周一</h2>
        <p className="text-lg text-subtext-light dark:text-subtext-dark mt-1 font-medium">今天想简单活动一下吗？</p>
      </section>

      <section className="p-6">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">今日进展</h3>
            <span className="bg-primary/20 text-primary-dark dark:text-primary px-3 py-1 rounded-full text-sm font-bold">{progressPercent}% 已完成</span>
          </div>
          <div className="relative w-full h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-3">
            <div className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="text-subtext-light dark:text-subtext-dark text-base font-medium">
            您已完成 <strong className="text-text-light dark:text-text-dark">{totalCount} 项中的 {completedCount} 项</strong> 练习。
          </p>
        </div>
      </section>

      <section className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-primary">play_circle</span>
          <h3 className="text-xl font-bold">建议开始</h3>
        </div>
        <div 
          onClick={() => onSelectExercise(nextExercise)}
          className="group relative overflow-hidden rounded-2xl bg-white dark:bg-card-dark shadow-md border border-slate-100 dark:border-slate-800 transition-transform active:scale-[0.98] cursor-pointer"
        >
          <div className="relative h-48 w-full">
            <img src={nextExercise.image} alt={nextExercise.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block px-3 py-1 bg-primary text-text-light text-sm font-bold rounded-lg mb-2">{nextExercise.duration}</span>
              <h4 className="text-white text-2xl font-bold drop-shadow-md">{nextExercise.name}</h4>
              <p className="text-white/90 text-base font-medium">{nextExercise.category}</p>
            </div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm text-subtext-light dark:text-subtext-dark font-medium uppercase tracking-wide">慢一点也没关系</span>
              <span className="text-lg font-bold">安全第一</span>
            </div>
            <button className="bg-primary hover:bg-cyan-400 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 flex items-center gap-2 transition-all">
              开始
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-6">
        <h3 className="text-xl font-bold mb-4 mt-2">今日轻量计划</h3>
        <div className="flex flex-col gap-4">
          {EXERCISES.map((ex) => (
            <div 
              key={ex.id}
              onClick={() => onSelectExercise(ex)}
              className={`flex items-center p-4 rounded-xl shadow-sm border cursor-pointer transition-all active:scale-[0.98] ${
                ex.completed 
                ? 'bg-primary/5 border-primary/20 opacity-80' 
                : 'bg-white dark:bg-card-dark border-slate-100 dark:border-slate-800'
              }`}
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                ex.completed ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'
              }`}>
                <span className="material-symbols-outlined text-2xl">
                  {ex.completed ? 'check' : 
                   ex.category === '灵活性' ? 'accessibility' : 
                   ex.category === '平衡训练' ? 'directions_run' : 
                   ex.category === '核心力量' ? 'bolt' : 'fitness_center'}
                </span>
              </div>
              <div className="ml-4 grow">
                <h4 className={`text-lg font-bold ${ex.completed ? 'line-through text-subtext-light' : ''}`}>{ex.name}</h4>
                <p className="text-subtext-light dark:text-subtext-dark text-sm">{ex.duration} • {ex.timeOfDay}</p>
              </div>
              <button className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-primary">
                <span className="material-symbols-outlined">play_arrow</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="px-6 pb-12 text-center">
        <p className="text-sm italic text-subtext-light dark:text-subtext-dark bg-primary/5 py-3 px-4 rounded-lg inline-block">
          "{encouragement}"
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
