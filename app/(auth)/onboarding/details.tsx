import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Switch, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';
import { ProgressBar } from '../../../src/components/ProgressBar';
import { Button } from '../../../src/components/Button';
import { useOnboardingStore } from '../../../src/stores/onboardingStore';

const TOTAL_STEPS = 4;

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

export default function DetailsScreen() {
  const router = useRouter();
  const store = useOnboardingStore();
  const [birthDate, setBirthDate] = useState(store.birthDate ? new Date(store.birthDate) : new Date(2000, 0, 1));
  const [birthTime, setBirthTime] = useState(store.birthTime ? new Date(`2000-01-01T${store.birthTime}`) : new Date(2000, 0, 1, 12, 0));
  const [timeUnknown, setTimeUnknown] = useState(store.birthTimeUnknown);
  const [showDatePicker, setShowDatePicker] = useState(Platform.OS === 'ios');
  const [showTimePicker, setShowTimePicker] = useState(Platform.OS === 'ios');

  // Birth place
  const [placeSearch, setPlaceSearch] = useState(store.birthPlace || '');
  const [selectedPlace, setSelectedPlace] = useState(store.birthPlace || '');
  const [placeFocused, setPlaceFocused] = useState(false);

  const filteredCities = useMemo(() => {
    if (!placeSearch.trim()) return [];
    return CITIES.filter((c) => c.toLowerCase().includes(placeSearch.toLowerCase())).slice(0, 8);
  }, [placeSearch]);

  const showSuggestions = placeFocused && placeSearch.trim().length > 0 && selectedPlace !== placeSearch;

  const handleSelectCity = (city: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSelectedPlace(city);
    setPlaceSearch(city);
  };

  const handleNext = () => {
    store.setBirthDate(birthDate);
    store.setBirthTimeUnknown(timeUnknown);
    if (!timeUnknown) {
      const h = birthTime.getHours().toString().padStart(2, '0');
      const m = birthTime.getMinutes().toString().padStart(2, '0');
      store.setBirthTime(`${h}:${m}`);
    } else {
      store.setBirthTime('');
    }
    store.setBirthPlace(selectedPlace || placeSearch.trim());
    router.push('/(auth)/onboarding/chart-reveal');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#64648C" />
        </TouchableOpacity>
      </View>
      <ProgressBar progress={3 / TOTAL_STEPS} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Your Cosmic Details</Text>

          {/* Birth Place Section */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Place of Birth</Text>
            <View style={[styles.searchContainer, placeFocused && styles.searchFocused]}>
              <Ionicons name="location-outline" size={20} color="#9E9EBF" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search city..."
                placeholderTextColor="#9E9EBF"
                value={placeSearch}
                onChangeText={(t) => { setPlaceSearch(t); if (selectedPlace) setSelectedPlace(''); }}
                onFocus={() => setPlaceFocused(true)}
                onBlur={() => setTimeout(() => setPlaceFocused(false), 200)}
              />
              {placeSearch.length > 0 && (
                <TouchableOpacity onPress={() => { setPlaceSearch(''); setSelectedPlace(''); }}>
                  <Ionicons name="close-circle" size={20} color="#9E9EBF" />
                </TouchableOpacity>
              )}
            </View>
            {showSuggestions && filteredCities.length > 0 && (
              <View style={styles.suggestions}>
                {filteredCities.map((city) => (
                  <TouchableOpacity
                    key={city}
                    style={[styles.cityRow, selectedPlace === city && styles.cityRowSelected]}
                    onPress={() => handleSelectCity(city)}
                  >
                    <Text style={[styles.cityText, selectedPlace === city && styles.cityTextSelected]}>{city}</Text>
                    {selectedPlace === city && <Ionicons name="checkmark-circle" size={20} color="#7C5CFC" />}
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {selectedPlace ? (
              <View style={styles.selectedPlace}>
                <Ionicons name="checkmark-circle" size={18} color="#7C5CFC" />
                <Text style={styles.selectedPlaceText}>{selectedPlace}</Text>
              </View>
            ) : null}
          </View>

          {/* Date of Birth Section */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Date of Birth</Text>
            {Platform.OS === 'android' && !showDatePicker && (
              <TouchableOpacity style={styles.pickerButton} onPress={() => setShowDatePicker(true)}>
                <Text style={styles.pickerButtonText}>
                  {birthDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </Text>
              </TouchableOpacity>
            )}
            {showDatePicker && (
              <DateTimePicker
                value={birthDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                maximumDate={new Date()}
                minimumDate={new Date(1920, 0, 1)}
                onChange={(_, date) => {
                  if (Platform.OS === 'android') setShowDatePicker(false);
                  if (date) setBirthDate(date);
                }}
                style={styles.picker}
              />
            )}
          </View>

          {/* Time of Birth Section */}
          <View style={styles.card}>
            <View style={styles.timeHeader}>
              <Text style={styles.cardLabel}>Time of Birth</Text>
              <View style={styles.unknownToggle}>
                <Text style={styles.unknownLabel}>I don't know</Text>
                <Switch
                  value={timeUnknown}
                  onValueChange={setTimeUnknown}
                  trackColor={{ false: '#EBEBF5', true: '#C4B5FD' }}
                  thumbColor={timeUnknown ? '#7C5CFC' : '#FFFFFF'}
                />
              </View>
            </View>
            {!timeUnknown && (
              <>
                {Platform.OS === 'android' && !showTimePicker && (
                  <TouchableOpacity style={styles.pickerButton} onPress={() => setShowTimePicker(true)}>
                    <Text style={styles.pickerButtonText}>
                      {birthTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </Text>
                  </TouchableOpacity>
                )}
                {showTimePicker && (
                  <DateTimePicker
                    value={birthTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(_, date) => {
                      if (Platform.OS === 'android') setShowTimePicker(false);
                      if (date) setBirthTime(date);
                    }}
                    style={styles.picker}
                  />
                )}
              </>
            )}
            {timeUnknown && (
              <Text style={styles.timeNote}>No worries! We'll use noon as default. You can update this later.</Text>
            )}
          </View>
        </ScrollView>

        <View style={styles.bottom}>
          <Button
            title="Continue"
            onPress={handleNext}
            style={{ width: '100%' }}
          />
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64648C',
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8FC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#EBEBF5',
    gap: 10,
  },
  searchFocused: {
    borderColor: '#7C5CFC',
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A2E',
  },
  suggestions: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#EBEBF5',
    paddingTop: 4,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  cityRowSelected: {
    backgroundColor: 'rgba(124,92,252,0.04)',
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  cityText: {
    fontSize: 15,
    color: '#1A1A2E',
  },
  cityTextSelected: {
    color: '#7C5CFC',
    fontWeight: '600',
  },
  selectedPlace: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  selectedPlaceText: {
    fontSize: 14,
    color: '#7C5CFC',
    fontWeight: '500',
  },
  picker: {
    marginTop: 4,
  },
  pickerButton: {
    backgroundColor: '#F5F3FF',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  pickerButtonText: {
    fontSize: 17,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  timeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  unknownToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unknownLabel: {
    fontSize: 13,
    color: '#9E9EBF',
  },
  timeNote: {
    fontSize: 14,
    color: '#9E9EBF',
    marginTop: 8,
    lineHeight: 20,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
});
