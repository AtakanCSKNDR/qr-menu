<template>
  <div class="layout-default">
    <OrganismsHeader />
    <main class="layout-default__main">
      <slot />
    </main>
    <OrganismsFooter />
  </div>
</template>

<script setup lang="ts">
// Default layout with header and footer
// Uses organisms for header and footer components
</script>

<style scoped lang="scss">
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__main {
    flex: 1;
  }
}
</style>

