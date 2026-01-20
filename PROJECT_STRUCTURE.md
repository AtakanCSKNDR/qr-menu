# Project Structure Overview

## Complete Folder Structure

```
qr-menu/
├── .nuxt/                    # Nuxt build output (generated)
├── .output/                  # Production build output (generated)
├── core/                     # Core Layer - All core application logic
│   ├── assets/
│   │   └── styles/
│   │       ├── base/
│   │       │   ├── _reset.scss          # CSS reset
│   │       │   └── _typography.scss     # Base typography styles
│   │       ├── tokens/
│   │       │   ├── _colors.scss         # Color design tokens
│   │       │   ├── _spacing.scss        # Spacing design tokens
│   │       │   ├── _typography.scss     # Typography design tokens
│   │       │   ├── _breakpoints.scss    # Responsive breakpoints
│   │       │   └── _index.scss          # Tokens index
│   │       ├── themes/
│   │       │   ├── _light.scss          # Light theme variables
│   │       │   └── _dark.scss           # Dark theme variables
│   │       └── main.scss                # Main stylesheet entry
│   ├── components/
│   │   ├── atoms/                # Smallest components (buttons, inputs, icons)
│   │   ├── molecules/            # Simple component groups (forms, cards)
│   │   ├── organisms/            # Complex components (Header, Footer)
│   │   │   ├── Header.vue
│   │   │   └── Footer.vue
│   │   └── templates/            # Page layout templates
│   ├── composables/
│   │   └── useSeo.ts             # SEO helper composable
│   ├── locales/
│   │   ├── tr.json               # Turkish translations
│   │   └── en.json               # English translations
│   ├── middleware/
│   │   ├── auth.ts               # Auth protection middleware
│   │   └── guest.ts              # Guest-only middleware
│   ├── services/
│   │   └── http.ts               # Axios HTTP service
│   ├── stores/
│   │   ├── auth.store.ts         # Authentication store
│   │   ├── ui.store.ts           # UI state store
│   │   └── app.store.ts          # App state store
│   └── types/
│       └── seo.ts                # SEO type definitions
├── layouts/
│   ├── default.vue           # Default layout with header/footer
│   ├── empty.vue             # Minimal layout
│   └── auth.vue              # Authentication layout
├── middleware/               # Middleware re-exports (for Nuxt auto-import)
│   ├── auth.ts               # Re-exports from core/middleware/auth
│   └── guest.ts              # Re-exports from core/middleware/guest
├── pages/
│   └── index.vue             # Home page
├── public/
│   └── favicon.ico           # Favicon
├── .env.dev                  # Development environment (not in git)
├── .env.prod                 # Production environment (not in git)
├── .eslintrc.cjs             # ESLint configuration
├── .gitignore                # Git ignore rules
├── .nuxtignore               # Nuxt ignore rules
├── .prettierrc               # Prettier configuration
├── app.vue                   # Root app component
├── i18n.config.ts            # i18n configuration
├── nuxt.config.ts            # Nuxt configuration
├── package.json              # Dependencies and scripts
├── README.md                 # Project documentation
├── ENV_SETUP.md              # Environment setup guide
├── tsconfig.json             # TypeScript configuration
└── PROJECT_STRUCTURE.md      # This file
```

## Key Configuration Files

### `nuxt.config.ts`
- SSR enabled by default
- TypeScript strict mode
- Pinia and i18n modules configured
- Runtime config for API and app settings
- SEO-optimized app head configuration
- Core layer paths configured (components, locales, assets)

### `package.json`
- Vue 3, Nuxt 3, TypeScript
- Pinia for state management
- Axios for HTTP requests
- @nuxtjs/i18n for internationalization
- ESLint and Prettier for code quality
- SCSS for styling
- cross-env and dotenv-cli for environment management

### Environment Files
- `.env.dev` - Development environment configuration
- `.env.prod` - Production environment configuration
- See `ENV_SETUP.md` for details

## Architecture Principles

1. **Core Layer**: All core application logic (components, stores, services, composables, middleware, locales, assets, types) is organized under `/core`
2. **Atomic Design**: Components organized by complexity (atoms → molecules → organisms → templates)
3. **Separation of Concerns**: Business logic in composables/stores, presentation in components
4. **SSR-First**: All code is SSR-compatible
5. **Type Safety**: TypeScript with strict mode
6. **SEO Optimized**: Meta tags, Open Graph, structured data support
7. **Mobile-First**: Responsive design with SCSS breakpoints
8. **Internationalization**: i18n with Turkish (default) and English
9. **Environment Separation**: Dev and Prod environments with separate config files

## Scripts

- `npm run dev` - Development server with `.env.dev`
- `npm run prod` - Production server (local) with `.env.prod`
- `npm run build:dev` - Build for development
- `npm run build:prod` - Build for production

## Next Steps

1. Run `npm install` to install dependencies
2. Create `.env.dev` and `.env.prod` files (see `ENV_SETUP.md`)
3. Start development: `npm run dev`
4. Build components following Atomic Design principles
5. Use `useSeo()` composable in pages for SEO
6. Use `httpService` for API calls
7. Use Pinia stores for state management
