<template>
  <section class="organisms-contact-form-section">
    <div class="container">
      <div class="organisms-contact-form-section__form-wrapper">
        <form class="organisms-contact-form-section__form" @submit.prevent="handleSubmit">
          <div class="row">
            <div class="col-md-6">
              <label class="organisms-contact-form-section__label">Adınız Soyadınız</label>
              <input
                v-model="form.name"
                type="text"
                class="organisms-contact-form-section__input"
                placeholder="John Doe"
                required
              />
            </div>
            <div class="col-md-6">
              <label class="organisms-contact-form-section__label">E-posta Adresi</label>
              <input
                v-model="form.email"
                type="email"
                class="organisms-contact-form-section__input"
                placeholder="john@example.com"
                required
              />
            </div>
          </div>
          <div>
            <label class="organisms-contact-form-section__label">Konu</label>
            <select v-model="form.subject" class="organisms-contact-form-section__input" required>
              <option value="">Seçiniz</option>
              <option value="general">Genel Bilgi</option>
              <option value="support">Teknik Destek</option>
              <option value="sales">Satış ve Faturalama</option>
              <option value="suggestion">Öneri</option>
            </select>
          </div>
          <div>
            <label class="organisms-contact-form-section__label">Mesajınız</label>
            <textarea
              v-model="form.message"
              rows="4"
              class="organisms-contact-form-section__input"
              placeholder="Size nasıl yardımcı olabiliriz?"
              required
            ></textarea>
          </div>
          <button type="submit" class="organisms-contact-form-section__submit">
            Mesajı Gönder
          </button>
          <p class="organisms-contact-form-section__privacy">
            Bu formu doldurarak
            <NuxtLink to="/privacy" class="organisms-contact-form-section__privacy-link">
              Gizlilik Politikamızı
            </NuxtLink>
            kabul etmiş sayılırsınız.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const handleSubmit = () => {
  // Form submission logic here
  console.log('Form submitted:', form.value)
}
</script>

<style scoped lang="scss">
@import './ContactFormSection.scss';
</style>

