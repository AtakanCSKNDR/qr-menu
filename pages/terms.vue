<template>
  <div class="page-legal">
    <div class="container">
      <h1 class="page-legal__title">Kullanım Şartları</h1>
      <div class="page-legal__content">
        <p><strong>Son Güncelleme: 25 Ekim 2024</strong></p>
        <p>
          Bu Kullanım Şartları, QRMenu platformunu kullanan tüm kullanıcılar için geçerlidir. Hizmetlerimizi kullanarak bu şartları kabul etmiş sayılırsınız.
        </p>

        <h3 class="page-legal__heading">1. Hizmet Tanımı</h3>
        <p>
          QRMenu, restoranlar için dijital menü oluşturma, barındırma ve QR kod üretme hizmeti sağlayan bir SaaS (Hizmet olarak Yazılım) platformudur.
        </p>

        <h3 class="page-legal__heading">2. Abonelik ve Ödeme</h3>
        <p>
          Hizmetlerimiz abonelik bazlıdır. Seçtiğiniz pakete göre aylık veya yıllık olarak ücretlendirilirsiniz. İstediğiniz zaman aboneliğinizi iptal edebilirsiniz. İptal durumunda, ödenmiş dönem sonuna kadar hizmet almaya devam edersiniz.
        </p>

        <h3 class="page-legal__heading">3. Kullanıcı Sorumlulukları</h3>
        <p>
          Kullanıcı, yüklediği içeriklerden (fotoğraf, metin, fiyat) bizzat sorumludur. Yasadışı, zararlı veya telif hakkı ihlali içeren içerikler yüklenemez.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Terms page
</script>

<style scoped lang="scss">
.page-legal {
  padding: 8rem 0 5rem;
  background: $white;

  &__title {
    font-size: 1.875rem;
    font-weight: 700;
    color: $slate-900;
    margin-bottom: 2rem;
  }

  &__content {
    max-width: 48rem;
    color: $slate-600;
    font-size: 0.875rem;
    line-height: 1.75;

    p {
      margin-bottom: 1.5rem;
    }
  }

  &__heading {
    font-size: 1.125rem;
    font-weight: 700;
    color: $slate-900;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
  }
}
</style>
