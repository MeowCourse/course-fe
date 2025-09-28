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