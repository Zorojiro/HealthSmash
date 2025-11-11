import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FitnessLevelScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const levels = [
    { id: 'beginner', emoji: '☝️', text: 'Beginner', description: '3-5 push-ups' },
    { id: 'intermediate', emoji: '✌️', text: 'Intermediate', description: '5-10 push-ups' },
    { id: 'advanced', emoji: '👍', text: 'Advanced', description: 'At least 10' },
  ];

  const handleNext = async () => {
    if (selected) {
      await AsyncStorage.setItem('fitnessLevel', selected);
      router.push('/onboarding/activity-level' as any);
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
          <View style={[styles.progressFill, { width: '62.5%' }]} />
        </View>
        <TouchableOpacity onPress={() => router.push('/onboarding/activity-level' as any)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>How many push-ups can you do at one time?</Text>

        <View style={styles.optionsContainer}>
          {levels.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.optionCard, selected === item.id && styles.optionCardSelected]}
              onPress={() => setSelected(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={styles.textContainer}>
                <Text style={[styles.optionText, selected === item.id && styles.optionTextSelected]}>
                  {item.text}
                </Text>
                <Text style={[styles.description, selected === item.id && styles.descriptionSelected]}>
                  {item.description}
                </Text>
              </View>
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
  textContainer: {
    flex: 1,
  },
  optionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  optionTextSelected: {
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  descriptionSelected: {
    color: '#666',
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
