import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { COLORS } from '../../constants/colors';

interface InputFieldProps extends TextInputProps {
  label: string;
  icon?: React.ReactNode;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  icon,
  error,
  placeholderTextColor = COLORS.textLight,
  ...props
}) => {
  const borderStyle = error ? 'border-red-500' : 'border-gray-200';

  return (
    <View className="mb-4 w-full">
      <Text
        className="mb-2 text-sm text-gray-900"
        style={{ fontWeight: '500' }}
      >
        {label}
      </Text>
      <View className="relative">
        {icon && (
          <View className="absolute left-4 top-0 bottom-0 justify-center z-10">
            {icon}
          </View>
        )}
        <TextInput
          className={`rounded-xl border-2 bg-gray-100 px-4 py-3 text-base text-gray-900 ${
            icon ? 'pl-12' : ''
          } ${borderStyle} ${
            error
              ? 'border-red-500'
              : 'border-transparent focus:border-blue-500 focus:bg-white'
          }`}
          placeholderTextColor={placeholderTextColor}
          {...props}
        />
      </View>
      {error && <Text className="mt-1 text-xs text-red-500">{error}</Text>}
    </View>
  );
};
