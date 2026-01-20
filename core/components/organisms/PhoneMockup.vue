<template>
  <div class="organisms-phone-mockup">
    <div class="organisms-phone-mockup__notch"></div>
    <div class="organisms-phone-mockup__side-left organisms-phone-mockup__side-left--top"></div>
    <div class="organisms-phone-mockup__side-left organisms-phone-mockup__side-left--middle"></div>
    <div class="organisms-phone-mockup__side-left organisms-phone-mockup__side-left--bottom"></div>
    <div class="organisms-phone-mockup__side-right"></div>
    <div class="organisms-phone-mockup__screen">
      <!-- Mock App Header -->
      <div class="organisms-phone-mockup__header">
        <MenuIcon class="organisms-phone-mockup__header-icon" />
        <span class="organisms-phone-mockup__header-title">Lezzet Durağı</span>
        <ShoppingCartIcon class="organisms-phone-mockup__header-icon" />
      </div>

      <!-- Mock Content -->
      <div class="organisms-phone-mockup__content">
        <!-- Promo Banner -->
        <div class="organisms-phone-mockup__promo">
          <div class="organisms-phone-mockup__promo-content">
            <p class="organisms-phone-mockup__promo-label">Özel Teklif</p>
            <h3 class="organisms-phone-mockup__promo-title">Burger Menü</h3>
            <p class="organisms-phone-mockup__promo-price">₺240</p>
          </div>
          <img
            src="https://picsum.photos/100/100?random=1"
            alt="Burger"
            class="organisms-phone-mockup__promo-image"
          />
        </div>

        <!-- Categories -->
        <div class="organisms-phone-mockup__categories">
          <span class="organisms-phone-mockup__category organisms-phone-mockup__category--active"
            >Popüler</span
          >
          <span class="organisms-phone-mockup__category">Burgerler</span>
          <span class="organisms-phone-mockup__category">İçecekler</span>
          <span class="organisms-phone-mockup__category">Tatlılar</span>
        </div>

        <!-- List -->
        <div class="organisms-phone-mockup__list">
          <div
            v-for="i in 4"
            :key="i"
            class="organisms-phone-mockup__list-item"
          >
            <img
              :src="`https://picsum.photos/100/100?random=${i + 1}`"
              class="organisms-phone-mockup__list-image"
              alt="Food"
            />
            <div class="organisms-phone-mockup__list-content">
              <h4 class="organisms-phone-mockup__list-title">Gurme Tavuk {{ i + 1 }}</h4>
              <p class="organisms-phone-mockup__list-description">
                Özel soslu tavuk, karamelize soğan, cheddar peyniri ve patates.
              </p>
              <div class="organisms-phone-mockup__list-footer">
                <span class="organisms-phone-mockup__list-price">₺180</span>
                <button class="organisms-phone-mockup__list-button">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// PhoneMockup organism component
</script>

<style scoped lang="scss">
@import './PhoneMockup.scss';
</style>

