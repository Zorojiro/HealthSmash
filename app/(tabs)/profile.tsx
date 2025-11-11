import { StyleSheet, ScrollView, View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useContext, useEffect, useState } from 'react';
import { FitnessItems } from '../../Context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const { calories, minutes, workout } = useContext(FitnessItems);
  const [userData, setUserData] = useState({
    name: 'User',
    photo: null as string | null,
    weeklyGoal: '3',
    motivation: 'health',
    weight: '165',
    height: '5\'9"',
    activityLevel: 'moderately',
    focusAreas: ['chest', 'abs'],
    fitnessGoal: 'build',
    fitnessLevel: 'intermediate',
    gender: 'male',
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const name = await AsyncStorage.getItem('userName');
      const photo = await AsyncStorage.getItem('userPhoto');
      const weeklyGoal = await AsyncStorage.getItem('weeklyGoal');
      const motivation = await AsyncStorage.getItem('motivation');
      const weight = await AsyncStorage.getItem('weight');
      const weightUnit = await AsyncStorage.getItem('weightUnit');
      const heightFt = await AsyncStorage.getItem('heightFt');
      const heightIn = await AsyncStorage.getItem('heightIn');
      const activityLevel = await AsyncStorage.getItem('activityLevel');
      const focusAreas = await AsyncStorage.getItem('focusAreas');
      const fitnessGoal = await AsyncStorage.getItem('fitnessGoal');
      const fitnessLevel = await AsyncStorage.getItem('fitnessLevel');
      const gender = await AsyncStorage.getItem('gender');

      setUserData({
        name: name || 'User',
        photo: photo,
        weeklyGoal: weeklyGoal || '3',
        motivation: motivation || 'health',
        weight: weight ? `${weight} ${weightUnit || 'lbs'}` : '165 lbs',
        height: heightFt && heightIn ? `${heightFt}'${heightIn}"` : '5\'9"',
        activityLevel: activityLevel || 'moderately',
        focusAreas: focusAreas ? JSON.parse(focusAreas) : ['chest', 'abs'],
        fitnessGoal: fitnessGoal || 'build',
        fitnessLevel: fitnessLevel || 'intermediate',
        gender: gender || 'male',
      });
    } catch (error) {
      console.log('Error loading user data:', error);
    }
  };

  const getMotivationText = (motivation: string) => {
    switch (motivation) {
      case 'confident': return 'Feel confident';
      case 'stress': return 'Release stress';
      case 'health': return 'Improve health';
      case 'energy': return 'Boost energy';
      default: return 'Stay healthy';
    }
  };

  const getGoalText = (goal: string) => {
    switch (goal) {
      case 'lose': return 'Lose Weight';
      case 'build': return 'Build Muscle';
      case 'keep': return 'Keep Fit';
      default: return 'Stay Fit';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'beginner': return 'Beginner (3-5 push-ups)';
      case 'intermediate': return 'Intermediate (5-10 push-ups)';
      case 'advanced': return 'Advanced (10+ push-ups)';
      default: return 'Intermediate';
    }
  };

  const getActivityText = (activity: string) => {
    switch (activity) {
      case 'sedentary': return 'Sedentary';
      case 'lightly': return 'Lightly Active';
      case 'moderately': return 'Moderately Active';
      case 'very': return 'Very Active';
      default: return 'Moderately Active';
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        {userData.photo ? (
          <Image
            source={{ uri: userData.photo }}
            style={styles.profileImage}
          />
        ) : (
          <View style={styles.profileImagePlaceholder}>
            <Ionicons name="person" size={60} color="#ccc" />
          </View>
        )}
        <Text style={styles.name}>{userData.name}</Text>
        <Text style={styles.subtitle}>{userData.gender === 'male' ? 'Male' : 'Female'} | {getActivityText(userData.activityLevel)}</Text>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create-outline" size={20} color="#198f51" />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="fire" size={32} color="#ff6b6b" />
          <Text style={styles.statNumber}>{calories.toFixed(0)}</Text>
          <Text style={styles.statLabel}>Calories Burned</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="clock-outline" size={32} color="#4ecdc4" />
          <Text style={styles.statNumber}>{minutes}</Text>
          <Text style={styles.statLabel}>Minutes</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="dumbbell" size={32} color="#95e1d3" />
          <Text style={styles.statNumber}>{workout}</Text>
          <Text style={styles.statLabel}>Workouts</Text>
        </View>
      </View>

      {/* Body Metrics Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="human-male-height" size={24} color="#198f51" />
          <Text style={styles.sectionTitle}>BODY METRICS</Text>
        </View>
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <MaterialCommunityIcons name="weight" size={32} color="#198f51" />
            <Text style={styles.metricValue}>{userData.weight}</Text>
            <Text style={styles.metricLabel}>Weight</Text>
          </View>
          <View style={styles.metricCard}>
            <MaterialCommunityIcons name="human-male-height" size={32} color="#198f51" />
            <Text style={styles.metricValue}>{userData.height}</Text>
            <Text style={styles.metricLabel}>Height</Text>
          </View>
        </View>
      </View>

      {/* Fitness Profile Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="account-details" size={24} color="#198f51" />
          <Text style={styles.sectionTitle}>FITNESS PROFILE</Text>
        </View>
        <View style={styles.profileDetails}>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>Weekly Goal:</Text>
            <Text style={styles.profileValue}>{userData.weeklyGoal} days/week</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>Main Motivation:</Text>
            <Text style={styles.profileValue}>{getMotivationText(userData.motivation)}</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>Fitness Goal:</Text>
            <Text style={styles.profileValue}>{getGoalText(userData.fitnessGoal)}</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>Fitness Level:</Text>
            <Text style={styles.profileValue}>{getLevelText(userData.fitnessLevel)}</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileLabel}>Focus Areas:</Text>
            <Text style={styles.profileValue}>{userData.focusAreas.join(', ').toUpperCase()}</Text>
          </View>
        </View>
      </View>

      {/* Goals & Motivations */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="target" size={24} color="#198f51" />
          <Text style={styles.sectionTitle}>GOALS & MOTIVATIONS</Text>
        </View>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Ionicons name="checkmark-circle" size={20} color="#198f51" />
            <Text style={styles.bulletText}>Build muscle and increase strength efficiently</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="checkmark-circle" size={20} color="#198f51" />
            <Text style={styles.bulletText}>Track workout progress and calories burned</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="checkmark-circle" size={20} color="#198f51" />
            <Text style={styles.bulletText}>Maintain consistency with 30-minute daily workouts</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="checkmark-circle" size={20} color="#198f51" />
            <Text style={styles.bulletText}>Achieve visible abs within 30 days</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="checkmark-circle" size={20} color="#198f51" />
            <Text style={styles.bulletText}>Exercise at home without expensive equipment</Text>
          </View>
        </View>
      </View>

      {/* Challenges & Pain Points */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="alert-circle" size={24} color="#e74c3c" />
          <Text style={styles.sectionTitle}>CHALLENGES & PAIN POINTS</Text>
        </View>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Ionicons name="close-circle" size={20} color="#e74c3c" />
            <Text style={styles.bulletText}>Limited time between work and family commitments</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="close-circle" size={20} color="#e74c3c" />
            <Text style={styles.bulletText}>Struggles to maintain workout motivation alone</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="close-circle" size={20} color="#e74c3c" />
            <Text style={styles.bulletText}>Difficulty tracking which exercises were completed</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="close-circle" size={20} color="#e74c3c" />
            <Text style={styles.bulletText}>Gets confused by complex workout routines</Text>
          </View>
          <View style={styles.bulletItem}>
            <Ionicons name="close-circle" size={20} color="#e74c3c" />
            <Text style={styles.bulletText}>Needs proper rest timing between exercises</Text>
          </View>
        </View>
      </View>

      {/* Behavior Patterns */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="account-clock" size={24} color="#3498db" />
          <Text style={styles.sectionTitle}>BEHAVIOR PATTERNS</Text>
        </View>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#3498db" />
            <Text style={styles.bulletText}>Works out early morning or late evening (6 AM or 8 PM)</Text>
          </View>
          <View style={styles.bulletItem}>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#3498db" />
            <Text style={styles.bulletText}>Prefers guided workouts with visual demonstrations</Text>
          </View>
          <View style={styles.bulletItem}>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#3498db" />
            <Text style={styles.bulletText}>Checks progress stats daily for motivation</Text>
          </View>
          <View style={styles.bulletItem}>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#3498db" />
            <Text style={styles.bulletText}>Likes apps with simple, intuitive interfaces</Text>
          </View>
          <View style={styles.bulletItem}>
            <MaterialCommunityIcons name="chevron-right" size={20} color="#3498db" />
            <Text style={styles.bulletText}>Values instant start - minimal clicks to begin workout</Text>
          </View>
        </View>
      </View>

      {/* A Day in the Life */}
      <View style={[styles.section, { marginBottom: 30 }]}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="calendar-today" size={24} color="#9b59b6" />
          <Text style={styles.sectionTitle}>A DAY IN THE LIFE (SCENARIO)</Text>
        </View>
        <Text style={styles.scenario}>
          Marcus wakes up at 6 AM and opens HealthSmash. He taps "Full Body" workout and hits START 
          immediately - no complicated setup. The app shows him each exercise with clear GIF animations. 
          After each exercise, he gets a 2-second rest timer. The app tracks his progress automatically. 
          {'\n\n'}
          By 6:30 AM, he's done with his workout and can see his updated stats: 30 calories burned, 
          25 minutes completed, 5 exercises done. He feels accomplished and ready for his workday. 
          {'\n\n'}
          In the evening, he checks the app to see his weekly progress and feels motivated by his 
          consistency streak. He shares his achievement with his fitness community.
        </Text>
      </View>

      {/* Tech Skill Level */}
      <View style={[styles.section, { marginBottom: 40 }]}>
        <View style={styles.sectionHeader}>
          <Ionicons name="phone-portrait" size={24} color="#f39c12" />
          <Text style={styles.sectionTitle}>TECHNICAL SKILL LEVEL</Text>
        </View>
        <View style={styles.techSkillContainer}>
          <Text style={styles.techSkillLabel}>High - Tech Savvy</Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: '85%' }]} />
          </View>
          <Text style={styles.techDescription}>
            Comfortable with mobile apps, wearables, and fitness trackers. Appreciates clean UI/UX 
            and expects seamless app performance.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#198f51',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'white',
    marginBottom: 15,
  },
  profileImagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: 'white',
    marginBottom: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#e8f5e9',
    marginBottom: 10,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#198f51',
    marginLeft: 5,
  },
  location: {
    fontSize: 14,
    color: '#e8f5e9',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 15,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#f0f9f4',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#198f51',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#198f51',
    marginTop: 10,
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  profileDetails: {
    gap: 15,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  profileLabel: {
    fontSize: 15,
    color: '#666',
    fontWeight: '500',
  },
  profileValue: {
    fontSize: 15,
    color: '#2c3e50',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    marginHorizontal: 15,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#555',
  },
  bulletList: {
    marginTop: 5,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletText: {
    fontSize: 15,
    color: '#555',
    marginLeft: 10,
    flex: 1,
    lineHeight: 22,
  },
  scenario: {
    fontSize: 15,
    lineHeight: 24,
    color: '#555',
    fontStyle: 'italic',
  },
  techSkillContainer: {
    marginTop: 10,
  },
  techSkillLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: '#ecf0f1',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#f39c12',
    borderRadius: 6,
  },
  techDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});
