import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';
import { useUserStore } from '../../../src/stores/userStore';
import { getSunSign } from '../../../src/services/astrology';
import { FloatingParticles } from '../../../src/components/FloatingParticles';

export default function CompleteScreen() {
  const router = useRouter();
  const { name, birthDate, birthTime, birthPlace, interests, setCompleted } = useOnboardingStore();
  const { setUser, setOnboardingComplete } = useUserStore();
  const date = birthDate ? new Date(birthDate) : new Date(1995, 0, 15);
  const sign = getSunSign(date.getMonth() + 1, date.getDate());

  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);
  const confettiOpacity = useSharedValue(0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    scale.value = withSpring(1, { damping: 10, stiffness: 80 });
    opacity.value = withTiming(1, { duration: 500 });
    confettiOpacity.value = withDelay(300, withTiming(1, { duration: 400 }));
  }, []);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));
  const textAnim = useAnimatedStyle(() => ({ opacity: confettiOpacity.value }));

  const handleFinish = () => {
    setCompleted(true);
    setUser({
      name,
      sunSign: sign.name,
      birthDate: date.toISOString(),
      birthTime,
      birthPlace,
      onboardingComplete: true,
    });
    setOnboardingComplete(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <FloatingParticles />
      <ProgressBar progress={1} />
      <View style={styles.content}>
        <View style={styles.center}>
          <Animated.View style={iconStyle}>
            <Text style={styles.celebration}>🎉</Text>
          </Animated.View>
          <Animated.View style={textAnim}>
            <Text style={styles.title}>Welcome, {name || 'Star Child'}!</Text>
            <Text style={styles.subtitle}>
              Your cosmic profile is ready. Veya now knows your {sign.name} energy 
              and will deliver personalized insights just for you.
            </Text>

            <View style={styles.summary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Sun Sign</Text>
                <Text style={styles.summaryValue}>{sign.emoji} {sign.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Element</Text>
                <Text style={styles.summaryValue}>{sign.element}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Focus Areas</Text>
                <Text style={styles.summaryValue}>{interests.length} selected</Text>
              </View>
            </View>
          </Animated.View>
        </View>

        <View style={styles.bottom}>
          <Button title="Enter Veya ✨" onPress={handleFinish} style={{ width: '100%' }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, paddingHorizontal: Spacing.xl },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  celebration: { fontSize: 80, marginBottom: Spacing.lg },
  title: { fontSize: 30, fontWeight: '700', color: Colors.text, textAlign: 'center', marginBottom: Spacing.md },
  subtitle: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: Spacing.xl },
  summary: {
    backgroundColor: Colors.cardAlt,
    borderRadius: 16,
    padding: Spacing.lg,
    width: '100%',
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.sm },
  summaryLabel: { fontSize: 15, color: Colors.textSecondary },
  summaryValue: { fontSize: 15, fontWeight: '600', color: Colors.text },
  divider: { height: 1, backgroundColor: Colors.border },
  bottom: { paddingBottom: Spacing.lg },
});
