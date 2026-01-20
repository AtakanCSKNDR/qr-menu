/**
 * Theme Configuration
 * Central theme configuration for the application
 * 
 * This module exports the complete theme object including:
 * - Typography (font families and weights)
 * - Colors (brand, semantic, and base colors)
 * 
 * @example
 * ```ts
 * import { theme } from '~/core/config/theme'
 * 
 * const primaryColor = theme.colors.brand[500]
 * const fontFamily = theme.fontFamily.sans.join(', ')
 * ```
 */

import type { Theme } from './types'
import { fontFamily, fontWeights } from './typography'
import { themeColors } from './colors'

/**
 * Complete theme configuration
 * Combines typography and color configurations
 */
export const theme: Theme = {
  fontFamily,
  fontWeights,
  colors: themeColors,
}

// Re-export types for convenience
export type { Theme, ThemeColors, FontFamily, FontWeights } from './types'

// Re-export individual modules for granular imports
export { fontFamily, fontWeights } from './typography'
export {
  themeColors,
  brandColors,
  slateColors,
  grayColors,
  greenColors,
  orangeColors,
  redColors,
  blueColors,
  purpleColors,
  indigoColors,
  baseColors,
} from './colors'

