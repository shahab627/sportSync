import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Button from '../components/common/Button';
import { COLORS } from '../constants/colors';

interface WelcomeScreenProps {
  onNext: () => void;
  onSignIn?: () => void;
}

type FeatureItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: 'courts',
    title: 'Book Courts Instantly',
    description: 'Find and book sports facilities near you in seconds',
    icon: '🏆',
  },
  {
    id: 'matches',
    title: 'Create & Join Matches',
    description: 'Organize public matches and connect with other players',
    icon: '👥',
  },
  {
    id: 'performance',
    title: 'Track Performance',
    description: 'Live scoring and detailed analytics for every match',
    icon: '📊',
  },
];

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext, onSignIn }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-6 py-10">
          <View className="flex-1 items-center justify-center">
            <View style={styles.heroIcon}>
              <Text style={styles.heroIconText}>🏆</Text>
            </View>

            <Text className="mb-3 text-center text-3xl font-bold text-white">
              SportSync Pro
            </Text>
            <Text className="mb-12 text-center text-base" style={styles.copy}>
              Book courts, create matches, and track your performance all in one
              place
            </Text>

            <View className="w-full space-y-6">
              {FEATURE_ITEMS.map(item => (
                <View key={item.id} className="flex-row gap-4">
                  <View style={styles.featureIcon}>
                    <Text style={styles.featureIconText}>{item.icon}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="mb-1 text-base font-semibold text-white">
                      {item.title}
                    </Text>
                    <Text className="text-sm" style={styles.featureCopy}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="space-y-3 px-6 pb-10">
          <Button
            title="Get Started"
            onPress={onNext}
            variant="primary"
            className="bg-white"
            textClassName="text-blue-600"
          />
          <TouchableOpacity onPress={onSignIn ?? onNext} activeOpacity={0.8}>
            <Text className="text-center text-sm font-medium text-white">
              Already have an account? Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  heroIconText: {
    fontSize: 48,
  },
  copy: {
    color: 'rgba(255,255,255,0.9)',
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIconText: {
    fontSize: 24,
    color: COLORS.white,
  },
  featureCopy: {
    color: 'rgba(255,255,255,0.85)',
  },
});

export default WelcomeScreen;
