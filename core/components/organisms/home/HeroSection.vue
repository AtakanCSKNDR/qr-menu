<template>
  <section class="organisms-hero-section">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <div class="organisms-hero-section__content">
            <div class="organisms-hero-section__badge">
              <span class="organisms-hero-section__badge-dot">
                <span class="organisms-hero-section__badge-ping"></span>
                <span class="organisms-hero-section__badge-dot-inner"></span>
              </span>
              {{ badgeText }}
            </div>
            <h1 class="organisms-hero-section__title">
              <span v-html="title"></span>
            </h1>
            <p class="organisms-hero-section__description">
              {{ description }}
            </p>
            <div class="organisms-hero-section__actions">
              <NuxtLink :to="primaryCta.to" class="organisms-hero-section__cta-primary">
                {{ primaryCta.text }}
                <ArrowRightIcon class="organisms-hero-section__cta-icon" />
              </NuxtLink>
              <NuxtLink :to="secondaryCta.to" class="organisms-hero-section__cta-secondary">
                {{ secondaryCta.text }}
              </NuxtLink>
            </div>
            <div class="organisms-hero-section__features">
              <div
                v-for="(feature, idx) in features"
                :key="idx"
                class="organisms-hero-section__feature-item"
              >
                <CheckCircleIcon class="organisms-hero-section__feature-icon" />
                {{ feature }}
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="organisms-hero-section__visual">
            <div class="organisms-hero-section__blob"></div>
            <div class="organisms-hero-section__phone">
              <PhoneMockup />
              <div class="organisms-hero-section__qr-badge">
                <QrCodeIcon class="organisms-hero-section__qr-icon" />
                <div class="organisms-hero-section__qr-arrow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import PhoneMockup from '~/core/components/organisms/PhoneMockup.vue'
import CheckCircleIcon from '~/core/components/atoms/CheckCircleIcon.vue'
import ArrowRightIcon from '~/core/components/atoms/ArrowRightIcon.vue'
import QrCodeIcon from '~/core/components/atoms/QrCodeIcon.vue'

interface Props {
  badgeText?: string
  title: string
  description: string
  primaryCta: {
    text: string
    to: string
  }
  secondaryCta: {
    text: string
    to: string
  }
  features: string[]
}

withDefaults(defineProps<Props>(), {
  badgeText: 'V 2.0 Yayında',
})
</script>

<style scoped lang="scss">
@import './HeroSection.scss';
</style>

