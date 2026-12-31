export interface TUser {
  id: string;
  email: string;
  username: string;
  name: string;
  dateOfBirth: string;
  country: string;
  countryFlag: string;
  studyField: string;
  avatarUrl: string;
  bio: string;
  role: string;
  accountStatus: string;
  timezone: string;
  friendCount: {
    receivedFriendRequests: number;
    sentFriendRequests: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TRoomMembership {
  id: string;
  roomId: string;
  userId: string;
  role: "OWNER" | "MODERATOR" | "MEMBER";
  status: "ACTIVE" | "INACTIVE";
  joinedAt: string;
  leftAt?: string | null;
  createdAt: string;
  user?: TUser;
}

export interface TRoom {
  id: string;
  creatorId: string;
  name: string;
  topic: string;
  description: string;
  privacy: "PUBLIC" | "PRIVATE";
  roomType: "SOLO_STUDY" | "OPEN_STUDY" | "GROUP_STUDY" | "POMODORO";
  capacity: number;
  accessCode: string | null;
  thumbnailUrl: string | null;
  isFeatured: boolean;
  focusMinutes: number;
  breakMinutes: number;
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
  creator: TUser;
  memberships: Array<{ user: TUser }>;
}

export type TRoomsResponse = TRoom[];

export interface TRoomGoal {
  id: string;
  roomId: string;
  title: string;
  topic: string;
  category: string;
  targetSessions: number;
  targetMinutes: number;
  dueAt: string;
  description: string;
}

export interface TRoomTaskCompletion {
  id: string;
  taskId: string;
  userId: string;
  studySessionId: string;
  completedAt: string;
  timeSpent: number | null;
  notes: string | null;
}

export interface TRoomTask {
  id: string;
  roomId: string;
  title: string;
  description: string | null;
  dueAt: string | null;
  estimatedMinutes: number | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  orderIndex: number;
  priority: string;
  status: string;
  completions: TRoomTaskCompletion[];
}
