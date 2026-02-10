export const Colors = {
  background: '#FAFBFF',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  cardAlt: '#F5F3FF',
  primary: '#7C5CFC',
  primaryLight: '#A78BFA',
  primaryMuted: 'rgba(124, 92, 252, 0.08)',
  secondary: '#06B6D4',
  gold: '#D4A574',
  goldLight: '#F5E6D3',
  text: '#1A1A2E',
  textSecondary: '#64648C',
  textMuted: '#9E9EBF',
  border: '#EBEBF5',
  success: '#34D399',
  error: '#F87171',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  card: {
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardLg: {
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
};

export const ZodiacSigns = [
  { name: 'Aries', symbol: '♈', emoji: '🐏', element: 'Fire', dates: 'Mar 21 – Apr 19', color: '#FF6B6B' },
  { name: 'Taurus', symbol: '♉', emoji: '🐂', element: 'Earth', dates: 'Apr 20 – May 20', color: '#7BC67E' },
  { name: 'Gemini', symbol: '♊', emoji: '👯', element: 'Air', dates: 'May 21 – Jun 20', color: '#FFD93D' },
  { name: 'Cancer', symbol: '♋', emoji: '🦀', element: 'Water', dates: 'Jun 21 – Jul 22', color: '#74B9FF' },
  { name: 'Leo', symbol: '♌', emoji: '🦁', element: 'Fire', dates: 'Jul 23 – Aug 22', color: '#FDA085' },
  { name: 'Virgo', symbol: '♍', emoji: '🌾', element: 'Earth', dates: 'Aug 23 – Sep 22', color: '#A8E6CF' },
  { name: 'Libra', symbol: '♎', emoji: '⚖️', element: 'Air', dates: 'Sep 23 – Oct 22', color: '#FFB3BA' },
  { name: 'Scorpio', symbol: '♏', emoji: '🦂', element: 'Water', dates: 'Oct 23 – Nov 21', color: '#C44569' },
  { name: 'Sagittarius', symbol: '♐', emoji: '🏹', element: 'Fire', dates: 'Nov 22 – Dec 21', color: '#F8B739' },
  { name: 'Capricorn', symbol: '♑', emoji: '🐐', element: 'Earth', dates: 'Dec 22 – Jan 19', color: '#6C5CE7' },
  { name: 'Aquarius', symbol: '♒', emoji: '🏺', element: 'Air', dates: 'Jan 20 – Feb 18', color: '#00CEC9' },
  { name: 'Pisces', symbol: '♓', emoji: '🐟', element: 'Water', dates: 'Feb 19 – Mar 20', color: '#A29BFE' },
];
