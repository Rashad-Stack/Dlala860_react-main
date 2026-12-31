export interface ApiUser {
  id: string;
  name: string;
  avatarUrl: string;
}
export interface PerformerMetric {
  user: ApiUser;
  value: number;
  unit: string;
}
export interface StudentRanking {
  rank: number;
  user: ApiUser;
  streak: {
    length: number;
    unit: string;
  };
  study: {
    hours: number;
    minutes: number;
  };
  tasksCompleted: number;
}
export interface TopPerformersResponse {
  topPerformers: {
    thisWeekTop: PerformerMetric | null;
    mostConsistent: PerformerMetric | null;
    risingStar: PerformerMetric | null;
  };
  topStudents: {
    period: "week" | "month" | "year";
    rankings: StudentRanking[];
  };
}
