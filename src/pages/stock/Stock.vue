<template>
  <div>
    <DemoBanner />
    <h1 class="text-2xl font-bold mb-4">Stok Yönetimi</h1>
    <p class="text-gray-600 mb-6">Mermi, silah ve aksesuar stok takibi.</p>
    
    <!-- Stock Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Mermi Stoku</h3>
        <p class="text-3xl font-bold text-brand">{{ stockStats.bullets }}</p>
        <p class="text-sm text-gray-500">Toplam adet</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Silah Sayısı</h3>
        <p class="text-3xl font-bold text-brand">{{ stockStats.guns }}</p>
        <p class="text-sm text-gray-500">Aktif silah</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold text-gray-700">Aksesuar</h3>
        <p class="text-3xl font-bold text-brand">{{ stockStats.accessories }}</p>
        <p class="text-sm text-gray-500">Çeşit sayısı</p>
      </div>
    </div>

    <!-- Stock Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="p-4 border-b">
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold">Stok Listesi</h3>
          <button class="px-4 py-2 bg-brand text-white rounded hover:bg-brand/90">Yeni Ekle</button>
        </div>
      </div>
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ürün</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tip</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Miktar</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min. Seviye</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fiyat</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="item in stockItems" :key="item.id">
            <td class="px-6 py-4 whitespace-nowrap">
              <div>
                <div class="text-sm font-medium text-gray-900">{{ item.name }}</div>
                <div class="text-sm text-gray-500">{{ item.supplier }}</div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                {{ getTypeText(item.type) }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ item.sku }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ item.quantity }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ item.minQuantity }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              ₺{{ item.price }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span 
                class="px-2 py-1 text-xs rounded-full"
                :class="getStatusClass(item.status)"
              >
                {{ getStatusText(item.status) }}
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
import { demoStock } from '../../services/demoData'

const stockItems = ref([])

const stockStats = computed(() => {
  const bullets = stockItems.value
    .filter(item => item.type === 'BULLET')
    .reduce((sum, item) => sum + item.quantity, 0)
  
  const guns = stockItems.value
    .filter(item => item.type === 'GUN')
    .reduce((sum, item) => sum + item.quantity, 0)
  
  const accessories = stockItems.value
    .filter(item => item.type === 'ACCESSORY')
    .length

  return { bullets, guns, accessories }
})

const getTypeText = (type) => {
  const types = {
    BULLET: 'Mermi',
    GUN: 'Silah',
    ACCESSORY: 'Aksesuar'
  }
  return types[type] || type
}

const getStatusClass = (status) => {
  const classes = {
    IN_STOCK: 'bg-green-100 text-green-800',
    LOW_STOCK: 'bg-yellow-100 text-yellow-800',
    CRITICAL: 'bg-red-100 text-red-800',
    OUT_OF_STOCK: 'bg-gray-100 text-gray-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status) => {
  const texts = {
    IN_STOCK: 'Stokta',
    LOW_STOCK: 'Az Stok',
    CRITICAL: 'Kritik',
    OUT_OF_STOCK: 'Tükendi'
  }
  return texts[status] || 'Bilinmiyor'
}

onMounted(() => {
  stockItems.value = demoStock
})
</script>
