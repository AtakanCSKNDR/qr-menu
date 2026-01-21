<template>
  <section class="organisms-problem-section">
    <div class="container">
      <SectionHeader :title="headerTitle" :subtitle="headerSubtitle" />
      <div class="row">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="col-md-4 organisms-problem-section__col"
        >
          <div class="organisms-problem-section__card">
            <div
              class="organisms-problem-section__icon"
              :class="`organisms-problem-section__icon--${item.color}`"
            >
              <component :is="item.icon" />
            </div>
            <h3 class="organisms-problem-section__title">{{ item.title }}</h3>
            <p class="organisms-problem-section__desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'

interface ProblemItem {
  icon: Component
  title: string
  desc: string
  color: 'orange' | 'red' | 'blue'
}

interface Props {
  headerTitle: string
  headerSubtitle: string
  items: ProblemItem[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './ProblemSection.scss';
</style>

