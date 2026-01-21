<template>
  <section class="organisms-features-list-section">
    <div class="container">
      <SectionHeader :title="headerTitle" :subtitle="headerSubtitle" />

      <div class="row">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="col-md-6 col-lg-4"
        >
          <div class="organisms-features-list-section__item">
            <div class="organisms-features-list-section__icon">
              <component :is="item.icon" />
            </div>
            <div>
              <h3 class="organisms-features-list-section__title">{{ item.title }}</h3>
              <p class="organisms-features-list-section__desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-if="ctaLink" class="text-center mt-5">
        <NuxtLink :to="ctaLink.to" class="organisms-features-list-section__cta">
          {{ ctaLink.text }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'

interface FeatureItem {
  icon: Component
  title: string
  desc: string
}

interface CtaLink {
  text: string
  to: string
}

interface Props {
  headerTitle: string
  headerSubtitle: string
  items: FeatureItem[]
  ctaLink?: CtaLink
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './FeaturesListSection.scss';
</style>

