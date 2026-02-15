export interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  level: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  hearts: number;
  role: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginRequest {
  usernameOrEmail: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  user: User;
}
