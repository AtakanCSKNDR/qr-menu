<template>
  <section class="organisms-contact-methods-section">
    <div class="container">
      <div class="row">
        <div
          v-for="(item, idx) in methods"
          :key="idx"
          class="col-md-4"
        >
          <div class="organisms-contact-methods-section__method">
            <div
              class="organisms-contact-methods-section__method-icon"
              :class="`organisms-contact-methods-section__method-icon--${item.color}`"
            >
              <component :is="item.icon" />
            </div>
            <h3 class="organisms-contact-methods-section__method-title">{{ item.title }}</h3>
            <p class="organisms-contact-methods-section__method-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface ContactMethod {
  icon: Component
  title: string
  desc: string
  color: 'blue' | 'green' | 'purple'
}

interface Props {
  methods: ContactMethod[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './ContactMethodsSection.scss';
</style>

