<template>
  <div class="bg-white shadow rounded-lg p-4 sm:p-6 h-full">
    <!-- Card Title -->
    <h3 class="text-xl leading-none font-bold text-gray-900 mb-10">
      Rezervasyon Kanalları
    </h3>
    <div class="block w-full overflow-x-auto">
      <table class="items-center w-full bg-transparent border-collapse">
        <thead>
          <tr>
            <th
              class="px-4 bg-gray-50 text-gray-700 align-middle py-3 text-xs font-semibold text-left uppercase border-l-0 border-r-0 whitespace-nowrap"
            >
              Kanallar
            </th>
            <th
              class="px-4 bg-gray-50 text-gray-700 align-middle py-3 text-xs font-semibold text-left uppercase border-l-0 border-r-0 whitespace-nowrap"
            >
              Rezervasyonlar
            </th>
            <th
              class="px-4 bg-gray-50 text-gray-700 align-middle py-3 text-xs font-semibold text-left uppercase border-l-0 border-r-0 whitespace-nowrap min-w-140-px"
            >
              Oran
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr
            v-for="(channel, index) in channels"
            :key="channel.name"
            :class="
              index === channels.length - 1 ? 'text-gray-500' : 'text-gray-500'
            "
          >
            <th
              class="border-t-0 px-4 align-middle text-sm font-normal whitespace-nowrap p-4 text-left"
            >
              {{ channel.name }}
            </th>
            <td
              class="border-t-0 px-4 align-middle text-xs font-medium text-gray-900 whitespace-nowrap p-4"
            >
              {{ formatNumber(channel.reservations) }}
            </td>
            <td
              class="border-t-0 px-4 align-middle text-xs whitespace-nowrap p-4"
            >
              <div class="flex items-center">
                <span class="mr-2 text-xs font-medium"
                  >{{ channel.percentage }}%</span
                >
                <div class="relative w-full">
                  <div class="w-full bg-gray-200 rounded-sm h-2">
                    <div
                      class="h-2 rounded-sm"
                      :class="getBarColor(index)"
                      :style="`width: ${channel.percentage}%`"
                    ></div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  channels: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const formatNumber = (num) => {
  return new Intl.NumberFormat("tr-TR").format(num);
};

const getBarColor = (index) => {
  const colors = [
    "bg-cyan-600",
    "bg-orange-300",
    "bg-teal-400",
    "bg-pink-600",
    "bg-indigo-600",
    "bg-purple-500",
  ];
  return colors[index % colors.length];
};
</script>
