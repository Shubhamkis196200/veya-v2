import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Platform } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#7C5CFC',
      tabBarInactiveTintColor: '#9E9EBF',
      tabBarStyle: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 0,
        elevation: 0,
        shadowColor: '#1A1A2E',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        paddingTop: 6,
        height: Platform.OS === 'ios' ? 88 : 68,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 0.2,
      },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Today',
        tabBarIcon: ({ color, focused }) => (
          <View style={focused ? styles.activeIconContainer : undefined}>
            <Ionicons name={focused ? 'sunny' : 'sunny-outline'} size={22} color={color} />
          </View>
        ),
      }} />
      <Tabs.Screen name="chat" options={{
        title: 'Chat',
        tabBarIcon: ({ color, focused }) => (
          <View style={focused ? styles.activeIconContainer : undefined}>
            <Ionicons name={focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline'} size={22} color={color} />
          </View>
        ),
      }} />
      <Tabs.Screen name="explore" options={{
        title: 'Explore',
        tabBarIcon: ({ color, focused }) => (
          <View style={focused ? styles.activeIconContainer : undefined}>
            <Ionicons name={focused ? 'compass' : 'compass-outline'} size={22} color={color} />
          </View>
        ),
      }} />
      <Tabs.Screen name="rituals" options={{
        title: 'Rituals',
        tabBarIcon: ({ color, focused }) => (
          <View style={focused ? styles.activeIconContainer : undefined}>
            <Ionicons name={focused ? 'moon' : 'moon-outline'} size={22} color={color} />
          </View>
        ),
      }} />
      <Tabs.Screen name="profile" options={{
        title: 'You',
        tabBarIcon: ({ color, focused }) => (
          <View style={focused ? styles.activeIconContainer : undefined}>
            <Ionicons name={focused ? 'person' : 'person-outline'} size={22} color={color} />
          </View>
        ),
      }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeIconContainer: {
    backgroundColor: 'rgba(124, 92, 252, 0.08)',
    borderRadius: 12,
    padding: 6,
  },
});
