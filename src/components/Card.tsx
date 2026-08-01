import type { ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';

import { colors, radius, shadow, spacing } from '@/theme';

interface Props {
  children: ReactNode;
  style?: ViewStyle;
  color?: string;
  soft?: boolean;
}

export function Card({ children, style, color = colors.card, soft }: Props) {
  return (
    <View
      style={[
        {
          backgroundColor: color,
          borderRadius: radius.lg,
          padding: spacing.lg,
        },
        soft ? shadow.soft : shadow.card,
        style,
      ]}>
      {children}
    </View>
  );
}
