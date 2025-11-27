import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {AppHeader} from '../components/common/AppHeader';
import {InputField} from '../components/common/InputField';
import Button from '../components/common/Button';

interface ProfileSetupScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({
  onNext,
  onBack,
}) => {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white">
      <AppHeader title="Setup Profile" showBack onBack={onBack} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{padding: 24, paddingBottom: 96}}
        keyboardShouldPersistTaps="handled">
        <View className="items-center mb-8">
          <View className="relative">
            <View className="w-24 h-24 bg-gray-100 rounded-full items-center justify-center">
              <Text className="text-5xl">👤</Text>
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full items-center justify-center border-4 border-white">
              <Text className="text-white text-xs">📷</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-sm text-gray-500 mt-3">Upload Profile Photo</Text>
        </View>

        <View>
          <InputField
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
          />

          <InputField
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="@username"
            autoCapitalize="none"
          />

          <View className="mb-4">
            <Text className="mb-2 text-sm text-gray-900" style={{fontWeight: '500'}}>
              Bio
            </Text>
            <TextInput
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about yourself..."
              multiline
              numberOfLines={4}
              maxLength={150}
              className="w-full px-4 py-3 rounded-xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white text-gray-900"
              placeholderTextColor="#9CA3AF"
              textAlignVertical="top"
            />
            <Text className="text-xs text-gray-500 text-right mt-1">
              {bio.length}/150
            </Text>
          </View>
        </View>
      </ScrollView>

      <View className="p-6 border-t border-gray-300 bg-white">
        <Button title="Continue" onPress={onNext} />
      </View>
    </KeyboardAvoidingView>
  );
};

