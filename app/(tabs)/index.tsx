import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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
  const greeting = today.getHours() < 12 ? 'morning' : today.getHours() < 18 ? 'afternoon' : 'evening';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header with gradient */}
        <LinearGradient
          colors={['#F5F3FF', '#FAFBFF']}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good {greeting},</Text>
              <Text style={styles.name}>{name || 'Star Child'} {sign.emoji}</Text>
            </View>
            <Text style={styles.date}>{dateStr}</Text>
          </View>
        </LinearGradient>

        {/* Daily Reading Card — Premium Design */}
        <View style={styles.readingCard}>
          <View style={styles.readingTop}>
            <Text style={styles.readingDate}>{dateStr.toUpperCase()}</Text>
            <View style={styles.moodDot} />
          </View>

          <Text style={styles.readingHeadline}>Your Daily Reading</Text>

          <View style={styles.signPill}>
            <Text style={styles.signPillText}>{sign.symbol} {sign.name}</Text>
          </View>

          <Text style={styles.readingBody}>{reading}</Text>

          {/* Energy bar */}
          <View style={styles.energySection}>
            <Text style={styles.energyLabel}>Cosmic Energy</Text>
            <View style={styles.energyBarBg}>
              <LinearGradient
                colors={['#7C5CFC', '#9F7AFF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.energyBarFill, { width: `${energy}%` }]}
              />
            </View>
            <Text style={styles.energyValue}>{energy}%</Text>
          </View>

          {/* Meta row */}
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Lucky #</Text>
              <Text style={styles.metaValue}>{luckyNum}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Color</Text>
              <Text style={styles.metaValue}>{color}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Mood</Text>
              <Text style={styles.metaValue}>{mood}</Text>
            </View>
          </View>

          {/* Action chips */}
          <View style={styles.actionRow}>
            {[
              { emoji: '💬', label: 'Ask Veya', route: '/(tabs)/chat' },
              { emoji: '🔮', label: 'Go Deeper', route: '/(tabs)/explore' },
              { emoji: '📤', label: 'Share', route: null },
            ].map((a) => (
              <TouchableOpacity
                key={a.label}
                style={styles.actionChip}
                onPress={() => a.route && router.push(a.route as any)}
                activeOpacity={0.7}
              >
                <Text style={styles.actionEmoji}>{a.emoji}</Text>
                <Text style={styles.actionLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          {[
            { icon: 'chatbubble-ellipses' as const, label: 'Chat', sub: 'Ask anything', bg: '#F5F3FF', color: '#7C5CFC', route: '/(tabs)/chat' },
            { icon: 'heart' as const, label: 'Compatibility', sub: 'Love match', bg: '#FFF0F5', color: '#FF6B9D', route: '/(tabs)/explore' },
            { icon: 'map' as const, label: 'Transit Map', sub: 'What\'s moving', bg: '#EDF5FC', color: '#5BA4E6', route: '/(tabs)/explore' },
            { icon: 'flame' as const, label: 'Rituals', sub: 'Daily practice', bg: '#EDFAF2', color: '#4CAF7D', route: '/(tabs)/rituals' },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.quickCard}
              onPress={() => router.push(a.route as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickIcon, { backgroundColor: a.bg }]}>
                <Ionicons name={a.icon} size={22} color={a.color} />
              </View>
              <Text style={styles.quickLabel}>{a.label}</Text>
              <Text style={styles.quickSub}>{a.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Morning Ritual */}
        <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/(tabs)/rituals')}>
          <LinearGradient
            colors={['#F8F5FF', '#F0ECFE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ritualBanner}
          >
            <Text style={styles.ritualEmoji}>🌅</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.ritualTitle}>Morning Ritual</Text>
              <Text style={styles.ritualSub}>Start your day with cosmic alignment</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#7C5CFC" />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFBFF' },
  scroll: { paddingBottom: 100 },
  headerGradient: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  greeting: { fontSize: 16, color: '#64648C' },
  name: { fontSize: 28, fontWeight: '700', color: '#1A1A2E', marginTop: 2 },
  date: { fontSize: 13, color: '#9E9EBF', marginTop: 4 },

  // Reading card
  readingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    marginBottom: 28,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(124,92,252,0.06)',
  },
  readingTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  readingDate: { fontSize: 11, fontWeight: '600', color: '#9E9EBF', letterSpacing: 1.5 },
  moodDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#34D399', marginLeft: 10 },
  readingHeadline: { fontSize: 22, fontWeight: '700', color: '#1A1A2E', marginBottom: 10 },
  signPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(124,92,252,0.08)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 16,
  },
  signPillText: { fontSize: 13, fontWeight: '600', color: '#7C5CFC' },
  readingBody: { fontSize: 16, color: '#64648C', lineHeight: 25, marginBottom: 20 },

  energySection: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 10 },
  energyLabel: { fontSize: 13, color: '#9E9EBF', width: 90 },
  energyBarBg: { flex: 1, height: 6, backgroundColor: '#EBEBF5', borderRadius: 3, overflow: 'hidden' },
  energyBarFill: { height: '100%', borderRadius: 3 },
  energyValue: { fontSize: 13, fontWeight: '600', color: '#7C5CFC', width: 36, textAlign: 'right' },

  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  metaItem: { flex: 1, alignItems: 'center' },
  metaDivider: { width: 1, height: 30, backgroundColor: '#EBEBF5' },
  metaLabel: { fontSize: 11, color: '#9E9EBF', marginBottom: 4 },
  metaValue: { fontSize: 15, fontWeight: '600', color: '#1A1A2E' },

  actionRow: { flexDirection: 'row', gap: 10 },
  actionChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F5FF',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 6,
  },
  actionEmoji: { fontSize: 14 },
  actionLabel: { fontSize: 13, fontWeight: '600', color: '#64648C' },

  // Quick actions
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A2E', marginBottom: 16, paddingHorizontal: 24 },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  quickCard: {
    width: '47%',
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(26,26,46,0.04)',
  },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  quickLabel: { fontSize: 15, fontWeight: '600', color: '#1A1A2E', marginBottom: 2 },
  quickSub: { fontSize: 12, color: '#9E9EBF' },

  // Ritual banner
  ritualBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 14,
  },
  ritualEmoji: { fontSize: 32 },
  ritualTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A2E' },
  ritualSub: { fontSize: 13, color: '#64648C', marginTop: 2 },
});
