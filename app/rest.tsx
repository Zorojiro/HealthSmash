import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function RestScreen() {
  const router = useRouter();
  let timer = 0;
  const [timeLeft, setTimeLeft] = useState(30);
  const [totalRestTime, setTotalRestTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const startTime = () => {
    setTimeout(() => {
      if (timeLeft <= 0) {
        router.back();
        clearTimeout(timer);
      }
      if (!isPaused) {
        setTimeLeft(timeLeft - 1);
        setTotalRestTime(totalRestTime + 1);
      }
    }, 1000)
  }

  useEffect(() => {
    startTime();
    return() => clearTimeout(timer);
  },)

  // Format time display (MM:SS)
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={{
          uri: "https://img.freepik.com/free-photo/full-length-athlete-sipping-water-from-fitness-bottle-exhausted-after-workout_1098-18878.jpg?w=360&t=st=1689099570~exp=1689100170~hmac=a60d176d8a393f59b8b032dd294005ceedbd048a04c01e542bcffa815ecd4428",
        }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <View style={styles.contentContainer}>
          <MaterialCommunityIcons name="water" size={60} color="#4ecdc4" />
          <Text style={styles.title}>TAKE A BREAK!</Text>
          <Text style={styles.subtitle}>Rest and hydrate</Text>
          
          <View style={styles.timerContainer}>
            <MaterialCommunityIcons name="timer-sand" size={40} color="#198f51" />
            <Text style={styles.timerText}>{timeLeft}</Text>
          </View>

          {/* Stopwatch showing total rest time */}
          <View style={styles.stopwatchContainer}>
            <MaterialCommunityIcons name="timer-outline" size={20} color="#4ecdc4" />
            <Text style={styles.stopwatchText}>Total Rest: {formatTime(totalRestTime)}</Text>
          </View>

          {/* Pause/Resume Button */}
          <TouchableOpacity 
            style={styles.pauseButton}
            onPress={() => setIsPaused(!isPaused)}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isPaused ? "play" : "pause"} 
              size={24} 
              color="white" 
            />
            <Text style={styles.pauseButtonText}>
              {isPaused ? "RESUME" : "PAUSE"}
            </Text>
          </TouchableOpacity>

          {/* Skip Button */}
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.skipButtonText}>SKIP REST</Text>
            <Ionicons name="play-forward" size={20} color="#198f51" />
          </TouchableOpacity>
          
          <Text style={styles.nextText}>Next exercise coming up...</Text>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  image: {
    width: "100%",
    height: "100%",
    position: 'absolute',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    marginTop: 20,
    textAlign: "center",
    color: 'white',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: '#4ecdc4',
    marginTop: 10,
    fontWeight: '600',
  },
  timerContainer: {
    marginTop: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#198f51',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  timerText: {
    fontSize: 48,
    fontWeight: "900",
    color: '#198f51',
    marginTop: 5,
  },
  stopwatchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(78, 205, 196, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#4ecdc4',
  },
  stopwatchText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4ecdc4',
    marginLeft: 8,
  },
  pauseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    borderWidth: 2,
    borderColor: 'white',
  },
  pauseButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
    marginLeft: 10,
  },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 15,
  },
  skipButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#198f51',
    marginRight: 8,
  },
  nextText: {
    fontSize: 16,
    color: 'white',
    marginTop: 30,
    fontStyle: 'italic',
    opacity: 0.8,
  },
});
