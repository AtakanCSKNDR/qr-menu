<template>
  <div class="page-sample">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <SampleHeroSection
            title="Müşterileriniz QR Kodu Okuttuğunda Ne Görür?"
            description="Karmaşık PDF dosyaları veya yavaş yüklenen sayfalar yok. QRMenu, mobil cihazlar için özel olarak tasarlanmış, uygulama hissi veren hızlı bir web arayüzüdür."
            :features="features"
            :cta-link="ctaLink"
          />
        </div>
        <div class="col-lg-6">
          <SampleVisualSection />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SampleHeroSection from '~/core/components/organisms/sample/SampleHeroSection.vue'
import SampleVisualSection from '~/core/components/organisms/sample/SampleVisualSection.vue'
import ZapIcon from '~/core/components/atoms/ZapIcon.vue'
import SmartphoneIcon from '~/core/components/atoms/SmartphoneIcon.vue'
import CameraIcon from '~/core/components/atoms/CameraIcon.vue'

const features = [
  {
    icon: ZapIcon,
    title: 'Işık Hızında',
    desc: '3G bağlantısında bile saniyeler içinde açılır.',
    color: 'orange' as const,
  },
  {
    icon: SmartphoneIcon,
    title: 'Uygulama İndirme Yok',
    desc: 'Sadece kamera açılır, QR okutulur ve menü hazır.',
    color: 'blue' as const,
  },
  {
    icon: CameraIcon,
    title: 'Görsel Odaklı',
    desc: 'Büyük ve net fotoğraflar ile satışları artırın.',
    color: 'green' as const,
  },
]

const ctaLink = {
  text: 'Kendi Menünü Oluştur',
  to: '/register',
}
</script>

<style scoped lang="scss">
.page-sample {
  padding: 8rem 0 5rem;
  background: $white;
}
</style>
