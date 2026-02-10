import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { Colors, Spacing } from '../../src/constants/theme';
import { Button } from '../../src/components/Button';

const { width, height } = Dimensions.get('window');

// Floating particles
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * width,
  y: Math.random() * height * 0.6,
  size: 3 + Math.random() * 5,
  delay: Math.random() * 3000,
  duration: 4000 + Math.random() * 4000,
  color: ['rgba(124,92,252,0.15)', 'rgba(159,122,255,0.12)', 'rgba(212,165,116,0.15)', 'rgba(124,92,252,0.1)'][Math.floor(Math.random() * 4)],
}));

function Particle({ x, y, size, delay, duration, color }: typeof PARTICLES[0]) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withRepeat(withTiming(0.7, { duration: duration / 2 }), -1, true));
    translateY.value = withDelay(delay, withRepeat(withTiming(-30 + Math.random() * 60, { duration }), -1, true));
    translateX.value = withDelay(delay, withRepeat(withTiming(-15 + Math.random() * 30, { duration: duration * 1.2 }), -1, true));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { translateX: translateX.value }],
  }));

  return (
    <Animated.View
      style={[{
        position: 'absolute', left: x, top: y,
        width: size, height: size, borderRadius: size / 2,
        backgroundColor: color,
      }, style]}
    />
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const orbScale = useSharedValue(0.8);
  const orbOpacity = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const buttonTranslateY = useSharedValue(30);

  useEffect(() => {
    orbOpacity.value = withTiming(1, { duration: 800 });
    orbScale.value = withSpring(1, { damping: 15, stiffness: 80 });
    contentOpacity.value = withDelay(400, withTiming(1, { duration: 600 }));
    buttonTranslateY.value = withDelay(600, withSpring(0, { damping: 18, stiffness: 120 }));
  }, []);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: orbScale.value }],
    opacity: orbOpacity.value,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: buttonTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safe}>
        {/* Floating particles */}
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          {PARTICLES.map((p) => <Particle key={p.id} {...p} />)}
        </View>

        {/* Hero area — top 60% */}
        <View style={styles.heroArea}>
          <Animated.View style={orbStyle}>
            <LinearGradient
              colors={['#C4B5FD', '#7C5CFC', '#9F7AFF', '#F0ABFC']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.orb}
            >
              <View style={styles.orbInner}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.05)']}
                  style={styles.orbShine}
                />
              </View>
            </LinearGradient>
          </Animated.View>
        </View>

        {/* Content */}
        <Animated.View style={[styles.content, contentStyle]}>
          <Text style={styles.brand}>VEYA</Text>
          <Text style={styles.tagline}>Your Personal AI Astrologer</Text>

          <View style={styles.badges}>
            <Text style={styles.badge}>✨ AI-Powered</Text>
            <Text style={styles.badgeDot}>•</Text>
            <Text style={styles.badge}>🔮 Personalized</Text>
            <Text style={styles.badgeDot}>•</Text>
            <Text style={styles.badge}>🧠 Learns You</Text>
          </View>
        </Animated.View>

        {/* Bottom CTA */}
        <Animated.View style={[styles.bottom, buttonStyle]}>
          <Button
            title="Get Started"
            onPress={() => router.push('/(auth)/onboarding')}
            style={{ width: '100%' }}
          />
          <TouchableOpacity onPress={() => {}} style={styles.signInLink}>
            <Text style={styles.signInText}>
              Already have an account? <Text style={styles.signInBold}>Sign in</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  safe: {
    flex: 1,
  },
  heroArea: {
    flex: 0.55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orb: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 40,
    elevation: 10,
  },
  orbInner: {
    width: 180,
    height: 180,
    borderRadius: 90,
    overflow: 'hidden',
  },
  orbShine: {
    width: '100%',
    height: '100%',
    borderRadius: 90,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  brand: {
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: 18,
    color: '#1A1A2E',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '400',
    color: '#64648C',
    letterSpacing: 0.3,
    marginBottom: 24,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    fontSize: 13,
    color: '#9E9EBF',
    fontWeight: '500',
  },
  badgeDot: {
    fontSize: 13,
    color: '#EBEBF5',
  },
  bottom: {
    flex: 0.25,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 20,
    alignItems: 'center',
  },
  signInLink: {
    marginTop: 16,
    padding: 8,
  },
  signInText: {
    fontSize: 14,
    color: '#9E9EBF',
  },
  signInBold: {
    color: '#7C5CFC',
    fontWeight: '600',
  },
});
