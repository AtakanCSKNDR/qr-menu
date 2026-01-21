<template>
  <div class="page-home animate-fade-in">
    <HeroSection
      :title="heroTitle"
      :description="heroDescription"
      :primary-cta="heroPrimaryCta"
      :secondary-cta="heroSecondaryCta"
      :features="heroFeatures"
    />

    <ProblemSection
      header-title="Eski usul menülerle zaman kaybetmeyin"
      header-subtitle="Kağıt menülerin yarattığı operasyonel yükü ve maliyetleri ortadan kaldırın."
      :items="problemItems"
    />

    <FeaturesSnippetSection
      header-title="İşinizi Büyüten Güçlü Özellikler"
      header-subtitle="Sadece bir menü değil, restoranınızı yönetmenizi kolaylaştıran bir asistan."
      :items="featureItems"
      :cta-link="featuresCtaLink"
    />

    <CtaBanner />
    <FinalCTA />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '~/core/components/organisms/home/HeroSection.vue'
import ProblemSection from '~/core/components/organisms/home/ProblemSection.vue'
import FeaturesSnippetSection from '~/core/components/organisms/home/FeaturesSnippetSection.vue'
import CtaBanner from '~/core/components/organisms/home/CtaBanner.vue'
import FinalCTA from '~/core/components/organisms/home/FinalCTA.vue'
import FileTextIcon from '~/core/components/atoms/FileTextIcon.vue'
import AlertCircleIcon from '~/core/components/atoms/AlertCircleIcon.vue'
import RefreshCwIcon from '~/core/components/atoms/RefreshCwIcon.vue'
import LayoutGridIcon from '~/core/components/atoms/LayoutGridIcon.vue'
import CameraIcon from '~/core/components/atoms/CameraIcon.vue'
import GlobeIcon from '~/core/components/atoms/GlobeIcon.vue'

// Hero Section Data
const heroTitle =
  'Restoranınız için <br /><span class="text-brand-600">Modern QR Menü</span>. <br />Dakikalar içinde yayında.'
const heroDescription =
  'Basım maliyetlerinden kurtulun. Menünüzü anında güncelleyin, müşterilerinize temassız ve hızlı bir deneyim sunun.'
const heroPrimaryCta = {
  text: 'Hemen Ücretsiz Dene',
  to: '/register',
}
const heroSecondaryCta = {
  text: 'Örnek Menüye Bak',
  to: '/sample',
}
const heroFeatures = ['Kurulum gerektirmez', 'Kredi kartı gerekmez', '2 dakikada hazır']

// Problem Section Data
const problemItems = [
  {
    icon: FileTextIcon,
    title: 'Yüksek Basım Maliyetleri',
    desc: 'Her fiyat değişikliğinde veya menü güncellemesinde matbaa masrafı ödemekten kurtulun.',
    color: 'orange' as const,
  },
  {
    icon: AlertCircleIcon,
    title: 'Güncel Olmayan Fiyatlar',
    desc: 'Fiyatlarınızı anlık olarak güncelleyemediğinizde kâr marjınızdan zarar edersiniz.',
    color: 'red' as const,
  },
  {
    icon: RefreshCwIcon,
    title: 'Hijyen ve Eskime',
    desc: 'Yıpranmış, kirlenmiş menüler müşterilerinizde kötü bir ilk izlenim bırakır.',
    color: 'blue' as const,
  },
]

// Features Snippet Section Data
const featureItems = [
  {
    icon: LayoutGridIcon,
    title: 'Kategori Yönetimi',
    desc: 'Menünüzü kahvaltı, ana yemek, içecekler gibi kategorilere ayırın.',
  },
  {
    icon: CameraIcon,
    title: 'Fotoğraf Desteği',
    desc: 'Lezzetli ürün fotoğrafları ile iştah kabartın ve satışları artırın.',
  },
  {
    icon: GlobeIcon,
    title: 'Çoklu Dil Desteği',
    desc: 'Turistik bölgeler için İngilizce, Almanca, Arapça ve Rusça menü seçenekleri.',
  },
]

const featuresCtaLink = {
  text: 'Tüm Özellikleri Gör',
  to: '/features',
}
</script>

<style scoped lang="scss">
.animate-fade-in {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
