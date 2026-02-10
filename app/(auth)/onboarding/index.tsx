import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 4;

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

function PurposeBar({ emoji, label, selected, onPress }: { emoji: string; label: string; selected: boolean; onPress: () => void }) {
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(selected ? 0.98 : 1, { damping: 12, stiffness: 300 }) }],
  }));

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        style={[styles.purposeBar, selected && styles.purposeBarSelected]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={styles.purposeEmoji}>{emoji}</Text>
        <Text style={[styles.purposeLabel, selected && styles.purposeLabelSelected]}>{label}</Text>
        {selected && (
          <View style={styles.checkmark}>
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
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
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#64648C" />
        </TouchableOpacity>
      </View>
      <ProgressBar progress={1 / TOTAL_STEPS} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What brings you to Veya?</Text>
        <Text style={styles.subtitle}>Select all that interest you</Text>

        <View style={styles.list}>
          {PURPOSES.map((p) => (
            <PurposeBar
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
  header: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 4,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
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
    marginBottom: 28,
  },
  list: {
    gap: 10,
  },
  purposeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: '#EBEBF5',
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  purposeBarSelected: {
    backgroundColor: '#F3F0FF',
    borderColor: '#7C5CFC',
  },
  purposeEmoji: {
    fontSize: 24,
    marginRight: 14,
  },
  purposeLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  purposeLabelSelected: {
    color: '#7C5CFC',
  },
  checkmark: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#7C5CFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
