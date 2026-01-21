<template>
  <section class="organisms-faq-questions-section">
    <div class="container">
      <SectionHeader :title="headerTitle" :subtitle="headerSubtitle" />

      <div class="organisms-faq-questions-section__questions">
        <div
          v-for="(item, idx) in questions"
          :key="idx"
          class="organisms-faq-questions-section__question"
        >
          <button
            @click="toggleQuestion(idx)"
            class="organisms-faq-questions-section__question-button"
          >
            <span class="organisms-faq-questions-section__question-text">{{ item.q }}</span>
            <ChevronUpIcon
              v-if="openIndex === idx"
              class="organisms-faq-questions-section__question-icon"
            />
            <ChevronDownIcon
              v-else
              class="organisms-faq-questions-section__question-icon"
            />
          </button>
          <div
            class="organisms-faq-questions-section__answer"
            :class="{ 'organisms-faq-questions-section__answer--open': openIndex === idx }"
          >
            <div class="organisms-faq-questions-section__answer-content">{{ item.a }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SectionHeader from '~/core/components/molecules/SectionHeader.vue'
import ChevronDownIcon from '~/core/components/atoms/ChevronDownIcon.vue'
import ChevronUpIcon from '~/core/components/atoms/ChevronUpIcon.vue'

interface Question {
  q: string
  a: string
}

interface Props {
  headerTitle: string
  headerSubtitle: string
  questions: Question[]
}

defineProps<Props>()

const openIndex = ref<number | null>(0)

const toggleQuestion = (idx: number) => {
  openIndex.value = openIndex.value === idx ? null : idx
}
</script>

<style scoped lang="scss">
@import './FaqQuestionsSection.scss';
</style>

