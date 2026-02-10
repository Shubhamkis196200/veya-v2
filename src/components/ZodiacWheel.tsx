import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Text as SvgText, G, Line } from 'react-native-svg';
import { ZodiacSigns, Colors } from '../constants/theme';

interface ZodiacWheelProps {
  size?: number;
  highlightSign?: number;
}

export function ZodiacWheel({ size = 280, highlightSign }: ZodiacWheelProps) {
  const center = size / 2;
  const outerR = size / 2 - 10;
  const innerR = outerR * 0.65;
  const symbolR = outerR * 0.83;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Outer circle */}
        <Circle cx={center} cy={center} r={outerR} fill="none" stroke={Colors.border} strokeWidth={1.5} />
        {/* Inner circle */}
        <Circle cx={center} cy={center} r={innerR} fill={Colors.primaryMuted} stroke={Colors.border} strokeWidth={1} />
        {/* Center dot */}
        <Circle cx={center} cy={center} r={4} fill={Colors.primary} />
        
        {/* Zodiac symbols */}
        {ZodiacSigns.map((sign, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = center + symbolR * Math.cos(angle);
          const y = center + symbolR * Math.sin(angle);
          const isHighlighted = highlightSign === i;
          
          return (
            <G key={sign.name}>
              {/* Division lines */}
              <Line
                x1={center + innerR * Math.cos(angle - 15 * Math.PI / 180)}
                y1={center + innerR * Math.sin(angle - 15 * Math.PI / 180)}
                x2={center + outerR * Math.cos(angle - 15 * Math.PI / 180)}
                y2={center + outerR * Math.sin(angle - 15 * Math.PI / 180)}
                stroke={Colors.border}
                strokeWidth={0.5}
              />
              {isHighlighted && (
                <Circle cx={x} cy={y} r={16} fill={Colors.primary} opacity={0.15} />
              )}
              <SvgText
                x={x}
                y={y + 5}
                textAnchor="middle"
                fontSize={isHighlighted ? 16 : 13}
                fill={isHighlighted ? Colors.primary : Colors.textSecondary}
                fontWeight={isHighlighted ? 'bold' : 'normal'}
              >
                {sign.symbol}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
