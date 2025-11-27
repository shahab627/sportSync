import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import { RootStackParamList } from '../types/navigation.types';

type WelcomeContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

const WelcomeContainer: React.FC<WelcomeContainerProps> = ({ navigation }) => {
  const handleNext = () => {
    navigation.navigate('Registration');
  };

  const handleSignIn = () => {
    navigation.navigate('Login');
  };

  return <WelcomeScreen onNext={handleNext} onSignIn={handleSignIn} />;
};

export default WelcomeContainer;
