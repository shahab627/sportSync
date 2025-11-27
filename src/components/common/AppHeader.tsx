import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  showNotifications?: boolean;
  showMenu?: boolean;
  rightAction?: React.ReactNode;
  isDark?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBack = false,
  onBack,
  showNotifications = false,
  showMenu = false,
  rightAction,
  isDark = false,
}) => {
  const bgColor = isDark ? 'bg-transparent' : 'bg-white';
  const borderColor = isDark ? 'border-white/20' : 'border-gray-200';
  const textColor = isDark ? 'text-white' : 'text-gray-900';
  const iconSize = 20;

  return (
    <View className={`${bgColor} border-b ${borderColor}`}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center gap-3 flex-1">
          {showBack && (
            <TouchableOpacity
              onPress={onBack}
              className="p-2 -ml-2 rounded-lg active:bg-gray-100"
            >
              <Text className={`text-base ${textColor}`}>←</Text>
            </TouchableOpacity>
          )}
          {title && (
            <Text
              className={`text-lg ${textColor}`}
              style={{ fontWeight: '600' }}
            >
              {title}
            </Text>
          )}
        </View>

        <View className="flex-row items-center gap-2">
          {rightAction}
          {showNotifications && (
            <TouchableOpacity className="p-2 rounded-lg active:bg-gray-100 relative">
              <Text className={`text-base ${textColor}`}>🔔</Text>
              <View className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </TouchableOpacity>
          )}
          {showMenu && (
            <TouchableOpacity className="p-2 rounded-lg active:bg-gray-100">
              <Text className={`text-base ${textColor}`}>⋮</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};
