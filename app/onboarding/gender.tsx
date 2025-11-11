import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function GenderScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('male');

  const handleNext = async () => {
    await AsyncStorage.setItem('gender', selected);
    router.push('/onboarding/focus-area' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '18.75%' }]} />
        </View>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>What's your gender?</Text>
        <Text style={styles.subtitle}>Let us know you better</Text>

        <View style={styles.genderContainer}>
          {/* Male Option */}
          <TouchableOpacity
            style={[styles.genderCard, selected === 'male' && styles.genderCardSelected]}
            onPress={() => setSelected('male')}
            activeOpacity={0.7}
          >
            <View style={[styles.genderImageContainer, selected === 'male' && styles.genderImageContainerSelected]}>
              <Image 
                source={require('C:\\Users\\shubh\\Desktop\\Work\\HCI\\HealthSmash\\assets\\images\\men.png')}
                style={styles.genderImage}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.genderText, selected === 'male' && styles.genderTextSelected]}>
              Male
            </Text>
          </TouchableOpacity>

          {/* Female Option */}
          <TouchableOpacity
            style={[styles.genderCard, selected === 'female' && styles.genderCardSelected]}
            onPress={() => setSelected('female')}
            activeOpacity={0.7}
          >
            <View style={[styles.genderImageContainer, selected === 'female' && styles.genderImageContainerSelected]}>
              <Image 
                source={require('C:\\Users\\shubh\\Desktop\\Work\\HCI\\HealthSmash\\assets\\images\\women.png')}
                style={styles.genderImage}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.genderText, selected === 'female' && styles.genderTextSelected]}>
              Female
            </Text>
          </TouchableOpacity>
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
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 60,
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
  },
  genderCard: {
    flex: 1,
    alignItems: 'center',
  },
  genderCardSelected: {
    // Selected state handled by child elements
  },
  genderImageContainer: {
    width: 150,
    height: 300,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },
  genderImageContainerSelected: {
    backgroundColor: '#e6f2ff',
    borderWidth: 3,
    borderColor: '#0066ff',
  },
  genderImage: {
    width: '100%',
    height: '100%',
  },
  genderIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#999',
  },
  genderTextSelected: {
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
  nextButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});
