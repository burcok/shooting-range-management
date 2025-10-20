<template>
  <div>
    <DemoBanner />
    <h1 class="text-2xl font-bold mb-4">Raporlar</h1>
    <p class="text-gray-600 mb-6">Detaylı analiz ve raporlar.</p>
    
    <!-- Date Range Selector -->
    <div class="bg-white p-4 rounded-lg shadow mb-6">
      <div class="flex gap-4 items-center">
        <label class="text-sm font-medium">Rapor Tipi:</label>
        <select v-model="selectedReportType" class="p-2 border rounded">
          <option value="daily">Günlük Rapor</option>
          <option value="weekly">Haftalık Rapor</option>
          <option value="monthly">Aylık Rapor</option>
        </select>
        <button 
          @click="generateReport" 
          class="px-4 py-2 bg-brand text-white rounded hover:bg-brand/90"
        >
          Rapor Oluştur
        </button>
        <button 
          @click="exportReport" 
          class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Excel İndir
        </button>
      </div>
    </div>

    <!-- Report Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Toplam Gelir</h3>
        <p class="text-3xl font-bold text-green-600">₺{{ currentReport.totalRevenue }}</p>
        <p class="text-sm text-gray-500">{{ getReportPeriod() }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Rezervasyon Sayısı</h3>
        <p class="text-3xl font-bold text-blue-600">{{ currentReport.totalReservations }}</p>
        <p class="text-sm text-gray-500">{{ getReportPeriod() }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Mermi Tüketimi</h3>
        <p class="text-3xl font-bold text-orange-600">{{ currentReport.totalShots }}</p>
        <p class="text-sm text-gray-500">{{ getReportPeriod() }}</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Ortalama Müşteri</h3>
        <p class="text-3xl font-bold text-purple-600">{{ currentReport.averageCustomer }}</p>
        <p class="text-sm text-gray-500">Günlük</p>
      </div>
    </div>

    <!-- Additional Stats -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700 mb-4">En Popüler Paket</h3>
        <div class="text-2xl font-bold text-brand">{{ currentReport.topPackage }}</div>
        <p class="text-sm text-gray-500 mt-2">En çok tercih edilen paket</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700 mb-4">Yoğun Saat</h3>
        <div class="text-2xl font-bold text-brand">{{ currentReport.peakHour }}</div>
        <p class="text-sm text-gray-500 mt-2">En yoğun zaman dilimi</p>
      </div>
    </div>

    <!-- Charts Placeholder -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700 mb-4">Gelir Grafiği</h3>
        <div class="h-64 flex items-center justify-center text-gray-500 bg-gray-50 rounded">
          <div class="text-center">
            <div class="text-4xl mb-2">📊</div>
            <p>Grafik alanı</p>
            <p class="text-sm">Chart.js veya ApexCharts ile doldurulacak</p>
          </div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700 mb-4">Rezervasyon Dağılımı</h3>
        <div class="h-64 flex items-center justify-center text-gray-500 bg-gray-50 rounded">
          <div class="text-center">
            <div class="text-4xl mb-2">📈</div>
            <p>Grafik alanı</p>
            <p class="text-sm">Chart.js veya ApexCharts ile doldurulacak</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Detailed Report Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="p-4 border-b">
        <h3 class="text-lg font-semibold">Detaylı Rapor</h3>
      </div>
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paket</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mermi</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gelir</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="reservation in reportReservations" :key="reservation.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ formatDate(reservation.date) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ reservation.customer.name }}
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
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DemoBanner from '../../components/ui/DemoBanner.vue'
import { demoReports, demoReservations } from '../../services/demoData'

const selectedReportType = ref('daily')
const currentReport = ref({})

const reportReservations = computed(() => {
  return demoReservations.slice(0, 10) // Show first 10 reservations
})

const getReportPeriod = () => {
  const periods = {
    daily: 'Bugün',
    weekly: 'Bu hafta',
    monthly: 'Bu ay'
  }
  return periods[selectedReportType.value] || 'Bu dönem'
}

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

const generateReport = () => {
  // Update current report based on selected type
  currentReport.value = demoReports[selectedReportType.value] || demoReports.daily
}

const exportReport = () => {
  alert('Excel export özelliği backend entegrasyonu ile aktif olacak')
}

onMounted(() => {
  // Initialize with daily report
  currentReport.value = demoReports.daily
})
</script>
