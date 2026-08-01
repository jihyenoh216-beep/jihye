import type { Emotion, EmotionId } from '@/types';

// Ordered from most positive to most negative (matches the picker layout).
export const EMOTIONS: Emotion[] = [
  { id: 'great', label: '아주 좋아', emoji: '😄', color: '#7BD389', score: 5 },
  { id: 'good', label: '좋아', emoji: '🙂', color: '#B6D97B', score: 4 },
  { id: 'meh', label: '그저 그래', emoji: '😐', color: '#FFD36E', score: 3 },
  { id: 'down', label: '별로야', emoji: '😕', color: '#FFA76B', score: 2 },
  { id: 'bad', label: '힘들어', emoji: '😢', color: '#FF8B8B', score: 1 },
];

const EMOTION_MAP: Record<string, Emotion> = Object.fromEntries(
  EMOTIONS.map((e) => [e.id, e]),
);

export function getEmotion(id: EmotionId | string): Emotion {
  return EMOTION_MAP[id] ?? EMOTIONS[2];
}
