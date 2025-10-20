import { computed } from 'vue'
import { useAuthStore } from '../store/authStore'

export function useAuth() {
  const authStore = useAuthStore()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const userRole = computed(() => authStore.userRole)
  const loading = computed(() => authStore.loading)

  const login = async (credentials) => {
    return await authStore.login(credentials)
  }

  const logout = () => {
    authStore.logout()
  }

  const hasRole = (role) => {
    return userRole.value === role
  }

  const hasAnyRole = (roles) => {
    return roles.includes(userRole.value)
  }

  return {
    isAuthenticated,
    user,
    userRole,
    loading,
    login,
    logout,
    hasRole,
    hasAnyRole
  }
}
