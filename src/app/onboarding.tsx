import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Txt } from '@/components/Txt';
import { DEFAULT_EQUIPPED } from '@/data/items';
import { requestPermission, scheduleHourlyReminders } from '@/lib/notifications';
import { useStore } from '@/store/useStore';
import { colors, radius, spacing, type } from '@/theme';

export default function Onboarding() {
  const insets = useSafeAreaInsets();
  const completeOnboarding = useStore((s) => s.completeOnboarding);
  const updateSettings = useStore((s) => s.updateSettings);
  const settings = useStore((s) => s.settings);
  const [name, setName] = useState('마루');
  const [busy, setBusy] = useState(false);

  async function start(enableNotif: boolean) {
    if (busy) return;
    setBusy(true);
    if (enableNotif) {
      const granted = await requestPermission();
      updateSettings({ notificationsEnabled: granted });
      if (granted) await scheduleHourlyReminders({ ...settings, notificationsEnabled: true });
    } else {
      updateSettings({ notificationsEnabled: false });
    }
    completeOnboarding(name);
  }

  return (
    <LinearGradient colors={[colors.bg, colors.bgAlt]} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View
          style={{
            flex: 1,
            padding: spacing.xl,
            paddingTop: insets.top + spacing.xxl,
            paddingBottom: insets.bottom + spacing.xl,
            justifyContent: 'center',
            gap: spacing.xl,
          }}>
          <View style={{ alignItems: 'center', gap: spacing.sm }}>
            <Txt v="display" center>
              반가워요! 🌱
            </Txt>
            <Txt v="body" color={colors.textSoft} center>
              매시간 살짝, 지금의 나를 기록해요.{'\n'}기록이 쌓이면 포인트와 아이템을 모을 수 있어요.
            </Txt>
          </View>

          <Card style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl }}>
            <Avatar equipped={DEFAULT_EQUIPPED} size={150} bob />
            <Txt v="small" color={colors.textSoft}>
              이 친구의 이름을 지어주세요
            </Txt>
            <TextInput
              value={name}
              onChangeText={setName}
              maxLength={10}
              placeholder="마루"
              placeholderTextColor={colors.textMuted}
              style={{
                ...type.title,
                textAlign: 'center',
                backgroundColor: colors.cardAlt,
                borderRadius: radius.md,
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.xl,
                borderWidth: 2,
                borderColor: colors.border,
                minWidth: 180,
              }}
            />
          </Card>

          <View style={{ gap: spacing.md }}>
            <Button label="알림 켜고 시작하기" emoji="🔔" big onPress={() => start(true)} disabled={busy} />
            <Button label="알림 없이 시작" variant="ghost" onPress={() => start(false)} disabled={busy} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
