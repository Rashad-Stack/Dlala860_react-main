export interface ProgressCardData {
    studyTime: {
        total: number;
        today: number;
    };
    streaks: {
        current: number;
        longest: number;
    };
    focusTimePercentage: number;
    tasks: {
        completed: number;
        total: number;
        completionRate: number;
    };
}

// Chart Data Types
export interface DayMinutes {
    day: string;
    minutes: number;
}

export interface WeeklyTimeDistribution {
    week: string;
    timeDistribution: DayMinutes[];
    startDate: string;
}

export interface ProgressChartResponse {
    weeklyStudyTimeDistribution: DayMinutes[];
    lastFourWeeksStudyTime: WeeklyTimeDistribution[];
}

// Room Type Distribution
export interface RoomTypeDistribution {
    type: string;
    value: number;
}

// Recent Study Session
export interface RecentStudySession {
    id: string;
    name: string;
    membersCount: number;
}

// Main Progress Response
export interface ProgressResponse {
    progressCard: ProgressCardData;
    roomTypeDistribution: RoomTypeDistribution[];
    recentStudySessions: RecentStudySession[];
}
