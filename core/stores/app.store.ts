import { defineStore } from 'pinia'

interface AppState {
  locale: string
  version: string
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    locale: 'tr',
    version: '1.0.0',
  }),

  getters: {
    getLocale: (state) => state.locale,
    getVersion: (state) => state.version,
  },

  actions: {
    setLocale(locale: string) {
      this.locale = locale
    },
  },
})

