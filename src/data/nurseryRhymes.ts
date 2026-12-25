import type { EmojiIconId } from '../components/VectorEmojiIcon';
import type { ClueCount, RhymeSlotItem } from '../types/print';

export interface NurseryRhymeEntry {
  id: string;
  answer: string;
  /** Compact visual preview in sidebar select/editor (never rendered inside printable SVG) */
  previewEmoji: string;
  icons: EmojiIconId[];
  isClassicDefault?: boolean;
}

/**
 * 30 classic English nursery rhymes.
 * Items 1–15 match the classic reference pictionary set in exact order.
 */
export const NURSERY_RHYME_BANK: NurseryRhymeEntry[] = [
  {
    id: 'baa-baa-black-sheep',
    answer: 'Baa, Baa, Black Sheep',
    previewEmoji: '⚫🐑🎒🧵',
    icons: ['black-circle', 'sheep', 'bag', 'spool'],
    isClassicDefault: true,
  },
  {
    id: 'old-macdonald',
    answer: 'Old MacDonald Had a Farm',
    previewEmoji: '👨‍🌾🚜🌾🐄🐖🐓🦆',
    icons: ['farmer', 'tractor', 'wheat', 'cow', 'pig', 'rooster', 'duck'],
    isClassicDefault: true,
  },
  {
    id: 'twinkle-twinkle',
    answer: 'Twinkle, Twinkle, Little Star',
    previewEmoji: '👶👀🌃⭐✨',
    icons: ['baby', 'eyes', 'night-sky', 'star', 'sparkles'],
    isClassicDefault: true,
  },
  {
    id: 'humpty-dumpty',
    answer: 'Humpty Dumpty',
    previewEmoji: '🥚🧱💥🤕',
    icons: ['egg', 'brick-wall', 'boom', 'bandaged-face'],
    isClassicDefault: true,
  },
  {
    id: 'wheels-on-the-bus',
    answer: 'The Wheels on the Bus',
    previewEmoji: '🛞🚌🔁👫👶',
    icons: ['wheel', 'bus', 'repeat', 'parents', 'baby'],
    isClassicDefault: true,
  },
  {
    id: 'london-bridge',
    answer: 'London Bridge Is Falling Down',
    previewEmoji: '🇬🇧🌉⬇️🏗️',
    icons: ['uk-flag', 'bridge', 'down-arrow', 'crane'],
    isClassicDefault: true,
  },
  {
    id: 'rock-a-bye-baby',
    answer: 'Rock-a-Bye Baby',
    previewEmoji: '🌳👶💥💫🛏️💤',
    icons: ['tree', 'baby', 'boom', 'dizzy', 'bed', 'zzz'],
    isClassicDefault: true,
  },
  {
    id: 'one-two-buckle-my-shoe',
    answer: 'One, Two, Buckle My Shoe',
    previewEmoji: '1️⃣2️⃣👞🔒',
    icons: ['num-1', 'num-2', 'shoe', 'lock'],
    isClassicDefault: true,
  },
  {
    id: 'hey-diddle-diddle',
    answer: 'Hey Diddle Diddle',
    previewEmoji: '🐄🌙🎻🐱🐶',
    icons: ['cow', 'moon', 'violin', 'cat', 'dog'],
    isClassicDefault: true,
  },
  {
    id: 'baby-shark',
    answer: 'Baby Shark',
    previewEmoji: '👶🦈🧢👩👨👵👴🦈',
    icons: ['baby', 'shark', 'cap', 'woman', 'man', 'grandma', 'grandpa', 'shark'],
    isClassicDefault: true,
  },
  {
    id: 'rain-rain-go-away',
    answer: 'Rain, Rain, Go Away',
    previewEmoji: '🌧️☔☝️🚫☀️🧒🏀',
    icons: ['rain-cloud', 'umbrella', 'point-up', 'prohibited', 'sun', 'kid', 'basketball'],
    isClassicDefault: true,
  },
  {
    id: 'ring-around-the-rosie',
    answer: 'Ring Around the Rosie',
    previewEmoji: '💍💍🌹🌹🌹🌹',
    icons: ['ring', 'ring', 'rose', 'rose', 'rose', 'rose'],
    isClassicDefault: true,
  },
  {
    id: 'five-little-monkeys',
    answer: 'Five Little Monkeys',
    previewEmoji: '5️⃣🐒🛏️💥🙈',
    icons: ['num-5', 'monkey', 'bed', 'boom', 'see-no-evil'],
    isClassicDefault: true,
  },
  {
    id: 'hush-little-baby',
    answer: 'Hush, Little Baby',
    previewEmoji: '🤫👶🐦💍🎁',
    icons: ['shush', 'baby', 'bird', 'ring', 'gift'],
    isClassicDefault: true,
  },
  {
    id: 'jack-and-jill',
    answer: 'Jack and Jill',
    previewEmoji: '👦👧⛰️💧💥⬇️🤕',
    icons: ['boy', 'girl', 'hill', 'droplet', 'boom', 'down-arrow', 'bandaged-face'],
    isClassicDefault: true,
  },
  // Bonus 15 classics
  {
    id: 'itsy-bitsy-spider',
    answer: 'Itsy Bitsy Spider',
    previewEmoji: '🕷️💧⬇️🌧️☀️',
    icons: ['spider', 'droplet', 'down-arrow', 'rain-cloud', 'sun'],
  },
  {
    id: 'mary-had-a-little-lamb',
    answer: 'Mary Had a Little Lamb',
    previewEmoji: '👧🐑❤️🏫🔔',
    icons: ['girl', 'sheep', 'heart', 'school', 'bell'],
  },
  {
    id: 'row-row-row-your-boat',
    answer: 'Row, Row, Row Your Boat',
    previewEmoji: '⛵🌊🌊✨💤',
    icons: ['boat', 'wave', 'wave', 'sparkles', 'zzz'],
  },
  {
    id: 'hickory-dickory-dock',
    answer: 'Hickory Dickory Dock',
    previewEmoji: '🐭🕛1️⃣⬇️',
    icons: ['mouse', 'clock', 'num-1', 'down-arrow'],
  },
  {
    id: 'three-blind-mice',
    answer: 'Three Blind Mice',
    previewEmoji: '3️⃣🕶️🐭👨‍🌾✂️',
    icons: ['num-3', 'sunglasses', 'mouse', 'farmer', 'scissors'],
  },
  {
    id: 'little-bo-peep',
    answer: 'Little Bo Peep',
    previewEmoji: '👧🐑❓👀🏠',
    icons: ['girl', 'sheep', 'question', 'eyes', 'house'],
  },
  {
    id: 'pat-a-cake',
    answer: 'Pat-a-Cake',
    previewEmoji: '👏🎂🔥👶',
    icons: ['clap', 'cake', 'fire', 'baby'],
  },
  {
    id: 'head-shoulders-knees-toes',
    answer: 'Head, Shoulders, Knees & Toes',
    previewEmoji: '🧒👀👂👃🦶',
    icons: ['kid', 'eyes', 'ear', 'nose', 'foot'],
  },
  {
    id: 'muffin-man',
    answer: 'The Muffin Man',
    previewEmoji: '🧁👨🏠❓❤️',
    icons: ['muffin', 'man', 'house', 'question', 'heart'],
  },
  {
    id: 'five-little-ducks',
    answer: 'Five Little Ducks',
    previewEmoji: '5️⃣🦆⛰️👩❤️',
    icons: ['num-5', 'duck', 'hill', 'woman', 'heart'],
  },
  {
    id: 'three-little-kittens',
    answer: 'Three Little Kittens',
    previewEmoji: '3️⃣🐱🧤😢🥧',
    icons: ['num-3', 'cat', 'mitten', 'cry-face', 'pie'],
  },
  {
    id: 'old-king-cole',
    answer: 'Old King Cole',
    previewEmoji: '👑👨🥣🎵🎻',
    icons: ['crown', 'man', 'bowl', 'music-note', 'violin'],
  },
  {
    id: 'little-miss-muffet',
    answer: 'Little Miss Muffet',
    previewEmoji: '👧🥣🕷️💥😢',
    icons: ['girl', 'bowl', 'spider', 'boom', 'cry-face'],
  },
  {
    id: 'star-light-star-bright',
    answer: 'Star Light, Star Bright',
    previewEmoji: '⭐✨🌃👀❤️',
    icons: ['star', 'sparkles', 'night-sky', 'eyes', 'heart'],
  },
  {
    id: 'this-little-piggy',
    answer: 'This Little Piggy',
    previewEmoji: '🐖🎒🏠🥧😢',
    icons: ['pig', 'bag', 'house', 'pie', 'cry-face'],
  },
];

