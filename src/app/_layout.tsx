import { Jua_400Regular, useFonts } from '@expo-google-fonts/jua';
import * as Notifications from 'expo-notifications';
import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { scheduleHourlyReminders } from '@/lib/notifications';
import { useStore } from '@/store/useStore';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

function goToRecordFrom(response: Notifications.NotificationResponse | null) {
  const url = response?.notification.request.content.data?.url;
  if (url && useStore.getState().onboarded) {
    router.push(url as never);
  }
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Jua_400Regular });
  const hydrated = useStore((s) => s._hydrated);
  const onboarded = useStore((s) => s.onboarded);
  const settings = useStore((s) => s.settings);

  const ready = fontsLoaded && hydrated;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Re-schedule reminders on launch (cancel + reschedule) once onboarded. Native only.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (ready && onboarded && settings.notificationsEnabled) {
      scheduleHourlyReminders(settings);
    }
  }, [ready, onboarded, settings]);

  // Deep-link: tapping a reminder opens the record screen. Native only —
  // expo-notifications' response APIs are unavailable on web.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    Notifications.getLastNotificationResponseAsync().then(goToRecordFrom);
    const sub = Notifications.addNotificationResponseReceivedListener(goToRecordFrom);
    return () => sub.remove();
  }, []);

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Protected guard={onboarded}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="record" options={{ presentation: 'modal' }} />
          <Stack.Screen name="settings" options={{ presentation: 'modal' }} />
        </Stack.Protected>
        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  );
}
