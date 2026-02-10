import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { Input } from '../../../src/components/Input';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

export default function BirthPlaceScreen() {
  const router = useRouter();
  const { birthPlace, setBirthPlace } = useOnboardingStore();
  const [place, setPlace] = useState(birthPlace);

  const handleNext = () => {
    setBirthPlace(place.trim());
    router.push('/(auth)/onboarding/chart-reveal');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={4 / 8} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <View style={styles.center}>
          <Text style={styles.emoji}>📍</Text>
          <Text style={styles.title}>Where were you born?</Text>
          <Text style={styles.subtitle}>Your birth location determines your astrological houses and local sky map</Text>
          <Input
            placeholder="City, Country"
            value={place}
            onChangeText={setPlace}
            autoFocus
            style={styles.input}
          />
        </View>
        <View style={styles.bottom}>
          <Button title="Reveal My Chart" onPress={handleNext} disabled={!place.trim()} style={{ width: '100%' }} />
          <Button title="Skip for now" variant="ghost" onPress={() => { setBirthPlace(''); router.push('/(auth)/onboarding/chart-reveal'); }} />
        </View>
      </KeyboardAvoidingView>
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
  input: { width: '100%' },
  bottom: { paddingBottom: Spacing.lg, alignItems: 'center', gap: Spacing.sm },
});
