import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
  textClassName?: string;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled,
  loading = false,
  variant = 'primary',
  className = '',
  textClassName = '',
  ...props
}) => {
  const baseStyles =
    'w-full flex-row items-center justify-center rounded-xl px-4 py-3';
  const colorStyles =
    variant === 'primary'
      ? 'bg-blue-600'
      : variant === 'secondary'
      ? 'bg-gray-700'
      : 'bg-gray-500';
  const textColor = 'text-white';

  return (
    <TouchableOpacity
      className={`${baseStyles} ${colorStyles} ${
        disabled ? 'opacity-70' : ''
      } ${className}`}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text
          className={`text-base font-semibold ${textColor} ${textClassName}`}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
