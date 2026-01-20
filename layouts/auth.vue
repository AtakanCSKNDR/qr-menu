<template>
  <div class="layout-auth">
    <OrganismsHeader />
    <main class="layout-auth__main">
      <div class="layout-auth__container">
        <slot />
      </div>
    </main>
    <OrganismsFooter />
  </div>
</template>

<script setup lang="ts">
// Auth layout for authentication pages
// Provides centered container for auth forms
</script>

<style scoped lang="scss">
.layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__main {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-6;
  }

  &__container {
    width: 100%;
    max-width: 400px;
  }
}
</style>

