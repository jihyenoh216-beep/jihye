import type { Equipped, Item, ItemCategory } from '@/types';

// Full cosmetic catalog. Emoji/vector based so it runs with no image assets.
export const ITEMS: Item[] = [
  // ---- Backgrounds ----
  { id: 'bg_cream', name: '크림', category: 'bg', colors: ['#FFF1E0', '#FFE3C7'], cost: 0, rarity: 'common' },
  { id: 'bg_sky', name: '맑은 하늘', category: 'bg', colors: ['#CDEBFF', '#9AD0F0'], decoEmoji: '☁️', cost: 40, rarity: 'common' },
  { id: 'bg_forest', name: '풀숲', category: 'bg', colors: ['#DFF6D6', '#A5E3BE'], decoEmoji: '🌿', cost: 80, rarity: 'common' },
  { id: 'bg_sunset', name: '노을', category: 'bg', colors: ['#FFE0AE', '#FF9E7D'], cost: 90, rarity: 'rare' },
  { id: 'bg_sakura', name: '벚꽃', category: 'bg', colors: ['#FFE6EF', '#FFC0D3'], decoEmoji: '🌸', cost: 110, rarity: 'rare' },
  { id: 'bg_night', name: '별밤', category: 'bg', colors: ['#4A5699', '#262C52'], decoEmoji: '⭐', cost: 0, rarity: 'epic', milestone: 30 },

  // ---- Hats ----
  { id: 'hat_ribbon', name: '리본', category: 'hat', emoji: '🎀', cost: 30, rarity: 'common' },
  { id: 'hat_cap', name: '야구모자', category: 'hat', emoji: '🧢', cost: 45, rarity: 'common' },
  { id: 'hat_straw', name: '밀짚모자', category: 'hat', emoji: '👒', cost: 65, rarity: 'common' },
  { id: 'hat_mushroom', name: '버섯모자', category: 'hat', emoji: '🍄', cost: 100, rarity: 'rare' },
  { id: 'hat_star', name: '별모자', category: 'hat', emoji: '⭐', cost: 0, rarity: 'rare', milestone: 10 },
  { id: 'hat_crown', name: '왕관', category: 'hat', emoji: '👑', cost: 220, rarity: 'epic' },

  // ---- Face ----
  { id: 'face_glasses', name: '동그란 안경', category: 'face', emoji: '👓', cost: 35, rarity: 'common' },
  { id: 'face_sunglasses', name: '선글라스', category: 'face', emoji: '🕶️', cost: 70, rarity: 'rare' },
  { id: 'face_mask', name: '마스크', category: 'face', emoji: '😷', cost: 50, rarity: 'common' },

  // ---- Accessories ----
  { id: 'acc_book', name: '책', category: 'accessory', emoji: '📖', cost: 30, rarity: 'common' },
  { id: 'acc_flower', name: '꽃', category: 'accessory', emoji: '🌷', cost: 40, rarity: 'common' },
  { id: 'acc_balloon', name: '풍선', category: 'accessory', emoji: '🎈', cost: 55, rarity: 'common' },
  { id: 'acc_heart', name: '반짝 하트', category: 'accessory', emoji: '💖', cost: 75, rarity: 'rare' },
  { id: 'acc_wand', name: '요술봉', category: 'accessory', emoji: '🪄', cost: 130, rarity: 'epic' },

  // ---- Pets ----
  { id: 'pet_chick', name: '병아리', category: 'pet', emoji: '🐤', cost: 80, rarity: 'common' },
  { id: 'pet_butterfly', name: '나비', category: 'pet', emoji: '🦋', cost: 95, rarity: 'rare' },
  { id: 'pet_cat', name: '고양이', category: 'pet', emoji: '🐱', cost: 160, rarity: 'rare' },
  { id: 'pet_puppy', name: '강아지', category: 'pet', emoji: '🐶', cost: 0, rarity: 'epic', milestone: 100 },
];

const ITEM_MAP: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export function getItem(id: string | undefined): Item | undefined {
  return id ? ITEM_MAP[id] : undefined;
}

export const CATEGORY_ORDER: ItemCategory[] = ['bg', 'hat', 'face', 'accessory', 'pet'];

export const CATEGORY_LABEL: Record<ItemCategory, string> = {
  bg: '배경',
  hat: '모자',
  face: '얼굴',
  accessory: '소품',
  pet: '친구',
};

export const CATEGORY_ICON: Record<ItemCategory, string> = {
  bg: '🖼️',
  hat: '🎩',
  face: '😎',
  accessory: '🎀',
  pet: '🐾',
};

// Items granted for free at the very start.
export const DEFAULT_OWNED_ITEM_IDS = ['bg_cream'];
export const DEFAULT_EQUIPPED: Equipped = { bg: 'bg_cream' };

// Milestone rewards keyed by the totalRecords count that unlocks them.
export const MILESTONE_ITEMS: Item[] = ITEMS.filter((i) => typeof i.milestone === 'number').sort(
  (a, b) => (a.milestone ?? 0) - (b.milestone ?? 0),
);
