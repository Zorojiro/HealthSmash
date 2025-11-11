import { Image, Text, View, TouchableOpacity } from 'react-native'
import fitness from '../data/fitness'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { StyleSheet } from 'react-native';

const FitnessCards = () => {
  const FitnessData = fitness;
  const router = useRouter();

  return (
    <View style={styles.container}>
      {
        FitnessData.map((item, id) => (
          <TouchableOpacity 
            onPress={() => {
              // @ts-ignore
              router.push({
                pathname: '/workout',
                params: {
                  image: item.image, 
                  exercises: JSON.stringify(item.exercises),
                  id: item.id
                }
              })
            }} 
            style={styles.card} 
            key={id}
            activeOpacity={0.8}
          >
            <Image 
              style={styles.cardImage} 
              source={{uri: item.image}} 
              resizeMode="cover"
            />
            <View style={styles.overlay}>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name="lightning-bolt" size={28} color="#ffeb3b" />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  card: {
    alignItems: 'center',
    justifyContent: "center",
    marginVertical: 10,
    borderRadius: 15,
    overflow: 'hidden',
    height: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    position: 'absolute',
  },
  overlay: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'space-between',
    padding: 15,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  iconContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    padding: 5,
  },
});

export default FitnessCards
