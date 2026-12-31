export type TUserRole = "Admin" | "Management" | "Sells" | "Operation" | "SQA";

export type TJwtPayload = {
  id: string;
  role: TUserRole;
  email: string;
  avatar: string;
  firstName: string;
  lastName: string;
  memberId: string;
  memberType: "Leader" | "Member";
};

export type TCurrentLoginUser = {
  id: string;
  role: TUserRole;
  email: string;
  avatar: string;
  firstName: string;
  lastName: string;
  memberId: string;
  memberType: "Leader" | "Member";
  iat: number;
  exp: number;
};

export type TChangePassword = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type TUser = {
  id: string;
  email: string;
  username: string;
  name: string;
  dateOfBirth: string;
  country: string;
  studyField: string;
  avatarUrl: string;
  bio: string;
  role: UserRole;
  accountStatus: AccountStatus;
  timezone: string;
  isVerified?: boolean;
  language?: string;
  lastSeenAt?: string | null;
  lastActiveAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
};
