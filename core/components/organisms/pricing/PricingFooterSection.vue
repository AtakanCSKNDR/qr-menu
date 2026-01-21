<template>
  <section class="organisms-pricing-footer-section">
    <div class="container">
      <div class="organisms-pricing-footer-section__content">
        <p class="organisms-pricing-footer-section__text">{{ text }}</p>
        <div class="organisms-pricing-footer-section__icons">
          <CreditCardIcon />
          <ShieldCheckIcon />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CreditCardIcon from '~/core/components/atoms/CreditCardIcon.vue'
import ShieldCheckIcon from '~/core/components/atoms/ShieldCheckIcon.vue'

interface Props {
  text: string
}

withDefaults(defineProps<Props>(), {
  text: 'Fiyatlara KDV dahil değildir. Ödemeler güvenli altyapı ile işlenir.',
})
</script>

<style scoped lang="scss">
@import './PricingFooterSection.scss';
</style>

