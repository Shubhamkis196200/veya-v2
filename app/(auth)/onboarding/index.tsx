import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 5;

const PURPOSES = [
  { id: 'love', emoji: '💕', label: 'Love & Relationships' },
  { id: 'career', emoji: '💼', label: 'Career & Success' },
  { id: 'health', emoji: '🌿', label: 'Health & Wellness' },
  { id: 'finance', emoji: '💰', label: 'Finance & Wealth' },
  { id: 'spiritual', emoji: '🧘', label: 'Spiritual Growth' },
  { id: 'personal', emoji: '🌱', label: 'Personal Development' },
  { id: 'creativity', emoji: '🎨', label: 'Creativity & Inspiration' },
  { id: 'family', emoji: '👨‍👩‍👧‍👦', label: 'Family & Home' },
];

function PurposeCard({ emoji, label, selected, onPress }: { emoji: string; label: string; selected: boolean; onPress: () => void }) {
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(selected ? 0.97 : 1, { damping: 10, stiffness: 300 }) }],
  }));

  return (
    <Animated.View style={[styles.cardWrapper, animStyle]}>
      <TouchableOpacity
        style={[styles.purposeCard, selected && styles.purposeCardSelected]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={styles.purposeEmoji}>{emoji}</Text>
        <Text style={[styles.purposeLabel, selected && styles.purposeLabelSelected]}>{label}</Text>
        {selected && (
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function PurposeScreen() {
  const router = useRouter();
  const { purposes, setPurposes } = useOnboardingStore();
  const [selected, setSelected] = useState<string[]>(purposes);

  const togglePurpose = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    setPurposes(selected);
    router.push('/(auth)/onboarding/purpose-detail');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={1 / TOTAL_STEPS} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What brings you to Veya?</Text>
        <Text style={styles.subtitle}>Select all that interest you</Text>

        <View style={styles.grid}>
          {PURPOSES.map((p) => (
            <PurposeCard
              key={p.id}
              emoji={p.emoji}
              label={p.label}
              selected={selected.includes(p.id)}
              onPress={() => togglePurpose(p.id)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <Button
          title="Continue"
          onPress={handleNext}
          disabled={selected.length === 0}
          style={{ width: '100%' }}
        />
      </View>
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
    paddingBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64648C',
    marginBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cardWrapper: {
    width: '48%',
    flexGrow: 1,
    flexBasis: '46%',
  },
  purposeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#EBEBF5',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 110,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  purposeCardSelected: {
    backgroundColor: 'rgba(124,92,252,0.08)',
    borderColor: '#7C5CFC',
  },
  purposeEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  purposeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
    textAlign: 'center',
  },
  purposeLabelSelected: {
    color: '#7C5CFC',
  },
  checkmark: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#7C5CFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
