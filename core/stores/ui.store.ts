import { defineStore } from 'pinia'

interface UiState {
  isLoading: boolean
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Array<Record<string, unknown>>
}

export const useUiStore = defineStore('ui', {
  state: (): UiState => ({
    isLoading: false,
    theme: 'light',
    sidebarOpen: false,
    notifications: [],
  }),

  getters: {
    getIsLoading: (state) => state.isLoading,
    getTheme: (state) => state.theme,
    getSidebarOpen: (state) => state.sidebarOpen,
    getNotifications: (state) => state.notifications,
  },

  actions: {
    setLoading(loading: boolean) {
      this.isLoading = loading
    },

    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
    },

    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },

    addNotification(notification: Record<string, unknown>) {
      this.notifications.push(notification)
    },

    removeNotification(id: string) {
      this.notifications = this.notifications.filter((n) => n.id !== id)
    },
  },
})

