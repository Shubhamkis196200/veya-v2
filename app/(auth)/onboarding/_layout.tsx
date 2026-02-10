import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="purpose-detail" />
      <Stack.Screen name="details" />
      <Stack.Screen name="birth-place" />
      <Stack.Screen name="chart-reveal" />
    </Stack>
  );
}
