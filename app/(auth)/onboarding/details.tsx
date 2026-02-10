import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { Input } from '../../../src/components/Input';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 5;

export default function DetailsScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [name, setName] = useState(store.name);
  const [birthDate, setBirthDate] = useState(store.birthDate ? new Date(store.birthDate) : new Date(2000, 0, 1));
  const [birthTime, setBirthTime] = useState(store.birthTime ? new Date(`2000-01-01T${store.birthTime}`) : new Date(2000, 0, 1, 12, 0));
  const [timeUnknown, setTimeUnknown] = useState(store.birthTimeUnknown);
  const [showDatePicker, setShowDatePicker] = useState(Platform.OS === 'ios');
  const [showTimePicker, setShowTimePicker] = useState(Platform.OS === 'ios');

  const canContinue = name.trim().length > 0;

  const handleNext = () => {
    store.setName(name.trim());
    store.setBirthDate(birthDate);
    store.setBirthTimeUnknown(timeUnknown);
    if (!timeUnknown) {
      const h = birthTime.getHours().toString().padStart(2, '0');
      const m = birthTime.getMinutes().toString().padStart(2, '0');
      store.setBirthTime(`${h}:${m}`);
    } else {
      store.setBirthTime('');
    }
    router.push('/(auth)/onboarding/birth-place');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={3 / TOTAL_STEPS} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Your Cosmic Details</Text>

          {/* Name Section */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>What should we call you?</Text>
            <Input
              placeholder="Your first name"
              value={name}
              onChangeText={setName}
              style={styles.inputInner}
            />
          </View>

          {/* Date of Birth Section */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Date of Birth</Text>
            {Platform.OS === 'android' && !showDatePicker && (
              <TouchableOpacity style={styles.pickerButton} onPress={() => setShowDatePicker(true)}>
                <Text style={styles.pickerButtonText}>
                  {birthDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Text>
              </TouchableOpacity>
            )}
            {showDatePicker && (
              <DateTimePicker
                value={birthDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                maximumDate={new Date()}
                minimumDate={new Date(1920, 0, 1)}
                onChange={(_, date) => {
                  if (Platform.OS === 'android') setShowDatePicker(false);
                  if (date) setBirthDate(date);
                }}
                style={styles.picker}
              />
            )}
          </View>

          {/* Time of Birth Section */}
          <View style={styles.card}>
            <View style={styles.timeHeader}>
              <Text style={styles.cardLabel}>Time of Birth</Text>
              <View style={styles.unknownToggle}>
                <Text style={styles.unknownLabel}>I don't know</Text>
                <Switch
                  value={timeUnknown}
                  onValueChange={setTimeUnknown}
                  trackColor={{ false: '#EBEBF5', true: '#C4B5FD' }}
                  thumbColor={timeUnknown ? '#7C5CFC' : '#FFFFFF'}
                />
              </View>
            </View>
            {!timeUnknown && (
              <>
                {Platform.OS === 'android' && !showTimePicker && (
                  <TouchableOpacity style={styles.pickerButton} onPress={() => setShowTimePicker(true)}>
                    <Text style={styles.pickerButtonText}>
                      {birthTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </Text>
                  </TouchableOpacity>
                )}
                {showTimePicker && (
                  <DateTimePicker
                    value={birthTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(_, date) => {
                      if (Platform.OS === 'android') setShowTimePicker(false);
                      if (date) setBirthTime(date);
                    }}
                    style={styles.picker}
                  />
                )}
              </>
            )}
            {timeUnknown && (
              <Text style={styles.timeNote}>No worries! We'll use noon as default. You can update this later.</Text>
            )}
          </View>
        </ScrollView>

        <View style={styles.bottom}>
          <Button
            title="Continue"
            onPress={handleNext}
            disabled={!canContinue}
            style={{ width: '100%' }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64648C',
    marginBottom: 12,
  },
  inputInner: {
    width: '100%',
  },
  picker: {
    marginTop: 4,
  },
  pickerButton: {
    backgroundColor: '#F5F3FF',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  pickerButtonText: {
    fontSize: 17,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  timeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  unknownToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unknownLabel: {
    fontSize: 13,
    color: '#9E9EBF',
  },
  timeNote: {
    fontSize: 14,
    color: '#9E9EBF',
    marginTop: 8,
    lineHeight: 20,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
