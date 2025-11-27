import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { Alert } from 'react-native';
import { OTPVerificationScreen } from '../screens/OTPVerificationScreen';
import { RootStackParamList } from '../types/navigation.types';
// import { useRegistration } from '../hooks/useRegistration';

type OTPVerificationContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'OTPVerification'>;
};

const OTPVerificationContainer: React.FC<OTPVerificationContainerProps> = ({
  navigation,
}) => {
  // const { verifyOTPMutation } = useRegistration();

  const handleNext = () => {
    // For testing, navigate directly without OTP verification
    // TODO: Uncomment below when ready to use API
    /*
    verifyOTPMutation.mutate(
      {
        phone: phoneNumber,
        otp: otp.join(''),
      },
      {
        onSuccess: () => {
          navigation.navigate('ProfileSetup');
        },
        onError: error => {
          Alert.alert('Error', error.message || 'OTP verification failed');
        },
      },
    );
    */

    // For testing - direct navigation
    navigation.navigate('ProfileSetup');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return <OTPVerificationScreen onNext={handleNext} onBack={handleBack} />;
};

export default OTPVerificationContainer;
