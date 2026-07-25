/**
 * AlphaNXT Spacing System
 *
 * 4pt base grid. All spacing values are multiples of 4.
 * Usage: import { spacing } from '@/constants/spacing'
 */

export const spacing = {
  px: 1,    // 1px — hairline borders
  0.5: 2,   // 2pt
  1: 4,     // 4pt
  1.5: 6,   // 6pt
  2: 8,     // 8pt — compact gaps
  2.5: 10,  // 10pt
  3: 12,    // 12pt
  3.5: 14,  // 14pt
  4: 16,    // 16pt — standard padding
  5: 20,    // 20pt
  6: 24,    // 24pt — section padding
  7: 28,    // 28pt
  8: 32,    // 32pt
  9: 36,    // 36pt
  10: 40,   // 40pt — large section gap
  11: 44,   // 44pt — touch target min
  12: 48,   // 48pt
  14: 56,   // 56pt
  16: 64,   // 64pt — screen-level vertical spacing
  20: 80,   // 80pt
  24: 96,   // 96pt
} as const;

/** Standard horizontal screen padding */
export const SCREEN_PADDING_H = spacing[4]; // 16

/** Vertical gap between sections */
export const SECTION_GAP = spacing[6]; // 24

/** Card inner padding */
export const CARD_PADDING = spacing[4]; // 16

/** Touch target minimum size */
export const TOUCH_TARGET = spacing[11]; // 44
