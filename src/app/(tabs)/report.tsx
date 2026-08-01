import { useMemo, useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import { Card } from '@/components/Card';
import { EmotionChart, type ChartPoint } from '@/components/EmotionChart';
import { Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { getActivity } from '@/data/activities';
import { EMOTIONS, getEmotion } from '@/data/emotions';
import { dayKey, hourOf, lastNDayKeys, shortDayLabel, todayKey } from '@/lib/date';
import { useStore } from '@/store/useStore';
import { colors, radius, spacing } from '@/theme';
import type { LogEntry } from '@/types';

type Period = 'day' | 'week';

function avgScore(logs: LogEntry[]): number | null {
  if (!logs.length) return null;
  return logs.reduce((sum, l) => sum + getEmotion(l.emotionId).score, 0) / logs.length;
}

function emotionForScore(score: number) {
  const idx = Math.round(5 - Math.max(1, Math.min(5, score)));
  return EMOTIONS[Math.max(0, Math.min(4, idx))];
}

export default function ReportScreen() {
  const logs = useStore((s) => s.logs);
  const [period, setPeriod] = useState<Period>('day');
  const { width } = useWindowDimensions();
  const chartWidth = width - spacing.lg * 2 - spacing.lg * 2;

  const rangeLogs = useMemo(() => {
    if (period === 'day') {
      const t = todayKey();
      return logs.filter((l) => dayKey(l.ts) === t);
    }
    const keys = new Set(lastNDayKeys(7));
    return logs.filter((l) => keys.has(dayKey(l.ts)));
  }, [logs, period]);

  const chartData: ChartPoint[] = useMemo(() => {
    if (period === 'day') {
      return [...rangeLogs]
        .sort((a, b) => a.ts - b.ts)
        .map((l) => ({ label: `${hourOf(l.ts)}시`, value: getEmotion(l.emotionId).score }));
    }
    return lastNDayKeys(7).map((k) => ({
      label: shortDayLabel(k),
      value: avgScore(logs.filter((l) => dayKey(l.ts) === k)),
    }));
  }, [rangeLogs, logs, period]);

  const activityBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    rangeLogs.forEach((l) => {
      counts[l.activityId] = (counts[l.activityId] ?? 0) + 1;
    });
    return Object.entries(counts)
      .map(([id, c]) => ({ act: getActivity(id), count: c }))
      .sort((a, b) => b.count - a.count);
  }, [rangeLogs]);

  const avg = avgScore(rangeLogs);
  const topActivity = activityBreakdown[0]?.act;
  const maxCount = activityBreakdown[0]?.count ?? 1;

  return (
    <Screen>
      <Txt v="title" style={{ marginBottom: spacing.md }}>
        기록 리포트 📊
      </Txt>

      {/* period toggle */}
      <View style={styles.toggle}>
        <Seg label="일간" active={period === 'day'} onPress={() => setPeriod('day')} />
        <Seg label="주간" active={period === 'week'} onPress={() => setPeriod('week')} />
      </View>

      {/* stat tiles */}
      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
        <StatTile label="총 기록" value={`${rangeLogs.length}개`} emoji="📚" />
        <StatTile
          label="평균 기분"
          value={avg ? emotionForScore(avg).emoji : '–'}
          emoji="💗"
        />
        <StatTile label="최다 활동" value={topActivity ? topActivity.emoji : '–'} emoji="⭐" />
      </View>

      {/* emotion chart */}
      <Card soft style={{ marginTop: spacing.lg }}>
        <Txt v="heading" style={{ marginBottom: spacing.sm }}>
          감정 변화 {period === 'day' ? '(오늘)' : '(최근 7일)'}
        </Txt>
        <EmotionChart data={chartData} width={chartWidth} />
      </Card>

      {/* activity breakdown */}
      <Card soft style={{ marginTop: spacing.lg, gap: spacing.md }}>
        <Txt v="heading">활동 분포</Txt>
        {activityBreakdown.length === 0 ? (
          <Txt v="small" color={colors.textMuted}>
            아직 기록이 없어요. 첫 기록을 남겨보세요 🌱
          </Txt>
        ) : (
          activityBreakdown.map(({ act, count }) => (
            <View key={act.id} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
              <Txt v="heading" style={{ width: 28 }}>
                {act.emoji}
              </Txt>
              <View style={{ flex: 1 }}>
                <Txt v="small" color={colors.textSoft} style={{ marginBottom: 3 }}>
                  {act.label}
                </Txt>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${Math.max(8, (count / maxCount) * 100)}%` },
                    ]}
                  />
                </View>
              </View>
              <Txt v="small" color={colors.textSoft}>
                {count}
              </Txt>
            </View>
          ))
        )}
      </Card>
    </Screen>
  );
}

function Seg({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.seg,
        { backgroundColor: active ? colors.primary : 'transparent' },
      ]}>
      <Txt v="body" color={active ? colors.white : colors.textSoft}>
        {label}
      </Txt>
    </Pressable>
  );
}

function StatTile({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  return (
    <Card soft style={{ flex: 1, alignItems: 'center', paddingVertical: spacing.md, gap: 2 }}>
      <Txt v="small">{emoji}</Txt>
      <Txt v="title">{value}</Txt>
      <Txt v="tiny" color={colors.textMuted}>
        {label}
      </Txt>
    </Card>
  );
}

const styles = {
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    padding: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
  } as const,
  seg: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
  } as const,
  barTrack: {
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    overflow: 'hidden',
  } as const,
  barFill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.primary } as const,
};
