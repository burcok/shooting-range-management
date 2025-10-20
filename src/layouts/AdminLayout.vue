<template>
  <div class="flex h-screen bg-gray-100">
    <aside class="w-64 bg-white border-r">
      <div class="p-4 font-bold text-xl">Poligon Panel</div>
      <nav class="p-2">
        <RouterLink 
          to="/" 
          class="nav-link block p-2 rounded hover:bg-gray-100 transition-colors"
          :class="{ 'active': $route.path === '/' }"
        >
          Dashboard
        </RouterLink>
        <RouterLink 
          to="/reservations" 
          class="nav-link block p-2 rounded hover:bg-gray-100 transition-colors"
          :class="{ 'active': $route.path === '/reservations' }"
        >
          Rezervasyonlar
        </RouterLink>
        <RouterLink 
          to="/stock" 
          class="nav-link block p-2 rounded hover:bg-gray-100 transition-colors"
          :class="{ 'active': $route.path === '/stock' }"
        >
          Stok
        </RouterLink>
        <RouterLink 
          to="/customers" 
          class="nav-link block p-2 rounded hover:bg-gray-100 transition-colors"
          :class="{ 'active': $route.path === '/customers' }"
        >
          Müşteriler
        </RouterLink>
        <RouterLink 
          to="/reports" 
          class="nav-link block p-2 rounded hover:bg-gray-100 transition-colors"
          :class="{ 'active': $route.path === '/reports' }"
        >
          Raporlar
        </RouterLink>
      </nav>
    </aside>
    <div class="flex-1 overflow-auto">
      <header class="flex items-center justify-between p-4 border-b bg-white">
        <div class="flex items-center gap-4">
          <button @click="$emit('toggleSidebar')">☰</button>
          <h1 class="text-lg font-semibold">Panel</h1>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-sm text-gray-700">{{ user?.name || 'Admin' }}</div>
          <Button 
            @click="logout" 
            variant="danger"
            size="sm"
          >
            Çıkış
          </Button>
        </div>
      </header>

      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from '../composables/useAuth'
import Button from '../components/ui/Button.vue'

const { user, logout } = useAuth()
</script>

<style scoped>
.nav-link.active {
  background-color: #0ea5a4;
  color: white;
}

.nav-link.active:hover {
  background-color: #0d9488;
}
</style>
