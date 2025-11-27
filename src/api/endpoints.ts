export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const ENDPOINTS = {
  LOGIN: '/users',
  LOGOUT: '/logout',
  USER_PROFILE: '/users',
  REGISTER: '/auth/register',
  VERIFY_OTP: '/auth/verify-otp',
  RESEND_OTP: '/auth/resend-otp',
  SETUP_PROFILE: '/auth/setup-profile',
  SPORT_PREFERENCES: '/auth/sport-preferences',
  LOCATION_SETUP: '/auth/location-setup',
} as const;
