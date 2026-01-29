
import { axiosInstance } from '@/lib/axios';

export interface SignInDto {
  email: string;
  password: string;
}

export interface UserDto {
  id: string;
  email: string;
  username: string;
  role: string;
  firstName: string;
  lastName: string;
}

export interface SignInResponse {
  message: string;
  data: {
    accessToken: string;
    user: UserDto;
  };
}

export interface RefreshTokenResponse {
  message: string;
  data: {
    accessToken: string;
  };
}

export const signIn = async (payload: SignInDto) => {
  const res = await axiosInstance.post<SignInResponse>('/auth/sign-in', payload);
  console.log(res)
  console.log('res.data.data', res.data.data);
  return res.data.data;
};

export const refreshToken = async (): Promise<string> => {
  const res = await axiosInstance.post<RefreshTokenResponse>('/auth/refresh-token');
  return res.data.data.accessToken;
};
