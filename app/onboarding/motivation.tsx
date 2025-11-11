import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MotivationScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const motivations = [
    { id: 'confident', emoji: '😁', text: 'Feel confident' },
    { id: 'stress', emoji: '🎈', text: 'Release stress' },
    { id: 'health', emoji: '💪', text: 'Improve health' },
    { id: 'energy', emoji: '☀️', text: 'Boost energy' },
  ];

  const handleNext = async () => {
    if (selected) {
      await AsyncStorage.setItem('motivation', selected);
      router.push('/onboarding/fitness-level' as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
        <TouchableOpacity onPress={() => router.push('/onboarding/fitness-level' as any)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What motivates you the most?</Text>

        <View style={styles.optionsContainer}>
          {motivations.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.optionCard, selected === item.id && styles.optionCardSelected]}
              onPress={() => setSelected(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{item.emoji}</Text>
              <Text style={[styles.optionText, selected === item.id && styles.optionTextSelected]}>
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.nextButton, !selected && styles.nextButtonDisabled]} 
          onPress={handleNext} 
          activeOpacity={0.8}
          disabled={!selected}
        >
          <Text style={styles.nextButtonText}>NEXT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginHorizontal: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0066ff',
    borderRadius: 2,
  },
  skipText: {
    fontSize: 16,
    color: '#666',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 40,
  },
  optionsContainer: {
    gap: 15,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  optionCardSelected: {
    backgroundColor: '#fff',
    borderColor: '#0066ff',
  },
  emoji: {
    fontSize: 32,
    marginRight: 15,
  },
  optionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  optionTextSelected: {
    color: '#0066ff',
  },
  footer: {
    padding: 20,
  },
  nextButton: {
    backgroundColor: '#0066ff',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#ccc',
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
