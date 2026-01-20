<template>
  <div class="layout-empty">
    <slot />
  </div>
</template>

<script setup lang="ts">
// Empty layout without header and footer
// Use for minimal pages like login, error pages
</script>

<style scoped lang="scss">
.layout-empty {
  min-height: 100vh;
}
</style>

