import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { colors, fonts } from '@/theme';

function TabEmoji({ e, focused }: { e: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5, transform: [{ scale: focused ? 1.15 : 1 }] }}>
      {e}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.round, fontSize: 11 },
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          borderTopWidth: 1.5,
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: '홈', tabBarIcon: ({ focused }) => <TabEmoji e="🏠" focused={focused} /> }}
      />
      <Tabs.Screen
        name="report"
        options={{ title: '리포트', tabBarIcon: ({ focused }) => <TabEmoji e="📊" focused={focused} /> }}
      />
      <Tabs.Screen
        name="inventory"
        options={{ title: '보관함', tabBarIcon: ({ focused }) => <TabEmoji e="🎁" focused={focused} /> }}
      />
      <Tabs.Screen
        name="decorate"
        options={{ title: '꾸미기', tabBarIcon: ({ focused }) => <TabEmoji e="🎨" focused={focused} /> }}
      />
    </Tabs>
  );
}
