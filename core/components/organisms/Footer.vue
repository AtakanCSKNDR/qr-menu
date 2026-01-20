<template>
  <footer class="organisms-footer">
    <div class="container">
      <div class="organisms-footer__grid">
        <div class="organisms-footer__brand">
          <NuxtLink to="/" class="organisms-footer__logo">
            <div class="organisms-footer__logo-icon">
              <QrCodeIcon />
            </div>
            <span class="organisms-footer__logo-text">QRMenu</span>
          </NuxtLink>
          <p class="organisms-footer__description">
            Restoran, kafe ve oteller için yeni nesil dijital menü çözümleri. Hızlı, güvenli ve
            çevre dostu.
          </p>
          <div class="organisms-footer__social">
            <a href="#" class="organisms-footer__social-link" aria-label="Website">
              <GlobeIcon />
            </a>
            <a href="#" class="organisms-footer__social-link" aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div class="organisms-footer__column">
          <h4 class="organisms-footer__heading">Ürün</h4>
          <ul class="organisms-footer__links">
            <li>
              <NuxtLink to="/features" class="organisms-footer__link">Özellikler</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/pricing" class="organisms-footer__link">Fiyatlandırma</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/how-it-works" class="organisms-footer__link">Nasıl Çalışır?</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/sample" class="organisms-footer__link">Örnek Menü</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="organisms-footer__column">
          <h4 class="organisms-footer__heading">Kaynaklar</h4>
          <ul class="organisms-footer__links">
            <li>
              <NuxtLink to="/faq" class="organisms-footer__link">Yardım Merkezi</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/faq" class="organisms-footer__link">SSS</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="organisms-footer__link">İletişim</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="organisms-footer__column">
          <h4 class="organisms-footer__heading">Yasal</h4>
          <ul class="organisms-footer__links">
            <li>
              <NuxtLink to="/privacy" class="organisms-footer__link">Gizlilik Politikası</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/terms" class="organisms-footer__link">Kullanım Şartları</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/privacy" class="organisms-footer__link">KVKK Aydınlatma</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="organisms-footer__bottom">
        <p class="organisms-footer__copyright">
          © 2024 QRMenu Teknoloji A.Ş. Tüm hakları saklıdır.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer organism component
</script>

<style scoped lang="scss">
@import './Footer.scss';
</style>
