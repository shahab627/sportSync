import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { AppHeader } from '../components/common/AppHeader';
import { InputField } from '../components/common/InputField';
import Button from '../components/common/Button';

interface LocationSetupScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const LocationSetupScreen: React.FC<LocationSetupScreenProps> = ({
  onNext,
  onBack,
}) => {
  const [city, setCity] = useState('');
  const [radius, setRadius] = useState(5);

  return (
    <View className="flex-1 bg-white">
      <AppHeader title="Location Setup" showBack onBack={onBack} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 96 }}
      >
        <Text className="text-sm text-gray-500 mb-6">
          Set your location to find nearby facilities
        </Text>

        <View className="bg-gray-100 rounded-2xl p-6 mb-6 items-center">
          <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-4">
            <Text className="text-3xl">📍</Text>
          </View>
          <Text
            className="text-base text-gray-900 mb-2"
            style={{ fontWeight: '600' }}
          >
            Enable Location
          </Text>
          <Text className="text-sm text-gray-500 mb-4 text-center">
            Allow access to find facilities near you automatically
          </Text>
          <Button
            title="📍 Use Current Location"
            variant="secondary"
            onPress={() => {
              // Handle location permission
            }}
          />
        </View>

        <View className="flex-row items-center gap-3 mb-6">
          <View className="flex-1 border-t border-gray-300" />
          <Text className="text-sm text-gray-500">OR</Text>
          <View className="flex-1 border-t border-gray-300" />
        </View>

        <InputField
          label="Select City"
          value={city}
          onChangeText={setCity}
          placeholder="Enter city name"
          icon={<Text className="text-base">📍</Text>}
        />

        <View className="mt-6">
          <Text
            className="text-sm text-gray-900 mb-3"
            style={{ fontWeight: '500' }}
          >
            Search Radius: {radius} km
          </Text>
          <View className="relative">
            <View className="w-full h-2 bg-gray-100 rounded-lg">
              <View
                className="h-2 bg-blue-500 rounded-lg"
                style={{ width: `${((radius - 1) / 49) * 100}%` }}
              />
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-xs text-gray-500">1 km</Text>
              <Text className="text-xs text-gray-500">50 km</Text>
            </View>
          </View>
          <View className="flex-row gap-2 mt-4">
            {[1, 5, 10, 25, 50].map(value => (
              <TouchableOpacity
                key={value}
                onPress={() => setRadius(value)}
                className={`flex-1 py-2 px-3 rounded-lg ${
                  radius === value ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              >
                <Text
                  className="text-xs text-center"
                  style={{
                    fontWeight: '600',
                    color: radius === value ? '#FFFFFF' : '#374151',
                  }}
                >
                  {value} km
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="bg-blue-50 p-4 rounded-xl mt-6">
          <Text className="text-sm text-blue-500">
            💡 <Text style={{ fontWeight: '600' }}>Tip:</Text> You can change
            this anytime in settings
          </Text>
        </View>
      </ScrollView>

      <View className="p-6 border-t border-gray-300 bg-white">
        <Button title="Complete Setup" onPress={onNext} />
      </View>
    </View>
  );
};
