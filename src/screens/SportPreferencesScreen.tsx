import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { AppHeader } from '../components/common/AppHeader';
import Button from '../components/common/Button';

interface SportPreferencesScreenProps {
  onNext: () => void;
  onBack: () => void;
}

const sports = [
  { id: 'football', name: 'Football', icon: '⚽' },
  { id: 'cricket', name: 'Cricket', icon: '🏏' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
  { id: 'tennis', name: 'Tennis', icon: '🎾' },
  { id: 'badminton', name: 'Badminton', icon: '🏸' },
  { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
  { id: 'table-tennis', name: 'Table Tennis', icon: '🏓' },
  { id: 'swimming', name: 'Swimming', icon: '🏊' },
];

export const SportPreferencesScreen: React.FC<SportPreferencesScreenProps> = ({
  onNext,
  onBack,
}) => {
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [skillLevels, setSkillLevels] = useState<{ [key: string]: number }>({});

  const toggleSport = (sportId: string) => {
    if (selectedSports.includes(sportId)) {
      setSelectedSports(selectedSports.filter(id => id !== sportId));
      const newSkillLevels = { ...skillLevels };
      delete newSkillLevels[sportId];
      setSkillLevels(newSkillLevels);
    } else {
      setSelectedSports([...selectedSports, sportId]);
      setSkillLevels({ ...skillLevels, [sportId]: 2 });
    }
  };

  const updateSkillLevel = (sportId: string, level: number) => {
    setSkillLevels({ ...skillLevels, [sportId]: level });
  };

  return (
    <View className="flex-1 bg-white">
      <AppHeader title="Sport Preferences" showBack onBack={onBack} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 96 }}
      >
        <Text className="text-sm text-gray-500 mb-6">
          Select your favorite sports and skill level
        </Text>

        <View className="flex-row flex-wrap gap-3 mb-6">
          {sports.map(sport => {
            const isSelected = selectedSports.includes(sport.id);
            return (
              <TouchableOpacity
                key={sport.id}
                onPress={() => toggleSport(sport.id)}
                className={`w-[48%] p-4 rounded-xl border-2 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 bg-white'
                }`}
              >
                <Text className="text-3xl mb-2">{sport.icon}</Text>
                <Text
                  className="text-sm"
                  style={{
                    fontWeight: '600',
                    color: isSelected ? '#3B82F6' : '#1F2937',
                  }}
                >
                  {sport.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {selectedSports.length > 0 && (
          <View>
            <Text
              className="text-base text-gray-900 mb-6"
              style={{ fontWeight: '600' }}
            >
              Set Your Skill Level
            </Text>

            {selectedSports.map(sportId => {
              const sport = sports.find(s => s.id === sportId);
              const level = skillLevels[sportId] || 2;
              const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

              return (
                <View key={sportId} className="bg-gray-100 p-4 rounded-xl mb-4">
                  <View className="flex-row items-center gap-2 mb-3">
                    <Text className="text-2xl">{sport?.icon}</Text>
                    <Text
                      className="text-sm text-gray-900"
                      style={{ fontWeight: '600' }}
                    >
                      {sport?.name}
                    </Text>
                  </View>

                  <View className="flex-row gap-2">
                    {levels.map((levelName, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => updateSkillLevel(sportId, index)}
                        className={`flex-1 py-2 px-3 rounded-lg ${
                          level === index ? 'bg-blue-500' : 'bg-white'
                        }`}
                      >
                        <Text
                          className="text-xs text-center"
                          style={{
                            fontWeight: '600',
                            color: level === index ? '#FFFFFF' : '#374151',
                          }}
                        >
                          {levelName}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View className="p-6 border-t border-gray-300 bg-white">
        <Button
          title="Continue"
          onPress={onNext}
          disabled={selectedSports.length === 0}
        />
      </View>
    </View>
  );
};
