import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';
import { useUserStore } from '../../../src/stores/userStore';
import { getSunSign } from '../../../src/services/astrology';
import { ZodiacSigns } from '../../../src/constants/theme';

const { width } = Dimensions.get('window');

const ELEMENT_COLORS: Record<string, { bg: string; text: string }> = {
  Fire: { bg: '#FFF3ED', text: '#FF6B35' },
  Earth: { bg: '#EDFAF2', text: '#4CAF7D' },
  Air: { bg: '#EDF5FC', text: '#5BA4E6' },
  Water: { bg: '#F3EFFE', text: '#8B5CF6' },
};

const SIGN_TRAITS: Record<string, string[]> = {
  Aries: ['Bold', 'Pioneering', 'Passionate', 'Courageous'],
  Taurus: ['Grounded', 'Loyal', 'Sensual', 'Patient'],
  Gemini: ['Curious', 'Versatile', 'Witty', 'Expressive'],
  Cancer: ['Nurturing', 'Intuitive', 'Protective', 'Emotional'],
  Leo: ['Charismatic', 'Generous', 'Confident', 'Creative'],
  Virgo: ['Analytical', 'Precise', 'Helpful', 'Thoughtful'],
  Libra: ['Harmonious', 'Diplomatic', 'Charming', 'Fair'],
  Scorpio: ['Intense', 'Magnetic', 'Perceptive', 'Powerful'],
  Sagittarius: ['Adventurous', 'Optimistic', 'Free-spirited', 'Wise'],
  Capricorn: ['Ambitious', 'Disciplined', 'Strategic', 'Resilient'],
  Aquarius: ['Visionary', 'Independent', 'Innovative', 'Humanitarian'],
  Pisces: ['Dreamy', 'Compassionate', 'Artistic', 'Intuitive'],
};

const SIGN_LINES: Record<string, string> = {
  Aries: 'A natural-born leader with fire in your soul.',
  Taurus: 'Steadfast and sensual, you build beauty that lasts.',
  Gemini: 'A brilliant mind that dances between worlds.',
  Cancer: 'Your heart is your compass — and it never lies.',
  Leo: 'You were born to shine, and the world takes notice.',
  Virgo: 'Your eye for detail reveals what others miss.',
  Libra: 'You bring harmony wherever you go.',
  Scorpio: 'Depth runs in your veins — you see the unseen.',
  Sagittarius: 'A wild soul with wisdom beyond your years.',
  Capricorn: 'You climb mountains others only dream of.',
  Aquarius: 'You see the future before it arrives.',
  Pisces: 'You feel the universe — and it feels you back.',
};

