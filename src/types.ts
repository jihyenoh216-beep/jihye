// Shared domain types for the reflection app.

export type EmotionId = 'great' | 'good' | 'meh' | 'down' | 'bad';

export interface Emotion {
  id: EmotionId;
  label: string;
  emoji: string;
  color: string;
  score: number; // 1 (bad) .. 5 (great)
}

export interface Activity {
  id: string;
  label: string;
  emoji: string;
}

export interface LogEntry {
  id: string;
  ts: number; // epoch ms
  activityId: string;
  emotionId: EmotionId;
  memo: string;
}

export type ItemCategory = 'bg' | 'hat' | 'face' | 'accessory' | 'pet';

export interface Item {
  id: string;
  name: string;
  category: ItemCategory;
  emoji?: string; // hat / face / accessory / pet
  colors?: [string, string]; // bg gradient
  decoEmoji?: string; // small decoration emoji for backgrounds
  cost: number;
  rarity: 'common' | 'rare' | 'epic';
  milestone?: number; // auto-granted when totalRecords reaches this value
}

export type Equipped = Partial<Record<ItemCategory, string>>;

export interface Settings {
  notificationsEnabled: boolean;
  activeStartHour: number; // inclusive, 0-23
  activeEndHour: number; // inclusive, 0-23
}
