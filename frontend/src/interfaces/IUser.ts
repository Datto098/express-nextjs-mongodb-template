export interface IUser {
  id: string;
  email: string;
  username: string;
  fullName?: string;
  avatar?: string;
  role: 'admin' | 'user';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ILoginResponse {
  user: IUser;
  accessToken: string;
  refreshToken: string;
}

export default IUser;
