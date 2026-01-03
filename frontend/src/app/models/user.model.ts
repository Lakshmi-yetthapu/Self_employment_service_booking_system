export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'customer' | 'provider';
  token?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'provider';
}