<template>
  <div class="bg-white shadow rounded-lg mb-4 p-4 sm:p-6 h-full">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-xl font-bold leading-none text-gray-900">
        Son Müşteriler
      </h3>
      <router-link
        to="/customers"
        class="text-sm font-medium text-cyan-600 hover:bg-gray-100 rounded-lg inline-flex items-center p-2"
      >
        Tümünü gör
      </router-link>
    </div>
    <div class="flow-root">
      <ul role="list" class="divide-y divide-gray-200">
        <li
          v-for="(customer, index) in customers"
          :key="customer.id"
          :class="
            index === customers.length - 1
              ? 'pt-3 sm:pt-4 pb-0'
              : 'py-3 sm:py-4'
          "
        >
          <div class="flex items-center space-x-4">
            <div class="shrink-0">
              <div
                class="h-8 w-8 rounded-full bg-linear-to-r from-cyan-500 to-blue-500 flex items-center justify-center"
              >
                <span class="text-white text-sm font-medium">
                  {{ getInitials(customer.name) }}
                </span>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">
                {{ customer.name }}
              </p>
              <p class="text-sm text-gray-500 truncate">
                {{ customer.email }}
              </p>
            </div>
            <div
              class="inline-flex items-center text-base font-semibold text-gray-900"
            >
              ₺{{ formatNumber(customer.totalSpent) }}
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  customers: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const formatNumber = (num) => {
  return new Intl.NumberFormat("tr-TR").format(num);
};

const getInitials = (name) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};
</script>
