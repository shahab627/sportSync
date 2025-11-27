import React, { useState } from 'react';
import { Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import LoginScreen from '../screens/LoginScreen';
import { RootStackParamList } from '../types/navigation.types';

type LoginContainerProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

interface FormErrors {
  email?: string;
  password?: string;
}

const LoginContainer: React.FC<LoginContainerProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const { loginMutation } = useAuth();

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validate()) {
      loginMutation.mutate(
        { email, password },
        {
          onSuccess: () => {
            Alert.alert('Success', 'Login successful!');
            navigation.replace('Home');
          },
          onError: error => {
            Alert.alert(
              'Error',
              error.message || 'Login failed. Please try again.',
            );
          },
        },
      );
    }
  };

  return (
    <LoginScreen
      email={email}
      password={password}
      errors={errors}
      loading={loginMutation.isPending}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onLogin={handleLogin}
    />
  );
};

export default LoginContainer;
