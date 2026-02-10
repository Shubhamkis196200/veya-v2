import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, Shadows } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';
import { getSunSign } from '../../../src/services/astrology';
import { ZodiacWheel } from '../../../src/components/ZodiacWheel';
import { ZodiacSigns } from '../../../src/constants/theme';

export default function ChartRevealScreen() {
  const router = useRouter();
  const { birthDate } = useOnboardingStore();
  const date = birthDate ? new Date(birthDate) : new Date(1995, 0, 15);
  const sign = getSunSign(date.getMonth() + 1, date.getDate());
  const signIndex = ZodiacSigns.findIndex(z => z.name === sign.name);

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    scale.value = withSpring(1, { damping: 12, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 600 });
    textOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={5 / 8} />
      <View style={styles.content}>
        <View style={styles.center}>
          <Animated.View style={circleStyle}>
            <LinearGradient
              colors={['#FEF3C7', '#FDE68A', '#F59E0B']}
              style={styles.goldCircle}
            >
              <Text style={styles.signSymbol}>{sign.symbol}</Text>
            </LinearGradient>
          </Animated.View>

          <Animated.View style={[styles.info, textStyle]}>
            <Text style={styles.yourSign}>Your Sun Sign</Text>
            <Text style={styles.signName}>{sign.name}</Text>
            <Text style={styles.signEmoji}>{sign.emoji}</Text>
            <Text style={styles.element}>{sign.element} Sign · {sign.dates}</Text>
          </Animated.View>

          <Animated.View style={[{ marginTop: Spacing.xl }, textStyle]}>
            <ZodiacWheel size={220} highlightSign={signIndex} />
          </Animated.View>
        </View>

        <View style={styles.bottom}>
          <Button title="Discover Your Personality" onPress={() => router.push('/(auth)/onboarding/personality')} style={{ width: '100%' }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, paddingHorizontal: Spacing.xl },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  goldCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.cardLg,
  },
  signSymbol: { fontSize: 48, color: '#92400E' },
  info: { alignItems: 'center', marginTop: Spacing.lg },
  yourSign: { fontSize: 14, fontWeight: '600', color: Colors.gold, letterSpacing: 2, textTransform: 'uppercase' },
  signName: { fontSize: 36, fontWeight: '700', color: Colors.text, marginTop: Spacing.xs },
  signEmoji: { fontSize: 32, marginTop: Spacing.xs },
  element: { fontSize: 15, color: Colors.textSecondary, marginTop: Spacing.sm },
  bottom: { paddingBottom: Spacing.lg },
});
