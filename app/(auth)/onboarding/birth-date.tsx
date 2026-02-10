import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function BirthDateScreen() {
  const router = useRouter();
  const { setBirthDate } = useOnboardingStore();
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1995);

  const handleNext = () => {
    setBirthDate(new Date(year, month, day));
    router.push('/(auth)/onboarding/birth-time');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={2 / 8} />
      <View style={styles.content}>
        <View style={styles.center}>
          <Text style={styles.emoji}>🎂</Text>
          <Text style={styles.title}>When were you born?</Text>
          <Text style={styles.subtitle}>Your birth date reveals your Sun sign and core personality</Text>
          
          <View style={styles.dateRow}>
            <View style={styles.dateCol}>
              <Text style={styles.dateLabel}>MONTH</Text>
              <View style={styles.picker}>
                <TouchableOpacity onPress={() => setMonth(m => Math.max(0, m - 1))}>
                  <Text style={styles.arrow}>▲</Text>
                </TouchableOpacity>
                <Text style={styles.pickerValue}>{months[month]}</Text>
                <TouchableOpacity onPress={() => setMonth(m => Math.min(11, m + 1))}>
                  <Text style={styles.arrow}>▼</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.dateCol}>
              <Text style={styles.dateLabel}>DAY</Text>
              <View style={styles.picker}>
                <TouchableOpacity onPress={() => setDay(d => Math.max(1, d - 1))}>
                  <Text style={styles.arrow}>▲</Text>
                </TouchableOpacity>
                <Text style={styles.pickerValue}>{day}</Text>
                <TouchableOpacity onPress={() => setDay(d => Math.min(31, d + 1))}>
                  <Text style={styles.arrow}>▼</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.dateCol}>
              <Text style={styles.dateLabel}>YEAR</Text>
              <View style={styles.picker}>
                <TouchableOpacity onPress={() => setYear(y => Math.max(1940, y - 1))}>
                  <Text style={styles.arrow}>▲</Text>
                </TouchableOpacity>
                <Text style={styles.pickerValue}>{year}</Text>
                <TouchableOpacity onPress={() => setYear(y => Math.min(2010, y + 1))}>
                  <Text style={styles.arrow}>▼</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.bottom}>
          <Button title="Continue" onPress={handleNext} style={{ width: '100%' }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, paddingHorizontal: Spacing.xl },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 64, marginBottom: Spacing.lg },
  title: { fontSize: 28, fontWeight: '700', color: Colors.text, marginBottom: Spacing.sm, textAlign: 'center' },
  subtitle: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xl, lineHeight: 22 },
  dateRow: { flexDirection: 'row', gap: Spacing.md, width: '100%' },
  dateCol: { flex: 1, alignItems: 'center' },
  dateLabel: { fontSize: 11, fontWeight: '600', color: Colors.textMuted, letterSpacing: 1, marginBottom: Spacing.sm },
  picker: { 
    backgroundColor: Colors.surface, 
    borderWidth: 1.5, 
    borderColor: Colors.border, 
    borderRadius: BorderRadius.md, 
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    width: '100%',
  },
  pickerValue: { fontSize: 20, fontWeight: '600', color: Colors.text, paddingVertical: Spacing.sm },
  arrow: { fontSize: 14, color: Colors.primary, padding: 4 },
  bottom: { paddingBottom: Spacing.lg },
});
