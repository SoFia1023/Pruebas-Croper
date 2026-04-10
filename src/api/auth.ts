import api from './axios';
import type { AuthResponse, LoginData } from '../types';

export const login = async (data: LoginData): Promise<AuthResponse> => {
  const { data: response } = await api.post('/auth/login', data);
  return response;
};

export const register = async (data: LoginData): Promise<void> => {
  await api.post('/auth/register', data);
};