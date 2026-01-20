<template>
  <div class="layout-auth">
    <Navbar />
    <main class="layout-auth__main">
      <div class="layout-auth__container">
        <slot />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/core/components/organisms/Navbar.vue'
import Footer from '~/core/components/organisms/Footer.vue'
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
    padding: 1.5rem; // $spacing-6 equivalent
  }

  &__container {
    width: 100%;
    max-width: 400px;
  }
}
</style>

