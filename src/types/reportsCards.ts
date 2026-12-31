export interface TodayStats {
  hours: number;
  minutes: number;
  totalMinutes: number;
  comparison: number;
  comparisonText: string;
}

export interface WeekStats {
  hours: number;
  totalMinutes: number;
  comparison: number;
  comparisonText: string;
}

export interface SessionStats {
  count: number;
  text: string;
}

export interface RankStats {
  position: number;
  text: string;
  topPercentage: string;
}

export interface ReportsCardsData {
  today: TodayStats;
  thisWeek: WeekStats;
  session: SessionStats;
  rank: RankStats;
}

export interface ReportsCardsResponse {
  status: string;
  message: string;
  data: ReportsCardsData;
}
