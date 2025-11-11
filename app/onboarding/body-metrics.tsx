import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-ignore
import { RulerPicker } from 'react-native-ruler-picker';

export default function BodyMetricsScreen() {
  const router = useRouter();
  const [unit, setUnit] = useState<'lbs' | 'kg'>('lbs');
  const [heightUnit, setHeightUnit] = useState<'ft' | 'cm'>('ft');
  const [weight, setWeight] = useState(165);
  const [heightCm, setHeightCm] = useState(175);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);

  const handleNext = async () => {
    await AsyncStorage.setItem('weight', weight.toString());
    await AsyncStorage.setItem('weightUnit', unit);
    if (heightUnit === 'ft') {
      await AsyncStorage.setItem('heightFt', heightFt.toString());
      await AsyncStorage.setItem('heightIn', heightIn.toString());
    } else {
      await AsyncStorage.setItem('heightCm', heightCm.toString());
    }
    await AsyncStorage.setItem('heightUnit', heightUnit);
    await AsyncStorage.setItem('onboardingComplete', 'true');
    router.replace('/(tabs)' as any);
  };

  const handleWeightChange = (value: string) => {
    setWeight(parseFloat(parseFloat(value).toFixed(1)));
  };

  const handleHeightCmChange = (value: string) => {
    setHeightCm(Math.round(parseFloat(value)));
  };

  const convertCmToFeet = (cm: number) => {
    const totalInches = cm / 2.54;
    const ft = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    setHeightFt(ft);
    setHeightIn(inches);
  };

  const toggleHeightUnit = (newUnit: 'ft' | 'cm') => {
    if (newUnit === 'cm' && heightUnit === 'ft') {
      const totalInches = heightFt * 12 + heightIn;
      setHeightCm(Math.round(totalInches * 2.54));
    } else if (newUnit === 'ft' && heightUnit === 'cm') {
      convertCmToFeet(heightCm);
    }
    setHeightUnit(newUnit);
  };

  const toggleWeightUnit = (newUnit: 'lbs' | 'kg') => {
    if (newUnit === 'kg' && unit === 'lbs') {
      setWeight(Math.round(weight * 0.453592));
    } else if (newUnit === 'lbs' && unit === 'kg') {
      setWeight(Math.round(weight * 2.20462));
    }
    setUnit(newUnit);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Let us know you better</Text>
        <Text style={styles.subtitle}>
          Let us know you better to help boost your workout results
        </Text>

        {/* Weight Section */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Weight</Text>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[styles.unitButton, unit === 'kg' && styles.unitButtonActive]}
                onPress={() => toggleWeightUnit('kg')}
              >
                <Text style={[styles.unitText, unit === 'kg' && styles.unitTextActive]}>kg</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, unit === 'lbs' && styles.unitButtonActive]}
                onPress={() => toggleWeightUnit('lbs')}
              >
                <Text style={[styles.unitText, unit === 'lbs' && styles.unitTextActive]}>lbs</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.valueDisplay}>{weight.toFixed(1)} <Text style={styles.unitLabel}>{unit}</Text></Text>
          
          {/* Weight Ruler Picker */}
          <View style={styles.pickerContainer}>
            <RulerPicker
              min={unit === 'lbs' ? 50 : 20}
              max={unit === 'lbs' ? 400 : 200}
              step={0.1}
              fractionDigits={1}
              initialValue={weight}
              onValueChange={handleWeightChange}
              unit=""
              indicatorColor="#0066ff"
              height={80}
            />
          </View>
        </View>

        {/* Height Section */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Height</Text>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                style={[styles.unitButton, heightUnit === 'cm' && styles.unitButtonActive]}
                onPress={() => toggleHeightUnit('cm')}
              >
                <Text style={[styles.unitText, heightUnit === 'cm' && styles.unitTextActive]}>cm</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.unitButton, heightUnit === 'ft' && styles.unitButtonActive]}
                onPress={() => toggleHeightUnit('ft')}
              >
                <Text style={[styles.unitText, heightUnit === 'ft' && styles.unitTextActive]}>ft</Text>
              </TouchableOpacity>
            </View>
          </View>

          {heightUnit === 'ft' ? (
            <>
              <Text style={styles.valueDisplay}>
                {heightFt} <Text style={styles.unitSmall}>ft</Text> {heightIn} <Text style={styles.unitSmall}>in</Text>
              </Text>
              
              {/* Height Pickers - Combined View */}
              <View style={styles.heightPickersRow}>
                <View style={styles.heightPickerItem}>
                  <RulerPicker
                    min={3}
                    max={8}
                    step={1}
                    fractionDigits={0}
                    initialValue={heightFt}
                    onValueChange={(val: string) => setHeightFt(Math.round(parseFloat(val)))}
                    unit=""
                    indicatorColor="#0066ff"
                    height={120}
                    width={150}
                  />
                </View>
                <View style={styles.heightPickerItem}>
                  <RulerPicker
                    min={0}
                    max={11}
                    step={1}
                    fractionDigits={0}
                    initialValue={heightIn}
                    onValueChange={(val: string) => setHeightIn(Math.round(parseFloat(val)))}
                    unit=""
                    indicatorColor="#0066ff"
                    height={120}
                    width={150}
                  />
                </View>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.valueDisplay}>{heightCm} <Text style={styles.unitLabel}>cm</Text></Text>
              
              {/* Height CM Picker */}
              <View style={styles.pickerContainer}>
                <RulerPicker
                  min={100}
                  max={250}
                  step={1}
                  fractionDigits={0}
                  initialValue={heightCm}
                  onValueChange={handleHeightCmChange}
                  unit=""
                  indicatorColor="#0066ff"
                  height={80}
                />
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Complete Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.8}>
          <Text style={styles.nextButtonText}>GET MY PLAN</Text>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 40,
  },
  section: {
    marginBottom: 50,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    padding: 3,
  },
  unitButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 18,
  },
  unitButtonActive: {
    backgroundColor: '#0066ff',
  },
  unitButtonInactive: {
    backgroundColor: 'transparent',
  },
  unitText: {
    fontSize: 14,
    fontWeight: '600',
  },
  unitTextActive: {
    color: '#fff',
  },
  unitTextInactive: {
    color: '#999',
  },
  valueDisplay: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#0066ff',
    textAlign: 'center',
    marginBottom: 30,
  },
  unitLabel: {
    fontSize: 24,
    color: '#666',
  },
  unitSmall: {
    fontSize: 24,
    color: '#666',
  },
  subLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginTop: 20,
    marginBottom: 10,
  },
  pickerContainer: {
    height: 100,
    marginVertical: 10,
  },
  heightPickersRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
  },
  heightPickerItem: {
    alignItems: 'center',
  },
  pickerValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  pickerUnit: {
    fontSize: 18,
    color: '#666',
  },
  sliderContainer: {
    height: 80,
  },
  ruler: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  rulerMark: {
    alignItems: 'center',
  },
  rulerText: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 10,
  },
  rulerTextActive: {
    color: '#0066ff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  tick: {
    width: 2,
    height: 20,
    backgroundColor: '#e0e0e0',
  },
  tickActive: {
    height: 50,
    backgroundColor: '#0066ff',
    width: 3,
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
