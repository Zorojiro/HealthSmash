import { StyleSheet, ScrollView, View, Text, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import fitness from '../../data/fitness';

export default function ExploreScreen() {
  const router = useRouter();
  const workoutCategories = fitness;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Workouts</Text>
        <Text style={styles.headerSubtitle}>Choose your fitness journey</Text>
      </View>

      <View style={styles.categoriesContainer}>
        {workoutCategories.map((category, index) => (
          <TouchableOpacity
            key={index}
            style={styles.categoryCard}
            onPress={() => {
              router.push({
                pathname: '/workout',
                params: {
                  image: category.image,
                  exercises: JSON.stringify(category.exercises),
                  id: category.id
                }
              });
            }}
          >
            <Image
              source={{ uri: category.image }}
              style={styles.categoryImage}
            />
            <View style={styles.categoryOverlay}>
              <MaterialCommunityIcons name="lightning-bolt" size={40} color="#dfbe04" />
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
              <View style={styles.exerciseCount}>
                <Ionicons name="fitness" size={16} color="white" />
                <Text style={styles.exerciseCountText}>{category.exercises.length} Exercises</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.featuresContainer}>
        <Text style={styles.featuresTitle}>Why HealthSmash?</Text>
        
        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <MaterialCommunityIcons name="clock-fast" size={30} color="#198f51" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Quick Effective</Text>
            <Text style={styles.featureDescription}>
              30-minute workouts designed for busy schedules
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <MaterialCommunityIcons name="home" size={30} color="#198f51" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>No Equipment Needed</Text>
            <Text style={styles.featureDescription}>
              Exercise anywhere with bodyweight workouts
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <MaterialCommunityIcons name="chart-line" size={30} color="#198f51" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Track Your Progress</Text>
            <Text style={styles.featureDescription}>
              Monitor calories time and workout completion
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <MaterialCommunityIcons name="animation-play" size={30} color="#198f51" />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Visual Guidance</Text>
            <Text style={styles.featureDescription}>
              Follow along with animated exercise demonstrations
            </Text>
          </View>
        </View>
      </View>

      <View style={{ height: 30 }} />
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
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e8f5e9',
  },
  categoriesContainer: {
    padding: 15,
  },
  categoryCard: {
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    height: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  categoryOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#e8f5e9',
    marginTop: 5,
  },
  exerciseCount: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: 'rgba(25, 143, 81, 0.8)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  exerciseCountText: {
    color: 'white',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  featuresContainer: {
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
  featuresTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 3,
  },
  featureDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});
