import React from 'react';
import { TextInput, Text, View, TextInputProps } from 'react-native';
import { COLORS } from '../../constants/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  autoCapitalize = 'none',
  placeholderTextColor = COLORS.textLight,
  ...props
}) => {
  const borderStyle = error ? 'border-red-500' : 'border-gray-200';

  return (
    <View className="mb-4 w-full">
      {label ? (
        <Text className="mb-2 text-sm font-semibold text-gray-700">
          {label}
        </Text>
      ) : null}

      <TextInput
        className={`rounded-xl border bg-white px-4 py-3 text-base text-gray-900 ${borderStyle}`}
        autoCapitalize={autoCapitalize}
        placeholderTextColor={placeholderTextColor}
        {...props}
      />

      {error ? (
        <Text className="mt-1 text-xs text-red-500">{error}</Text>
      ) : null}
    </View>
  );
};

export default Input;
