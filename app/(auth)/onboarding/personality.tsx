import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withDelay, withTiming } from 'react-native-reanimated';
import { Colors, Spacing, Shadows, BorderRadius } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { Card } from '../../../src/components/Card';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';
import { getSunSign } from '../../../src/services/astrology';

const traits = [
  { label: 'Strengths', items: ['Natural leader', 'Creative thinker', 'Deeply intuitive'], emoji: '💪' },
  { label: 'Challenges', items: ['Overthinking', 'Setting boundaries', 'Patience with others'], emoji: '🎯' },
  { label: 'Love Style', items: ['Devoted partner', 'Values deep connection', 'Acts of service'], emoji: '💕' },
];

export default function PersonalityScreen() {
  const router = useRouter();
  const { name, birthDate } = useOnboardingStore();
  const date = birthDate ? new Date(birthDate) : new Date(1995, 0, 15);
  const sign = getSunSign(date.getMonth() + 1, date.getDate());

  const fadeIn = useSharedValue(0);
  useEffect(() => {
    fadeIn.value = withTiming(1, { duration: 600 });
  }, []);
  const animStyle = useAnimatedStyle(() => ({ opacity: fadeIn.value }));

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={6 / 8} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View style={animStyle}>
          <Text style={styles.emoji}>{sign.emoji}</Text>
          <Text style={styles.title}>{name ? `${name}, here's your` : "Here's your"}</Text>
          <Text style={styles.titleBold}>{sign.name} Personality</Text>
          <Text style={styles.subtitle}>
            As a {sign.name}, you carry the energy of {sign.element.toLowerCase()}. 
            Your cosmic blueprint reveals a soul that is both powerful and deeply feeling.
          </Text>

          {traits.map((trait, i) => (
            <Card key={trait.label} style={[styles.traitCard, { marginTop: i === 0 ? Spacing.xl : Spacing.md }]}>
              <View style={styles.traitHeader}>
                <Text style={styles.traitEmoji}>{trait.emoji}</Text>
                <Text style={styles.traitLabel}>{trait.label}</Text>
              </View>
              {trait.items.map((item) => (
                <View key={item} style={styles.traitItem}>
                  <Text style={styles.dot}>•</Text>
                  <Text style={styles.traitText}>{item}</Text>
                </View>
              ))}
            </Card>
          ))}
        </Animated.View>
      </ScrollView>
      <View style={styles.bottom}>
        <Button title="Choose Your Interests" onPress={() => router.push('/(auth)/onboarding/interests')} style={{ width: '100%' }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  emoji: { fontSize: 56, textAlign: 'center', marginBottom: Spacing.md },
  title: { fontSize: 22, color: Colors.textSecondary, textAlign: 'center' },
  titleBold: { fontSize: 32, fontWeight: '700', color: Colors.text, textAlign: 'center', marginBottom: Spacing.md },
  subtitle: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  traitCard: { },
  traitHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  traitEmoji: { fontSize: 24 },
  traitLabel: { fontSize: 18, fontWeight: '600', color: Colors.text },
  traitItem: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xs },
  dot: { fontSize: 16, color: Colors.primary },
  traitText: { fontSize: 15, color: Colors.textSecondary, flex: 1 },
  bottom: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.lg },
});
