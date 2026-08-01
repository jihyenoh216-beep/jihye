import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Settings } from '@/types';

const CHANNEL_ID = 'hourly-reminders';
const isWeb = Platform.OS === 'web';

// Show reminders even when the app is foregrounded (native only).
if (!isWeb) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

const MESSAGES = [
  '지금 무얼 하고 있나요? 살짝 남겨봐요 ✨',
  '이 순간의 기분은 어떤가요? 🌱',
  '5초면 충분해요. 지금을 기록할까요? 🐣',
  '잠깐! 지금 마음을 들여다볼 시간이에요 💛',
  '오늘의 나를 기록할 시간! 📝',
  '한 줄이면 돼요. 지금 어때요? ☕',
  '방금 어떤 생각을 했나요? 🫧',
];

export async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: '기록 알림',
    importance: Notifications.AndroidImportance.HIGH,
    sound: 'default',
    vibrationPattern: [0, 200, 100, 200],
    lightColor: '#FF9E7D',
  });
}

export async function requestPermission(): Promise<boolean> {
  if (isWeb) return true; // web demo: skip OS prompt, scheduling is a no-op below
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

/**
 * Cancel all reminders and schedule one daily-repeating notification at the top
 * of each hour inside the active window. No-op on web.
 */
export async function scheduleHourlyReminders(settings: Settings): Promise<void> {
  if (isWeb) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!settings.notificationsEnabled) return;

  await ensureAndroidChannel();
  const start = Math.max(0, Math.min(23, settings.activeStartHour));
  const end = Math.max(start, Math.min(23, settings.activeEndHour));

  let i = 0;
  for (let hour = start; hour <= end; hour++) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '지금 어때요? 🐰',
        body: MESSAGES[i % MESSAGES.length],
        data: { url: '/record' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute: 0,
        channelId: CHANNEL_ID,
      },
    });
    i++;
  }
}

/** Fires a one-off reminder ~10s later so the user can feel the flow. No-op on web. */
export async function scheduleTestNotification(): Promise<void> {
  if (isWeb) return;
  await ensureAndroidChannel();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '테스트 알림 🐣',
      body: '이렇게 매시간 기록을 물어볼게요! 눌러서 기록해보세요.',
      data: { url: '/record' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 10,
      channelId: CHANNEL_ID,
    },
  });
}

export async function cancelAll(): Promise<void> {
  if (isWeb) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}
