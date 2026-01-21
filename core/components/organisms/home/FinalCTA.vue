<template>
  <section class="organisms-final-cta">
    <div class="organisms-final-cta__background">
      <div class="organisms-final-cta__blob organisms-final-cta__blob--right"></div>
      <div class="organisms-final-cta__blob organisms-final-cta__blob--left"></div>
    </div>

    <div class="container">
      <h2 class="organisms-final-cta__title">
        Menünüzü dijitale taşımaya hazır mısınız?
      </h2>
      <p class="organisms-final-cta__description">
        15 gün ücretsiz deneyin. Memnun kalmazsanız hiçbir ücret ödemeyin.
      </p>
      <div class="organisms-final-cta__actions">
        <NuxtLink to="/register" class="organisms-final-cta__primary-button">
          Hemen QR Menünü Oluştur
        </NuxtLink>
        <NuxtLink to="/sample" class="organisms-final-cta__secondary-button">
          Örnekleri İncele
        </NuxtLink>
      </div>
      <p class="organisms-final-cta__note">Kredi kartı gerekmez • İptal edilebilir</p>
    </div>
  </section>
</template>

<script setup lang="ts">
// Final CTA organism component
</script>

<style scoped lang="scss">
@import './FinalCTA.scss';
</style>

