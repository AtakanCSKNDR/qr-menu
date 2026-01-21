<template>
  <section class="organisms-steps-section">
    <div class="container">
      <SectionHeader :title="headerTitle" :subtitle="headerSubtitle" />

      <div class="organisms-steps-section__steps">
        <div
          v-for="(step, idx) in steps"
          :key="idx"
          class="organisms-steps-section__step"
          :class="{ 'organisms-steps-section__step--reverse': idx % 2 !== 0 }"
        >
          <div class="row align-items-center">
            <div class="col-md-6" :class="{ 'order-md-2': idx % 2 !== 0 }">
              <span class="organisms-steps-section__step-number">{{ step.step }}</span>
              <h3 class="organisms-steps-section__step-title">{{ step.title }}</h3>
              <p class="organisms-steps-section__step-desc">{{ step.desc }}</p>
              <div class="organisms-steps-section__step-feature">
                <CheckCircleIcon />
                Basit Arayüz
              </div>
            </div>
            <div class="col-md-6" :class="{ 'order-md-1': idx % 2 !== 0 }">
              <div class="organisms-steps-section__step-image-wrapper">
                <div class="organisms-steps-section__step-image-bg"></div>
                <img :src="step.image" :alt="step.title" class="organisms-steps-section__step-image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'
import CheckCircleIcon from '~/core/components/atoms/CheckCircleIcon.vue'

interface Step {
  step: string
  title: string
  desc: string
  image: string
}

interface Props {
  headerTitle: string
  headerSubtitle: string
  steps: Step[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './StepsSection.scss';
</style>

