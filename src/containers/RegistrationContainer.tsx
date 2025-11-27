import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import {Alert} from 'react-native';
import { RegistrationScreen } from '../screens/RegistrationScreen';
import { RootStackParamList } from '../types/navigation.types';
// import { useRegistration } from '../hooks/useRegistration';

type RegistrationContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Registration'>;
};

const RegistrationContainer: React.FC<RegistrationContainerProps> = ({
  navigation,
}) => {
  // const {registerMutation} = useRegistration();

  const handleNext = (userType: 'player' | 'owner') => {
    // For testing, navigate directly without API call
    // TODO: Uncomment below when ready to use API
    /*
    registerMutation.mutate(
      {
        email,
        phone,
        password,
        userType,
      },
      {
        onSuccess: () => {
          navigation.navigate('OTPVerification');
        },
        onError: error => {
          Alert.alert('Error', error.message || 'Registration failed');
        },
      },
    );
    */

    // For testing - direct navigation
    navigation.navigate('OTPVerification');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return <RegistrationScreen onNext={handleNext} onBack={handleBack} />;
};

export default RegistrationContainer;
