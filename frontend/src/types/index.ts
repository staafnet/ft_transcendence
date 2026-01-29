export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  status: 'OFFLINE' | 'ONLINE' | 'IN_GAME';
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  bio?: string;
  level: number;
  xp: number;
  wins: number;
  losses: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token?: string;
}
