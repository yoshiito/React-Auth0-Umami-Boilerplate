export const colorPrimitives = {
  // Neutral palette - the foundation of simplicity (like Umami.is)
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#FAFAFA',
  gray100: '#F5F5F5',
  gray200: '#EEEEEE',
  gray300: '#E0E0E0',
  gray400: '#BDBDBD',
  gray500: '#9E9E9E',
  gray600: '#757575',
  gray700: '#616161',
  gray800: '#424242',
  gray900: '#212121',

  // Single accent color - inspired by Umami's professional approach
  accent500: '#2563EB',  // Clean, professional blue
  accent600: '#1D4ED8',
  accent700: '#1E40AF',
  accent400: '#3B82F6',

  // Semantic colors - minimal, only when needed
  success500: '#10B981',
  success400: '#34D399',
  warning500: '#F59E0B',
  warning400: '#FBBF24',
  error500: '#EF4444',
  error400: '#F87171',
} as const;

export const spacingPrimitives = {
  xs: '4px',
  sm: '8px',
  base: '12px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
} as const;

export const sizePrimitives = {
  xs: '24px',
  sm: '32px',
  base: '40px',
  md: '48px',
  lg: '56px',
  xl: '64px',
  '2xl': '80px',
} as const;

export const layoutPrimitives = {
  contentMax: '1200px',
  contentSmall: '640px',
  sidebarWidth: '280px',
  headerHeight: '64px',
  footerHeight: '64px',
} as const;

export const typographyPrimitives = {
  fontFamily: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"Courier New", monospace',
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '32px',
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const radiusPrimitives = {
  none: '0',
  sm: '4px',
  base: '6px',
  md: '8px',
  lg: '12px',
  full: '9999px',
} as const;

export const borderPrimitives = {
  widthThin: '1px',
  widthThick: '2px',
} as const;

export const shadowPrimitives = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  md: '0 4px 8px rgba(0, 0, 0, 0.08)',
  lg: '0 12px 24px rgba(0, 0, 0, 0.12)',
} as const;

export const elevationPrimitives = {
  base: 1,
  sticky: 100,
  dropdown: 1000,
  modal: 1300,
  toast: 1400,
} as const;

export const motionPrimitives = {
  durationFast: '150ms',
  durationNormal: '250ms',
  durationSlow: '400ms',
  easeStandard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
} as const;

export const breakpointPrimitives = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;
