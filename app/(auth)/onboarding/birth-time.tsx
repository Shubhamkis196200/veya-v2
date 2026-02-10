import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Shadows } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const timeOptions = [
  { label: 'Morning', sub: '6:00 AM – 12:00 PM', value: '09:00', emoji: '🌅' },
  { label: 'Afternoon', sub: '12:00 PM – 6:00 PM', value: '15:00', emoji: '☀️' },
  { label: 'Evening', sub: '6:00 PM – 12:00 AM', value: '21:00', emoji: '🌆' },
  { label: 'Night', sub: '12:00 AM – 6:00 AM', value: '03:00', emoji: '🌙' },
  { label: "I don't know", sub: "That's okay!", value: 'unknown', emoji: '🤷' },
];

export default function BirthTimeScreen() {
  const router = useRouter();
  const { setBirthTime, birthTime } = useOnboardingStore();
  const [selected, setSelected] = useState(birthTime || '');

  const handleNext = () => {
    setBirthTime(selected);
    router.push('/(auth)/onboarding/birth-place');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={3 / 8} />
      <View style={styles.content}>
        <View style={styles.center}>
          <Text style={styles.emoji}>🕐</Text>
          <Text style={styles.title}>What time were you born?</Text>
          <Text style={styles.subtitle}>This helps calculate your Rising sign and house placements</Text>
          
          <View style={styles.options}>
            {timeOptions.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                style={[styles.option, selected === opt.value && styles.optionSelected]}
                onPress={() => setSelected(opt.value)}
                activeOpacity={0.7}
              >
                <Text style={styles.optEmoji}>{opt.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.optLabel, selected === opt.value && styles.optLabelSelected]}>{opt.label}</Text>
                  <Text style={styles.optSub}>{opt.sub}</Text>
                </View>
                {selected === opt.value && <Text style={styles.check}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.bottom}>
          <Button title="Continue" onPress={handleNext} disabled={!selected} style={{ width: '100%' }} />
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
  options: { width: '100%', gap: Spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    gap: Spacing.md,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  optEmoji: { fontSize: 24 },
  optLabel: { fontSize: 16, fontWeight: '600', color: Colors.text },
  optLabelSelected: { color: Colors.primary },
  optSub: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  check: { fontSize: 18, color: Colors.primary, fontWeight: '700' },
  bottom: { paddingBottom: Spacing.lg },
});
