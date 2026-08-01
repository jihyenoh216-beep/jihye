import * as Haptics from 'expo-haptics';
import { Pressable, View } from 'react-native';

import { Txt } from '@/components/Txt';
import { ACTIVITIES } from '@/data/activities';
import { colors, radius, spacing } from '@/theme';

interface Props {
  selected?: string;
  onSelect: (id: string) => void;
}

export function ActivityPicker({ selected, onSelect }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: spacing.md,
      }}>
      {ACTIVITIES.map((a) => {
        const active = selected === a.id;
        return (
          <Pressable
            key={a.id}
            onPress={() => {
              Haptics.selectionAsync();
              onSelect(a.id);
            }}
            style={({ pressed }) => [
              {
                width: '31%',
                aspectRatio: 1,
                borderRadius: radius.md,
                alignItems: 'center',
                justifyContent: 'center',
                gap: spacing.xs,
                backgroundColor: active ? colors.primarySoft : colors.card,
                borderWidth: 2,
                borderColor: active ? colors.primary : colors.border,
              },
              pressed ? { transform: [{ scale: 0.95 }] } : null,
            ]}>
            <Txt v="title">{a.emoji}</Txt>
            <Txt v="small" color={active ? colors.primaryDark : colors.textSoft}>
              {a.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}
