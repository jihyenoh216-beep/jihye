import { router } from 'expo-router';
import { Platform, Pressable, Switch, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { confirmAsync, notify } from '@/lib/dialog';
import {
  cancelAll,
  requestPermission,
  scheduleHourlyReminders,
  scheduleTestNotification,
} from '@/lib/notifications';
import { useStore } from '@/store/useStore';
import { colors, radius, spacing } from '@/theme';

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export default function SettingsScreen() {
  const settings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);
  const resetAll = useStore((s) => s.resetAll);

  async function toggleNotif(v: boolean) {
    if (v) {
      const granted = await requestPermission();
      if (!granted) {
        updateSettings({ notificationsEnabled: false });
        notify('알림 권한이 필요해요', '기기 설정에서 알림을 허용해주세요.');
        return;
      }
      updateSettings({ notificationsEnabled: true });
      await scheduleHourlyReminders({ ...settings, notificationsEnabled: true });
    } else {
      updateSettings({ notificationsEnabled: false });
      await cancelAll();
    }
  }

  function changeHour(which: 'start' | 'end', delta: number) {
    let { activeStartHour, activeEndHour } = settings;
    if (which === 'start') activeStartHour = clamp(activeStartHour + delta, 0, activeEndHour);
    else activeEndHour = clamp(activeEndHour + delta, activeStartHour, 23);
    const next = { ...settings, activeStartHour, activeEndHour };
    updateSettings(next);
    if (next.notificationsEnabled) scheduleHourlyReminders(next);
  }

  async function onTest() {
    if (Platform.OS === 'web') {
      notify('웹 미리보기', '알림은 실제 기기(안드로이드)에서만 동작해요. 폰에서 확인해 주세요.');
      return;
    }
    const granted = await requestPermission();
    if (!granted) {
      notify('알림 권한이 필요해요', '기기 설정에서 알림을 허용해주세요.');
      return;
    }
    await scheduleTestNotification();
    notify('테스트 알림 예약됨 🐣', '약 10초 후에 알림이 도착해요!');
  }

  async function onReset() {
    const ok = await confirmAsync('데이터 초기화', '모든 기록과 포인트, 아이템이 삭제돼요. 계속할까요?', '초기화');
    if (!ok) return;
    resetAll();
    await cancelAll();
    await scheduleHourlyReminders(useStore.getState().settings);
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Txt v="title">설정 ⚙️</Txt>
        <Pressable onPress={() => router.back()} style={styles.close}>
          <Txt v="heading" color={colors.textSoft}>
            ✕
          </Txt>
        </Pressable>
      </View>

      {/* notifications */}
      <Card soft style={{ marginTop: spacing.lg, gap: spacing.md }}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Txt v="heading">매시간 알림</Txt>
            <Txt v="small" color={colors.textSoft}>
              정한 시간대에 정시마다 기록을 물어봐요
            </Txt>
          </View>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={toggleNotif}
            trackColor={{ true: colors.primary, false: colors.border }}
            thumbColor={colors.white}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Txt v="body">시작 시간</Txt>
          <Stepper value={`${settings.activeStartHour}시`} onMinus={() => changeHour('start', -1)} onPlus={() => changeHour('start', 1)} />
        </View>
        <View style={styles.row}>
          <Txt v="body">종료 시간</Txt>
          <Stepper value={`${settings.activeEndHour}시`} onMinus={() => changeHour('end', -1)} onPlus={() => changeHour('end', 1)} />
        </View>
        <Txt v="small" color={colors.textMuted}>
          하루 약 {Math.max(1, settings.activeEndHour - settings.activeStartHour + 1)}번 알림이 울려요.
        </Txt>
      </Card>

      <Button label="테스트 알림 보내기" emoji="🔔" variant="soft" onPress={onTest} style={{ marginTop: spacing.lg }} />

      <Card soft style={{ marginTop: spacing.xl, gap: spacing.sm }}>
        <Txt v="heading">데이터</Txt>
        <Txt v="small" color={colors.textSoft}>
          모든 데이터는 이 기기에만 저장돼요 (오프라인).
        </Txt>
        <Pressable onPress={onReset} style={({ pressed }) => [styles.reset, pressed && { opacity: 0.7 }]}>
          <Txt v="body" color={colors.danger}>
            데이터 초기화하기
          </Txt>
        </Pressable>
      </Card>

      <Txt v="tiny" color={colors.textMuted} center style={{ marginTop: spacing.xl }}>
        마음기록 · MVP v1
      </Txt>
    </Screen>
  );
}

function Stepper({ value, onMinus, onPlus }: { value: string; onMinus: () => void; onPlus: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
      <StepBtn label="−" onPress={onMinus} />
      <Txt v="heading" color={colors.primaryDark} style={{ minWidth: 44, textAlign: 'center' }}>
        {value}
      </Txt>
      <StepBtn label="＋" onPress={onPlus} />
    </View>
  );
}

function StepBtn({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 36,
          height: 36,
          borderRadius: radius.pill,
          backgroundColor: colors.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
        },
        pressed && { opacity: 0.6 },
      ]}>
      <Txt v="heading" color={colors.primaryDark}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = {
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } as const,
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
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as const,
  divider: { height: 1, backgroundColor: colors.border } as const,
  reset: {
    marginTop: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.danger + '18',
    alignItems: 'center',
  } as const,
};
