<template>
  <section class="organisms-contact-header-section">
    <div class="container">
      <div class="organisms-contact-header-section__content">
        <h2 class="organisms-contact-header-section__title">{{ title }}</h2>
        <p class="organisms-contact-header-section__subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  title: string
  subtitle: string
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './ContactHeaderSection.scss';
</style>

