export const colors = {
  // Primary colors
  primary: '#6366f1',
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',

  // Background colors
  background: '#0f0f1a',
  backgroundLight: '#1a1a2e',
  backgroundCard: '#242442',

  // Text colors
  text: '#ffffff',
  textSecondary: '#9ca3af',
  textMuted: '#6b7280',

  // Accent colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',

  // Feature colors
  breathwork: '#06b6d4',
  meditation: '#8b5cf6',
  stretching: '#f59e0b',
  sleep: '#6366f1',

  // Border colors
  border: '#2d2d44',
  borderLight: '#3d3d5c',

  // Gradient presets
  gradients: {
    primary: ['#6366f1', '#8b5cf6'],
    success: ['#10b981', '#14b8a6'],
    warning: ['#f59e0b', '#f97316'],
    error: ['#ef4444', '#f97316'],
    breathwork: ['#06b6d4', '#0ea5e9'],
    meditation: ['#8b5cf6', '#a855f7'],
    stretching: ['#f59e0b', '#fbbf24'],
    sleep: ['#6366f1', '#8b5cf6'],
    dark: ['#1a1a2e', '#0f0f1a'],
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal',
    color: colors.text,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: 'normal',
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal',
    color: colors.textMuted,
  },
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
};
