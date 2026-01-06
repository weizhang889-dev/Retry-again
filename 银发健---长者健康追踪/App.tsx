
import React, { useState, useEffect } from 'react';
import { Screen, Exercise } from './types';
import { EXERCISES, DAILY_GOAL } from './constants';
import Dashboard from './screens/Dashboard';
import Progress from './screens/Progress';
import ExerciseDetail from './screens/ExerciseDetail';
import GoalSetting from './screens/GoalSetting';
import Reminders from './screens/Reminders';
import BottomNav from './components/BottomNav';
import MusicPlayer from './components/MusicPlayer';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.DASHBOARD);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const navigateTo = (screen: Screen, exercise?: Exercise) => {
    if (exercise) setSelectedExercise(exercise);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.DASHBOARD:
        return <Dashboard onSelectExercise={(ex) => navigateTo(Screen.EXERCISE_DETAIL, ex)} />;
      case Screen.PROGRESS:
        return <Progress onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.EXERCISE_DETAIL:
        return selectedExercise ? (
          <ExerciseDetail 
            exercise={selectedExercise} 
            onBack={() => setCurrentScreen(Screen.DASHBOARD)} 
          />
        ) : <Dashboard onSelectExercise={(ex) => navigateTo(Screen.EXERCISE_DETAIL, ex)} />;
      case Screen.GOAL_SETTING:
        return <GoalSetting onBack={() => setCurrentScreen(Screen.DASHBOARD)} onFinish={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.REMINDERS:
        return <Reminders onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      default:
        return <Dashboard onSelectExercise={(ex) => navigateTo(Screen.EXERCISE_DETAIL, ex)} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark max-w-md mx-auto shadow-2xl flex flex-col relative overflow-hidden">
      <MusicPlayer />
      
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {renderScreen()}
      </main>
      
      <BottomNav 
        activeScreen={currentScreen} 
        onNavigate={navigateTo} 
      />
    </div>
  );
};

export default App;
