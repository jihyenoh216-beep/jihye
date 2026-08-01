import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_EQUIPPED, DEFAULT_OWNED_ITEM_IDS, MILESTONE_ITEMS, getItem } from '@/data/items';
import { dayKey, todayKey, yesterdayKey } from '@/lib/date';
import { POINTS_PER_LOG, streakBonus } from '@/lib/points';
import type { EmotionId, Equipped, Item, ItemCategory, LogEntry, Settings } from '@/types';

export interface AddLogResult {
  entry: LogEntry;
  gained: number;
  bonus: number;
  streak: number;
  isNewDay: boolean;
  newItems: Item[];
}

interface StoreState {
  _hydrated: boolean;
  onboarded: boolean;
  avatarName: string;

  logs: LogEntry[];
  points: number;
  totalRecords: number;
  streak: number;
  lastLogDay: string | null;

  ownedItemIds: string[];
  equipped: Equipped;

  settings: Settings;

  // actions
  setHydrated: (v: boolean) => void;
  completeOnboarding: (name: string) => void;
  addLog: (activityId: string, emotionId: EmotionId, memo: string) => AddLogResult;
  buyItem: (id: string) => boolean;
  equipItem: (id: string) => void;
  unequip: (category: ItemCategory) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetAll: () => void;
}

const DEFAULT_SETTINGS: Settings = {
  notificationsEnabled: true,
  activeStartHour: 9,
  activeEndHour: 22,
};

function newId(): string {
  return `${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      _hydrated: false,
      onboarded: false,
      avatarName: '마루',

      logs: [],
      points: 0,
      totalRecords: 0,
      streak: 0,
      lastLogDay: null,

      ownedItemIds: [...DEFAULT_OWNED_ITEM_IDS],
      equipped: { ...DEFAULT_EQUIPPED },

      settings: { ...DEFAULT_SETTINGS },

      setHydrated: (v) => set({ _hydrated: v }),

      completeOnboarding: (name) =>
        set({ onboarded: true, avatarName: name.trim() || '마루' }),

      addLog: (activityId, emotionId, memo) => {
        const s = get();
        const today = todayKey();
        const isNewDay = s.lastLogDay !== today;

        let streak = s.streak;
        if (isNewDay) {
          streak = s.lastLogDay === yesterdayKey() ? s.streak + 1 : 1;
        }

        const base = POINTS_PER_LOG;
        const bonus = isNewDay ? streakBonus(streak) : 0;
        const gained = base + bonus;
        const totalRecords = s.totalRecords + 1;

        // Milestone rewards crossed by this log.
        const newItems = MILESTONE_ITEMS.filter(
          (i) =>
            i.milestone! > s.totalRecords &&
            i.milestone! <= totalRecords &&
            !s.ownedItemIds.includes(i.id),
        );

        const entry: LogEntry = {
          id: newId(),
          ts: Date.now(),
          activityId,
          emotionId,
          memo: memo.trim(),
        };

        set({
          logs: [entry, ...s.logs],
          points: s.points + gained,
          totalRecords,
          streak,
          lastLogDay: today,
          ownedItemIds: newItems.length
            ? [...s.ownedItemIds, ...newItems.map((i) => i.id)]
            : s.ownedItemIds,
        });

        return { entry, gained, bonus, streak, isNewDay, newItems };
      },

      buyItem: (id) => {
        const s = get();
        const item = getItem(id);
        if (!item || s.ownedItemIds.includes(id) || s.points < item.cost) return false;
        set({ points: s.points - item.cost, ownedItemIds: [...s.ownedItemIds, id] });
        return true;
      },

      equipItem: (id) => {
        const s = get();
        const item = getItem(id);
        if (!item || !s.ownedItemIds.includes(id)) return;
        set({ equipped: { ...s.equipped, [item.category]: id } });
      },

      unequip: (category) => {
        const s = get();
        const next: Equipped = { ...s.equipped };
        if (category === 'bg') next.bg = 'bg_cream';
        else delete next[category];
        set({ equipped: next });
      },

      updateSettings: (patch) => set({ settings: { ...get().settings, ...patch } }),

      resetAll: () =>
        set({
          logs: [],
          points: 0,
          totalRecords: 0,
          streak: 0,
          lastLogDay: null,
          ownedItemIds: [...DEFAULT_OWNED_ITEM_IDS],
          equipped: { ...DEFAULT_EQUIPPED },
          settings: { ...DEFAULT_SETTINGS },
        }),
    }),
    {
      name: 'reflection-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        onboarded: s.onboarded,
        avatarName: s.avatarName,
        logs: s.logs,
        points: s.points,
        totalRecords: s.totalRecords,
        streak: s.streak,
        lastLogDay: s.lastLogDay,
        ownedItemIds: s.ownedItemIds,
        equipped: s.equipped,
        settings: s.settings,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

// Selectors ----------------------------------------------------------------

export function todayLogs(logs: LogEntry[]): LogEntry[] {
  const today = todayKey();
  return logs.filter((l) => dayKey(l.ts) === today);
}
