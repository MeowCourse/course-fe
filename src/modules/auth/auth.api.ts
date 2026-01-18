import { axiosInstance } from "@/lib/axios";
import type { SignInDto, SignInResponse } from "@/modules/auth/auth.types";

export interface RefreshTokenResponse {
  message: string;
  data: {
    accessToken: string;
  };
}

export const signIn = async (payload: SignInDto) => {
  const res = await axiosInstance.post<SignInResponse>("/auth/sign-in", payload);
  console.log("res.data.data", res.data.data);
  return res.data.data;
};

export const refreshToken = async (): Promise<string> => {
  const res = await axiosInstance.post<RefreshTokenResponse>("/auth/refresh-token");
  return res.data.data.accessToken;
};
