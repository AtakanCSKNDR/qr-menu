import type { SeoOptions } from '~/core/types/seo'

export const useSeo = (options: SeoOptions) => {
  const config = useRuntimeConfig()
  const { locale } = useI18n()
  const route = useRoute()

  const {
    title,
    description,
    image,
    type = 'website',
    noindex = false,
    nofollow = false,
  } = options

  const appName = config.public.appName
  const appUrl = config.public.appUrl
  const currentLocale = locale.value || 'tr'
  const canonicalUrl = `${appUrl}${route.path}`
  const fullTitle = title ? `${title} | ${appName}` : appName

  // Set meta tags
  useHead({
    title: fullTitle,
    htmlAttrs: {
      lang: currentLocale,
    },
    meta: [
      {
        name: 'description',
        content: description || '',
      },
      {
        name: 'robots',
        content: `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`,
      },
      // Open Graph
      {
        property: 'og:title',
        content: fullTitle,
      },
      {
        property: 'og:description',
        content: description || '',
      },
      {
        property: 'og:type',
        content: type,
      },
      {
        property: 'og:url',
        content: canonicalUrl,
      },
      {
        property: 'og:image',
        content: image || `${appUrl}/og-image.jpg`,
      },
      {
        property: 'og:locale',
        content: currentLocale === 'tr' ? 'tr_TR' : 'en_US',
      },
      {
        property: 'og:site_name',
        content: appName,
      },
      // Twitter Card
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: fullTitle,
      },
      {
        name: 'twitter:description',
        content: description || '',
      },
      {
        name: 'twitter:image',
        content: image || `${appUrl}/og-image.jpg`,
      },
    ],
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
    ],
  })

  // Add language alternates (hreflang)
  const alternateLocales = ['tr', 'en'].filter((loc) => loc !== currentLocale)
  const alternateLinks = alternateLocales.map((loc) => ({
    rel: 'alternate',
    hreflang: loc,
    href: `${appUrl}/${loc === 'tr' ? '' : loc}${route.path.replace(/^\/[a-z]{2}\//, '/')}`,
  }))

  useHead({
    link: alternateLinks,
  })

  // Return structured data helper
  return {
    setStructuredData: (data: Record<string, unknown>) => {
      useHead({
        script: [
          {
            type: 'application/ld+json',
            children: JSON.stringify(data),
          },
        ],
      })
    },
  }
}

