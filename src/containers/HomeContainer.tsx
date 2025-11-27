import React from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import { useAuthStore } from '../store/authStore';
import HomeScreen from '../screens/HomeScreen';
import { RootStackParamList } from '../types/navigation.types';

type HomeContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeContainer: React.FC<HomeContainerProps> = ({ navigation }) => {
  const user = useAuthStore(state => state.user);
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.replace('Login');
  };

  return <HomeScreen user={user} onLogout={handleLogout} />;
};

export default HomeContainer;
