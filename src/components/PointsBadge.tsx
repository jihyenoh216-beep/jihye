import { View, type ViewStyle } from 'react-native';

import { Txt } from '@/components/Txt';
import { colors, radius, spacing } from '@/theme';

interface Props {
  points: number;
  style?: ViewStyle;
  big?: boolean;
}

export function PointsBadge({ points, style, big }: Props) {
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.xs,
          backgroundColor: colors.white,
          borderRadius: radius.pill,
          paddingVertical: big ? spacing.sm : spacing.xs,
          paddingHorizontal: big ? spacing.lg : spacing.md,
          borderWidth: 2,
          borderColor: colors.primarySoft,
        },
        style,
      ]}>
      <Txt v={big ? 'title' : 'heading'}>🪙</Txt>
      <Txt v={big ? 'title' : 'heading'} color={colors.gold}>
        {points.toLocaleString()}
      </Txt>
    </View>
  );
}
