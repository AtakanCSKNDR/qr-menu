<template>
  <nav class="organisms-navbar">
    <div class="container">
      <div class="organisms-navbar__content">
        <!-- Logo -->
        <NuxtLink to="/" class="organisms-navbar__logo">
          <div class="organisms-navbar__logo-icon">
            <QrCodeIcon />
          </div>
          <span class="organisms-navbar__logo-text">QRMenu</span>
        </NuxtLink>

        <!-- Desktop Links -->
        <div class="organisms-navbar__links">
          <NuxtLink
            to="/features"
            class="organisms-navbar__link"
            :class="{ 'organisms-navbar__link--active': isMounted && isActive('/features') }"
          >
            Özellikler
          </NuxtLink>
          <NuxtLink
            to="/how-it-works"
            class="organisms-navbar__link"
            :class="{ 'organisms-navbar__link--active': isMounted && isActive('/how-it-works') }"
          >
            Nasıl Çalışır?
          </NuxtLink>
          <NuxtLink
            to="/pricing"
            class="organisms-navbar__link"
            :class="{ 'organisms-navbar__link--active': isMounted && isActive('/pricing') }"
          >
            Fiyatlar
          </NuxtLink>
          <NuxtLink
            to="/sample"
            class="organisms-navbar__link"
            :class="{ 'organisms-navbar__link--active': isMounted && isActive('/sample') }"
          >
            Örnek Menü
          </NuxtLink>
          <NuxtLink
            to="/faq"
            class="organisms-navbar__link"
            :class="{ 'organisms-navbar__link--active': isMounted && isActive('/faq') }"
          >
            SSS
          </NuxtLink>
        </div>

        <!-- CTA Buttons -->
        <div class="organisms-navbar__actions">
          <NuxtLink to="/login" class="organisms-navbar__action-link">Giriş Yap</NuxtLink>
          <NuxtLink to="/register" class="organisms-navbar__cta-button">Ücretsiz Dene</NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <button
          v-if="isMounted"
          class="organisms-navbar__mobile-toggle"
          @click="toggleMobileMenu"
          aria-label="Toggle menu"
        >
          <MenuIcon v-if="!isMobileMenuOpen" />
          <XIcon v-else />
        </button>
      </div>

      <!-- Mobile Menu -->
      <Transition name="mobile-menu">
        <div v-if="isMobileMenuOpen && isMounted" class="organisms-navbar__mobile-menu">
          <NuxtLink to="/" class="organisms-navbar__mobile-link" @click="closeMobileMenu">
            Anasayfa
          </NuxtLink>
          <NuxtLink
            to="/features"
            class="organisms-navbar__mobile-link"
            @click="closeMobileMenu"
          >
            Özellikler
          </NuxtLink>
          <NuxtLink
            to="/how-it-works"
            class="organisms-navbar__mobile-link"
            @click="closeMobileMenu"
          >
            Nasıl Çalışır?
          </NuxtLink>
          <NuxtLink
            to="/pricing"
            class="organisms-navbar__mobile-link"
            @click="closeMobileMenu"
          >
            Fiyatlar
          </NuxtLink>
          <NuxtLink
            to="/sample"
            class="organisms-navbar__mobile-link"
            @click="closeMobileMenu"
          >
            Örnek Menü
          </NuxtLink>
          <NuxtLink to="/faq" class="organisms-navbar__mobile-link" @click="closeMobileMenu">
            SSS
          </NuxtLink>

          <div class="organisms-navbar__mobile-actions">
            <NuxtLink
              to="/login"
              class="organisms-navbar__mobile-action-button"
              @click="closeMobileMenu"
            >
              Giriş Yap
            </NuxtLink>
            <NuxtLink
              to="/register"
              class="organisms-navbar__mobile-cta-button"
              @click="closeMobileMenu"
            >
              Hemen Başla
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

const toggleMobileMenu = () => {
  if (!isMounted.value) return
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Check if route is active (SSR-safe)
const isActive = (path: string) => {
  if (!isMounted.value) return false
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<style scoped lang="scss">
@import './Navbar.scss';
</style>

