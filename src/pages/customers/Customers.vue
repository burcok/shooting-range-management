<template>
  <div>
    <DemoBanner />
    <h1 class="text-2xl font-bold mb-4">Müşteriler</h1>
    <p class="text-gray-600 mb-6">Müşteri bilgileri ve geçmiş rezervasyonları.</p>
    
    <!-- Search and Filters -->
    <div class="bg-white p-4 rounded-lg shadow mb-6">
      <div class="flex gap-4">
        <input 
          v-model="searchQuery" 
          type="text" 
          class="flex-1 p-2 border rounded" 
          placeholder="Müşteri ara..." 
        />
        <select v-model="statusFilter" class="p-2 border rounded">
          <option value="">Tüm müşteriler</option>
          <option value="ACTIVE">Aktif müşteriler</option>
          <option value="VIP">VIP müşteriler</option>
          <option value="NEW">Yeni müşteriler</option>
        </select>
        <button 
          @click="applyFilters" 
          class="px-4 py-2 bg-brand text-white rounded hover:bg-brand/90"
        >
          Ara
        </button>
      </div>
    </div>

    <!-- Customer Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Toplam Müşteri</h3>
        <p class="text-3xl font-bold text-brand">{{ customerStats.total }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Aktif Müşteri</h3>
        <p class="text-3xl font-bold text-brand">{{ customerStats.active }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">VIP Müşteri</h3>
        <p class="text-3xl font-bold text-brand">{{ customerStats.vip }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Toplam Harcama</h3>
        <p class="text-3xl font-bold text-brand">₺{{ customerStats.totalSpent }}</p>
      </div>
    </div>

    <!-- Customer Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İletişim</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rezervasyon</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harcama</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Üyelik</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="customer in filteredCustomers" :key="customer.id">
            <td class="px-6 py-4 whitespace-nowrap">
              <div>
                <div class="text-sm font-medium text-gray-900">{{ customer.name }}</div>
                <div class="text-sm text-gray-500">{{ customer.address }}</div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div>
                <div class="text-sm text-gray-900">{{ customer.email }}</div>
                <div class="text-sm text-gray-500">{{ customer.phone }}</div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span 
                class="px-2 py-1 text-xs rounded-full"
                :class="getStatusClass(customer.status)"
              >
                {{ getStatusText(customer.status) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div>
                <div class="text-sm text-gray-900">{{ customer.totalReservations }} rezervasyon</div>
                <div class="text-sm text-gray-500">Son: {{ formatDate(customer.lastReservation) }}</div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              ₺{{ customer.totalSpent }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(customer.memberSince) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button class="text-brand hover:text-brand/80 mr-3">Görüntüle</button>
              <button class="text-red-600 hover:text-red-800">Düzenle</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DemoBanner from '../../components/ui/DemoBanner.vue'
import { demoCustomers } from '../../services/demoData'

const customers = ref([])
const searchQuery = ref('')
const statusFilter = ref('')

const filteredCustomers = computed(() => {
  let filtered = customers.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(customer => 
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      customer.phone.includes(query)
    )
  }

  if (statusFilter.value) {
    filtered = filtered.filter(customer => customer.status === statusFilter.value)
  }

  return filtered
})

const customerStats = computed(() => {
  const total = customers.value.length
  const active = customers.value.filter(c => c.status === 'ACTIVE').length
  const vip = customers.value.filter(c => c.status === 'VIP').length
  const totalSpent = customers.value.reduce((sum, c) => sum + c.totalSpent, 0)

  return { total, active, vip, totalSpent }
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR')
}

const getStatusClass = (status) => {
  const classes = {
    ACTIVE: 'bg-green-100 text-green-800',
    VIP: 'bg-purple-100 text-purple-800',
    NEW: 'bg-blue-100 text-blue-800',
    INACTIVE: 'bg-gray-100 text-gray-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status) => {
  const texts = {
    ACTIVE: 'Aktif',
    VIP: 'VIP',
    NEW: 'Yeni',
    INACTIVE: 'Pasif'
  }
  return texts[status] || 'Bilinmiyor'
}

const applyFilters = () => {
  // Filters are applied automatically via computed property
}

onMounted(() => {
  customers.value = demoCustomers
})
</script>
