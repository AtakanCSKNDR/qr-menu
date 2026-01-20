/**
 * Theme Colors Configuration
 * Comprehensive color palette for the application
 */

import type {
  BrandColors,
  SlateColors,
  GrayColors,
  GreenColors,
  OrangeColors,
  RedColors,
  BlueColors,
  PurpleColors,
  IndigoColors,
  BaseColors,
  ThemeColors,
} from './types'

/**
 * Brand color palette
 * Primary brand colors used throughout the application
 */
export const brandColors: BrandColors = {
  50: '#eff6ff',
  100: '#dbeafe',
  500: '#3b82f6',
  600: '#2563eb',
  700: '#1d4ed8',
  900: '#1e3a8a',
}

/**
 * Slate color palette
 * Neutral colors for text, backgrounds, and borders
 */
export const slateColors: SlateColors = {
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
}

/**
 * Gray color palette
 * Alternative neutral colors for specific components
 */
export const grayColors: GrayColors = {
  50: '#f9fafb',
  100: '#f3f4f6',
  600: '#4b5563',
  800: '#1f2937',
  900: '#111827',
}

/**
 * Green color palette
 * Success states, positive indicators
 */
export const greenColors: GreenColors = {
  100: '#dcfce7',
  500: '#22c55e',
  600: '#16a34a',
  700: '#15803d',
}

/**
 * Orange color palette
 * Warning states, attention indicators
 */
export const orangeColors: OrangeColors = {
  100: '#ffedd5',
  600: '#ea580c',
}

/**
 * Red color palette
 * Error states, destructive actions
 */
export const redColors: RedColors = {
  600: '#dc2626',
}

/**
 * Blue color palette
 * Information states, links
 */
export const blueColors: BlueColors = {
  100: '#dbeafe',
  600: '#2563eb',
}

/**
 * Purple color palette
 * Special states, highlights
 */
export const purpleColors: PurpleColors = {
  100: '#f3e8ff',
  600: '#9333ea',
}

/**
 * Indigo color palette
 * Accent colors for backgrounds
 */
export const indigoColors: IndigoColors = {
  200: '#c7d2fe',
}

/**
 * Base colors
 * Fundamental colors (white, black, transparent)
 */
export const baseColors: BaseColors = {
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
}

/**
 * Complete theme colors configuration
 */
export const themeColors: ThemeColors = {
  brand: brandColors,
  slate: slateColors,
  gray: grayColors,
  green: greenColors,
  orange: orangeColors,
  red: redColors,
  blue: blueColors,
  purple: purpleColors,
  indigo: indigoColors,
  base: baseColors,
}

