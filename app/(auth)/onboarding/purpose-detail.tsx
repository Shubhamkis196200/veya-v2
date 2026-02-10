import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { Input } from '../../../src/components/Input';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 4;
const MAX_CHARS = 500;

export default function PurposeDetailScreen() {
  const router = useRouter();
  const { name, setName, purposeDetail, setPurposeDetail } = useOnboardingStore();
  const [localName, setLocalName] = useState(name);
  const [text, setText] = useState(purposeDetail);

  const handleNext = () => {
    setName(localName.trim());
    setPurposeDetail(text.trim());
    router.push('/(auth)/onboarding/details');
  };

  const handleSkip = () => {
    setName(localName.trim());
    router.push('/(auth)/onboarding/details');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#64648C" />
        </TouchableOpacity>
      </View>
      <ProgressBar progress={2 / TOTAL_STEPS} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.body}>
          <Text style={styles.title}>Tell us more about you</Text>
          <Text style={styles.subtitle}>Help Veya understand your journey better</Text>

          {/* Name Input */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>What's your name?</Text>
            <Input
              placeholder="Your first name"
              value={localName}
              onChangeText={setLocalName}
              style={styles.inputContainer}
            />
          </View>

          {/* Purpose Detail */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>What are you hoping to discover?</Text>
            <Input
              placeholder="Any specific questions or areas you'd like guidance on?"
              value={text}
              onChangeText={(t) => setText(t.slice(0, MAX_CHARS))}
              multiline
              style={styles.inputContainer}
            />
            <Text style={styles.charCount}>{text.length}/{MAX_CHARS}</Text>
          </View>

          <Text style={styles.hint}>💡 This helps our AI give you deeply personalized readings</Text>
        </View>

        <View style={styles.bottom}>
          <Button
            title="Continue"
            onPress={handleNext}
            disabled={localName.trim().length === 0}
            style={{ width: '100%' }}
          />
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  content: {
    flex: 1,
  },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64648C',
    marginBottom: 12,
  },
  inputContainer: {
    width: '100%',
  },
  charCount: {
    fontSize: 12,
    color: '#9E9EBF',
    textAlign: 'right',
    marginTop: 8,
  },
  hint: {
    fontSize: 14,
    color: '#9E9EBF',
    textAlign: 'center',
    lineHeight: 20,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
    alignItems: 'center',
  },
  skipBtn: {
    marginTop: 12,
    padding: 8,
  },
  skipText: {
    fontSize: 15,
    color: '#9E9EBF',
    fontWeight: '500',
  },
});
