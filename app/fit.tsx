import { useRouter, useLocalSearchParams } from 'expo-router'
import { useState, useEffect } from 'react';
import { Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useContext } from 'react';
import { FitnessItems } from '../Context';

export default function FitScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const exercise = params.exercises ? JSON.parse(params.exercises as string) : [];
  const current = exercise[index];
  const { completed, setCompleted, calories, setCalories, minutes, setMinutes, workout, setWorkout } = useContext(FitnessItems);

  // Stopwatch timer effect
  useEffect(() => {
    let interval: any = null;
    
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      if (interval) clearInterval(interval);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  // Reset timer when exercise changes
  useEffect(() => {
    setSeconds(0);
    setIsActive(true);
  }, [index]);

  // Format time display (MM:SS)
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image 
        style={styles.exerciseImage} 
        source={{uri: current?.image}}
        resizeMode="cover"
      />

      <View style={styles.infoContainer}>
        <Text style={styles.exerciseName}>{current?.name}</Text>
        
        {/* Stopwatch Timer */}
        <View style={styles.stopwatchContainer}>
          <MaterialCommunityIcons name="timer-outline" size={24} color="#198f51" />
          <Text style={styles.stopwatchText}>{formatTime(seconds)}</Text>
          <TouchableOpacity 
            onPress={() => setIsActive(!isActive)}
            style={styles.pauseButton}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isActive ? "pause" : "play"} 
              size={18} 
              color="#198f51" 
            />
          </TouchableOpacity>
        </View>

        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {index + 1} / {exercise.length}
          </Text>
        </View>
      </View>

      <View style={styles.setsContainer}>
        <Text style={styles.setsLabel}>SETS</Text>
        <Text style={styles.setsNumber}>x{current?.sets}</Text>
      </View>

      {/* Done Button  */}
      {index + 1 >= exercise.length ? (
        <TouchableOpacity 
          onPress={() => {
            router.push('/' as any);
            setCompleted([...completed, current?.name]);
            setWorkout(workout + 1);
            setMinutes(minutes + 2.5);
            setCalories(calories + 6.3);
            setTimeout(() => setIndex(index + 1), 2000);
          }} 
          style={styles.doneButton}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle" size={28} color="white" />
          <Text style={styles.doneButtonText}>COMPLETE WORKOUT</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity 
          onPress={() => {
            router.push('/rest' as any);
            setCompleted([...completed, current?.name]);
            setWorkout(workout + 1);
            setMinutes(minutes + 2.5);
            setCalories(calories + 6.3);
            setTimeout(() => setIndex(index + 1), 2000);
          }} 
          style={styles.doneButton}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle" size={28} color="white" />
          <Text style={styles.doneButtonText}>DONE</Text>
        </TouchableOpacity>
      )}

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity 
          disabled={index === 0} 
          onPress={() => {
            router.push('/rest' as any); 
            setTimeout(() => setIndex(index - 1), 2000);
          }} 
          style={[styles.navButton, index === 0 && styles.navButtonDisabled]}
          activeOpacity={0.7}
        >
          <Ionicons name="play-skip-back" size={22} color={index === 0 ? "#ccc" : "#6d6868"} />
          <Text style={[styles.navButtonText, index === 0 && styles.navButtonTextDisabled]}>PREV</Text>
        </TouchableOpacity>

        {index + 1 >= exercise.length ? (
          <TouchableOpacity 
            onPress={() => router.push('/' as any)} 
            style={styles.navButton}
            activeOpacity={0.7}
          >
            <Text style={styles.navButtonText}>SKIP</Text>
            <Ionicons name="play-skip-forward" size={22} color="#3f3d3d" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            onPress={() => {
              router.push('/rest' as any);
              setTimeout(() => setIndex(index + 1), 2000);
            }} 
            style={styles.navButton}
            activeOpacity={0.7}
          >
            <Text style={styles.navButtonText}>SKIP</Text>
            <Ionicons name="play-skip-forward" size={22} color="#3f3d3d" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  exerciseImage: {
    width: "100%",
    height: 350,
    backgroundColor: '#f0f0f0',
  },
  infoContainer: {
    padding: 20,
    alignItems: 'center',
  },
  exerciseName: {
    fontSize: 26,
    fontWeight: "bold",
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 10,
  },
  stopwatchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f9f4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#198f51',
  },
  stopwatchText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#198f51',
    marginLeft: 10,
    marginRight: 10,
    fontVariant: ['tabular-nums'],
  },
  pauseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#198f51',
  },
  setsContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  setsLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 5,
  },
  setsNumber: {
    fontSize: 48,
    fontWeight: "bold",
    color: '#198f51',
  },
  doneButton: {
    backgroundColor: "#198f51",
    marginHorizontal: 20,
    marginTop: 30,
    borderRadius: 30,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#198f51',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  doneButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    marginLeft: 10,
    letterSpacing: 1,
  },
  navigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 25,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    padding: 12,
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
    minWidth: 120,
  },
  navButtonDisabled: {
    backgroundColor: '#f8f8f8',
  },
  navButtonText: {
    color: "#3f3d3d",
    fontWeight: "bold",
    fontSize: 16,
    marginHorizontal: 8,
  },
  navButtonTextDisabled: {
    color: "#ccc",
  },
});
