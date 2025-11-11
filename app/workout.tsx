import { useRouter, useLocalSearchParams } from 'expo-router'
import { Image, ScrollView, TouchableOpacity, View, Text, StyleSheet, SafeAreaView } from 'react-native'
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useContext } from 'react';
import { FitnessItems } from '../Context';

export default function WorkoutScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { completed, setCompleted } = useContext(FitnessItems);
  
  const exercises = params.exercises ? JSON.parse(params.exercises as string) : [];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.headerImage}
            source={{ uri: params.image as string }}
            resizeMode="cover"
          />
          <TouchableOpacity 
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="black"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.exerciseList}>
          {exercises.map((item: any, index: number) => (
            <View style={styles.exerciseCard} key={index}>
              <View style={styles.exerciseContent}>
                <Image 
                  style={styles.exerciseImage} 
                  source={{ uri: item.image }}
                  resizeMode="cover"
                />
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{item.name}</Text>
                  <View style={styles.setsContainer}>
                    <MaterialCommunityIcons name="repeat" size={16} color="#198f51" />
                    <Text style={styles.setsText}>x{item.sets} sets</Text>
                  </View>
                </View>
              </View>
              {completed.includes(item?.name) && (
                <Ionicons name="checkmark-circle" size={28} color="#198f51" />
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          onPress={() => {
            router.push({
              pathname: '/fit' as any,
              params: { exercises: params.exercises }
            })
            setCompleted([]);
          }} 
          style={styles.startButton}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="play-circle" size={28} color="white" />
          <Text style={styles.startButtonText}>START WORKOUT</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 220,
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: "white",
    borderRadius: 25,
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  exerciseList: {
    padding: 15,
  },
  exerciseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  exerciseContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  exerciseImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  exerciseInfo: {
    marginLeft: 12,
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: '#2c3e50',
    marginBottom: 6,
  },
  setsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  setsText: {
    marginLeft: 5,
    fontSize: 14,
    color: "#198f51",
    fontWeight: '600',
  },
  buttonContainer: {
    padding: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  startButton: {
    backgroundColor: "#198f51",
    padding: 16,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#198f51',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  startButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginLeft: 10,
    letterSpacing: 1,
  },
});
