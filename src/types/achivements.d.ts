export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge: string;
  category: string;
  goals: number;
  tasks: number;
  totalMinutes: number;
  streakDays: number;
  createdAt: string;
  updatedAt: string;
  _count: {
    userAchievements: number;
  };
}
