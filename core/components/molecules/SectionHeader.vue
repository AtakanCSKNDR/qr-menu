<template>
  <div class="molecules-section-header">
    <h2 class="molecules-section-header__title">{{ title }}</h2>
    <p class="molecules-section-header__subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  subtitle: string
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import './SectionHeader.scss';
</style>

