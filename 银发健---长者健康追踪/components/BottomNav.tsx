
import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const navItems = [
    { screen: Screen.DASHBOARD, label: '首页', icon: 'home' },
    { screen: Screen.GOAL_SETTING, label: '目标', icon: 'flag' },
    { screen: Screen.PROGRESS, label: '数据', icon: 'monitoring' },
    { screen: Screen.REMINDERS, label: '设置', icon: 'settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-card-dark/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-4 pb-6 pt-3 max-w-md mx-auto">
      <div className="flex justify-between items-end">
        {navItems.map((item) => (
          <button
            key={item.screen}
            onClick={() => onNavigate(item.screen)}
            className={`flex flex-col items-center gap-1 w-16 transition-colors tap-target ${
              activeScreen === item.screen ? 'text-primary' : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            <div className={`p-1.5 rounded-xl w-12 h-8 flex items-center justify-center ${activeScreen === item.screen ? 'bg-primary/10' : ''}`}>
              <span className={`material-symbols-outlined text-[28px] ${activeScreen === item.screen ? 'fill-1' : ''}`}>
                {item.icon}
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
