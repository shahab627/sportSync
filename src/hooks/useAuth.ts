import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { authService } from '../api/services/authService';
import { useAuthStore } from '../store/authStore';
import { storage } from '../utils/storage';
import { LoginRequest, LoginResponse } from '../types/auth.types';

interface UseAuthReturn {
  loginMutation: UseMutationResult<LoginResponse, Error, LoginRequest, unknown>;
  logout: () => Promise<void>;
}

export const useAuth = (): UseAuthReturn => {
  const setUser = useAuthStore(state => state.setUser);
  const logoutStore = useAuthStore(state => state.logout);

  const loginMutation = useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: authService.login,
    onSuccess: async data => {
      await storage.setToken(data.token);
      setUser(data.user);
    },
  });

  const logout = async (): Promise<void> => {
    await authService.logout();
    await storage.removeToken();
    logoutStore();
  };

  return {
    loginMutation,
    logout,
  };
};
