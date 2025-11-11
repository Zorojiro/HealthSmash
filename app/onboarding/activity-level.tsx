import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ActivityLevelScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('moderately');

  const activities = [
    { id: 'sedentary', emoji: '🧑‍💻', text: 'Sedentary', description: '' },
    { id: 'lightly', emoji: '🚶', text: 'Lightly active', description: '' },
    { 
      id: 'moderately', 
      emoji: '🏃', 
      text: 'Moderately active',
      description: 'I spend an hour or more working out every day'
    },
    { id: 'very', emoji: '🤸', text: 'Very active', description: '' },
  ];

  const handleNext = async () => {
    await AsyncStorage.setItem('activityLevel', selected);
    router.push('/onboarding/weekly-goal' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '75%' }]} />
        </View>
        <TouchableOpacity onPress={() => router.push('/onboarding/weekly-goal' as any)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What's your activity level?</Text>

        <View style={styles.optionsContainer}>
          {activities.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.optionCard,
                selected === item.id && styles.optionCardSelected,
                item.description ? styles.optionCardExpanded : null
              ]}
              onPress={() => setSelected(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.optionContent}>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <View style={styles.textContainer}>
                  <Text style={[styles.optionText, selected === item.id && styles.optionTextSelected]}>
                    {item.text}
                  </Text>
                  {item.description ? (
                    <Text style={styles.description}>{item.description}</Text>
                  ) : null}
                </View>
                {selected === item.id && (
                  <Ionicons name="checkmark-circle" size={28} color="#0066ff" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.8}>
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
    backgroundColor: '#f5f5f5',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  optionCardSelected: {
    backgroundColor: '#0066ff',
    borderColor: '#0066ff',
  },
  optionCardExpanded: {
    paddingVertical: 25,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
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
    color: '#fff',
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
    lineHeight: 20,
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
  nextButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
