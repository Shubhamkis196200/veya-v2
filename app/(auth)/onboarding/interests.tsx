import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, BorderRadius } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const interestOptions = [
  { id: 'love', label: 'Love & Relationships', emoji: '💕' },
  { id: 'career', label: 'Career & Purpose', emoji: '🚀' },
  { id: 'health', label: 'Health & Wellness', emoji: '🧘' },
  { id: 'growth', label: 'Personal Growth', emoji: '🌱' },
  { id: 'money', label: 'Money & Abundance', emoji: '✨' },
  { id: 'spiritual', label: 'Spiritual Path', emoji: '🔮' },
  { id: 'family', label: 'Family & Home', emoji: '🏡' },
  { id: 'creativity', label: 'Creativity & Art', emoji: '🎨' },
  { id: 'travel', label: 'Travel & Adventure', emoji: '✈️' },
];

export default function InterestsScreen() {
  const router = useRouter();
  const { interests, setInterests } = useOnboardingStore();
  const [selected, setSelected] = useState<string[]>(interests);

  const toggle = (id: string) => {
    Haptics.selectionAsync().catch(() => {});
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleNext = () => {
    setInterests(selected);
    router.push('/(auth)/onboarding/complete');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={7 / 8} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.emoji}>🎯</Text>
        <Text style={styles.title}>What matters most to you?</Text>
        <Text style={styles.subtitle}>Choose areas you'd like cosmic guidance on. Pick as many as you like.</Text>

        <View style={styles.grid}>
          {interestOptions.map((opt) => {
            const isSelected = selected.includes(opt.id);
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => toggle(opt.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.chipEmoji}>{opt.emoji}</Text>
                <Text style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      <View style={styles.bottom}>
        <Button title="Almost Done!" onPress={handleNext} disabled={selected.length === 0} style={{ width: '100%' }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl, alignItems: 'center' },
  emoji: { fontSize: 56, textAlign: 'center', marginBottom: Spacing.md },
  title: { fontSize: 28, fontWeight: '700', color: Colors.text, marginBottom: Spacing.sm, textAlign: 'center' },
  subtitle: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.xl, lineHeight: 22 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: Spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  chipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryMuted,
  },
  chipEmoji: { fontSize: 18 },
  chipLabel: { fontSize: 14, fontWeight: '500', color: Colors.text },
  chipLabelSelected: { color: Colors.primary },
  bottom: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.lg },
});
