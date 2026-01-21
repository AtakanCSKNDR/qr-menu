<template>
  <div class="organisms-sample-hero-section">
    <h2 class="organisms-sample-hero-section__title">{{ title }}</h2>
    <p class="organisms-sample-hero-section__desc">{{ description }}</p>

    <div class="organisms-sample-hero-section__features">
      <div
        v-for="(feature, idx) in features"
        :key="idx"
        class="organisms-sample-hero-section__feature"
      >
        <div
          class="organisms-sample-hero-section__feature-icon"
          :class="`organisms-sample-hero-section__feature-icon--${feature.color}`"
        >
          <component :is="feature.icon" />
        </div>
        <div>
          <h4 class="organisms-sample-hero-section__feature-title">{{ feature.title }}</h4>
          <p class="organisms-sample-hero-section__feature-desc">{{ feature.desc }}</p>
        </div>
      </div>
    </div>

    <NuxtLink :to="ctaLink.to" class="organisms-sample-hero-section__cta">
      {{ ctaLink.text }}
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface Feature {
  icon: Component
  title: string
  desc: string
  color: 'orange' | 'blue' | 'green'
}

interface CtaLink {
  text: string
  to: string
}

interface Props {
  title: string
  description: string
  features: Feature[]
  ctaLink: CtaLink
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './SampleHeroSection.scss';
</style>

