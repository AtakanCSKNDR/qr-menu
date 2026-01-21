<template>
  <div class="page-how-it-works">
    <StepsSection
      header-title="3 Adımda Dijital Dönüşüm"
      header-subtitle="Karmaşık süreçler yok. Teknik bilgi gerekmez. Sadece 2 dakikanızı ayırın."
      :steps="steps"
    />

    <CtaBannerSection
      title="Hemen Başlamaya Hazır Mısınız?"
      description="İlk menünüzü oluşturmak sadece birkaç dakikanızı alır. Memnun kalmazsanız hiçbir ücret ödemezsiniz."
      :cta-link="ctaLink"
    />
  </div>
</template>

<script setup lang="ts">
import StepsSection from '~/core/components/organisms/how-it-works/StepsSection.vue'
import CtaBannerSection from '~/core/components/organisms/how-it-works/CtaBannerSection.vue'

const steps = [
  {
    step: '01',
    title: 'Hesabınızı Oluşturun',
    desc: 'Sadece e-posta adresiniz ve restoran isminizle saniyeler içinde kayıt olun. Kredi kartı bilgisi girmenize gerek yoktur. 15 gün boyunca tüm özellikleri ücretsiz deneyebilirsiniz.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '02',
    title: 'Menünüzü Tasarlayın',
    desc: 'Yönetim paneline giriş yapın. Kategorilerinizi oluşturun, ürünlerinizi ekleyin, fotoğraflarınızı yükleyin ve fiyatları belirleyin. Marka renklerinize uygun bir tema seçin.',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '03',
    title: 'QR Kodu İndirin ve Kullanın',
    desc: 'Sistem sizin için otomatik bir QR kod oluşturur. Bu kodu indirin, dilerseniz masa numaralarına göre özelleştirin. Çıktısını alıp masalarınıza yerleştirdiğiniz an sipariş almaya hazırsınız!',
    image: 'https://images.unsplash.com/photo-1595079676339-1534801fafde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
]

const ctaLink = {
  text: 'Ücretsiz Dene',
  to: '/register',
}
</script>

<style scoped lang="scss">
.page-how-it-works {
  // Page-level styles only
}
</style>
