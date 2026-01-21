<template>
  <section class="organisms-faq-cta-section">
    <div class="container">
      <div class="organisms-faq-cta-section__content">
        <h4 class="organisms-faq-cta-section__title">{{ title }}</h4>
        <p class="organisms-faq-cta-section__desc">{{ description }}</p>
        <NuxtLink :to="ctaLink.to" class="organisms-faq-cta-section__link">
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
@import './FaqCtaSection.scss';
</style>

