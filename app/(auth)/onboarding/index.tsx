import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing } from '../../../src/constants/theme';
import { Button } from '../../../src/components/Button';
import { Input } from '../../../src/components/Input';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

export default function NameScreen() {
  const router = useRouter();
  const { name, setName } = useOnboardingStore();
  const [localName, setLocalName] = useState(name);

  const handleNext = () => {
    setName(localName.trim());
    router.push('/(auth)/onboarding/birth-date');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={1 / 8} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <View style={styles.center}>
          <Text style={styles.emoji}>👋</Text>
          <Text style={styles.title}>What's your name?</Text>
          <Text style={styles.subtitle}>We'll use this to personalize your cosmic experience</Text>
          <Input
            placeholder="Your first name"
            value={localName}
            onChangeText={setLocalName}
            autoFocus
            style={styles.input}
          />
        </View>
        <View style={styles.bottom}>
          <Button
            title="Continue"
            onPress={handleNext}
            disabled={!localName.trim()}
            style={{ width: '100%' }}
          />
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
  bottom: { paddingBottom: Spacing.lg },
});
