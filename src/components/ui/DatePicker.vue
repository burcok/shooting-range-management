<template>
  <div class="relative">
    <!-- Date Picker Input -->
    <div class="relative">
      <input
        ref="dateInput"
        v-model="displayValue"
        type="text"
        :placeholder="placeholder"
        readonly
        @click="toggleCalendar"
        class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 bg-white text-gray-900 cursor-pointer"
      />
      <div
        class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
      >
        <svg
          class="w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          ></path>
        </svg>
      </div>
    </div>

    <!-- Calendar Dropdown -->
    <div
      v-if="isOpen"
      class="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg"
      :class="calendarClasses"
    >
      <!-- Calendar Header -->
      <div
        class="flex items-center justify-between p-4 border-b border-gray-200"
      >
        <button
          @click="previousMonth"
          class="p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <svg
            class="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            ></path>
          </svg>
        </button>

        <h3 class="text-lg font-semibold text-gray-900">
          {{ monthNames[currentMonth] }} {{ currentYear }}
        </h3>

        <button
          @click="nextMonth"
          class="p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <svg
            class="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            ></path>
          </svg>
        </button>
      </div>

      <!-- Calendar Grid -->
      <div class="p-4">
        <!-- Day Headers -->
        <div class="grid grid-cols-7 gap-1 mb-2">
          <div
            v-for="day in dayNames"
            :key="day"
            class="text-center text-sm font-medium text-gray-500 py-2"
          >
            {{ day }}
          </div>
        </div>

        <!-- Calendar Days -->
        <div class="grid grid-cols-7 gap-1">
          <div
            v-for="day in calendarDays"
            :key="`${day.date}-${day.month}`"
            @click="selectDate(day)"
            class="relative text-center py-2 px-1 cursor-pointer rounded-md transition-colors hover:bg-cyan-50"
            :class="getDayClasses(day)"
          >
            <div class="text-sm font-medium">{{ day.date }}</div>
            <!-- Revenue Display -->
            <div
              v-if="day.revenue !== undefined"
              class="text-xs text-gray-500 mt-1"
              :class="
                day.revenue > 0
                  ? 'text-green-600'
                  : day.revenue < 0
                    ? 'text-red-600'
                    : 'text-gray-400'
              "
            >
              {{ day.revenue > 0 ? "+" : "" }}₺{{
                formatNumber(Math.abs(day.revenue))
              }}
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="border-t border-gray-200 p-3">
        <div class="flex space-x-2">
          <button
            @click="selectToday"
            class="flex-1 px-3 py-2 text-sm bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-colors"
          >
            Bugün
          </button>
          <button
            @click="clearDate"
            class="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Temizle
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: [Date, String, null],
    default: null,
  },
  placeholder: {
    type: String,
    default: "Tarih seçin",
  },
  revenueData: {
    type: Object,
    default: () => ({}),
  },
  position: {
    type: String,
    default: "left", // 'left' or 'right'
    validator: (value) => ["left", "right"].includes(value),
  },
});

const emit = defineEmits(["update:modelValue"]);

const dateInput = ref(null);
const isOpen = ref(false);
const currentMonth = ref(new Date().getMonth());
const currentYear = ref(new Date().getFullYear());

const monthNames = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

const dayNames = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

const displayValue = computed(() => {
  if (!props.modelValue) return "";
  const date = new Date(props.modelValue);
  return `${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1).toString().padStart(2, "0")}.${date.getFullYear()}`;
});

const calendarClasses = computed(() => {
  return props.position === "right" ? "right-0" : "left-0";
});

const calendarDays = computed(() => {
  const days = [];
  const firstDay = new Date(currentYear.value, currentMonth.value, 1);
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay() + 1); // Start from Monday

  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    const dateKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
    const revenue = props.revenueData[dateKey] || 0;

    days.push({
      date: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      fullDate: new Date(date),
      revenue: revenue,
      isCurrentMonth: date.getMonth() === currentMonth.value,
      isToday: isSameDay(date, new Date()),
      isSelected:
        props.modelValue && isSameDay(date, new Date(props.modelValue)),
    });
  }

  return days;
});

const isSameDay = (date1, date2) => {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
};

const getDayClasses = (day) => {
  const classes = [];

  if (!day.isCurrentMonth) {
    classes.push("text-gray-300");
  } else if (day.isToday) {
    classes.push("bg-cyan-500 text-white font-semibold");
  } else if (day.isSelected) {
    classes.push("bg-cyan-100 text-cyan-800 font-semibold");
  } else {
    classes.push("text-gray-900 hover:bg-cyan-50");
  }

  return classes.join(" ");
};

const formatNumber = (num) => {
  return new Intl.NumberFormat("tr-TR").format(num);
};

const toggleCalendar = () => {
  isOpen.value = !isOpen.value;
};

const selectDate = (day) => {
  if (!day.isCurrentMonth) return;

  emit("update:modelValue", day.fullDate);
  isOpen.value = false;
};

const selectToday = () => {
  const today = new Date();
  emit("update:modelValue", today);
  isOpen.value = false;
};

const clearDate = () => {
  emit("update:modelValue", null);
  isOpen.value = false;
};

const previousMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11;
    currentYear.value--;
  } else {
    currentMonth.value--;
  }
};

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0;
    currentYear.value++;
  } else {
    currentMonth.value++;
  }
};

const handleClickOutside = (event) => {
  if (isOpen.value && !dateInput.value?.contains(event.target)) {
    isOpen.value = false;
  }
};

// Set initial month/year based on selected date
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue) {
      const date = new Date(newValue);
      currentMonth.value = date.getMonth();
      currentYear.value = date.getFullYear();
    }
  },
  { immediate: true }
);

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>
