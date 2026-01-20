<template>
  <div class="layout-default">
    <Navbar />
    <main class="layout-default__main">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/core/components/organisms/Navbar.vue'
import Footer from '~/core/components/organisms/Footer.vue'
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

