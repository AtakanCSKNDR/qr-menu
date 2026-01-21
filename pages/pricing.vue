<template>
  <div class="page-pricing">
    <div class="container">
      <SectionHeader
        title="Her İşletmeye Uygun Planlar"
        subtitle="Gizli ücret yok. Taahhüt yok. İstediğiniz zaman iptal edin."
      />

      <PricingToggleSection :is-yearly="isYearly" @update:is-yearly="isYearly = $event" />

      <PricingCardsSection :plans="plans" :is-yearly="isYearly" />

      <PricingFooterSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'
import PricingToggleSection from '~/core/components/organisms/pricing/PricingToggleSection.vue'
import PricingCardsSection from '~/core/components/organisms/pricing/PricingCardsSection.vue'
import PricingFooterSection from '~/core/components/organisms/pricing/PricingFooterSection.vue'

const isYearly = ref(false)

const plans = [
  {
    name: 'Başlangıç',
    monthly: 199,
    yearly: 159,
    desc: 'Küçük kafeler ve butik işletmeler için.',
    popular: false,
    features: ['1 Menü', 'Sınırsız Ürün', 'Standart QR Kod', 'E-posta Desteği'],
  },
  {
    name: 'Profesyonel',
    monthly: 349,
    yearly: 279,
    desc: 'Büyüyen restoranlar ve oteller için.',
    popular: true,
    features: [
      '1 Menü',
      'Fotoğraflı Ürünler',
      'Sınırsız Kategori',
      'Çoklu Dil Desteği',
      'Özelleştirilebilir QR',
    ],
  },
  {
    name: 'Premium',
    monthly: 599,
    yearly: 479,
    desc: 'Zincir restoranlar ve büyük işletmeler için.',
    popular: false,
    features: [
      '3 Şube / Menü',
      'Tüm Pro Özellikler',
      'Özel Alan Adı',
      'Öncelikli Canlı Destek',
      'Menü Analitiği',
    ],
  },
]
</script>

<style scoped lang="scss">
.page-pricing {
  padding: 8rem 0 5rem;
  background: $slate-50;
  min-height: 100vh;
}
</style>
