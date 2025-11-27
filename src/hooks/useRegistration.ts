import { useMutation, UseMutationResult } from '@tanstack/react-query';
import {
  registrationService,
  RegistrationRequest,
  RegistrationResponse,
  OTPVerificationRequest,
  OTPVerificationResponse,
  ProfileSetupRequest,
  ProfileSetupResponse,
  SportPreferencesRequest,
  SportPreferencesResponse,
  LocationSetupRequest,
  LocationSetupResponse,
} from '../api/services/registrationService';

interface UseRegistrationReturn {
  registerMutation: UseMutationResult<
    RegistrationResponse,
    Error,
    RegistrationRequest,
    unknown
  >;
  verifyOTPMutation: UseMutationResult<
    OTPVerificationResponse,
    Error,
    OTPVerificationRequest,
    unknown
  >;
  setupProfileMutation: UseMutationResult<
    ProfileSetupResponse,
    Error,
    ProfileSetupRequest,
    unknown
  >;
  setSportPreferencesMutation: UseMutationResult<
    SportPreferencesResponse,
    Error,
    SportPreferencesRequest,
    unknown
  >;
  setupLocationMutation: UseMutationResult<
    LocationSetupResponse,
    Error,
    LocationSetupRequest,
    unknown
  >;
}

export const useRegistration = (): UseRegistrationReturn => {
  const registerMutation = useMutation<
    RegistrationResponse,
    Error,
    RegistrationRequest
  >({
    mutationFn: registrationService.register,
    onSuccess: data => {
      console.log('Registration successful:', data);
    },
  });

  const verifyOTPMutation = useMutation<
    OTPVerificationResponse,
    Error,
    OTPVerificationRequest
  >({
    mutationFn: registrationService.verifyOTP,
    onSuccess: data => {
      console.log('OTP verification successful:', data);
    },
  });

  const setupProfileMutation = useMutation<
    ProfileSetupResponse,
    Error,
    ProfileSetupRequest
  >({
    mutationFn: registrationService.setupProfile,
    onSuccess: data => {
      console.log('Profile setup successful:', data);
    },
  });

  const setSportPreferencesMutation = useMutation<
    SportPreferencesResponse,
    Error,
    SportPreferencesRequest
  >({
    mutationFn: registrationService.setSportPreferences,
    onSuccess: data => {
      console.log('Sport preferences setup successful:', data);
    },
  });

  const setupLocationMutation = useMutation<
    LocationSetupResponse,
    Error,
    LocationSetupRequest
  >({
    mutationFn: registrationService.setupLocation,
    onSuccess: data => {
      console.log('Location setup successful:', data);
    },
  });

  return {
    registerMutation,
    verifyOTPMutation,
    setupProfileMutation,
    setSportPreferencesMutation,
    setupLocationMutation,
  };
};
