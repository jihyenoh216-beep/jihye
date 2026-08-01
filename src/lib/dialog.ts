import { Alert, Platform } from 'react-native';

/** Cross-platform confirm. Uses window.confirm on web, Alert with buttons on native. */
export function confirmAsync(
  title: string,
  message: string,
  confirmText = '확인',
  cancelText = '취소',
): Promise<boolean> {
  if (Platform.OS === 'web') {
    const ok = typeof window !== 'undefined' ? window.confirm(`${title}\n\n${message}`) : true;
    return Promise.resolve(ok);
  }
  return new Promise((resolve) => {
    Alert.alert(title, message, [
      { text: cancelText, style: 'cancel', onPress: () => resolve(false) },
      { text: confirmText, onPress: () => resolve(true) },
    ]);
  });
}

/** Cross-platform info alert. Uses window.alert on web, Alert on native. */
export function notify(title: string, message: string): void {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}
