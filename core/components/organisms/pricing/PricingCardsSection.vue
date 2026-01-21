<template>
  <section class="organisms-pricing-cards-section">
    <div class="container">
      <div class="row justify-content-center">
        <div
          v-for="(plan, idx) in plans"
          :key="idx"
          class="col-md-4"
        >
          <div
            class="organisms-pricing-cards-section__card"
            :class="{ 'organisms-pricing-cards-section__card--popular': plan.popular }"
          >
            <div v-if="plan.popular" class="organisms-pricing-cards-section__badge">En Popüler</div>
            <h3 class="organisms-pricing-cards-section__card-title">{{ plan.name }}</h3>
            <p class="organisms-pricing-cards-section__card-desc">{{ plan.desc }}</p>
            <div class="organisms-pricing-cards-section__card-price">
              <span class="organisms-pricing-cards-section__card-amount">₺{{ isYearly ? plan.yearly : plan.monthly }}</span>
              <span class="organisms-pricing-cards-section__card-period">/ay</span>
            </div>
            <p v-if="isYearly" class="organisms-pricing-cards-section__card-savings">
              Yıllık ödemede ₺{{ (plan.monthly - plan.yearly) * 12 }} kazancınız var
            </p>
            <NuxtLink
              :to="plan.popular ? '/register' : '/register'"
              :class="[
                'organisms-pricing-cards-section__card-button',
                { 'organisms-pricing-cards-section__card-button--primary': plan.popular },
              ]"
            >
              Paketi Seç
            </NuxtLink>
            <ul class="organisms-pricing-cards-section__card-features">
              <li v-for="(feat, i) in plan.features" :key="i">
                <CheckCircleIcon />
                {{ feat }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CheckCircleIcon from '~/core/components/atoms/CheckCircleIcon.vue'

interface Plan {
  name: string
  monthly: number
  yearly: number
  desc: string
  popular: boolean
  features: string[]
}

interface Props {
  plans: Plan[]
  isYearly: boolean
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './PricingCardsSection.scss';
</style>

