import React from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

interface LoginScreenProps {
  email: string;
  password: string;
  errors: {
    email?: string;
    password?: string;
  };
  loading: boolean;
  onEmailChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  email,
  password,
  errors,
  loading,
  onEmailChange,
  onPasswordChange,
  onLogin,
}) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-gray-50">
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        keyboardShouldPersistTaps="handled">
        <View className="flex-1 justify-center px-6 py-10">
          <View className="mb-8">
            <Text className="text-3xl font-bold text-gray-900">
              Welcome Back
            </Text>
            <Text className="mt-2 text-base text-gray-500">
              Sign in to continue
            </Text>
          </View>

          <Input
            label="Email"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={onEmailChange}
            error={errors.email}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={onPasswordChange}
            error={errors.password}
          />

          <Button
            title="Login"
            onPress={onLogin}
            loading={loading}
            className="mt-2"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;


