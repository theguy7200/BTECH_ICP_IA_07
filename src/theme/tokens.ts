export const THEME_TOKENS = {
  colors: {
    violet: '#7657F6',
    purple: '#5336C9',
    lavender: '#EEE9FF',
    coral: '#FF7D91',
    peach: '#FFE0D2',
    sky: '#BFE8FF',
    navy: '#17152D',
    cream: '#FFF9F4',
    lavenderSurface: '#F7F4FF',
    muted: '#77748A',
    success: '#32BFA0',
    warning: '#FFB454',
  },
  gradients: {
    primary: 'bg-gradient-to-r from-[#7657F6] to-[#5336C9]',
    coralPeach: 'bg-gradient-to-br from-[#FF7D91] to-[#FFB454]',
    lavenderSky: 'bg-gradient-to-br from-[#EEE9FF] via-[#F7F4FF] to-[#BFE8FF]/55',
    heroBackdrop: 'bg-gradient-to-br from-[#F7F4FF] via-[#FFF9F4] to-[#FFE0D2]/45',
  },
  radii: {
    card: 'rounded-[24px]',
    cardLg: 'rounded-[28px]',
    pill: 'rounded-full',
  },
  shadows: {
    soft: 'shadow-[0_18px_50px_-18px_rgba(118,87,246,0.16)]',
    card: 'shadow-[0_12px_36px_-14px_rgba(23,21,45,0.08)]',
    glow: 'shadow-[0_16px_38px_-10px_rgba(118,87,246,0.42)]',
  },
} as const;
