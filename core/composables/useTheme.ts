/**
 * useTheme Composable
 * Provides type-safe access to theme configuration in Vue components
 * 
 * @example
 * ```vue
 * <script setup lang="ts">
 * const { theme, colors, fontFamily, fontWeights } = useTheme()
 * 
 * const primaryColor = colors.brand[500]
 * </script>
 * ```
 */

import { theme } from '~/core/config/theme'
import type { Theme, ThemeColors, FontFamily, FontWeights } from '~/core/config/theme'

export const useTheme = () => {
  /**
   * Complete theme object
   */
  const getTheme = (): Theme => theme

  /**
   * Theme colors
   */
  const getColors = (): ThemeColors => theme.colors

  /**
   * Font family configuration
   */
  const getFontFamily = (): FontFamily => theme.fontFamily

  /**
   * Font weights configuration
   */
  const getFontWeights = (): FontWeights => theme.fontWeights

  /**
   * Get color value by path
   * @param path - Color path (e.g., 'brand.500', 'slate.700')
   * @returns Color value or undefined if not found
   * 
   * @example
   * ```ts
   * const color = getColor('brand.500') // '#3b82f6'
   * const slate = getColor('slate.700') // '#334155'
   * ```
   */
  const getColor = (path: string): string | undefined => {
    const [palette, shade] = path.split('.')
    const colorPalette = theme.colors[palette as keyof ThemeColors]
    
    if (!colorPalette || typeof colorPalette !== 'object') {
      return undefined
    }

    if (shade) {
      return (colorPalette as Record<string, string>)[shade]
    }

    return undefined
  }

  /**
   * Get font family as CSS string
   * @param variant - Font variant ('sans' by default)
   * @returns CSS font-family string
   * 
   * @example
   * ```ts
   * const fontStack = getFontFamilyString('sans') // 'Inter, sans-serif'
   * ```
   */
  const getFontFamilyString = (variant: keyof FontFamily = 'sans'): string => {
    return theme.fontFamily[variant].join(', ')
  }

  return {
    theme: getTheme(),
    colors: getColors(),
    fontFamily: getFontFamily(),
    fontWeights: getFontWeights(),
    getColor,
    getFontFamilyString,
  }
}

