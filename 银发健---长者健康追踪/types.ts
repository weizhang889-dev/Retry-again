
export enum Screen {
  DASHBOARD = 'DASHBOARD',
  PROGRESS = 'PROGRESS',
  EXERCISE_DETAIL = 'EXERCISE_DETAIL',
  GOAL_SETTING = 'GOAL_SETTING',
  REMINDERS = 'REMINDERS'
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  duration: string;
  timeOfDay: string;
  completed: boolean;
  image: string;
  instructions: string[];
  safetyTip: string;
}

export interface HealthStat {
  label: string;
  value: string;
  trend: string;
  icon: string;
  color: string;
}

export interface DailyGoal {
  title: string;
  target: string;
  current: string;
  percentage: number;
}
