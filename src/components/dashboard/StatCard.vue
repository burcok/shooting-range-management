<template>
  <div class="bg-white shadow rounded-lg p-4 sm:p-6 h-full">
    <div class="flex items-center">
      <div class="shrink-0">
        <span class="text-2xl sm:text-3xl leading-none font-bold text-gray-900">
          {{ formatValue(stat.value) }}
        </span>
        <h3 class="text-base font-normal text-gray-500">{{ stat.label }}</h3>
      </div>
      <div
        class="ml-5 w-0 flex items-center justify-end flex-1 text-base font-bold"
        :class="stat.growth >= 0 ? 'text-green-500' : 'text-red-500'"
      >
        {{ stat.growth >= 0 ? "+" : "" }}{{ stat.growth }}%
        <svg
          class="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            v-if="stat.growth >= 0"
            fill-rule="evenodd"
            d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          ></path>
          <path
            v-else
            fill-rule="evenodd"
            d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z"
            clip-rule="evenodd"
          ></path>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  stat: {
    type: Object,
    required: true,
    default: () => ({
      value: 0,
      label: "",
      growth: 0,
    }),
  },
});

const formatValue = (value) => {
  if (typeof value === "number") {
    return new Intl.NumberFormat("tr-TR").format(value);
  }
  return value;
};
</script>
