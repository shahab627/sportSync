import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { AppHeader } from '../components/common/AppHeader';
import { User } from '../types/auth.types';

interface HomeScreenProps {
  user: User | null;
  onLogout: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onLogout }) => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <AppHeader
        title="Home"
        showNotifications
        showMenu
        rightAction={
          <TouchableOpacity onPress={onLogout} className="px-2">
            <Text className="text-blue-500 text-sm font-semibold">Logout</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24 }}>
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">
            Welcome back{user?.name ? `, ${user.name}` : ''}! 👋
          </Text>
          <Text className="mt-2 text-base text-gray-600">
            Ready to play today?
          </Text>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </Text>
          <View className="flex-row flex-wrap gap-3">
            <TouchableOpacity className="flex-1 min-w-[48%] bg-blue-500 p-4 rounded-xl">
              <Text className="text-3xl mb-2">🏟️</Text>
              <Text className="text-white font-semibold">Book Court</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 min-w-[48%] bg-green-500 p-4 rounded-xl">
              <Text className="text-3xl mb-2">⚽</Text>
              <Text className="text-white font-semibold">Join Match</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 min-w-[48%] bg-purple-500 p-4 rounded-xl">
              <Text className="text-3xl mb-2">📊</Text>
              <Text className="text-white font-semibold">My Stats</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 min-w-[48%] bg-orange-500 p-4 rounded-xl">
              <Text className="text-3xl mb-2">👥</Text>
              <Text className="text-white font-semibold">Find Players</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            Upcoming Matches
          </Text>
          <View className="bg-gray-100 p-4 rounded-xl">
            <Text className="text-gray-500 text-sm text-center">
              No upcoming matches
            </Text>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            Nearby Facilities
          </Text>
          <View className="bg-gray-100 p-4 rounded-xl">
            <Text className="text-gray-500 text-sm text-center">
              Enable location to see nearby facilities
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
