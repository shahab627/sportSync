import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LocationSetupScreen } from '../screens/LocationSetupScreen';
import { RootStackParamList } from '../types/navigation.types';
// import {Alert} from 'react-native';
// import {useRegistration} from '../hooks/useRegistration';

type LocationSetupContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'LocationSetup'>;
};

const LocationSetupContainer: React.FC<LocationSetupContainerProps> = ({
  navigation,
}) => {
  // const {setupLocationMutation} = useRegistration();

  const handleNext = () => {
    // For testing, navigate directly to Home
    // TODO: Uncomment below when ready to use API
    /*
    setupLocationMutation.mutate(
      {
        city,
        latitude,
        longitude,
        radius,
      },
      {
        onSuccess: () => {
          navigation.replace('Home');
        },
        onError: error => {
          Alert.alert('Error', error.message || 'Location setup failed');
        },
      },
    );
    */

    // For testing - direct navigation
    navigation.replace('Home');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return <LocationSetupScreen onNext={handleNext} onBack={handleBack} />;
};

export default LocationSetupContainer;
