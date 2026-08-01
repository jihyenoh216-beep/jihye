import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityPicker } from '@/components/ActivityPicker';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmotionPicker } from '@/components/EmotionPicker';
import { Txt } from '@/components/Txt';
import { useStore, type AddLogResult } from '@/store/useStore';
import { colors, radius, spacing, type } from '@/theme';
import type { EmotionId } from '@/types';

export default function RecordScreen() {
  const insets = useSafeAreaInsets();
  const addLog = useStore((s) => s.addLog);

  const [activity, setActivity] = useState<string>();
  const [emotion, setEmotion] = useState<EmotionId>();
  const [memo, setMemo] = useState('');
  const [reward, setReward] = useState<AddLogResult | null>(null);

  const canSave = !!activity && !!emotion;

  function save() {
    if (!canSave || reward) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setReward(addLog(activity!, emotion!, memo));
  }

  return (
    <LinearGradient colors={[colors.bg, colors.bgAlt]} style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingTop: insets.top + spacing.sm }}>
        {/* header */}
        <View style={styles.header}>
          <Txt v="title">지금을 기록해요 ✏️</Txt>
          <Pressable onPress={() => router.back()} style={styles.close}>
            <Txt v="heading" color={colors.textSoft}>
              ✕
            </Txt>
          </Pressable>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={12}>
          <ScrollView
            contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={{ gap: spacing.md }}>
              <Txt v="heading">무얼 하고 있나요?</Txt>
              <ActivityPicker selected={activity} onSelect={setActivity} />
            </View>

            <View style={{ gap: spacing.md }}>
              <Txt v="heading">지금 기분은요?</Txt>
              <EmotionPicker selected={emotion} onSelect={setEmotion} />
            </View>

            <View style={{ gap: spacing.md }}>
              <Txt v="heading">한 줄 메모 (선택)</Txt>
              <Card soft style={{ padding: spacing.sm }}>
                <TextInput
                  value={memo}
                  onChangeText={setMemo}
                  placeholder="지금 떠오르는 생각을 적어보세요"
                  placeholderTextColor={colors.textMuted}
                  maxLength={100}
                  returnKeyType="done"
                  onSubmitEditing={save}
                  style={{ ...type.body, padding: spacing.sm, minHeight: 44 }}
                />
              </Card>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <View style={{ padding: spacing.lg, paddingBottom: insets.bottom + spacing.md }}>
          <Button label={canSave ? '기록 완료!' : '활동과 기분을 골라주세요'} emoji="💾" big disabled={!canSave} onPress={save} />
        </View>
      </View>

      {reward ? <RewardOverlay reward={reward} onDone={() => router.back()} /> : null}
    </LinearGradient>
  );
}

function RewardOverlay({ reward, onDone }: { reward: AddLogResult; onDone: () => void }) {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(onDone, reward.newItems.length ? 2600 : 1500);
    return () => clearTimeout(t);
  }, [onDone, reward.newItems.length, scale, opacity]);

  return (
    <Pressable onPress={onDone} style={styles.overlay}>
      <Animated.View style={{ opacity, transform: [{ scale }] }}>
        <Card style={{ alignItems: 'center', paddingVertical: spacing.xl, minWidth: 240, gap: spacing.sm }}>
          <Txt style={{ fontSize: 54 }}>🎉</Txt>
          <Txt v="display" color={colors.gold}>
            +{reward.gained}P
          </Txt>
          {reward.bonus > 0 ? (
            <Txt v="small" color={colors.primaryDark}>
              🔥 연속 {reward.streak}일 보너스 +{reward.bonus}P
            </Txt>
          ) : (
            <Txt v="small" color={colors.textSoft}>
              기록 완료! 잘했어요
            </Txt>
          )}
          {reward.newItems.map((it) => (
            <View key={it.id} style={styles.newItem}>
              <Txt v="body" color={colors.lavender}>
                새 아이템! {it.emoji ?? '🎁'} {it.name}
              </Txt>
            </View>
          ))}
          <Txt v="tiny" color={colors.textMuted} style={{ marginTop: spacing.xs }}>
            탭하여 닫기
          </Txt>
        </Card>
      </Animated.View>
    </Pressable>
  );
}

const styles = {
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  } as const,
  close: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  } as const,
  overlay: {
    ...({ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } as const),
    backgroundColor: 'rgba(91,70,54,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  } as const,
  newItem: {
    backgroundColor: colors.cardAlt,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  } as const,
};
