import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';
import { useUserStore } from '../../../src/stores/userStore';
import { getSunSign } from '../../../src/services/astrology';

const TOTAL_STEPS = 4;

const ELEMENT_COLORS: Record<string, { bg: string; text: string; emoji: string }> = {
  Fire: { bg: '#FFF3ED', text: '#FF6B35', emoji: '🔥' },
  Earth: { bg: '#EDFAF2', text: '#4CAF7D', emoji: '🌍' },
  Air: { bg: '#EDF5FC', text: '#5BA4E6', emoji: '💨' },
  Water: { bg: '#F3EFFE', text: '#8B5CF6', emoji: '💧' },
};

const SIGN_TRAITS: Record<string, string[]> = {
  Aries: ['Bold', 'Pioneering', 'Passionate', 'Courageous'],
  Taurus: ['Grounded', 'Loyal', 'Sensual', 'Patient'],
  Gemini: ['Curious', 'Versatile', 'Witty', 'Expressive'],
  Cancer: ['Nurturing', 'Intuitive', 'Protective', 'Emotional'],
  Leo: ['Charismatic', 'Generous', 'Confident', 'Creative'],
  Virgo: ['Analytical', 'Precise', 'Helpful', 'Thoughtful'],
  Libra: ['Harmonious', 'Diplomatic', 'Charming', 'Fair'],
  Scorpio: ['Intense', 'Magnetic', 'Perceptive', 'Powerful'],
  Sagittarius: ['Adventurous', 'Optimistic', 'Free-spirited', 'Wise'],
  Capricorn: ['Ambitious', 'Disciplined', 'Strategic', 'Resilient'],
  Aquarius: ['Visionary', 'Independent', 'Innovative', 'Humanitarian'],
  Pisces: ['Dreamy', 'Compassionate', 'Artistic', 'Intuitive'],
};

const SIGN_TIPS: Record<string, string> = {
  Aries: 'Your fiery energy thrives when you take the lead. Channel your courage into bold new beginnings — the universe rewards your initiative. Trust your instincts; they rarely steer you wrong.',
  Taurus: 'Your steadfast nature is your superpower. Build slowly and intentionally — the most beautiful things take time. Remember to indulge your senses; pleasure is part of your cosmic path.',
  Gemini: 'Your dual nature gives you rare versatility. Embrace your curiosity and let conversations lead you to unexpected wisdom. Your words have the power to inspire and transform.',
  Cancer: 'Your emotional depth is a gift, not a burden. Trust your intuition — it connects you to the moon\'s ancient wisdom. Nurturing others fills your soul, but remember to nurture yourself too.',
  Leo: 'You radiate warmth wherever you go. Your creative spirit and generous heart inspire those around you. Step into the spotlight with confidence — you were born to shine.',
  Virgo: 'Your analytical mind sees patterns others miss. Use this gift to create order from chaos. Remember that perfection is a journey, not a destination — and you\'re already enough.',
  Libra: 'Your quest for harmony makes the world more beautiful. Trust your aesthetic instincts and don\'t be afraid to make bold choices. Balance starts within — honor your own needs first.',
  Scorpio: 'Your intensity is magnetic. Embrace transformation as your greatest ally — every ending births something more powerful. Your ability to see beneath the surface is a rare and precious gift.',
  Sagittarius: 'Your adventurous spirit knows no bounds. Every journey — inner or outer — expands your wisdom. Share your optimism freely; the world needs your philosophical light.',
  Capricorn: 'Your ambition moves mountains. Keep climbing with patience and strategy — the summit holds rewards beyond your imagination. Remember to celebrate each milestone along the way.',
  Aquarius: 'Your visionary mind sees futures others can\'t imagine. Honor your uniqueness — the world needs your innovative ideas. Connect with your community; revolution starts with belonging.',
  Pisces: 'Your intuition connects you to the cosmos itself. Trust your dreams and creative visions — they carry messages from the universe. Your compassion is a healing force in this world.',
};

