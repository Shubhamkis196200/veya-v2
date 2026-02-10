import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Shadows, BorderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { useUserStore } from '../../src/stores/userStore';
import { getSunSign, getDailyReading, getDailyEnergy, getLuckyNumber, getDailyColor, getDailyMood } from '../../src/services/astrology';
import { ZodiacSigns } from '../../src/constants/theme';

export default function TodayScreen() {
  const router = useRouter();
  const { name, sunSign } = useUserStore();
  const sign = ZodiacSigns.find(z => z.name === sunSign) || ZodiacSigns[0];
  const reading = getDailyReading(sign);
  const energy = getDailyEnergy();
  const luckyNum = getLuckyNumber();
  const color = getDailyColor();
  const mood = getDailyMood();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good {today.getHours() < 12 ? 'morning' : today.getHours() < 18 ? 'afternoon' : 'evening'},</Text>
            <Text style={styles.name}>{name || 'Star Child'} {sign.emoji}</Text>
          </View>
          <Text style={styles.date}>{dateStr}</Text>
        </View>

        {/* Daily Reading */}
        <Card variant="accent" style={styles.readingCard}>
          <View style={styles.readingHeader}>
            <Text style={styles.readingTitle}>Daily Reading</Text>
            <Text style={styles.signBadge}>{sign.symbol} {sign.name}</Text>
          </View>
          <Text style={styles.readingText}>{reading}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Energy</Text>
              <View style={styles.energyBar}>
                <View style={[styles.energyFill, { width: `${energy}%` }]} />
              </View>
              <Text style={styles.statValue}>{energy}%</Text>
            </View>
          </View>
          
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Lucky #</Text>
              <Text style={styles.metaValue}>{luckyNum}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Color</Text>
              <Text style={styles.metaValue}>{color}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Mood</Text>
              <Text style={styles.metaValue}>{mood}</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          {[
            { icon: 'chatbubble-ellipses' as const, label: 'Ask Veya', color: Colors.primary, route: '/(tabs)/chat' },
            { icon: 'compass' as const, label: 'My Chart', color: Colors.secondary, route: '/(tabs)/explore' },
            { icon: 'moon' as const, label: 'Rituals', color: Colors.gold, route: '/(tabs)/rituals' },
          ].map((action) => (
            <TouchableOpacity key={action.label} style={styles.actionCard} onPress={() => router.push(action.route as any)} activeOpacity={0.7}>
              <View style={[styles.actionIcon, { backgroundColor: action.color + '15' }]}>
                <Ionicons name={action.icon} size={24} color={action.color} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Morning Ritual CTA */}
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(tabs)/rituals')}>
          <LinearGradient
            colors={['#F5F3FF', '#EDE9FE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ritualBanner}
          >
            <Text style={styles.ritualEmoji}>🌅</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.ritualTitle}>Morning Ritual</Text>
              <Text style={styles.ritualSub}>Start your day with cosmic alignment</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Cosmic Tip */}
        <Card style={[styles.tipCard, { backgroundColor: '#FFFBEB' }]}>
          <View style={styles.tipRow}>
            <Text style={styles.tipEmoji}>💡</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.tipTitle}>Cosmic Tip</Text>
              <Text style={styles.tipText}>Mercury is in a favorable position today. It's a great time for important conversations and signing agreements.</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.lg },
  greeting: { fontSize: 16, color: Colors.textSecondary },
  name: { fontSize: 26, fontWeight: '700', color: Colors.text, marginTop: 2 },
  date: { fontSize: 13, color: Colors.textMuted, marginTop: 4 },
  readingCard: { marginBottom: Spacing.lg },
  readingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  readingTitle: { fontSize: 18, fontWeight: '600', color: Colors.text },
  signBadge: { fontSize: 13, color: Colors.primary, fontWeight: '500', backgroundColor: Colors.primaryMuted, paddingHorizontal: 10, paddingVertical: 4, borderRadius: BorderRadius.full, overflow: 'hidden' },
  readingText: { fontSize: 16, color: Colors.textSecondary, lineHeight: 24, marginBottom: Spacing.lg },
  statsRow: { marginBottom: Spacing.md },
  stat: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  statLabel: { fontSize: 13, color: Colors.textMuted, width: 50 },
  statValue: { fontSize: 13, color: Colors.primary, fontWeight: '600', width: 40 },
  energyBar: { flex: 1, height: 6, backgroundColor: Colors.border, borderRadius: 3 },
  energyFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 3 },
  metaRow: { flexDirection: 'row', gap: Spacing.md },
  metaItem: { flex: 1, backgroundColor: Colors.cardAlt, borderRadius: BorderRadius.sm, padding: Spacing.sm, alignItems: 'center' },
  metaLabel: { fontSize: 11, color: Colors.textMuted, marginBottom: 2 },
  metaValue: { fontSize: 14, fontWeight: '600', color: Colors.text },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: Spacing.md },
  quickActions: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.card,
  },
  actionIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: 13, fontWeight: '500', color: Colors.text },
  ritualBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  ritualEmoji: { fontSize: 32 },
  ritualTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  ritualSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  tipCard: { marginBottom: Spacing.md },
  tipRow: { flexDirection: 'row', gap: Spacing.md },
  tipEmoji: { fontSize: 28 },
  tipTitle: { fontSize: 15, fontWeight: '600', color: '#92400E', marginBottom: 4 },
  tipText: { fontSize: 14, color: '#78716C', lineHeight: 20 },
});
