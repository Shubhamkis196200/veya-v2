import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Shadows, BorderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { ZodiacWheel } from '../../src/components/ZodiacWheel';
import { useUserStore } from '../../src/stores/userStore';
import { ZodiacSigns } from '../../src/constants/theme';

export default function ExploreScreen() {
  const { sunSign } = useUserStore();
  const signIndex = ZodiacSigns.findIndex(z => z.name === sunSign);
  const sign = ZodiacSigns[signIndex >= 0 ? signIndex : 0];

  const sections = [
    { title: 'Your Planets', subtitle: 'Sun, Moon, Rising & more', icon: 'planet-outline' as const, color: Colors.primary },
    { title: 'Current Transits', subtitle: 'What the sky says today', icon: 'sync-outline' as const, color: Colors.secondary },
    { title: 'Compatibility', subtitle: 'Love & friendship matches', icon: 'heart-outline' as const, color: '#F472B6' },
    { title: 'Houses', subtitle: 'Your 12 life areas', icon: 'grid-outline' as const, color: Colors.gold },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Dive deep into your cosmic blueprint</Text>

        {/* Birth Chart */}
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Your Birth Chart</Text>
          <Text style={styles.chartSubtitle}>{sign.emoji} {sign.name} Sun · {sign.element} Element</Text>
          <View style={styles.wheelContainer}>
            <ZodiacWheel size={260} highlightSign={signIndex >= 0 ? signIndex : 0} />
          </View>
          <Text style={styles.chartHint}>Your natal chart shows the position of celestial bodies at the moment of your birth</Text>
        </Card>

        {/* Sections */}
        <Text style={styles.sectionHeader}>Discover</Text>
        {sections.map((section) => (
          <TouchableOpacity key={section.title} activeOpacity={0.7}>
            <Card style={styles.sectionCard}>
              <View style={styles.sectionRow}>
                <View style={[styles.sectionIcon, { backgroundColor: section.color + '15' }]}>
                  <Ionicons name={section.icon} size={22} color={section.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <Text style={styles.sectionSub}>{section.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Planet Grid */}
        <Text style={styles.sectionHeader}>Key Placements</Text>
        <View style={styles.planetGrid}>
          {[
            { planet: 'Sun', sign: sign.name, symbol: '☉', emoji: sign.emoji },
            { planet: 'Moon', sign: 'Cancer', symbol: '☽', emoji: '🌙' },
            { planet: 'Rising', sign: 'Libra', symbol: 'AC', emoji: '⚖️' },
            { planet: 'Venus', sign: 'Pisces', symbol: '♀', emoji: '💕' },
            { planet: 'Mars', sign: 'Aries', symbol: '♂', emoji: '🔥' },
            { planet: 'Mercury', sign: 'Gemini', symbol: '☿', emoji: '💬' },
          ].map((p) => (
            <Card key={p.planet} variant="alt" style={styles.planetCard}>
              <Text style={styles.planetEmoji}>{p.emoji}</Text>
              <Text style={styles.planetName}>{p.planet}</Text>
              <Text style={styles.planetSign}>{p.sign}</Text>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  title: { fontSize: 32, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: 16, color: Colors.textSecondary, marginBottom: Spacing.lg },
  chartCard: { alignItems: 'center', marginBottom: Spacing.lg },
  chartTitle: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: 4 },
  chartSubtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: Spacing.md },
  wheelContainer: { marginVertical: Spacing.md },
  chartHint: { fontSize: 13, color: Colors.textMuted, textAlign: 'center', lineHeight: 18 },
  sectionHeader: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: Spacing.md, marginTop: Spacing.sm },
  sectionCard: { marginBottom: Spacing.sm },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  sectionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.text },
  sectionSub: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  planetGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  planetCard: { width: '31%', alignItems: 'center', padding: Spacing.md },
  planetEmoji: { fontSize: 28, marginBottom: Spacing.xs },
  planetName: { fontSize: 13, fontWeight: '600', color: Colors.text },
  planetSign: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
