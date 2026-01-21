<template>
  <section class="organisms-cta-banner-section">
    <div class="container">
      <div class="organisms-cta-banner-section__content">
        <h3 class="organisms-cta-banner-section__title">{{ title }}</h3>
        <p class="organisms-cta-banner-section__desc">{{ description }}</p>
        <NuxtLink :to="ctaLink.to" class="organisms-cta-banner-section__button">
          {{ ctaLink.text }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface CtaLink {
  text: string
  to: string
}

interface Props {
  title: string
  description: string
  ctaLink: CtaLink
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './CtaBannerSection.scss';
</style>

