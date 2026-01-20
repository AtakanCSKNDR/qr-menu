/**
 * Theme Typography Configuration
 * Font families and font weights configuration
 */

import type { FontFamily, FontWeights } from './types'

/**
 * Font family configuration
 * Defines the primary font stack for the application
 */
export const fontFamily: FontFamily = {
  sans: ['Inter', 'sans-serif'],
}

/**
 * Font weights configuration
 * Available font weight values for typography
 */
export const fontWeights: FontWeights = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
}

