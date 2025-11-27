import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AppHeader } from '../components/common/AppHeader';
import { InputField } from '../components/common/InputField';
import Button from '../components/common/Button';

interface RegistrationScreenProps {
  onNext: (userType: 'player' | 'owner') => void;
  onBack: () => void;
}

export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({
  onNext,
  onBack,
}) => {
  const [userType, setUserType] = useState<'player' | 'owner'>('player');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white"
    >
      <AppHeader title="Create Account" showBack onBack={onBack} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 96 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="text-sm text-gray-500 mb-6">
          Join SportSync Pro and start your journey
        </Text>

        <View className="mb-6">
          <Text
            className="text-sm text-gray-900 mb-3"
            style={{ fontWeight: '500' }}
          >
            I am a
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => setUserType('player')}
              className={`flex-1 p-4 rounded-xl border-2 ${
                userType === 'player'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 bg-white'
              }`}
            >
              <Text
                className="text-base"
                style={{
                  fontWeight: '600',
                  color: userType === 'player' ? '#3B82F6' : '#1F2937',
                }}
              >
                Player
              </Text>
              <Text className="text-xs text-gray-500 mt-1">Book & play</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setUserType('owner')}
              className={`flex-1 p-4 rounded-xl border-2 ${
                userType === 'owner'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 bg-white'
              }`}
            >
              <Text
                className="text-base"
                style={{
                  fontWeight: '600',
                  color: userType === 'owner' ? '#3B82F6' : '#1F2937',
                }}
              >
                Facility Owner
              </Text>
              <Text className="text-xs text-gray-500 mt-1">Manage courts</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <InputField
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            icon={<Text className="text-base">📧</Text>}
          />

          <InputField
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="+91 XXXXX XXXXX"
            keyboardType="phone-pad"
            icon={<Text className="text-base">📱</Text>}
          />

          <InputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Min. 8 characters"
            secureTextEntry
            icon={<Text className="text-base">🔒</Text>}
          />

          <InputField
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter password"
            secureTextEntry
            icon={<Text className="text-base">🔒</Text>}
          />
        </View>

        <View className="mt-6">
          <TouchableOpacity
            onPress={() => setAgreeToTerms(!agreeToTerms)}
            className="flex-row items-start gap-2"
          >
            <View
              className={`mt-1 w-4 h-4 rounded border-2 ${
                agreeToTerms ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
              } items-center justify-center`}
            >
              {agreeToTerms && <Text className="text-white text-xs">✓</Text>}
            </View>
            <Text className="text-sm text-gray-700 flex-1">
              I agree to the{' '}
              <Text className="text-blue-500" style={{ fontWeight: '600' }}>
                Terms of Service
              </Text>{' '}
              and{' '}
              <Text className="text-blue-500" style={{ fontWeight: '600' }}>
                Privacy Policy
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View className="p-6 border-t border-gray-300 bg-white">
        <Button
          title="Continue"
          onPress={() => onNext(userType)}
          disabled={!agreeToTerms}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
