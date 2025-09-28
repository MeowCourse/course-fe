import { axiosInstance } from '@/lib/axios';
import type { SignInDto, SignInResponse } from './auth.types';

export const signIn = async (payload: SignInDto) => {
  const res = await axiosInstance.post<SignInResponse>('/auth/sign-in', payload);
  return res.data.data;
};

export const refreshToken = async () => {
  const res = await axiosInstance.post<SignInResponse>('/auth/refresh-token');
  return res.data.data;
};
