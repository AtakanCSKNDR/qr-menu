<template>
  <div class="page-legal">
    <div class="container">
      <h1 class="page-legal__title">Gizlilik Politikası ve KVKK</h1>
      <div class="page-legal__content">
        <p><strong>Son Güncelleme: 25 Ekim 2024</strong></p>
        <p>
          QRMenu ("Şirket") olarak, kullanıcılarımızın gizliliğine ve kişisel verilerinin korunmasına büyük önem vermekteyiz. 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla, kişisel verileriniz aşağıda açıklanan çerçevede işlenmektedir.
        </p>

        <h3 class="page-legal__heading">1. Toplanan Veriler</h3>
        <p>
          Hizmetlerimizi kullanırken şu verileri toplayabiliriz: Ad, soyad, e-posta adresi, telefon numarası, işletme bilgileri, menü içerikleri ve ödeme işlem kayıtları (kredi kartı numarası saklanmaz).
        </p>

        <h3 class="page-legal__heading">2. Verilerin İşlenme Amacı</h3>
        <p>
          Kişisel verileriniz; üyelik işlemlerinin gerçekleştirilmesi, hizmetlerin sunulması, ödemelerin alınması, müşteri desteği sağlanması ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenir.
        </p>

        <h3 class="page-legal__heading">3. Veri Güvenliği</h3>
        <p>
          Verileriniz, uluslararası standartlara uygun güvenli sunucularda saklanmaktadır. SSL şifreleme teknolojileri kullanılarak veri güvenliği en üst düzeyde tutulmaktadır.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Privacy page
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
