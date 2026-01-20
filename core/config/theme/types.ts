/**
 * Theme Type Definitions
 * Type-safe theme configuration types
 */

export interface FontFamily {
  sans: string[]
}

export interface FontWeights {
  light: number
  normal: number
  medium: number
  semibold: number
  bold: number
  extrabold: number
  black: number
}

export interface ColorScale {
  50?: string
  100?: string
  200?: string
  300?: string
  400?: string
  500?: string
  600?: string
  700?: string
  800?: string
  900?: string
}

export interface BrandColors extends ColorScale {
  50: string
  100: string
  500: string
  600: string
  700: string
  900: string
}

export interface SlateColors extends ColorScale {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
}

export interface GrayColors extends ColorScale {
  50: string
  100: string
  600: string
  800: string
  900: string
}

export interface GreenColors extends ColorScale {
  100: string
  500: string
  600: string
  700: string
}

export interface OrangeColors extends ColorScale {
  100: string
  600: string
}

export interface RedColors extends ColorScale {
  600: string
}

export interface BlueColors extends ColorScale {
  100: string
  600: string
}

export interface PurpleColors extends ColorScale {
  100: string
  600: string
}

export interface IndigoColors extends ColorScale {
  200: string
}

export interface BaseColors {
  white: string
  black: string
  transparent: string
}

export interface ThemeColors {
  brand: BrandColors
  slate: SlateColors
  gray: GrayColors
  green: GreenColors
  orange: OrangeColors
  red: RedColors
  blue: BlueColors
  purple: PurpleColors
  indigo: IndigoColors
  base: BaseColors
}

export interface Theme {
  fontFamily: FontFamily
  fontWeights: FontWeights
  colors: ThemeColors
}

