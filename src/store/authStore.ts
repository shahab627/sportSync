import { create } from 'zustand';
import { AuthState, User } from '../types/auth.types';

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: false,

  setUser: (user: User) =>
    set({
      user,
      isAuthenticated: true,
    }),
  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),
}));