const SIGN_FACTS: Record<string, string> = {
  Aries: 'Aries is the first sign of the zodiac, symbolizing new beginnings. Mars, your ruling planet, was named after the Roman god of war — fitting for such a fearless sign!',
  Taurus: 'Taurus is ruled by Venus, the planet of love and beauty. Ancient Egyptians associated your constellation with the sacred bull Apis, a symbol of strength and fertility.',
  Gemini: 'Gemini is represented by the twins Castor and Pollux from Greek mythology. Mercury, your ruling planet, makes you the zodiac\'s most skilled communicator.',
  Cancer: 'Cancer is ruled by the Moon, making you deeply connected to lunar cycles. The Babylonians called your constellation "The Crayfish" — a creature that moves between water and land, just like you navigate emotions and reality.',
  Leo: 'Leo is ruled by the Sun — the only sign with a star as its ruler! In ancient Egypt, the flooding of the Nile coincided with Leo season, making it a sign of abundance.',
  Virgo: 'Virgo is the only zodiac sign represented by a woman. Your constellation is the second largest in the sky, reflecting the expansive nature of your analytical mind.',
  Libra: 'Libra is the only zodiac sign represented by an inanimate object — the scales of justice. Venus blesses you with an innate sense of beauty and diplomacy.',
  Scorpio: 'Scorpio is actually associated with three symbols: the Scorpion, the Eagle, and the Phoenix — representing your journey of transformation and rebirth.',
  Sagittarius: 'Sagittarius is represented by the Centaur archer, a mythical being of both wisdom and wildness. Jupiter, your ruling planet, is the largest in our solar system — big dreams for a big sign!',
  Capricorn: 'Capricorn is symbolized by the Sea-Goat, a mythical creature that can navigate both land and sea. Saturn, your ruling planet, teaches the value of time and perseverance.',
  Aquarius: 'Despite the "Aqua" in the name, Aquarius is actually an Air sign! Uranus, your modern ruler, was the first planet discovered with a telescope — fitting for such a forward-thinking sign.',
  Pisces: 'Pisces is the last sign of the zodiac, carrying the wisdom of all signs before it. Neptune, your ruling planet, was named after the god of the sea — perfect for the zodiac\'s deepest dreamer.',
};

const PURPOSE_LABELS: Record<string, string> = {
  love: '💕 Love & Relationships',
  career: '💼 Career & Success',
  health: '🌿 Health & Wellness',
  finance: '💰 Finance & Wealth',
  spiritual: '🧘 Spiritual Growth',
  personal: '🌱 Personal Development',
  creativity: '🎨 Creativity & Inspiration',
  family: '👨‍👩‍👧‍👦 Family & Home',
};

