import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Shadows } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useUserStore } from '../../src/stores/userStore';
import { ZodiacSigns } from '../../src/constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { name, sunSign, birthDate, birthTime, birthPlace, isPremium, logout, setOnboardingComplete } = useUserStore();
  const sign = ZodiacSigns.find(z => z.name === sunSign) || ZodiacSigns[0];

  const settingsItems = [
    { icon: 'notifications-outline' as const, label: 'Notifications', sub: 'Daily readings & reminders' },
    { icon: 'color-palette-outline' as const, label: 'Appearance', sub: 'Light mode' },
    { icon: 'language-outline' as const, label: 'Language', sub: 'English' },
    { icon: 'shield-checkmark-outline' as const, label: 'Privacy', sub: 'Data & permissions' },
    { icon: 'help-circle-outline' as const, label: 'Help & Support', sub: 'FAQ & contact' },
    { icon: 'information-circle-outline' as const, label: 'About Veya', sub: 'Version 2.0.0' },
  ];

  const handleReset = () => {
    logout();
    setOnboardingComplete(false);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={[sign.color + '40', sign.color + '20']}
            style={styles.avatarCircle}
          >
            <Text style={styles.avatarSymbol}>{sign.symbol}</Text>
          </LinearGradient>
          <Text style={styles.profileName}>{name || 'Star Child'}</Text>
          <Text style={styles.profileSign}>{sign.emoji} {sign.name} · {sign.element}</Text>
        </View>

        {/* Premium CTA */}
        {!isPremium && (
          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={['#D4A574', '#E8C8A9', '#D4A574']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.premiumCta}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.premiumTitle}>✨ Upgrade to Premium</Text>
                <Text style={styles.premiumSub}>Unlock AI chat, detailed charts & more</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Birth Data */}
        <Text style={styles.sectionTitle}>Birth Data</Text>
        <Card style={styles.dataCard}>
          {[
            { label: 'Date', value: birthDate ? new Date(birthDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Not set', icon: '🎂' },
            { label: 'Time', value: birthTime || 'Not set', icon: '🕐' },
            { label: 'Place', value: birthPlace || 'Not set', icon: '📍' },
          ].map((item, i) => (
            <View key={item.label}>
              {i > 0 && <View style={styles.divider} />}
              <View style={styles.dataRow}>
                <Text style={styles.dataEmoji}>{item.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.dataLabel}>{item.label}</Text>
                  <Text style={styles.dataValue}>{item.value}</Text>
                </View>
                <Ionicons name="pencil-outline" size={16} color={Colors.textMuted} />
              </View>
            </View>
          ))}
        </Card>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>
        {settingsItems.map((item) => (
          <TouchableOpacity key={item.label} activeOpacity={0.7}>
            <Card style={styles.settingCard}>
              <View style={styles.settingRow}>
                <Ionicons name={item.icon} size={22} color={Colors.textSecondary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  <Text style={styles.settingSub}>{item.sub}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Reset */}
        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>Reset & Start Over</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Veya v2.0.0 · Made with ✨</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  profileHeader: { alignItems: 'center', marginBottom: Spacing.xl },
  avatarCircle: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md },
  avatarSymbol: { fontSize: 36, color: Colors.text },
  profileName: { fontSize: 24, fontWeight: '700', color: Colors.text },
  profileSign: { fontSize: 15, color: Colors.textSecondary, marginTop: 4 },
  premiumCta: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    ...Shadows.cardLg,
  },
  premiumTitle: { fontSize: 17, fontWeight: '700', color: '#FFF' },
  premiumSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.text, marginBottom: Spacing.md },
  dataCard: { marginBottom: Spacing.lg },
  dataRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.sm },
  dataEmoji: { fontSize: 20 },
  dataLabel: { fontSize: 13, color: Colors.textMuted },
  dataValue: { fontSize: 15, fontWeight: '500', color: Colors.text, marginTop: 2 },
  divider: { height: 1, backgroundColor: Colors.border },
  settingCard: { marginBottom: Spacing.sm },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  settingLabel: { fontSize: 15, fontWeight: '500', color: Colors.text },
  settingSub: { fontSize: 13, color: Colors.textMuted, marginTop: 1 },
  resetBtn: { alignItems: 'center', paddingVertical: Spacing.lg, marginTop: Spacing.md },
  resetText: { fontSize: 15, color: Colors.error, fontWeight: '500' },
  version: { textAlign: 'center', fontSize: 13, color: Colors.textMuted, marginTop: Spacing.sm },
});
