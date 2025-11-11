import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FocusAreaScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(['chest', 'abs']);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  useEffect(() => {
    loadGender();
  }, []);

  const loadGender = async () => {
    try {
      const savedGender = await AsyncStorage.getItem('gender');
      if (savedGender) {
        setGender(savedGender as 'male' | 'female');
      }
    } catch (error) {
      console.log('Error loading gender:', error);
    }
  };

  const areas = [
    { id: 'fullbody', text: 'Full Body' },
    { id: 'arm', text: 'Arm' },
    { id: 'chest', text: 'Chest' },
    { id: 'abs', text: 'Abs' },
    { id: 'leg', text: 'Leg' },
  ];

  const toggleArea = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(item => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleNext = async () => {
    await AsyncStorage.setItem('focusAreas', JSON.stringify(selected));
    router.push('/onboarding/fitness-goals' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '25%' }]} />
        </View>
        <TouchableOpacity onPress={() => router.push('/onboarding/fitness-goals' as any)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Please choose your focus area</Text>

        <View style={styles.mainContainer}>
          <View style={styles.leftColumn}>
            {areas.slice(0, 2).map((area) => (
              <TouchableOpacity
                key={area.id}
                style={[
                  styles.areaButton,
                  !selected.includes(area.id) && styles.areaButtonInactive
                ]}
                onPress={() => toggleArea(area.id)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.areaText,
                  !selected.includes(area.id) && styles.areaTextInactive
                ]}>
                  {area.text}
                </Text>
              </TouchableOpacity>
            ))}
            {areas.slice(2).map((area) => (
              <TouchableOpacity
                key={area.id}
                style={[
                  styles.areaButton,
                  selected.includes(area.id) && styles.areaButtonActive
                ]}
                onPress={() => toggleArea(area.id)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.areaText,
                  selected.includes(area.id) && styles.areaTextActive
                ]}>
                  {area.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Body Image */}
          <View style={styles.rightColumn}>
            <Image 
              source={gender === 'male' 
                ? require('../../assets/images/men.png')
                : require('../../assets/images/women.png')
              }
              style={styles.bodyImage}
              resizeMode="contain"
            />
          </View>
        </View>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.nextButton, selected.length === 0 && styles.nextButtonDisabled]} 
          onPress={handleNext} 
          activeOpacity={0.8}
          disabled={selected.length === 0}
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
  mainContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  leftColumn: {
    flex: 1,
    gap: 15,
  },
  rightColumn: {
    width: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyImage: {
    width: 150,
    height: 400,
  },
  areaButton: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  areaButtonActive: {
    backgroundColor: '#0066ff',
    borderColor: '#0066ff',
  },
  areaButtonInactive: {
    backgroundColor: '#fff',
    borderColor: '#e0e0e0',
  },
  areaText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  areaTextActive: {
    color: '#fff',
  },
  areaTextInactive: {
    color: '#999',
  },
  bodyDiagram: {
    width: 150,
    height: 400,
    position: 'relative',
  },
  bodyPart: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#0066ff',
  },
  armPart: {
    top: 120,
    right: 10,
  },
  chestPart: {
    top: 150,
    right: 60,
  },
  absPart: {
    top: 190,
    right: 60,
  },
  legPart: {
    top: 280,
    right: 40,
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
