import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 5;

const CITIES = [
  'New York, NY, USA', 'Los Angeles, CA, USA', 'Chicago, IL, USA', 'Houston, TX, USA',
  'Phoenix, AZ, USA', 'Philadelphia, PA, USA', 'San Antonio, TX, USA', 'San Diego, CA, USA',
  'Dallas, TX, USA', 'San Francisco, CA, USA', 'Austin, TX, USA', 'Seattle, WA, USA',
  'Denver, CO, USA', 'Miami, FL, USA', 'Atlanta, GA, USA', 'Boston, MA, USA',
  'Portland, OR, USA', 'Nashville, TN, USA', 'Las Vegas, NV, USA', 'Detroit, MI, USA',
  'London, UK', 'Paris, France', 'Berlin, Germany', 'Tokyo, Japan',
  'Sydney, Australia', 'Toronto, Canada', 'Mumbai, India', 'São Paulo, Brazil',
  'Mexico City, Mexico', 'Seoul, South Korea', 'Dubai, UAE', 'Singapore',
  'Amsterdam, Netherlands', 'Rome, Italy', 'Madrid, Spain', 'Bangkok, Thailand',
  'Stockholm, Sweden', 'Lagos, Nigeria', 'Cairo, Egypt', 'Cape Town, South Africa',
];

export default function BirthPlaceScreen() {
  const router = useRouter();
  const { birthPlace, setBirthPlace } = useOnboardingStore();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(birthPlace);
  const [focused, setFocused] = useState(false);

  const filtered = useMemo(() => {
    if (!search.trim()) return CITIES.slice(0, 20);
    return CITIES.filter((c) => c.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const handleSelect = (city: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSelected(city);
    setSearch(city);
  };

  const handleNext = () => {
    setBirthPlace(selected);
    router.push('/(auth)/onboarding/chart-reveal');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar progress={4 / TOTAL_STEPS} />

      <View style={styles.content}>
        <Text style={styles.title}>Where were you born?</Text>
        <Text style={styles.subtitle}>This helps us calculate your rising sign</Text>

        <View style={[styles.searchContainer, focused && styles.searchFocused]}>
          <Ionicons name="search" size={20} color="#9E9EBF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search city..."
            placeholderTextColor="#9E9EBF"
            value={search}
            onChangeText={(t) => { setSearch(t); setSelected(''); }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => { setSearch(''); setSelected(''); }}>
              <Ionicons name="close-circle" size={20} color="#9E9EBF" />
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.cityRow, selected === item && styles.cityRowSelected]}
              onPress={() => handleSelect(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.cityText, selected === item && styles.cityTextSelected]}>{item}</Text>
              {selected === item && <Ionicons name="checkmark-circle" size={22} color="#7C5CFC" />}
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>

      <View style={styles.bottom}>
        <Button
          title="Continue"
          onPress={handleNext}
          disabled={!selected}
          style={{ width: '100%' }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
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
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#EBEBF5',
    gap: 10,
    marginBottom: 16,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  searchFocused: {
    borderColor: '#7C5CFC',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A2E',
  },
  list: {
    flex: 1,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  cityRowSelected: {
    backgroundColor: 'rgba(124,92,252,0.04)',
    marginHorizontal: -4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  cityText: {
    fontSize: 16,
    color: '#1A1A2E',
  },
  cityTextSelected: {
    color: '#7C5CFC',
    fontWeight: '600',
  },
  separator: {
    height: 1,
    backgroundColor: '#EBEBF5',
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
