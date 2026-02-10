import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Shadows, BorderRadius } from '../../src/constants/theme';
import { Button } from '../../src/components/Button';
import { FloatingParticles } from '../../src/components/FloatingParticles';

const { width } = Dimensions.get('window');

const features = [
  { icon: 'sparkles' as const, label: 'AI Memory' },
  { icon: 'globe-outline' as const, label: '3D Charts' },
  { icon: 'mic-outline' as const, label: 'Voice' },
  { icon: 'layers-outline' as const, label: 'Multi-System' },
];

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <FloatingParticles />
      
      <View style={styles.content}>
        {/* Hero illustration */}
        <View style={styles.heroContainer}>
          <LinearGradient
            colors={['#F5F3FF', '#EDE9FE', '#DDD6FE']}
            style={styles.heroCircle}
          >
            <Text style={styles.heroSymbol}>✦</Text>
            <View style={styles.zodiacRing}>
              {['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'].map((s, i) => {
                const angle = (i * 30 - 90) * (Math.PI / 180);
                const r = 85;
                return (
                  <Text key={i} style={[styles.ringSymbol, {
                    position: 'absolute',
                    left: 90 + r * Math.cos(angle) - 8,
                    top: 90 + r * Math.sin(angle) - 8,
                  }]}>{s}</Text>
                );
              })}
            </View>
          </LinearGradient>
        </View>

        {/* Brand */}
        <Text style={styles.brand}>VEYA</Text>
        <Text style={styles.tagline}>Your AI Astrologer That Knows You</Text>

        {/* Feature pills */}
        <View style={styles.features}>
          {features.map((f) => (
            <View key={f.label} style={styles.featurePill}>
              <Ionicons name={f.icon} size={16} color={Colors.primary} />
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottom}>
        <Button
          title="Begin Your Journey"
          onPress={() => router.push('/(auth)/onboarding')}
          style={{ width: '100%' }}
        />
        <Text style={styles.disclaimer}>
          By continuing, you agree to our Terms & Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  heroContainer: {
    marginBottom: Spacing.xl,
  },
  heroCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.cardLg,
  },
  heroSymbol: {
    fontSize: 48,
    color: Colors.primary,
  },
  zodiacRing: {
    position: 'absolute',
    width: 200,
    height: 200,
  },
  ringSymbol: {
    fontSize: 16,
    color: Colors.primaryLight,
    width: 16,
    textAlign: 'center',
  },
  brand: {
    fontSize: 44,
    fontWeight: '200',
    letterSpacing: 16,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tagline: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    letterSpacing: 0.3,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  featureLabel: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
  bottom: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.md,
  },
  disclaimer: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
