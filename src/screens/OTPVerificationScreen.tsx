import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {AppHeader} from '../components/common/AppHeader';
import Button from '../components/common/Button';

interface OTPVerificationScreenProps {
  onNext: () => void;
  onBack: () => void;
  phoneNumber?: string;
}

export const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  onNext,
  onBack,
  phoneNumber = '+91 98765 43210',
}) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [timer, setTimer] = useState(45);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: any) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white">
      <AppHeader title="Verify Phone" showBack onBack={onBack} />

      <View className="flex-1 p-6">
        <Text className="text-sm text-gray-500 mb-8">
          Enter the 6-digit code sent to{'\n'}
          <Text className="text-gray-900" style={{fontWeight: '600'}}>
            {phoneNumber}
          </Text>
        </Text>

        <View className="flex-row gap-3 justify-center mb-6">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={el => (inputRefs.current[index] = el)}
              maxLength={1}
              value={digit}
              onChangeText={value => handleChange(index, value)}
              onKeyPress={e => handleKeyDown(index, e)}
              keyboardType="number-pad"
              className="w-12 h-14 text-center text-2xl bg-gray-100 rounded-xl border-2 border-transparent focus:border-blue-500 focus:bg-white"
              style={{fontWeight: '600'}}
            />
          ))}
        </View>

        <View className="items-center mb-8">
          <TouchableOpacity disabled={timer > 0}>
            <Text className="text-gray-500 text-sm">
              Didn't receive code?{' '}
              <Text
                className="text-blue-500"
                style={{fontWeight: '600', opacity: timer > 0 ? 0.5 : 1}}>
                Resend
              </Text>
            </Text>
          </TouchableOpacity>
          <Text className="text-xs text-gray-500 mt-2">{formatTime(timer)}</Text>
        </View>
      </View>

      <View className="p-6 border-t border-gray-300">
        <Button title="Verify & Continue" onPress={onNext} />
      </View>
    </KeyboardAvoidingView>
  );
};

