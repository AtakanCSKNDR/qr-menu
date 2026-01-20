export default defineNuxtRouteMiddleware((to, from) => {
  // Guest middleware
  // Redirect authenticated users away from guest pages
  const authStore = useAuthStore()

  if (authStore.getIsAuthenticated) {
    return navigateTo('/')
  }
})

