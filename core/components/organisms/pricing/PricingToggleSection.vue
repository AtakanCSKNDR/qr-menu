<template>
  <div class="organisms-pricing-toggle-section">
    <div class="container">
      <div class="organisms-pricing-toggle-section__wrapper">
        <div class="organisms-pricing-toggle-section__toggle">
          <button
            @click="$emit('update:isYearly', false)"
            :class="[
              'organisms-pricing-toggle-section__button',
              { 'organisms-pricing-toggle-section__button--active': !isYearly },
            ]"
          >
            Aylık Öde
          </button>
          <button
            @click="$emit('update:isYearly', true)"
            :class="[
              'organisms-pricing-toggle-section__button',
              { 'organisms-pricing-toggle-section__button--active': isYearly },
            ]"
          >
            Yıllık Öde
            <span class="organisms-pricing-toggle-section__badge">%20 İndirim</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  isYearly: boolean
}

defineProps<Props>()
defineEmits<{
  'update:isYearly': [value: boolean]
}>()
</script>

<style scoped lang="scss">
@import './PricingToggleSection.scss';
</style>

