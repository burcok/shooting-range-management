<template>
  <div class="bg-white shadow rounded-lg p-4 sm:p-6 h-full">
    <!-- Card Title -->
    <div class="mb-4 flex items-center justify-between">
      <div>
        <h3 class="text-xl font-bold text-gray-900 mb-2">Son İşlemler</h3>
        <span class="text-base font-normal text-gray-500"
          >En son yapılan işlemlerin listesi</span
        >
      </div>
      <div class="shrink-0">
        <router-link
          to="/reservations"
          class="text-sm font-medium text-cyan-600 hover:bg-gray-100 rounded-lg p-2"
        >
          Tümünü gör
        </router-link>
      </div>
    </div>

    <!-- Table -->
    <div class="flex flex-col mt-8">
      <div class="overflow-x-auto rounded-lg">
        <div class="align-middle inline-block min-w-full">
          <div class="shadow overflow-hidden sm:rounded-lg">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    class="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    İşlem
                  </th>
                  <th
                    scope="col"
                    class="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Tarih & Saat
                  </th>
                  <th
                    scope="col"
                    class="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Tutar
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white">
                <tr
                  v-for="(transaction, index) in transactions"
                  :key="transaction.id"
                  :class="index % 2 === 1 ? 'bg-gray-50' : ''"
                >
                  <td
                    class="p-4 whitespace-nowrap text-sm font-normal text-gray-900"
                  >
                    {{ transaction.description }}
                    <span v-if="transaction.customer" class="font-semibold">
                      {{ transaction.customer }}
                    </span>
                    <span v-if="transaction.reference" class="font-semibold">
                      #{{ transaction.reference }}
                    </span>
                  </td>
                  <td
                    class="p-4 whitespace-nowrap text-sm font-normal text-gray-500"
                  >
                    {{ formatDate(transaction.date) }}
                  </td>
                  <td
                    class="p-4 whitespace-nowrap text-sm font-semibold"
                    :class="
                      transaction.amount >= 0 ? 'text-gray-900' : 'text-red-600'
                    "
                  >
                    {{ transaction.amount >= 0 ? "+" : "" }}₺{{
                      formatNumber(Math.abs(transaction.amount))
                    }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  transactions: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const formatNumber = (num) => {
  return new Intl.NumberFormat("tr-TR").format(num);
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
</script>
