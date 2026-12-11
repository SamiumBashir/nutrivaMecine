// Enhanced Color Palette with Better Contrast Ratios
export const designTokens = {
  // Primary Colors - Wellness & Trust
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },
  // Botanical Elements - Natural & Calming
  botanical: {
    50: '#f7fee7',
    100: '#ecfccb',
    200: '#d9f99f',
    300: '#b8d67b',
    400: '#97b35e',
    500: '#789546',
    600: '#5c753b',
    700: '#47592e',
    800: '#374421',
    900: '#1e2118',
    950: '#0c1404',
  },
  // Emerald - Health & Vitality
  emerald: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
    950: '#022c22',
  },
  // Sage - Balance & Harmony
  sage: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },
  // Warm Neutral - Modern & Accessible
  neutral: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
    950: '#0a0a09',
  },
  // Forest Deep - Depth & Nature
  forest: {
    50: '#f2fbe9',
    100: '#dcf7d9',
    200: '#c1f2be',
    300: '#96e6a5',
    400: '#75d888',
    500: '#4bc26b',
    600: '#37a55b',
    700: '#2e8549',
    800: '#25643e',
    900: '#1e512f',
    950: '#0c3918',
  },
  // Warning Colors - Accessible States
  warning: {
    light: '#fef3c7',
    main: '#fbbf24',
    dark: '#d97706',
    contrast: '#000000',
  },
  error: {
    light: '#fee2e2',
    main: '#ef4444',
    dark: '#dc2626',
    contrast: '#ffffff',
  },
  info: {
    light: '#dbeafe',
    main: '#3b82f6',
    dark: '#1d4ed8',
    contrast: '#ffffff',
  },
}

// Typography System - Improved Legibility
export const typographyTokens = {
  fonts: {
    heading: `'Playfair Display', 'Georgia', serif`, // More readable display font
    body: `'Inter', 'system-ui', sans-serif`, // Optimized for reading
    monospace: `'SF Mono', 'Fira Code', 'Consolas', monospace`,
  },
  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },
  lineHeights: {
    none: '1',
    tight: '1.15',
    snug: '1.25',
    normal: '1.5',
    relaxed: '1.75',
    loose: '2',
  },
  fontSizes: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
    '6xl': '4rem', // 64px
  },
}

// Spacing System - Consistent Layout
export const spacingTokens = {
  '0': '0',
  '1': '0.25rem', // 4px
  '2': '0.5rem', // 8px
  '3': '0.75rem', // 12px
  '4': '1rem', // 16px
  '5': '1.25rem', // 20px
  '6': '1.5rem', // 24px
  '8': '2rem', // 32px
  '10': '2.5rem', // 40px
  '12': '3rem', // 48px
  '16': '4rem', // 64px
  '20': '5rem', // 80px
  '24': '6rem', // 96px
  '32': '8rem', // 128px
  '40': '10rem', // 160px
  '48': '12rem', // 192px
}

// Border Radius System - Modern & Subtle
export const borderRadiusTokens = {
  none: '0',
  sm: '0.125rem', // 2px
  md: '0.375rem', // 6px
  lg: '0.5rem', // 8px
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  full: '9999px', // Pill shape
}

// Shadow System - Accessible & Consistent
export const shadowTokens = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -5px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.06)',
  none: 'none',
}

// Z-index System - Consistent layering
export const zIndexTokens = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1020,
  banner: 1030,
  overlay: 1040,
  modal: 1050,
  popover: 1060,
  toast: 1070,
  notification: 1080,
  tooltip: 1090,
}

export type DesignTokens = typeof designTokens & typeof typographyTokens & typeof spacingTokens & typeof borderRadiusTokens & typeof shadowTokens & typeof zIndexTokens