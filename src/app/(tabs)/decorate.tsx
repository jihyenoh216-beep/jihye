import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { CATEGORY_ICON, CATEGORY_LABEL, CATEGORY_ORDER, ITEMS } from '@/data/items';
import { useStore } from '@/store/useStore';
import { colors, radius, spacing } from '@/theme';
import type { Item, ItemCategory } from '@/types';

export default function DecorateScreen() {
  const { equipped, ownedItemIds, equipItem, unequip, avatarName } = useStore();
  const [cat, setCat] = useState<ItemCategory>('hat');

  const ownedInCat = ITEMS.filter((i) => i.category === cat && ownedItemIds.includes(i.id));
  const equippedId = equipped[cat];

  return (
    <Screen>
      <Txt v="title" style={{ marginBottom: spacing.md }}>
        꾸미기 🎨
      </Txt>

      {/* live preview */}
      <Card style={{ alignItems: 'center', paddingVertical: spacing.xl }}>
        <Avatar equipped={equipped} size={190} bob />
        <Txt v="heading" style={{ marginTop: spacing.md }}>
          {avatarName}
        </Txt>
        <Txt v="small" color={colors.textSoft}>
          아이템을 눌러 바로 입혀봐요 ✨
        </Txt>
      </Card>

      {/* category selector */}
      <View style={styles.cats}>
        {CATEGORY_ORDER.map((c) => {
          const active = cat === c;
          return (
            <Pressable
              key={c}
              onPress={() => setCat(c)}
              style={[styles.catBtn, { backgroundColor: active ? colors.primary : colors.white, borderColor: active ? colors.primary : colors.border }]}>
              <Txt v="heading">{CATEGORY_ICON[c]}</Txt>
              <Txt v="tiny" color={active ? colors.white : colors.textSoft}>
                {CATEGORY_LABEL[c]}
              </Txt>
            </Pressable>
          );
        })}
      </View>

      {/* items in category */}
      {ownedInCat.length === 0 ? (
        <Card soft style={{ marginTop: spacing.lg, alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl }}>
          <Txt v="heading">아직 가진 {CATEGORY_LABEL[cat]} 아이템이 없어요</Txt>
          <Txt v="small" color={colors.textSoft} center>
            기록으로 포인트를 모아 보관함에서 아이템을 사보세요!
          </Txt>
          <Pressable onPress={() => router.push('/inventory')}>
            <Txt v="body" color={colors.primaryDark}>
              보관함 열기 🎁
            </Txt>
          </Pressable>
        </Card>
      ) : (
        <View style={styles.grid}>
          {cat !== 'bg' ? (
            <EquipTile
              isEmpty
              selected={!equippedId}
              onPress={() => {
                Haptics.selectionAsync();
                unequip(cat);
              }}
            />
          ) : null}
          {ownedInCat.map((item) => (
            <EquipTile
              key={item.id}
              item={item}
              selected={equippedId === item.id}
              onPress={() => {
                Haptics.selectionAsync();
                equipItem(item.id);
              }}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

function EquipTile({
  item,
  isEmpty,
  selected,
  onPress,
}: {
  item?: Item;
  isEmpty?: boolean;
  selected: boolean;
  onPress: () => void;
}) {
  const previewColors = (item?.colors ?? [colors.cardAlt, colors.primarySoft]) as [string, string];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        { borderColor: selected ? colors.primary : colors.border },
        pressed && { transform: [{ scale: 0.96 }] },
      ]}>
      <View style={styles.tilePreview}>
        {isEmpty ? (
          <Txt v="title" color={colors.textMuted}>
            ✖️
          </Txt>
        ) : (
          <>
            <LinearGradient colors={previewColors} style={{ position: 'absolute', width: '100%', height: '100%' }} />
            <Txt style={{ fontSize: 34 }}>{item?.emoji ?? item?.decoEmoji ?? ''}</Txt>
          </>
        )}
      </View>
      <Txt v="tiny" color={selected ? colors.primaryDark : colors.textSoft} numberOfLines={1}>
        {isEmpty ? '벗기' : item?.name}
      </Txt>
    </Pressable>
  );
}

const styles = {
  cats: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.lg, gap: spacing.sm } as const,
  catBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
  } as const,
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.lg,
  } as const,
  tile: {
    width: '30%',
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    backgroundColor: colors.card,
  } as const,
  tilePreview: {
    width: '100%',
    height: 62,
    borderRadius: radius.sm,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardAlt,
  } as const,
};
