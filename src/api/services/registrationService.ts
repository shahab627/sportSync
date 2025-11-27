import apiClient from '../client';
import { ENDPOINTS } from '../endpoints';

export interface RegistrationRequest {
  email: string;
  phone: string;
  password: string;
  userType: 'player' | 'owner';
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
  userId?: string;
}

export interface OTPVerificationRequest {
  phone: string;
  otp: string;
}

export interface OTPVerificationResponse {
  success: boolean;
  message: string;
  token?: string;
}

export interface ProfileSetupRequest {
  fullName: string;
  username: string;
  bio?: string;
  profilePhoto?: string;
}

export interface ProfileSetupResponse {
  success: boolean;
  message: string;
}

export interface SportPreferencesRequest {
  sports: Array<{
    sportId: string;
    skillLevel: number;
  }>;
}

export interface SportPreferencesResponse {
  success: boolean;
  message: string;
}

export interface LocationSetupRequest {
  city?: string;
  latitude?: number;
  longitude?: number;
  radius: number;
}

export interface LocationSetupResponse {
  success: boolean;
  message: string;
}

export const registrationService = {
  register: async (
    data: RegistrationRequest,
  ): Promise<RegistrationResponse> => {
    try {
      // For testing, simulate API call
      const response = await apiClient.post<RegistrationResponse>(
        ENDPOINTS.REGISTER,
        data,
      );
      return response.data;
    } catch (error) {
      console.error('Registration failed:', error);
      throw new Error('Registration failed. Please try again.');
    }
  },

  verifyOTP: async (
    data: OTPVerificationRequest,
  ): Promise<OTPVerificationResponse> => {
    try {
      // For testing, simulate API call
      const response = await apiClient.post<OTPVerificationResponse>(
        ENDPOINTS.VERIFY_OTP,
        data,
      );
      return response.data;
    } catch (error) {
      console.error('OTP verification failed:', error);
      throw new Error('OTP verification failed. Please try again.');
    }
  },

  setupProfile: async (
    data: ProfileSetupRequest,
  ): Promise<ProfileSetupResponse> => {
    try {
      // For testing, simulate API call
      const response = await apiClient.post<ProfileSetupResponse>(
        ENDPOINTS.SETUP_PROFILE,
        data,
      );
      return response.data;
    } catch (error) {
      console.error('Profile setup failed:', error);
      throw new Error('Profile setup failed. Please try again.');
    }
  },

  setSportPreferences: async (
    data: SportPreferencesRequest,
  ): Promise<SportPreferencesResponse> => {
    try {
      // For testing, simulate API call
      const response = await apiClient.post<SportPreferencesResponse>(
        ENDPOINTS.SPORT_PREFERENCES,
        data,
      );
      return response.data;
    } catch (error) {
      console.error('Sport preferences setup failed:', error);
      throw new Error('Sport preferences setup failed. Please try again.');
    }
  },

  setupLocation: async (
    data: LocationSetupRequest,
  ): Promise<LocationSetupResponse> => {
    try {
      // For testing, simulate API call
      const response = await apiClient.post<LocationSetupResponse>(
        ENDPOINTS.LOCATION_SETUP,
        data,
      );
      return response.data;
    } catch (error) {
      console.error('Location setup failed:', error);
      throw new Error('Location setup failed. Please try again.');
    }
  },
};
