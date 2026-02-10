import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Shadows } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { Input } from '../../src/components/Input';
import { getMoonPhase } from '../../src/services/astrology';

export default function RitualsScreen() {
  const moonPhase = getMoonPhase();
  const [journalText, setJournalText] = useState('');
  const streak = 7; // placeholder

  const morningSteps = [
    { emoji: '🧘', title: 'Morning Meditation', sub: '5 minutes of stillness', done: true },
    { emoji: '📝', title: 'Set Intention', sub: 'Write your focus for today', done: true },
    { emoji: '🌅', title: 'Gratitude', sub: 'Name 3 things you\'re grateful for', done: false },
  ];

  const eveningSteps = [
    { emoji: '🌙', title: 'Moon Check-in', sub: 'How did the moon energy affect you?', done: false },
    { emoji: '📖', title: 'Journal Reflection', sub: 'Write about your day', done: false },
    { emoji: '✨', title: 'Release Ritual', sub: 'Let go of what doesn\'t serve you', done: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Rituals</Text>
        <Text style={styles.subtitle}>Your daily cosmic practice</Text>

        {/* Streak */}
        <Card variant="alt" style={styles.streakCard}>
          <View style={styles.streakRow}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.streakTitle}>{streak}-Day Streak!</Text>
              <Text style={styles.streakSub}>Keep going — consistency is your superpower</Text>
            </View>
            <View style={styles.streakBadge}>
              <Text style={styles.streakNum}>{streak}</Text>
            </View>
          </View>
        </Card>

        {/* Moon Phase */}
        <Card style={styles.moonCard}>
          <View style={styles.moonRow}>
            <Text style={styles.moonEmoji}>{moonPhase.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.moonTitle}>{moonPhase.name}</Text>
              <Text style={styles.moonDesc}>{moonPhase.description}</Text>
            </View>
          </View>
        </Card>

        {/* Morning Ritual */}
        <Text style={styles.sectionTitle}>🌅 Morning Ritual</Text>
        {morningSteps.map((step, i) => (
          <TouchableOpacity key={i} activeOpacity={0.7}>
            <Card style={styles.stepCard}>
              <View style={styles.stepRow}>
                <Text style={styles.stepEmoji}>{step.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.stepTitle, step.done && styles.stepDone]}>{step.title}</Text>
                  <Text style={styles.stepSub}>{step.sub}</Text>
                </View>
                <View style={[styles.checkbox, step.done && styles.checkboxDone]}>
                  {step.done && <Ionicons name="checkmark" size={16} color="#FFF" />}
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Evening Ritual */}
        <Text style={styles.sectionTitle}>🌙 Evening Ritual</Text>
        {eveningSteps.map((step, i) => (
          <TouchableOpacity key={i} activeOpacity={0.7}>
            <Card style={styles.stepCard}>
              <View style={styles.stepRow}>
                <Text style={styles.stepEmoji}>{step.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepSub}>{step.sub}</Text>
                </View>
                <View style={styles.checkbox} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Journal */}
        <Text style={styles.sectionTitle}>📖 Today's Journal</Text>
        <Card style={styles.journalCard}>
          <Input
            placeholder="What's on your mind today? How are the stars guiding you..."
            value={journalText}
            onChangeText={setJournalText}
            multiline
          />
          <TouchableOpacity style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Save Entry</Text>
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  title: { fontSize: 32, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: 16, color: Colors.textSecondary, marginBottom: Spacing.lg },
  streakCard: { marginBottom: Spacing.md },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  streakEmoji: { fontSize: 32 },
  streakTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  streakSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  streakBadge: { backgroundColor: Colors.primary, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  streakNum: { fontSize: 18, fontWeight: '700', color: '#FFF' },
  moonCard: { marginBottom: Spacing.lg },
  moonRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  moonEmoji: { fontSize: 40 },
  moonTitle: { fontSize: 18, fontWeight: '600', color: Colors.text },
  moonDesc: { fontSize: 14, color: Colors.textSecondary, marginTop: 4, lineHeight: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: Spacing.md, marginTop: Spacing.md },
  stepCard: { marginBottom: Spacing.sm },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stepEmoji: { fontSize: 24 },
  stepTitle: { fontSize: 16, fontWeight: '500', color: Colors.text },
  stepDone: { textDecorationLine: 'line-through', color: Colors.textMuted },
  stepSub: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  checkboxDone: { backgroundColor: Colors.success, borderColor: Colors.success },
  journalCard: { marginBottom: Spacing.md },
  saveBtn: { backgroundColor: Colors.primaryMuted, borderRadius: BorderRadius.sm, paddingVertical: 10, alignItems: 'center', marginTop: Spacing.md },
  saveBtnText: { color: Colors.primary, fontWeight: '600', fontSize: 15 },
});
