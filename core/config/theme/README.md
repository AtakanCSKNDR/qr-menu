# Theme Configuration

Centralized theme configuration for the application. This module provides type-safe access to design tokens including colors, typography, and other design system values.

## Structure

```
core/config/theme/
├── types.ts          # TypeScript type definitions
├── colors.ts         # Color palette configuration
├── typography.ts     # Typography configuration
├── index.ts          # Main theme export
└── README.md         # This file
```

## Usage

### Import Complete Theme

```typescript
import { theme } from '~/core/config/theme'

// Access colors
const primaryColor = theme.colors.brand[500]
const textColor = theme.colors.slate[700]

// Access typography
const fontStack = theme.fontFamily.sans.join(', ')
const fontWeight = theme.fontWeights.bold
```

### Import Specific Modules

```typescript
// Import only colors
import { themeColors, brandColors } from '~/core/config/theme'

// Import only typography
import { fontFamily, fontWeights } from '~/core/config/theme'
```

### Type Safety

```typescript
import type { Theme, ThemeColors } from '~/core/config/theme'

function useThemeColor(colors: ThemeColors) {
  // Type-safe color access
  return colors.brand[500]
}
```

## Color Palettes

### Brand Colors
Primary brand colors used throughout the application.

### Slate Colors
Neutral colors for text, backgrounds, and borders.

### Semantic Colors
- **Green**: Success states, positive indicators
- **Orange**: Warning states, attention indicators
- **Red**: Error states, destructive actions
- **Blue**: Information states, links
- **Purple**: Special states, highlights

### Base Colors
Fundamental colors: white, black, transparent.

## Typography

### Font Family
- **Sans**: Inter font stack with fallback to system sans-serif

### Font Weights
Available weights: 300 (light) through 900 (black)

## Integration with SCSS

This TypeScript theme configuration can be used alongside the SCSS design tokens in `core/assets/styles/tokens/`. Consider creating a script to sync values between TypeScript and SCSS if needed.

