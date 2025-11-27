import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginContainer from '../containers/LoginContainer';
import HomeContainer from '../containers/HomeContainer';
import WelcomeContainer from '../containers/WelcomeContainer';
import RegistrationContainer from '../containers/RegistrationContainer';
import OTPVerificationContainer from '../containers/OTPVerificationContainer';
import ProfileSetupContainer from '../containers/ProfileSetupContainer';
import SportPreferencesContainer from '../containers/SportPreferencesContainer';
import LocationSetupContainer from '../containers/LocationSetupContainer';
import { RootStackParamList } from '../types/navigation.types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeContainer} />
        <Stack.Screen name="Login" component={LoginContainer} />
        <Stack.Screen name="Registration" component={RegistrationContainer} />
        <Stack.Screen
          name="OTPVerification"
          component={OTPVerificationContainer}
        />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupContainer} />
        <Stack.Screen
          name="SportPreferences"
          component={SportPreferencesContainer}
        />
        <Stack.Screen name="LocationSetup" component={LocationSetupContainer} />
        <Stack.Screen name="Home" component={HomeContainer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
