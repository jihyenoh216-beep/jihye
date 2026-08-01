import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
  padded?: boolean;
}

/** Warm cream background wrapper with safe-area top padding. */
export function Screen({ children, scroll = true, contentStyle, padded = true }: Props) {
  const insets = useSafeAreaInsets();
  const pad = padded ? spacing.lg : 0;
  const content = (
    <View style={[{ paddingHorizontal: pad }, contentStyle]}>{children}</View>
  );

  return (
    <LinearGradient colors={[colors.bg, colors.bgAlt]} style={styles.fill}>
      {scroll ? (
        <ScrollView
          style={styles.fill}
          contentContainerStyle={{
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.xxl * 2,
          }}
          showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.fill, { paddingTop: insets.top + spacing.md }]}>{content}</View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
