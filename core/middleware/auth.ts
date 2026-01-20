export default defineNuxtRouteMiddleware((to, from) => {
  // Auth middleware
  // Check authentication status
  // Redirect to login if not authenticated
  const authStore = useAuthStore()

  if (!authStore.getIsAuthenticated) {
    return navigateTo('/login')
  }
})

