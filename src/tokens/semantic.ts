import { colorPrimitives } from './primitives';

export const semanticTokensLight = {
  background: {
    primary: colorPrimitives.white,
    secondary: colorPrimitives.gray50,
    tertiary: colorPrimitives.gray100,
    success: 'rgba(16, 185, 129, 0.08)',
    warning: 'rgba(245, 158, 11, 0.08)',
    error: 'rgba(239, 68, 68, 0.08)',
  },
  text: {
    primary: colorPrimitives.gray900,
    secondary: colorPrimitives.gray600,
    tertiary: colorPrimitives.gray500,
    inverse: colorPrimitives.white,
    muted: colorPrimitives.gray400,
    success: '#047857',
    warning: '#92400E',
    error: '#991B1B',
  },
  interactive: {
    primary: colorPrimitives.accent500,
    primaryHover: colorPrimitives.accent600,
    primaryActive: colorPrimitives.accent700,
    primaryLight: colorPrimitives.accent400,
    success: colorPrimitives.success500,
    warning: colorPrimitives.warning500,
    error: colorPrimitives.error500,
  },
  border: {
    light: colorPrimitives.gray200,
    default: colorPrimitives.gray300,
    strong: colorPrimitives.gray400,
    focus: colorPrimitives.accent500,
    error: colorPrimitives.error500,
  },
} as const;

export const semanticTokensDark = {
  background: {
    primary: colorPrimitives.gray900,
    secondary: colorPrimitives.gray800,
    tertiary: colorPrimitives.gray700,
    success: 'rgba(16, 185, 129, 0.15)',
    warning: 'rgba(245, 158, 11, 0.15)',
    error: 'rgba(239, 68, 68, 0.15)',
  },
  text: {
    primary: colorPrimitives.gray50,
    secondary: colorPrimitives.gray300,
    tertiary: colorPrimitives.gray500,
    inverse: colorPrimitives.gray900,
    muted: colorPrimitives.gray600,
    success: '#6EE7B7',
    warning: '#FCD34D',
    error: '#FCA5A5',
  },
  interactive: {
    primary: colorPrimitives.accent500,
    primaryHover: colorPrimitives.accent400,
    primaryActive: colorPrimitives.accent600,
    primaryLight: colorPrimitives.accent400,
    success: colorPrimitives.success400,
    warning: colorPrimitives.warning400,
    error: colorPrimitives.error400,
  },
  border: {
    light: colorPrimitives.gray700,
    default: colorPrimitives.gray600,
    strong: colorPrimitives.gray500,
    focus: colorPrimitives.accent500,
    error: colorPrimitives.error400,
  },
} as const;

export function getSemanticTokens(isDarkMode: boolean) {
  return isDarkMode ? semanticTokensDark : semanticTokensLight;
}
