import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../constants/theme';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'alt' | 'accent';
  style?: ViewStyle;
}

export function Card({ children, variant = 'default', style }: CardProps) {
  return (
    <View style={[
      styles.card,
      variant === 'alt' && styles.alt,
      variant === 'accent' && styles.accent,
      style,
    ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.card,
  },
  alt: {
    backgroundColor: Colors.cardAlt,
    shadowOpacity: 0,
    elevation: 0,
  },
  accent: {
    backgroundColor: Colors.card,
    borderTopWidth: 3,
    borderTopColor: Colors.primary,
  },
});
