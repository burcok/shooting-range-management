<template>
  <div>
    <DemoBanner />
    <h1 class="text-2xl font-bold mb-4">Rezervasyonlar</h1>
    <p class="text-gray-600 mb-6">Rezervasyon yönetimi ve takibi.</p>
    
    <!-- Filters -->
    <div class="bg-white p-4 rounded-lg shadow mb-6">
      <div class="flex gap-4">
        <input 
          v-model="filters.date" 
          type="date" 
          class="p-2 border rounded" 
          placeholder="Tarih seçin" 
        />
        <select v-model="filters.status" class="p-2 border rounded">
          <option value="">Tüm Durumlar</option>
          <option value="PENDING">Beklemede</option>
          <option value="CONFIRMED">Onaylandı</option>
          <option value="CANCELLED">İptal</option>
          <option value="COMPLETED">Tamamlandı</option>
        </select>
        <button 
          @click="applyFilters" 
          class="px-4 py-2 bg-brand text-white rounded hover:bg-brand/90"
        >
          Filtrele
        </button>
        <button 
          @click="clearFilters" 
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Temizle
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Saat</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paket</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mermi</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tutar</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="reservation in filteredReservations" :key="reservation.id">
            <td class="px-6 py-4 whitespace-nowrap">
              <div>
                <div class="text-sm font-medium text-gray-900">{{ reservation.customer.name }}</div>
                <div class="text-sm text-gray-500">{{ reservation.customer.email }}</div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(reservation.date) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ reservation.time }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ reservation.package }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ reservation.shots }} adet
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              ₺{{ reservation.totalPrice }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span 
                class="px-2 py-1 text-xs rounded-full"
                :class="getStatusClass(reservation.status)"
              >
                {{ getStatusText(reservation.status) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button class="text-brand hover:text-brand/80 mr-3">Düzenle</button>
              <button class="text-red-600 hover:text-red-800">Sil</button>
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
import { demoReservations } from '../../services/demoData'

const reservations = ref([])
const filters = ref({
  date: '',
  status: ''
})

const filteredReservations = computed(() => {
  let filtered = reservations.value

  if (filters.value.date) {
    filtered = filtered.filter(r => r.date === filters.value.date)
  }

  if (filters.value.status) {
    filtered = filtered.filter(r => r.status === filters.value.status)
  }

  return filtered
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR')
}

const getStatusClass = (status) => {
  const classes = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    COMPLETED: 'bg-blue-100 text-blue-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status) => {
  const texts = {
    PENDING: 'Beklemede',
    CONFIRMED: 'Onaylandı',
    CANCELLED: 'İptal',
    COMPLETED: 'Tamamlandı'
  }
  return texts[status] || 'Bilinmiyor'
}

const applyFilters = () => {
  // Filters are applied automatically via computed property
}

const clearFilters = () => {
  filters.value = {
    date: '',
    status: ''
  }
}

onMounted(() => {
  reservations.value = demoReservations
})
</script>
