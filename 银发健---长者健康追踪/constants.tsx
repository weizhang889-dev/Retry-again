
import { Exercise, HealthStat, DailyGoal } from './types';

export const EXERCISES: Exercise[] = [
  {
    id: '1',
    name: '坐姿原地踏步',
    category: '低强度有氧',
    duration: '3 分钟',
    timeOfDay: '上午',
    completed: false,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
    instructions: [
      '坐在稳固的椅子上，背部挺直，双手扶住扶手。',
      '像走路一样，交替抬起左右膝盖。',
      '保持呼吸顺畅，速度要慢且有节奏。'
    ],
    safetyTip: '请确保椅子稳固不带轮子，动作幅度不宜过大。'
  },
  {
    id: '2',
    name: '扶椅提踵 (练小腿)',
    category: '平衡训练',
    duration: '5 分钟',
    timeOfDay: '下午',
    completed: false,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    instructions: [
      '站在椅子背后，双目平视，双手轻扶椅背。',
      '慢慢踮起脚尖，坚持 1-2 秒。',
      '缓慢放下后跟。'
    ],
    safetyTip: '双手必须扶稳椅背，感到头晕请立即坐下。'
  },
  {
    id: '3',
    name: '坐立交替 (起坐练习)',
    category: '核心力量',
    duration: '5 分钟',
    timeOfDay: '下午',
    completed: false,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800',
    instructions: [
      '坐在椅子边缘，双脚平放在地。',
      '躯干微倾，依靠腿部力量慢慢站起。',
      '然后慢慢坐回原位，不要猛然坐下。'
    ],
    safetyTip: '如果站起困难，请用双手推椅子扶手辅助。'
  },
  {
    id: '4',
    name: '脚踝转动',
    category: '灵活性',
    duration: '2 分钟',
    timeOfDay: '晚上',
    completed: true,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800',
    instructions: [
      '坐在椅子上，将一条腿稍稍向前伸。',
      '顺时针和逆时针方向各转动脚踝 10 次。',
      '换另一侧重复。'
    ],
    safetyTip: '转动时力度要轻，感觉到拉伸即可。'
  }
];

export const HEALTH_STATS: HealthStat[] = [
  { label: '肌肉质量', value: '良好', trend: '+5%', icon: 'fitness_center', color: '#13daec' },
  { label: '平衡能力', value: '8/10', trend: '+10%', icon: 'accessibility_new', color: '#13daec' }
];

export const DAILY_GOAL: DailyGoal = {
  title: '每日活动计划',
  target: '15 分钟',
  current: '10 分钟',
  percentage: 66
};
