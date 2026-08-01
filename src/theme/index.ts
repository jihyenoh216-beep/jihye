// Warm, cute 2D game-style theme tokens.

export const colors = {
  // warm cream backgrounds
  bg: '#FFF6EC',
  bgAlt: '#FFEEDD',
  card: '#FFFFFF',
  cardAlt: '#FFF9F3',

  // brand — coral peach
  primary: '#FF9E7D',
  primaryDark: '#F97E54',
  primarySoft: '#FFE3D6',

  // accents
  yellow: '#FFC978',
  mint: '#8FD9B6',
  lavender: '#B9A7E6',
  sky: '#8FC5E8',
  pink: '#FFB6C1',

  // text
  text: '#5B4636',
  textSoft: '#9B8579',
  textMuted: '#C4B5A8',

  border: '#F2E3D5',
  gold: '#FFB443',
  shadow: '#E8D5C4',
  white: '#FFFFFF',
  danger: '#FF8B8B',
} as const;

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

// Cute rounded font family loaded via @expo-google-fonts/jua.
export const fonts = {
  round: 'Jua_400Regular',
} as const;

export const type = {
  display: { fontFamily: fonts.round, fontSize: 30, color: colors.text },
  title: { fontFamily: fonts.round, fontSize: 22, color: colors.text },
  heading: { fontFamily: fonts.round, fontSize: 18, color: colors.text },
  body: { fontFamily: fonts.round, fontSize: 15, color: colors.text },
  small: { fontFamily: fonts.round, fontSize: 13, color: colors.textSoft },
  tiny: { fontFamily: fonts.round, fontSize: 11, color: colors.textMuted },
} as const;

export const shadow = {
  soft: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 3,
  },
  card: {
    shadowColor: '#D9B99E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 4,
  },
} as const;