export default function ChartRevealScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const userStore = useUserStore();

  const date = store.birthDate ? new Date(store.birthDate) : new Date(1995, 0, 15);
  const sign = getSunSign(date.getMonth() + 1, date.getDate());
  const traits = SIGN_TRAITS[sign.name] || ['Unique', 'Complex', 'Deep', 'Evolving'];
  const tip = SIGN_TIPS[sign.name] || 'The stars have aligned for your unique journey. Embrace your cosmic path with curiosity and openness.';
  const funFact = SIGN_FACTS[sign.name] || 'Every zodiac sign carries ancient wisdom passed down through millennia of stargazing.';
  const elementInfo = ELEMENT_COLORS[sign.element] || ELEMENT_COLORS.Fire;

  const contentOpacity = useSharedValue(0);
  const symbolScale = useSharedValue(0.5);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    contentOpacity.value = withTiming(1, { duration: 600 });
    symbolScale.value = withDelay(200, withSpring(1, { damping: 10, stiffness: 100 }));
  }, []);

  const contentStyle = useAnimatedStyle(() => ({ opacity: contentOpacity.value }));
  const symbolStyle = useAnimatedStyle(() => ({
    transform: [{ scale: symbolScale.value }],
  }));

  const handleEnter = () => {
    userStore.setUser({
      name: store.name,
      sunSign: sign.name,
      birthDate: date.toISOString(),
      birthTime: store.birthTime,
      birthPlace: store.birthPlace,
      onboardingComplete: true,
      isAuthenticated: true,
    });
    store.setCompleted(true);
    router.replace('/(tabs)');
  };

  const formattedDate = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const formattedTime = store.birthTimeUnknown ? 'Unknown' : (store.birthTime || '12:00');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#64648C" />
        </TouchableOpacity>
      </View>
      <ProgressBar progress={4 / TOTAL_STEPS} />

      <Animated.View style={[{ flex: 1 }, contentStyle]}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Your Cosmic Profile</Text>

          {/* Greeting */}
          {store.name ? (
            <Text style={styles.greeting}>Welcome, {store.name} ✨</Text>
          ) : null}

          {/* Zodiac Symbol Circle */}
          <Animated.View style={[styles.symbolContainer, symbolStyle]}>
            <LinearGradient
              colors={['#7C5CFC', '#9F7AFF', '#C4B5FD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.symbolCircle}
            >
              <Text style={styles.signSymbol}>{sign.symbol}</Text>
            </LinearGradient>
            <Text style={styles.signName}>{sign.name}</Text>
            <Text style={styles.signDates}>{sign.dates}</Text>
          </Animated.View>

          {/* Element Badge */}
          <View style={styles.badgeRow}>
            <View style={[styles.elementBadge, { backgroundColor: elementInfo.bg }]}>
              <Text style={[styles.elementText, { color: elementInfo.text }]}>
                {elementInfo.emoji} {sign.element} Sign
              </Text>
            </View>
          </View>

          {/* Personality Traits */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your Traits</Text>
            <View style={styles.traitsRow}>
              {traits.map((trait) => (
                <View key={trait} style={styles.traitPill}>
                  <Text style={styles.traitText}>{trait}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Birth Details */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Birth Details</Text>
            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={18} color="#7C5CFC" />
              <Text style={styles.detailText}>{formattedDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={18} color="#7C5CFC" />
              <Text style={styles.detailText}>{formattedTime}</Text>
            </View>
            {store.birthPlace ? (
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={18} color="#7C5CFC" />
                <Text style={styles.detailText}>{store.birthPlace}</Text>
              </View>
            ) : null}
          </View>

          {/* Interests */}
          {store.purposes.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Your Interests</Text>
              <View style={styles.interestsWrap}>
                {store.purposes.map((p) => (
                  <View key={p} style={styles.interestPill}>
                    <Text style={styles.interestText}>{PURPOSE_LABELS[p] || p}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Tip / Insight */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>✨ Cosmic Insight</Text>
            <Text style={styles.insightText}>{tip}</Text>
          </View>

          {/* Fun Fact */}
          <View style={[styles.card, styles.factCard]}>
            <Text style={styles.factTitle}>🌟 Did you know?</Text>
            <Text style={styles.factText}>{funFact}</Text>
          </View>
        </ScrollView>

        <View style={styles.bottom}>
          <Button
            title="Enter Veya ✨"
            onPress={handleEnter}
            style={{ width: '100%' }}
          />
        </View>
      </Animated.View>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1A1A2E',
    textAlign: 'center',
    marginBottom: 4,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '500',
    color: '#64648C',
    textAlign: 'center',
    marginBottom: 24,
  },
  symbolContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  symbolCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
    marginBottom: 16,
  },
  signSymbol: {
    fontSize: 48,
    color: '#FFFFFF',
  },
  signName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.5,
  },
  signDates: {
    fontSize: 14,
    color: '#9E9EBF',
    marginTop: 4,
  },
  badgeRow: {
    alignItems: 'center',
    marginBottom: 24,
  },
  elementBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  elementText: {
    fontSize: 15,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
  },
  traitsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  traitPill: {
    backgroundColor: '#F3F0FF',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#E0D8FF',
  },
  traitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7C5CFC',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  detailText: {
    fontSize: 15,
    color: '#1A1A2E',
  },
  interestsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestPill: {
    backgroundColor: '#F8F8FC',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#EBEBF5',
  },
  interestText: {
    fontSize: 13,
    color: '#64648C',
    fontWeight: '500',
  },
  insightText: {
    fontSize: 15,
    color: '#64648C',
    lineHeight: 23,
  },
  factCard: {
    backgroundColor: '#F8F6FF',
    borderWidth: 1,
    borderColor: '#E8E0FF',
  },
  factTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7C5CFC',
    marginBottom: 8,
  },
  factText: {
    fontSize: 14,
    color: '#64648C',
    lineHeight: 22,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
