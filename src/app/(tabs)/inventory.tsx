import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Card } from '@/components/Card';
import { ItemCard } from '@/components/ItemCard';
import { PointsBadge } from '@/components/PointsBadge';
import { Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { CATEGORY_ICON, CATEGORY_LABEL, CATEGORY_ORDER, ITEMS } from '@/data/items';
import { confirmAsync, notify } from '@/lib/dialog';
import { useStore } from '@/store/useStore';
import { colors, radius, spacing } from '@/theme';
import type { Item, ItemCategory } from '@/types';

type Filter = ItemCategory | 'all';

export default function InventoryScreen() {
  const { points, ownedItemIds, equipped, buyItem, equipItem, unequip } = useStore();
  const [filter, setFilter] = useState<Filter>('all');

  const owned = ownedItemIds.length;
  const total = ITEMS.length;
  const items = filter === 'all' ? ITEMS : ITEMS.filter((i) => i.category === filter);

  async function onTap(item: Item) {
    const isOwned = ownedItemIds.includes(item.id);
    const isEquipped = equipped[item.category] === item.id;

    if (!isOwned) {
      if (points < item.cost) {
        notify('포인트가 부족해요 🥲', '기록을 더 모아 포인트를 얻어보세요!');
        return;
      }
      const ok = await confirmAsync(item.name, `🪙 ${item.cost} 포인트로 구매할까요?`, '구매하기');
      if (ok && buyItem(item.id)) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        equipItem(item.id);
      }
    } else if (!isEquipped) {
      Haptics.selectionAsync();
      equipItem(item.id);
    } else if (item.category !== 'bg') {
      Haptics.selectionAsync();
      unequip(item.category);
    }
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Txt v="title">보관함 🎁</Txt>
          <Txt v="small" color={colors.textSoft}>
            {owned} / {total} 수집
          </Txt>
        </View>
        <PointsBadge points={points} big />
      </View>

      {/* category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.md }}>
        <Chip label="전체" icon="✨" active={filter === 'all'} onPress={() => setFilter('all')} />
        {CATEGORY_ORDER.map((c) => (
          <Chip
            key={c}
            label={CATEGORY_LABEL[c]}
            icon={CATEGORY_ICON[c]}
            active={filter === c}
            onPress={() => setFilter(c)}
          />
        ))}
      </ScrollView>

      <Card soft style={{ marginBottom: spacing.md, paddingVertical: spacing.sm }}>
        <Txt v="tiny" color={colors.textMuted} center>
          🪙 아이템을 눌러 구매 · 보유한 아이템을 눌러 바로 착용
        </Txt>
      </Card>

      <View style={styles.grid}>
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            owned={ownedItemIds.includes(item.id)}
            equipped={equipped[item.category] === item.id}
            affordable={points >= item.cost}
            onPress={() => onTap(item)}
          />
        ))}
      </View>
    </Screen>
  );
}

function Chip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.pill,
        backgroundColor: active ? colors.primary : colors.white,
        borderWidth: 1.5,
        borderColor: active ? colors.primary : colors.border,
      }}>
      <Txt v="small">{icon}</Txt>
      <Txt v="small" color={active ? colors.white : colors.textSoft}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = {
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } as const,
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  } as const,
};
