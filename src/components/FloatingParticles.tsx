import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * width,
  y: Math.random() * height * 0.8,
  size: 3 + Math.random() * 4,
  delay: Math.random() * 3000,
  duration: 3000 + Math.random() * 4000,
}));

function Particle({ x, y, size, delay, duration }: { x: number; y: number; size: number; delay: number; duration: number }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withRepeat(withTiming(0.6, { duration: duration / 2 }), -1, true));
    translateY.value = withDelay(delay, withRepeat(withTiming(-20, { duration }), -1, true));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: x,
          top: y,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: Colors.primaryLight,
        },
        style,
      ]}
    />
  );
}

export function FloatingParticles() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {PARTICLES.map((p) => (
        <Particle key={p.id} {...p} />
      ))}
    </View>
  );
}
