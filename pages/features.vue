<template>
  <div class="page-features">
    <FeaturesListSection
      header-title="QR Menü ile Tüm Menünüz Kontrol Altında"
      header-subtitle="Restoranınızı dijital çağa taşıyın. Müşterilerinize modern bir deneyim sunarken, operasyonel yükünüzü hafifletin."
      :items="features"
      :cta-link="ctaLink"
    />
  </div>
</template>

<script setup lang="ts">
import FeaturesListSection from '~/core/components/organisms/features/FeaturesListSection.vue'
import LayoutGridIcon from '~/core/components/atoms/LayoutGridIcon.vue'
import CameraIcon from '~/core/components/atoms/CameraIcon.vue'
import TagIcon from '~/core/components/atoms/TagIcon.vue'
import GlobeIcon from '~/core/components/atoms/GlobeIcon.vue'
import QrCodeIcon from '~/core/components/atoms/QrCodeIcon.vue'
import SmartphoneIcon from '~/core/components/atoms/SmartphoneIcon.vue'
import ClockIcon from '~/core/components/atoms/ClockIcon.vue'
import ShieldCheckIcon from '~/core/components/atoms/ShieldCheckIcon.vue'
import ZapIcon from '~/core/components/atoms/ZapIcon.vue'

const features = [
  {
    icon: LayoutGridIcon,
    title: 'Gelişmiş Kategori Yönetimi',
    desc: 'Menünüzü sınırsız kategoriye ayırın. Sürükle bırak ile sıralamayı değiştirin. İstemediğiniz kategorileri tek tıkla gizleyin.',
  },
  {
    icon: CameraIcon,
    title: 'Yüksek Kalite Görseller',
    desc: 'Her ürün için iştah kabartan fotoğraflar yükleyin. Müşterileriniz ne yiyeceğini görsün, sipariş oranları artsın.',
  },
  {
    icon: TagIcon,
    title: 'Etiket ve Alerjenler',
    desc: 'Vejetaryen, Glutensiz, Acılı gibi etiketler ekleyerek müşterilerinizi bilgilendirin. Alerjen uyarıları ile güven verin.',
  },
  {
    icon: GlobeIcon,
    title: 'Otomatik Dil Çevirisi',
    desc: "Menünüzü tek tıkla İngilizce, Arapça, Rusça ve Almanca'ya çevirin. Turist müşterilerinizle dil engelini kaldırın.",
  },
  {
    icon: QrCodeIcon,
    title: 'Markanıza Özel QR',
    desc: 'QR kodunuzun rengini, şeklini değiştirin ve ortasına logonuzu ekleyin. Masalarınıza şıklık katın.',
  },
  {
    icon: SmartphoneIcon,
    title: '%100 Mobil Uyumlu',
    desc: 'Uygulama indirmeye gerek yok. Tüm iOS ve Android cihazlarda sorunsuz çalışan hızlı arayüz.',
  },
  {
    icon: ClockIcon,
    title: 'Anlık Güncelleme',
    desc: 'Fiyat mı değişti? Ürün mü bitti? Panelden düzenleyin, saniyeler içinde tüm masalarda güncellensin.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Güvenli Altyapı',
    desc: 'Tüm verileriniz 256-bit SSL ile korunur. Bulut tabanlı yedekleme ile menünüz asla kaybolmaz.',
  },
  {
    icon: ZapIcon,
    title: 'Hızlı Açılış',
    desc: 'Optimize edilmiş altyapı sayesinde menünüz ışık hızında açılır. Müşterileriniz beklemek zorunda kalmaz.',
  },
]

const ctaLink = {
  text: 'Hemen QR Menünü Oluştur',
  to: '/register',
}
</script>

<style scoped lang="scss">
.page-features {
  // Page-level styles only
}
</style>
