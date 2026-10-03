export const Colors = {
  // Brand Primary & Accents
  primary: '#315C4C', // Deep Sage / Forest Green
  primaryDark: '#234438',
  primaryLight: '#437763',
  primarySoft: '#EAF3EE', // Soft Sage Background
  primarySubtle: 'rgba(49, 92, 76, 0.08)',

  // Supporting Neutrals
  background: '#F7F6F1', // Warm Off-White
  surface: '#FFFFFF',
  surfaceCard: '#FFFFFF',
  surfaceAlt: '#F2F1EC',
  surfaceElevated: '#FFFFFF',

  // Text Hierarchy
  textPrimary: '#1D2421',
  textSecondary: '#66716C',
  textMuted: '#95A09B',
  textInverse: '#FFFFFF',

  // Semantic & Feedback
  attention: '#D97745', // Warm Orange for attention/actions
  attentionSoft: '#FDF1EB',
  danger: '#D95C5C', // Expiry / danger
  dangerSoft: '#FBEAEA',
  warning: '#E6A23C', // Warning
  warningSoft: '#FEF6E8',
  success: '#4C8C68', // Success
  successSoft: '#EBF4EE',
  info: '#3B82F6',
  infoSoft: '#EFF6FF',

  // Borders & Dividers
  border: '#E5E4DE',
  borderLight: '#ECEBE5',
  borderFocus: '#315C4C',

  // Overlay & Shadows
  overlay: 'rgba(29, 36, 33, 0.45)',
  glassBg: 'rgba(255, 255, 255, 0.85)',
  glassBorder: 'rgba(255, 255, 255, 0.6)',
  
  // Scanner colors
  scanLaser: '#4C8C68',
  scanCorner: '#315C4C',
  scanOverlay: 'rgba(20, 28, 24, 0.65)',
};

export const Shadows = {
  sm: {
    shadowColor: '#1D2421',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: '#1D2421',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#1D2421',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 16,
    elevation: 6,
  },
  glow: {
    shadowColor: '#315C4C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 5,
  },
};

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 9999,
};

export const Typography = {
  displayLarge: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
    letterSpacing: -0.3,
  },
  heading1: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  heading2: {
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  subheading: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  labelBold: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  caption: {
    fontSize: 11,
    fontWeight: '500' as const,
    lineHeight: 14,
  },
};