export default function ChartRevealScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const userStore = useUserStore();
  const [phase, setPhase] = useState<'loading' | 'reveal'>('loading');

  const date = store.birthDate ? new Date(store.birthDate) : new Date(1995, 0, 15);
  const sign = getSunSign(date.getMonth() + 1, date.getDate());
  const traits = SIGN_TRAITS[sign.name] || ['Unique', 'Complex', 'Deep', 'Evolving'];
  const line = SIGN_LINES[sign.name] || 'The stars have aligned for your unique journey.';
  const elementColor = ELEMENT_COLORS[sign.element] || ELEMENT_COLORS.Fire;

  // Animations
  const loadingOpacity = useSharedValue(1);
  const dotScale1 = useSharedValue(0);
  const dotScale2 = useSharedValue(0);
  const dotScale3 = useSharedValue(0);
  const symbolScale = useSharedValue(0);
  const symbolGlow = useSharedValue(0);
  const nameOpacity = useSharedValue(0);
  const traitOpacity = useSharedValue(0);
  const trait1 = useSharedValue(0);
  const trait2 = useSharedValue(0);
  const trait3 = useSharedValue(0);
  const trait4 = useSharedValue(0);
  const lineOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);

  const triggerReveal = () => setPhase('reveal');

  useEffect(() => {
    // Loading phase — animated dots
    dotScale1.value = withRepeatBounce(0, 400);
    dotScale2.value = withRepeatBounce(200, 400);
    dotScale3.value = withRepeatBounce(400, 400);

    // After 2s, transition to reveal
    const timer = setTimeout(() => {
      loadingOpacity.value = withTiming(0, { duration: 400 }, () => {
        runOnJS(triggerReveal)();
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase !== 'reveal') return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

    symbolScale.value = withSpring(1, { damping: 10, stiffness: 100 });
    symbolGlow.value = withTiming(1, { duration: 800 });

    nameOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    traitOpacity.value = withDelay(700, withTiming(1, { duration: 400 }));

    trait1.value = withDelay(800, withSpring(1, { damping: 12, stiffness: 300 }));
    trait2.value = withDelay(900, withSpring(1, { damping: 12, stiffness: 300 }));
    trait3.value = withDelay(1000, withSpring(1, { damping: 12, stiffness: 300 }));
    trait4.value = withDelay(1100, withSpring(1, { damping: 12, stiffness: 300 }));

    lineOpacity.value = withDelay(1200, withTiming(1, { duration: 500 }));
    buttonOpacity.value = withDelay(1500, withTiming(1, { duration: 500 }));
  }, [phase]);

  const loadingStyle = useAnimatedStyle(() => ({
    opacity: loadingOpacity.value,
  }));

  const symbolStyle = useAnimatedStyle(() => ({
    transform: [{ scale: symbolScale.value }],
    opacity: symbolGlow.value,
  }));

  const nameStyle = useAnimatedStyle(() => ({ opacity: nameOpacity.value }));

  const makeTraitStyle = (sv: Animated.SharedValue<number>) =>
    useAnimatedStyle(() => ({
      opacity: sv.value,
      transform: [{ scale: sv.value }, { translateY: (1 - sv.value) * 10 }],
    }));

  const trait1Style = makeTraitStyle(trait1);
  const trait2Style = makeTraitStyle(trait2);
  const trait3Style = makeTraitStyle(trait3);
  const trait4Style = makeTraitStyle(trait4);
  const lineStyle = useAnimatedStyle(() => ({ opacity: lineOpacity.value }));
  const buttonAnimStyle = useAnimatedStyle(() => ({ opacity: buttonOpacity.value }));

  const handleEnter = () => {
    userStore.setUser({
      name: store.name,
      sunSign: sign.name,
      birthDate: date.toISOString(),
      birthTime: store.birthTime,
      birthPlace: store.birthPlace,
      onboardingComplete: true,
      isAuthenticated: true,
    });
    store.setCompleted(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Loading Phase */}
      {phase === 'loading' && (
        <Animated.View style={[styles.loadingContainer, loadingStyle]}>
          <Text style={styles.loadingText}>Mapping your stars...</Text>
          <View style={styles.dotsRow}>
            <Animated.View style={[styles.dot, useAnimatedStyle(() => ({ transform: [{ scale: 0.5 + dotScale1.value * 0.5 }], opacity: 0.4 + dotScale1.value * 0.6 }))]} />
            <Animated.View style={[styles.dot, useAnimatedStyle(() => ({ transform: [{ scale: 0.5 + dotScale2.value * 0.5 }], opacity: 0.4 + dotScale2.value * 0.6 }))]} />
            <Animated.View style={[styles.dot, useAnimatedStyle(() => ({ transform: [{ scale: 0.5 + dotScale3.value * 0.5 }], opacity: 0.4 + dotScale3.value * 0.6 }))]} />
          </View>
        </Animated.View>
      )}

      {/* Reveal Phase */}
      {phase === 'reveal' && (
        <View style={styles.revealContainer}>
          <View style={styles.revealContent}>
            {/* Glowing golden circle with zodiac symbol */}
            <Animated.View style={symbolStyle}>
              <LinearGradient
                colors={['#F6D365', '#FDA085', '#D4A574']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.goldCircle}
              >
                <Text style={styles.signSymbol}>{sign.symbol}</Text>
              </LinearGradient>
            </Animated.View>

            {/* Sign name */}
            <Animated.View style={[styles.nameSection, nameStyle]}>
              <Text style={styles.signName}>{sign.name}</Text>
              <View style={[styles.elementBadge, { backgroundColor: elementColor.bg }]}>
                <Text style={[styles.elementText, { color: elementColor.text }]}>
                  {sign.element} Sign
                </Text>
              </View>
            </Animated.View>

            {/* Trait pills */}
            <View style={styles.traitsRow}>
              {[trait1Style, trait2Style, trait3Style, trait4Style].map((style, i) => (
                <Animated.View key={i} style={[styles.traitPill, style]}>
                  <Text style={styles.traitText}>{traits[i]}</Text>
                </Animated.View>
              ))}
            </View>

            {/* Personality line */}
            <Animated.Text style={[styles.personalityLine, lineStyle]}>{line}</Animated.Text>
          </View>

          {/* Enter button */}
          <Animated.View style={[styles.bottom, buttonAnimStyle]}>
            <Button
              title="Enter Veya ✨"
              variant="gold"
              onPress={handleEnter}
              style={{ width: '100%' }}
            />
          </Animated.View>
        </View>
      )}
    </SafeAreaView>
  );
}

function withRepeatBounce(delay: number, duration: number) {
  return withDelay(
    delay,
    withSequence(
      withTiming(1, { duration }),
      withTiming(0, { duration }),
      withTiming(1, { duration }),
      withTiming(0, { duration }),
      withTiming(1, { duration }),
      withTiming(0, { duration }),
      withTiming(1, { duration }),
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#64648C',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#7C5CFC',
  },
  revealContainer: {
    flex: 1,
  },
  revealContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  goldCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D4A574',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 10,
  },
  signSymbol: {
    fontSize: 56,
    color: '#FFFFFF',
  },
  nameSection: {
    alignItems: 'center',
    marginTop: 28,
  },
  signName: {
    fontSize: 42,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.5,
  },
  elementBadge: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  elementText: {
    fontSize: 14,
    fontWeight: '600',
  },
  traitsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 28,
  },
  traitPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#EBEBF5',
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  traitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7C5CFC',
  },
  personalityLine: {
    fontSize: 17,
    color: '#64648C',
    textAlign: 'center',
    marginTop: 28,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
