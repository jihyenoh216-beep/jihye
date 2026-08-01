import * as Haptics from 'expo-haptics';
import { Pressable, type ViewStyle } from 'react-native';

import { Txt } from '@/components/Txt';
import { colors, radius, shadow, spacing } from '@/theme';

type Variant = 'primary' | 'soft' | 'ghost';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  haptic?: boolean;
  style?: ViewStyle;
  emoji?: string;
  big?: boolean;
}

const BG: Record<Variant, string> = {
  primary: colors.primary,
  soft: colors.primarySoft,
  ghost: 'transparent',
};

const FG: Record<Variant, string> = {
  primary: colors.white,
  soft: colors.primaryDark,
  ghost: colors.textSoft,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
  haptic = true,
  style,
  emoji,
  big,
}: Props) {
  return (
    <Pressable
      disabled={disabled}
      onPress={() => {
        if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        {
          backgroundColor: BG[variant],
          borderRadius: radius.pill,
          paddingVertical: big ? spacing.lg : spacing.md,
          paddingHorizontal: spacing.xl,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: spacing.sm,
          opacity: disabled ? 0.5 : 1,
        },
        variant === 'primary' ? shadow.soft : null,
        pressed && !disabled ? { transform: [{ scale: 0.96 }], opacity: 0.92 } : null,
        style,
      ]}>
      {emoji ? <Txt v={big ? 'title' : 'heading'}>{emoji}</Txt> : null}
      <Txt v={big ? 'title' : 'heading'} color={FG[variant]}>
        {label}
      </Txt>
    </Pressable>
  );
}
