import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import {Alert} from 'react-native';
import { SportPreferencesScreen } from '../screens/SportPreferencesScreen';
import { RootStackParamList } from '../types/navigation.types';
// import {useRegistration} from '../hooks/useRegistration';

type SportPreferencesContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SportPreferences'>;
};

const SportPreferencesContainer: React.FC<SportPreferencesContainerProps> = ({
  navigation,
}) => {
  // const {setSportPreferencesMutation} = useRegistration();

  const handleNext = () => {
    // For testing, navigate directly
    // TODO: Uncomment below when ready to use API
    /*
    setSportPreferencesMutation.mutate(
      {
        sports: selectedSports.map(sportId => ({
          sportId,
          skillLevel: skillLevels[sportId] || 2,
        })),
      },
      {
        onSuccess: () => {
          navigation.navigate('LocationSetup');
        },
        onError: error => {
          Alert.alert('Error', error.message || 'Sport preferences setup failed');
        },
      },
    );
    */

    // For testing - direct navigation
    navigation.navigate('LocationSetup');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return <SportPreferencesScreen onNext={handleNext} onBack={handleBack} />;
};

export default SportPreferencesContainer;
