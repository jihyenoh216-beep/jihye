import type { Activity } from '@/types';

export const ACTIVITIES: Activity[] = [
  { id: 'work', label: '일', emoji: '💼' },
  { id: 'study', label: '공부', emoji: '📚' },
  { id: 'rest', label: '휴식', emoji: '☕' },
  { id: 'meal', label: '식사', emoji: '🍚' },
  { id: 'exercise', label: '운동', emoji: '🏃' },
  { id: 'move', label: '이동', emoji: '🚶' },
  { id: 'sleep', label: '수면', emoji: '😴' },
  { id: 'fun', label: '놀이', emoji: '🎮' },
  { id: 'talk', label: '대화', emoji: '💬' },
  { id: 'chore', label: '집안일', emoji: '🧹' },
  { id: 'media', label: '미디어', emoji: '📱' },
  { id: 'etc', label: '기타', emoji: '✨' },
];

const ACTIVITY_MAP: Record<string, Activity> = Object.fromEntries(
  ACTIVITIES.map((a) => [a.id, a]),
);

export function getActivity(id: string): Activity {
  return ACTIVITY_MAP[id] ?? { id, label: '기타', emoji: '✨' };
}
