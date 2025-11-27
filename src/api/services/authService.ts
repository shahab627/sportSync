import apiClient from '../client';
import { ENDPOINTS } from '../endpoints';
import { LoginRequest, LoginResponse, User } from '../../types/auth.types';

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await apiClient.post<User>(ENDPOINTS.LOGIN, data);

      const user = response.data;

      return {
        user,
        token: `token_${user.id}`,
      };
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Login failed. Please check your credentials.');
    }
  },

  logout: async (): Promise<void> => {
    return Promise.resolve();
  },
};
