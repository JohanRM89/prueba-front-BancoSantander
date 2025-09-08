export interface LoginResponse {
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      username: string;
      role: string;
    };
  };
}

export interface LoginModel {
  username: string;
  password: string;
}
