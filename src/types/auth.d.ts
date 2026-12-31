export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterDto {
  email: string;
  username: string;
  passwordHash: string;
  name: string;
  // dateOfBirth?: string;
  country?: string;
  studyField?: string;
  avatarUrl?: string;
  bio?: string;
  role?: UserRole;
  accountStatus?: AccountStatus;
  timezone?: string;
}

export interface RegisterResponse {
  userId: string;
}
