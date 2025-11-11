import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import FitnessCards from '@/components/FitnessCards';
import { Ionicons } from '@expo/vector-icons';
import { useContext, useState, useEffect } from 'react';
import { FitnessItems } from '../../Context';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const router = useRouter();
  const [showIcon, setShowIcon] = useState(false);
  const [loading, setLoading] = useState(true);
  const { calories, minutes, workout } = useContext(FitnessItems);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const onboardingComplete = await AsyncStorage.getItem('onboardingComplete');
      if (!onboardingComplete) {
        router.replace('/onboarding/profile-setup' as any);
      }
    } catch (error) {
      console.log('Error checking onboarding:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null;
  }

  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      style={styles.container}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>SIX PACK IN 30 DAYS</Text>
          <TouchableOpacity onPress={() => setShowIcon(!showIcon)}>
            {showIcon ? (
              <Ionicons name="sunny" size={24} color="white" />
            ) : (
              <Ionicons name="moon" size={24} color="white" />
            )}
          </TouchableOpacity>
        </View>

        {/* Stats Cards Row  */}
        <View style={styles.statsRow}>
          {/* Calories Card  */}
          <View style={styles.shadowCards}>
            <Text style={styles.statNumber}>{calories.toFixed(2)}</Text>
            <Text style={styles.statLabel}>KCAL</Text>
          </View>

          {/* Workouts Card  */}
          <View style={styles.shadowCards}>
            <Text style={styles.statNumber}>{workout}</Text>
            <Text style={styles.statLabel}>WORKOUTS</Text>
          </View>

          {/* Minutes Card  */}
          <View style={styles.shadowCards}>
            <Text style={styles.statNumber}>{minutes}</Text>
            <Text style={styles.statLabel}>MINUTES</Text>
          </View>
        </View>
      </View>

      {/* Fitness Cards  */}
      <FitnessCards />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    backgroundColor: "#198f51",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  headerTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  shadowCards: {
    backgroundColor: "#ffffff",
    width: "32%",
    height: 85,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4.5,
    elevation: 6,
  },
  statNumber: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#198f51",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
