<template>
  <div class="page-faq">
    <FaqQuestionsSection
      header-title="Sıkça Sorulan Sorular"
      header-subtitle="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
      :questions="questions"
    />

    <FaqCtaSection
      title="Başka bir sorunuz mu var?"
      description="Ekibimiz size yardımcı olmaktan mutluluk duyar."
      :cta-link="ctaLink"
    />
  </div>
</template>

<script setup lang="ts">
import FaqQuestionsSection from '~/core/components/organisms/faq/FaqQuestionsSection.vue'
import FaqCtaSection from '~/core/components/organisms/faq/FaqCtaSection.vue'

const questions = [
  {
    q: 'Kurulum veya teknik bilgi gerekiyor mu?',
    a: 'Hayır. QRMenu bulut tabanlıdır. Üye olup menü fotoğraflarınızı yüklemeniz yeterlidir. Yazılım yüklemenize gerek yoktur.',
  },
  {
    q: 'Müşterilerin uygulama indirmesi gerekir mi?',
    a: 'Kesinlikle hayır. Müşterileriniz telefonlarının kamerasıyla QR kodu okuttuğunda menü tarayıcıda anında açılır.',
  },
  {
    q: 'Menüde fiyat değişikliği yapınca tekrar QR bastırmam gerekir mi?',
    a: 'Hayır! QR kodunuz sabittir. Panelden yaptığınız fiyat veya ürün değişiklikleri anında müşterilerin ekranına yansır.',
  },
  {
    q: 'Deneme süresi bittiğinde ne olur?',
    a: 'Memnun kalmazsanız ödeme yapmazsınız ve hesabınız dondurulur. Kredi kartınızdan otomatik çekim yapılmaz.',
  },
  {
    q: 'Hangi ödeme yöntemleri geçerli?',
    a: 'Kredi kartı veya banka kartı ile güvenli ödeme yapabilirsiniz. Altyapımız Iyzico ve Stripe standartlarındadır.',
  },
  {
    q: 'Faturayı nasıl alırım?',
    a: 'Ödeme işleminin hemen ardından e-faturanız kayıtlı e-posta adresinize otomatik olarak gönderilir.',
  },
  {
    q: 'Birden fazla restoranımı tek hesaptan yönetebilir miyim?',
    a: 'Evet, Premium paketimizde birden fazla şubeyi tek panel üzerinden yönetebilirsiniz.',
  },
  {
    q: 'Destek hizmetiniz var mı?',
    a: 'Evet, tüm paketlerimizde e-posta desteği mevcuttur. Premium pakette ise öncelikli canlı destek hizmeti sunuyoruz.',
  },
]

const ctaLink = {
  text: 'Bizimle İletişime Geçin',
  to: '/contact',
}
</script>

<style scoped lang="scss">
.page-faq {
  // Page-level styles only
}
</style>
