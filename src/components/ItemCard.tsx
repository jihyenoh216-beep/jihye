import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Pressable, View, type ViewStyle } from 'react-native';

import { Txt } from '@/components/Txt';
import { colors, radius, shadow, spacing } from '@/theme';
import type { Item } from '@/types';

interface Props {
  item: Item;
  owned: boolean;
  equipped: boolean;
  affordable: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

const RARITY_COLOR: Record<Item['rarity'], string> = {
  common: colors.textMuted,
  rare: colors.sky,
  epic: colors.lavender,
};

export function ItemCard({ item, owned, equipped, affordable, onPress, style }: Props) {
  const locked = !owned;
  const previewColors = (item.colors ?? [colors.cardAlt, colors.primarySoft]) as [string, string];

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        {
          width: '48%',
          backgroundColor: colors.card,
          borderRadius: radius.md,
          padding: spacing.md,
          gap: spacing.sm,
          borderWidth: 2,
          borderColor: equipped ? colors.primary : colors.border,
          opacity: locked && !affordable ? 0.6 : 1,
        },
        shadow.soft,
        pressed ? { transform: [{ scale: 0.97 }] } : null,
        style,
      ]}>
      {/* preview */}
      <View
        style={{
          height: 76,
          borderRadius: radius.sm,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <LinearGradient colors={previewColors} style={{ position: 'absolute', width: '100%', height: '100%' }} />
        {item.emoji ? <Txt style={{ fontSize: 40 }}>{item.emoji}</Txt> : null}
        {item.decoEmoji ? <Txt style={{ fontSize: 22, opacity: 0.8 }}>{item.decoEmoji}</Txt> : null}
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Txt v="small" color={colors.text} numberOfLines={1} style={{ flex: 1 }}>
          {item.name}
        </Txt>
        <Txt v="tiny" color={RARITY_COLOR[item.rarity]}>
          ●
        </Txt>
      </View>

      {/* status */}
      {equipped ? (
        <StatusPill text="착용 중 ✓" bg={colors.primarySoft} fg={colors.primaryDark} />
      ) : owned ? (
        <StatusPill text="착용하기" bg={colors.mint + '33'} fg="#3E9E76" />
      ) : (
        <StatusPill
          text={`🪙 ${item.cost}`}
          bg={affordable ? colors.gold + '22' : colors.border}
          fg={affordable ? colors.gold : colors.textMuted}
        />
      )}
    </Pressable>
  );
}

function StatusPill({ text, bg, fg }: { text: string; bg: string; fg: string }) {
  return (
    <View
      style={{
        backgroundColor: bg,
        borderRadius: radius.pill,
        paddingVertical: 4,
        alignItems: 'center',
      }}>
      <Txt v="tiny" color={fg}>
        {text}
      </Txt>
    </View>
  );
}
