<template>
  <div class="page-contact">
    <ContactHeaderSection
      title="İletişime Geçin"
      subtitle="Sorularınız, önerileriniz veya destek talepleriniz için bize ulaşın. Ekibimiz en kısa sürede dönüş yapacaktır."
    />

    <ContactMethodsSection :methods="contactMethods" />

    <ContactFormSection />
  </div>
</template>

<script setup lang="ts">
import ContactHeaderSection from '~/core/components/organisms/contact/ContactHeaderSection.vue'
import ContactMethodsSection from '~/core/components/organisms/contact/ContactMethodsSection.vue'
import ContactFormSection from '~/core/components/organisms/contact/ContactFormSection.vue'
import MailIcon from '~/core/components/atoms/MailIcon.vue'
import ZapIcon from '~/core/components/atoms/ZapIcon.vue'
import MapPinIcon from '~/core/components/atoms/MapPinIcon.vue'

const contactMethods = [
  {
    icon: MailIcon,
    title: 'E-posta',
    desc: 'destek@qrmenu.com',
    color: 'blue' as const,
  },
  {
    icon: ZapIcon,
    title: 'Canlı Destek',
    desc: 'Panel içi 7/24 aktif',
    color: 'green' as const,
  },
  {
    icon: MapPinIcon,
    title: 'Ofis',
    desc: 'Levent, İstanbul',
    color: 'purple' as const,
  },
]
</script>

<style scoped lang="scss">
.page-contact {
  background: $slate-50;
  min-height: 100vh;
}
</style>