export const RHYME_MAP: Record<string, NurseryRhymeEntry> = Object.fromEntries(
  NURSERY_RHYME_BANK.map((entry) => [entry.id, entry])
);

export function getClassicDefaultSlots(count: ClueCount = 15): RhymeSlotItem[] {
  return NURSERY_RHYME_BANK.slice(0, count).map((entry) => ({
    rhymeId: entry.id,
    customAnswer: '',
  }));
}

export function resizeRhymeSlots(
  current: RhymeSlotItem[],
  targetCount: ClueCount
): RhymeSlotItem[] {
  if (current.length >= targetCount) {
    return current.slice(0, targetCount);
  }
  const usedIds = new Set(current.map((slot) => slot.rhymeId));
  const additions: RhymeSlotItem[] = [];
  for (const entry of NURSERY_RHYME_BANK) {
    if (current.length + additions.length >= targetCount) break;
    if (!usedIds.has(entry.id)) {
      usedIds.add(entry.id);
      additions.push({ rhymeId: entry.id, customAnswer: '' });
    }
  }
  return [...current, ...additions];
}

export function shuffleRhymeSlots(targetCount: ClueCount): RhymeSlotItem[] {
  const pool = [...NURSERY_RHYME_BANK];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, targetCount).map((entry) => ({
    rhymeId: entry.id,
    customAnswer: '',
  }));
}
