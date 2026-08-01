import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PointsBadge } from '@/components/PointsBadge';
import { ProgressRing } from '@/components/ProgressRing';
import { Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { getActivity } from '@/data/activities';
import { getEmotion } from '@/data/emotions';
import { formatTime, nextReminderLabel } from '@/lib/date';
import { todayLogs, useStore } from '@/store/useStore';
import { colors, radius, spacing } from '@/theme';

export default function HomeScreen() {
  const { logs, points, streak, totalRecords, equipped, avatarName, settings } = useStore();
  const today = todayLogs(logs);
  const goal = Math.max(1, settings.activeEndHour - settings.activeStartHour + 1);
  const count = today.length;

  const bubble =
    count === 0
      ? '오늘 첫 기록을 남겨볼까요?'
      : count < 3
        ? '좋아요, 계속 기록해봐요!'
        : count < 6
          ? '오늘 정말 잘하고 있어요 ✨'
          : '기록의 달인이네요! 🏆';

  return (
    <Screen>
      {/* header */}
      <View style={styles.header}>
        <View>
          <Txt v="small" color={colors.textSoft}>
            안녕하세요 🌤️
          </Txt>
          <Txt v="title">{avatarName}의 하루</Txt>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
          <PointsBadge points={points} />
          <Pressable
            onPress={() => router.push('/settings')}
            style={({ pressed }) => [styles.gear, pressed && { opacity: 0.6 }]}>
            <Txt v="heading">⚙️</Txt>
          </Pressable>
        </View>
      </View>

      {/* avatar */}
      <Card style={{ alignItems: 'center', marginTop: spacing.lg, paddingVertical: spacing.xl }}>
        <View style={styles.bubble}>
          <Txt v="small" color={colors.textSoft} center>
            {bubble}
          </Txt>
        </View>
        <Avatar equipped={equipped} size={172} bob />
        <Txt v="heading" style={{ marginTop: spacing.md }}>
          {avatarName}
        </Txt>
        <Pressable onPress={() => router.push('/decorate')}>
          <Txt v="small" color={colors.primaryDark}>
            꾸미러 가기 🎨
          </Txt>
        </Pressable>
      </Card>

      {/* today status */}
      <Card soft style={{ marginTop: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
        <ProgressRing progress={count / goal} size={104} stroke={11}>
          <Txt v="title" color={colors.primaryDark}>
            {count}
          </Txt>
          <Txt v="tiny" color={colors.textMuted}>
            / {goal}
          </Txt>
        </ProgressRing>
        <View style={{ flex: 1, gap: spacing.sm }}>
          <Txt v="heading">오늘의 기록</Txt>
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <Txt v="small" color={colors.textSoft}>
              🔥 연속 {streak}일
            </Txt>
            <Txt v="small" color={colors.textSoft}>
              📚 총 {totalRecords}개
            </Txt>
          </View>
          <Txt v="small" color={colors.textMuted}>
            ⏰ 다음 알림 {nextReminderLabel(settings.activeStartHour, settings.activeEndHour)}
          </Txt>
        </View>
      </Card>

      {/* record button */}
      <Button
        label="지금 기록하기"
        emoji="✏️"
        big
        onPress={() => router.push('/record')}
        style={{ marginTop: spacing.lg }}
      />

      {/* today's records */}
      {today.length > 0 ? (
        <View style={{ marginTop: spacing.xl, gap: spacing.sm }}>
          <Txt v="heading" style={{ marginBottom: spacing.xs }}>
            오늘의 발자국
          </Txt>
          {today.slice(0, 6).map((l) => {
            const act = getActivity(l.activityId);
            const emo = getEmotion(l.emotionId);
            return (
              <Card key={l.id} soft style={styles.logRow}>
                <Txt v="heading">{act.emoji}</Txt>
                <View style={{ flex: 1 }}>
                  <Txt v="body">{act.label}</Txt>
                  {l.memo ? (
                    <Txt v="small" color={colors.textSoft} numberOfLines={1}>
                      {l.memo}
                    </Txt>
                  ) : null}
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Txt v="heading">{emo.emoji}</Txt>
                  <Txt v="tiny" color={colors.textMuted}>
                    {formatTime(l.ts)}
                  </Txt>
                </View>
              </Card>
            );
          })}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = {
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } as const,
  gear: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primarySoft,
  } as const,
  bubble: {
    backgroundColor: colors.cardAlt,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  } as const,
  logRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md } as const,
};
