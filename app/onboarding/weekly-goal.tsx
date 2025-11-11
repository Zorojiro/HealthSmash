import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function WeeklyGoalScreen() {
  const router = useRouter();
  const [selectedDays, setSelectedDays] = useState(2);
  const [selectedDay, setSelectedDay] = useState('MONDAY');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

  const handleNext = async () => {
    await AsyncStorage.setItem('weeklyGoal', selectedDays.toString());
    await AsyncStorage.setItem('startDay', selectedDay);
    router.push('/onboarding/body-metrics' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '87.5%' }]} />
        </View>
        <TouchableOpacity onPress={() => router.push('/onboarding/body-metrics' as any)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Set your weekly goal</Text>
        <Text style={styles.subtitle}>
          We recommend training at least 3 days weekly for a better result.
        </Text>

        {/* Training Days Selection */}
        <View style={styles.section}>
          <View style={styles.sectionLabel}>
            <MaterialCommunityIcons name="target" size={24} color="#198f51" />
            <Text style={styles.sectionTitle}>Weekly training days</Text>
          </View>

          <View style={styles.daysGrid}>
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <TouchableOpacity
                key={day}
                style={[styles.dayButton, selectedDays === day && styles.dayButtonSelected]}
                onPress={() => setSelectedDays(day)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dayText, selectedDays === day && styles.dayTextSelected]}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* First Day of Week */}
        <View style={styles.section}>
          <View style={styles.sectionLabel}>
            <MaterialCommunityIcons name="calendar" size={24} color="#198f51" />
            <Text style={styles.sectionTitle}>First day of week</Text>
          </View>

          <TouchableOpacity 
            style={styles.dropdown}
            onPress={() => setIsDropdownOpen(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.dropdownText}>{selectedDay}</Text>
            <Ionicons name="chevron-down" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Day Selection Modal */}
      <Modal
        visible={isDropdownOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsDropdownOpen(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsDropdownOpen(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Start Day</Text>
              <TouchableOpacity onPress={() => setIsDropdownOpen(false)}>
                <Ionicons name="close" size={28} color="#000" />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {days.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayOption,
                    selectedDay === day && styles.dayOptionSelected
                  ]}
                  onPress={() => {
                    setSelectedDay(day);
                    setIsDropdownOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dayOptionText,
                    selectedDay === day && styles.dayOptionTextSelected
                  ]}>
                    {day}
                  </Text>
                  {selectedDay === day && (
                    <Ionicons name="checkmark" size={24} color="#0066ff" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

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
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 40,
  },
  section: {
    marginBottom: 40,
  },
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#000',
    marginLeft: 10,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  dayButton: {
    width: 100,
    height: 60,
    backgroundColor: '#f5f5f5',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  dayButtonSelected: {
    backgroundColor: '#0066ff',
    borderColor: '#0066ff',
  },
  dayText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  dayTextSelected: {
    color: '#fff',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 15,
  },
  dropdownText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '85%',
    maxHeight: '70%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  dayOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  dayOptionSelected: {
    backgroundColor: '#f0f7ff',
  },
  dayOptionText: {
    fontSize: 16,
    color: '#000',
  },
  dayOptionTextSelected: {
    color: '#0066ff',
    fontWeight: '600',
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
