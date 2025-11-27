import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import {Alert} from 'react-native';
import { ProfileSetupScreen } from '../screens/ProfileSetupScreen';
import { RootStackParamList } from '../types/navigation.types';
// import {useRegistration} from '../hooks/useRegistration';

type ProfileSetupContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProfileSetup'>;
};

const ProfileSetupContainer: React.FC<ProfileSetupContainerProps> = ({
  navigation,
}) => {
  // const {setupProfileMutation} = useRegistration();

  const handleNext = () => {
    // For testing, navigate directly without validation
    // TODO: Uncomment below when ready to use API
    /*
    setupProfileMutation.mutate(
      {
        fullName,
        username,
        bio,
        profilePhoto,
      },
      {
        onSuccess: () => {
          navigation.navigate('SportPreferences');
        },
        onError: error => {
          Alert.alert('Error', error.message || 'Profile setup failed');
        },
      },
    );
    */

    // For testing - direct navigation
    navigation.navigate('SportPreferences');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return <ProfileSetupScreen onNext={handleNext} onBack={handleBack} />;
};

export default ProfileSetupContainer;
