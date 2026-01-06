
import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import { getExerciseSafetyAdvice } from '../services/geminiService';

interface ExerciseDetailProps {
  exercise: Exercise;
  onBack: () => void;
}

const ExerciseDetail: React.FC<ExerciseDetailProps> = ({ exercise, onBack }) => {
  const [seconds, setSeconds] = useState(45);
  const [isActive, setIsActive] = useState(false);
  const [safetyAdvice, setSafetyAdvice] = useState<string | null>(exercise.safetyTip);

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  useEffect(() => {
    const fetchSafety = async () => {
      const advice = await getExerciseSafetyAdvice(exercise.name);
      if (advice) setSafetyAdvice(advice);
    };
    fetchSafety();
  }, [exercise.name]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSeconds(45);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return { mins: String(mins).padStart(2, '0'), secs: String(secs).padStart(2, '0') };
  };

  const time = formatTime(seconds);

  return (
    <div className="animate-in slide-in-from-bottom duration-300">
      <header className="flex items-center justify-between p-5 pt-8 bg-background-light dark:bg-background-dark sticky top-0 z-20">
        <button onClick={onBack} className="flex items-center justify-center size-12 rounded-full bg-white dark:bg-surface-dark shadow-sm text-slate-900 dark:text-white hover:bg-gray-50 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold flex-1 text-center px-2 truncate font-display">
          {exercise.name}
        </h1>
        <button className="flex items-center justify-center size-12 rounded-full bg-white dark:bg-surface-dark shadow-sm text-primary">
          <span className="material-symbols-outlined text-2xl">help</span>
        </button>
      </header>

      <div className="px-5 mb-6">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg bg-slate-200 group">
          <img src={exercise.image} alt={exercise.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="flex items-center justify-center rounded-full size-20 bg-primary/90 text-on-primary shadow-xl backdrop-blur-sm hover:scale-105 transition-transform">
              <span className="material-symbols-outlined filled text-4xl ml-1">play_arrow</span>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-white text-sm font-medium">0:00</span>
              <div className="h-1.5 flex-1 rounded-full bg-white/30 backdrop-blur-sm overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full"></div>
              </div>
              <span className="text-white text-sm font-medium">2:23</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 mb-8">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-center gap-2 font-display">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-20 w-24 items-center justify-center rounded-2xl bg-slate-50 dark:bg-black/40">
                  <p className="text-slate-900 dark:text-white text-5xl font-bold tracking-tighter">{time.mins}</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">分</p>
              </div>
              <span className="text-slate-300 text-4xl font-bold pb-6">:</span>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-20 w-24 items-center justify-center rounded-2xl bg-slate-50 dark:bg-black/40">
                  <p className="text-primary text-5xl font-bold tracking-tighter">{time.secs}</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">秒</p>
              </div>
            </div>
            <button 
              onClick={toggleTimer}
              className={`relative w-full h-16 flex items-center justify-center gap-3 rounded-xl font-bold text-xl shadow-md transition-all active:scale-[0.98] ${
                isActive ? 'bg-orange-100 text-orange-600' : 'bg-primary text-white'
              }`}
            >
              <span className="material-symbols-outlined text-3xl">{isActive ? 'pause_circle' : 'play_circle'}</span>
              <span>{isActive ? '暂停' : '开始计时'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">动作指南</h2>
          <button className="flex items-center gap-2 text-primary font-medium text-sm bg-primary/10 px-3 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-lg">volume_up</span>
            <span>语音指导</span>
          </button>
        </div>
        <div className="space-y-4">
          {exercise.instructions.map((step, idx) => (
            <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white dark:bg-card-dark border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex-shrink-0 flex items-center justify-center size-8 rounded-full bg-primary/20 text-primary font-bold text-lg">{idx + 1}</div>
              <p className="text-slate-700 dark:text-slate-200 text-lg leading-relaxed font-medium">
                {step}
              </p>
            </div>
          ))}

          {safetyAdvice && (
            <div className="mt-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-amber-600 mt-0.5">info</span>
                <p className="text-amber-800 dark:text-amber-200 text-lg leading-snug">
                  <span className="font-bold">安全贴士：</span> {safetyAdvice}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-10 mb-20">
        <button 
          onClick={onBack}
          className="w-full h-16 bg-slate-900 text-white rounded-xl font-bold text-xl shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <span>完成打卡</span>
          <span className="material-symbols-outlined">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default ExerciseDetail;
