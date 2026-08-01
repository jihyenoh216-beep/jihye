import * as Haptics from 'expo-haptics';
import { Pressable, View } from 'react-native';

import { Txt } from '@/components/Txt';
import { EMOTIONS } from '@/data/emotions';
import { colors, radius, spacing } from '@/theme';
import type { EmotionId } from '@/types';

interface Props {
  selected?: EmotionId;
  onSelect: (id: EmotionId) => void;
}

export function EmotionPicker({ selected, onSelect }: Props) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.xs }}>
      {EMOTIONS.map((e) => {
        const active = selected === e.id;
        return (
          <Pressable
            key={e.id}
            onPress={() => {
              Haptics.selectionAsync();
              onSelect(e.id);
            }}
            style={({ pressed }) => [
              {
                flex: 1,
                borderRadius: radius.md,
                paddingVertical: spacing.md,
                alignItems: 'center',
                gap: spacing.xs,
                backgroundColor: active ? e.color + '33' : colors.card,
                borderWidth: 2,
                borderColor: active ? e.color : colors.border,
                transform: [{ scale: active ? 1.05 : pressed ? 0.95 : 1 }],
              },
            ]}>
            <Txt style={{ fontSize: 30 }}>{e.emoji}</Txt>
            <Txt v="tiny" color={active ? colors.text : colors.textMuted}>
              {e.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}
