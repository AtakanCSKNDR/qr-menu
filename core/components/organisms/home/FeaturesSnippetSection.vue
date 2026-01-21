<template>
  <section class="organisms-features-snippet-section">
    <div class="container">
      <SectionHeader :title="headerTitle" :subtitle="headerSubtitle" />
      <div class="row">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="col-md-6 col-lg-4"
        >
          <div class="organisms-features-snippet-section__card">
            <div class="organisms-features-snippet-section__icon">
              <component :is="item.icon" />
            </div>
            <h4 class="organisms-features-snippet-section__title">
              {{ item.title }}
            </h4>
            <p class="organisms-features-snippet-section__desc">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
      <div v-if="ctaLink" class="text-center mt-5">
        <NuxtLink :to="ctaLink.to" class="organisms-features-snippet-section__link">
          {{ ctaLink.text }}
          <ArrowRightIcon />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'
import ArrowRightIcon from '~/core/components/atoms/ArrowRightIcon.vue'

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
@import './FeaturesSnippetSection.scss';
</style>

