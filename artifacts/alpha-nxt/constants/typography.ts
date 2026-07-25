/**
 * AlphaNXT Typography System
 *
 * Inter font family — clean, professional, trusted for financial UIs.
 * All sizes in pt (points), which map 1:1 to dp on most screens.
 */

export const FontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const FontSize = {
  xs: 11,       // Timestamps, labels, micro-copy
  sm: 13,       // Supporting text, secondary labels
  base: 15,     // Body text
  md: 16,       // Emphasized body
  lg: 18,       // Section titles, card headings
  xl: 20,       // Screen sub-headers
  '2xl': 24,    // Screen headers
  '3xl': 28,    // Hero numbers (portfolio value)
  '4xl': 36,    // Large display numbers
  '5xl': 48,    // Max display (balance highlight)
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
} as const;

export const LineHeight = {
  tight: 1.2,   // Headings, display numbers
  snug: 1.35,   // Card titles, labels
  normal: 1.5,  // Body text
  relaxed: 1.7, // Long-form content
} as const;

export const LetterSpacing = {
  tighter: -0.5,
  tight: -0.25,
  normal: 0,
  wide: 0.25,
  wider: 0.5,
  widest: 1.0,  // All-caps labels
} as const;
