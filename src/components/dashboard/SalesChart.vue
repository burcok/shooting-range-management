<template>
  <div class="bg-white shadow rounded-lg p-4 sm:p-6 h-full">
    <!-- Period Selection -->
    <div class="flex items-center justify-between mb-6">
      <div class="relative">
        <!-- Period Dropdown -->
        <button
          @click="toggleDropdown"
          class="flex items-center justify-between w-48 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
        >
          <span>{{ getSelectedPeriodLabel() }}</span>
          <svg
            class="w-5 h-5 text-gray-400 transition-transform"
            :class="{ 'rotate-180': isDropdownOpen }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>

        <!-- Dropdown Menu -->
        <div
          v-if="isDropdownOpen"
          class="absolute z-10 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg"
        >
          <div class="py-1">
            <button
              v-for="period in commonPeriods"
              :key="period.key"
              @click="selectPeriod(period.key)"
              class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              :class="{
                'bg-cyan-50 text-cyan-700': selectedPeriod === period.key,
              }"
            >
              <span>{{ period.label }}</span>
              <svg
                v-if="selectedPeriod === period.key"
                class="w-4 h-4 ml-auto text-cyan-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>

            <div class="border-t border-gray-100"></div>

            <button
              @click="openCustomDateModal"
              class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              :class="{
                'bg-cyan-50 text-cyan-700': selectedPeriod === 'custom',
              }"
            >
              <svg
                class="w-4 h-4 mr-2"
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
              <span>Özel Tarih</span>
              <svg
                v-if="selectedPeriod === 'custom'"
                class="w-4 h-4 ml-auto text-cyan-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Custom Date Range Modal -->
    <CustomDateRangeModal
      :is-open="isCustomDateModalOpen"
      :initial-start-date="customStartDate"
      :initial-end-date="customEndDate"
      :revenue-data="dailyRevenueData"
      @close="closeCustomDateModal"
      @confirm="handleCustomDateConfirm"
    />

    <!-- Revenue Display -->
    <div class="flex items-center justify-between mb-4">
      <div class="shrink-0">
        <span class="text-2xl sm:text-3xl leading-none font-bold text-gray-900">
          ₺{{ formatNumber(salesData.totalRevenue) }}
        </span>
        <h3 class="text-base font-normal text-gray-500">
          {{ salesData.period }}
        </h3>
      </div>
      <div
        class="flex items-center justify-end flex-1 text-green-500 text-base font-bold"
      >
        {{ salesData.growthRate }}%
        <svg
          class="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          ></path>
        </svg>
      </div>
    </div>

    <!-- Chart -->
    <div>
      <div ref="chartCanvas" id="main-chart"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, computed, watch, onUnmounted } from "vue";
import ApexCharts from "apexcharts";
import DatePicker from "../ui/DatePicker.vue";
import CustomDateRangeModal from "../ui/CustomDateRangeModal.vue";
import { sampleDailyRevenueData } from "../../services/demoData";

const props = defineProps({
  salesData: {
    type: Object,
    required: true,
    default: () => ({
      totalRevenue: 0,
      period: "Bu hafta",
      growthRate: 0,
      chartData: [],
    }),
  },
});

const emit = defineEmits(["period-change"]);

const chartCanvas = ref(null);
let chartInstance = null;

// Period selection state
const selectedPeriod = ref("week");
const isDropdownOpen = ref(false);
const isCustomDateModalOpen = ref(false);
const customStartDate = ref(null);
const customEndDate = ref(null);

// Common period options
const commonPeriods = [
  { key: "week", label: "Bu hafta" },
  { key: "month", label: "Bu ay" },
  { key: "quarter", label: "Son 90 gün" },
  { key: "year", label: "Bu yıl" },
];

// Daily revenue data for date picker
const dailyRevenueData = ref({});

const formatNumber = (num) => {
  return new Intl.NumberFormat("tr-TR").format(num);
};

// Generate sample daily revenue data
const generateDailyRevenueData = () => {
  const data = {};
  const today = new Date();

  // Generate data for the last 365 days
  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

    // Generate realistic revenue data with some patterns
    const baseRevenue = Math.random() * 5000 + 1000;
    const weekendMultiplier =
      date.getDay() === 0 || date.getDay() === 6 ? 1.5 : 1;
    const seasonalMultiplier =
      Math.sin((date.getMonth() / 12) * 2 * Math.PI) * 0.3 + 1;

    data[dateKey] = Math.round(
      baseRevenue * weekendMultiplier * seasonalMultiplier
    );
  }

  return data;
};

// Get period data based on selection
const getPeriodData = (period) => {
  const today = new Date();
  let startDate, endDate, periodLabel;

  switch (period) {
    case "week":
      startDate = new Date(today);
      startDate.setDate(today.getDate() - 7);
      endDate = new Date(today);
      periodLabel = "Bu hafta";
      break;
    case "month":
      startDate = new Date(today.getFullYear(), today.getMonth(), 1);
      endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      periodLabel = "Bu ay";
      break;
    case "quarter":
      startDate = new Date(today);
      startDate.setDate(today.getDate() - 90);
      endDate = new Date(today);
      periodLabel = "Son 90 gün";
      break;
    case "year":
      startDate = new Date(today.getFullYear(), 0, 1);
      endDate = new Date(today.getFullYear(), 11, 31);
      periodLabel = "Bu yıl";
      break;
    case "custom":
      if (!customStartDate.value || !customEndDate.value) {
        return null;
      }
      startDate = new Date(customStartDate.value);
      endDate = new Date(customEndDate.value);
      periodLabel = `${formatDate(customStartDate.value)} - ${formatDate(customEndDate.value)}`;
      break;
    default:
      return null;
  }

  return { startDate, endDate, periodLabel };
};

const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return `${d.getDate().toString().padStart(2, "0")}.${(d.getMonth() + 1).toString().padStart(2, "0")}.${d.getFullYear()}`;
};

// Generate chart data for selected period with smart aggregation
const generateChartDataForPeriod = (period) => {
  const periodData = getPeriodData(period);
  if (!periodData) return [];

  const { startDate, endDate } = periodData;
  const diffTime = endDate - startDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  // Determine aggregation level based on period length
  let aggregationLevel, labelFormat, stepSize;

  if (diffDays <= 7) {
    // Daily data for week
    aggregationLevel = "daily";
    labelFormat = "day";
    stepSize = 1;
  } else if (diffDays <= 31) {
    // Daily data for month
    aggregationLevel = "daily";
    labelFormat = "day";
    stepSize = Math.max(1, Math.floor(diffDays / 10)); // Max 10 labels
  } else if (diffDays <= 90) {
    // Weekly data for quarter
    aggregationLevel = "weekly";
    labelFormat = "week";
    stepSize = 1;
  } else if (diffDays <= 365) {
    // Monthly data for year
    aggregationLevel = "monthly";
    labelFormat = "month";
    stepSize = 1;
  } else {
    // Quarterly data for longer periods
    aggregationLevel = "quarterly";
    labelFormat = "quarter";
    stepSize = 1;
  }

  return aggregateData(
    startDate,
    endDate,
    aggregationLevel,
    labelFormat,
    stepSize
  );
};

// Aggregate data based on the specified level
const aggregateData = (startDate, endDate, level, labelFormat, stepSize) => {
  const aggregatedData = [];
  const currentDate = new Date(startDate);

  if (level === "daily") {
    // Daily aggregation with step size
    let dayCount = 0;
    while (currentDate <= endDate) {
      if (dayCount % stepSize === 0) {
        const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, "0")}-${currentDate.getDate().toString().padStart(2, "0")}`;
        const revenue = dailyRevenueData.value[dateKey] || 0;

        aggregatedData.push({
          label: formatLabel(currentDate, labelFormat),
          value: revenue,
          date: new Date(currentDate),
        });
      }
      currentDate.setDate(currentDate.getDate() + 1);
      dayCount++;
    }
  } else if (level === "weekly") {
    // Weekly aggregation
    while (currentDate <= endDate) {
      const weekEnd = new Date(currentDate);
      weekEnd.setDate(weekEnd.getDate() + 6);
      if (weekEnd > endDate) weekEnd.setTime(endDate.getTime());

      let weekRevenue = 0;
      const tempDate = new Date(currentDate);
      while (tempDate <= weekEnd) {
        const dateKey = `${tempDate.getFullYear()}-${(tempDate.getMonth() + 1).toString().padStart(2, "0")}-${tempDate.getDate().toString().padStart(2, "0")}`;
        weekRevenue += dailyRevenueData.value[dateKey] || 0;
        tempDate.setDate(tempDate.getDate() + 1);
      }

      aggregatedData.push({
        label: formatLabel(currentDate, labelFormat),
        value: weekRevenue,
        date: new Date(currentDate),
      });

      currentDate.setDate(currentDate.getDate() + 7);
    }
  } else if (level === "monthly") {
    // Monthly aggregation
    while (currentDate <= endDate) {
      const monthEnd = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0
      );
      if (monthEnd > endDate) monthEnd.setTime(endDate.getTime());

      let monthRevenue = 0;
      const tempDate = new Date(currentDate);
      while (tempDate <= monthEnd) {
        const dateKey = `${tempDate.getFullYear()}-${(tempDate.getMonth() + 1).toString().padStart(2, "0")}-${tempDate.getDate().toString().padStart(2, "0")}`;
        monthRevenue += dailyRevenueData.value[dateKey] || 0;
        tempDate.setDate(tempDate.getDate() + 1);
      }

      aggregatedData.push({
        label: formatLabel(currentDate, labelFormat),
        value: monthRevenue,
        date: new Date(currentDate),
      });

      currentDate.setMonth(currentDate.getMonth() + 1);
      currentDate.setDate(1);
    }
  } else if (level === "quarterly") {
    // Quarterly aggregation
    while (currentDate <= endDate) {
      const quarterEnd = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 3,
        0
      );
      if (quarterEnd > endDate) quarterEnd.setTime(endDate.getTime());

      let quarterRevenue = 0;
      const tempDate = new Date(currentDate);
      while (tempDate <= quarterEnd) {
        const dateKey = `${tempDate.getFullYear()}-${(tempDate.getMonth() + 1).toString().padStart(2, "0")}-${tempDate.getDate().toString().padStart(2, "0")}`;
        quarterRevenue += dailyRevenueData.value[dateKey] || 0;
        tempDate.setDate(tempDate.getDate() + 1);
      }

      aggregatedData.push({
        label: formatLabel(currentDate, labelFormat),
        value: quarterRevenue,
        date: new Date(currentDate),
      });

      currentDate.setMonth(currentDate.getMonth() + 3);
      currentDate.setDate(1);
    }
  }

  return aggregatedData;
};

// Format labels based on the specified format
const formatLabel = (date, format) => {
  const monthNames = [
    "Oca",
    "Şub",
    "Mar",
    "Nis",
    "May",
    "Haz",
    "Tem",
    "Ağu",
    "Eyl",
    "Eki",
    "Kas",
    "Ara",
  ];

  switch (format) {
    case "day":
      return date.getDate().toString();
    case "week":
      return `${date.getDate()}/${date.getMonth() + 1}`;
    case "month":
      return monthNames[date.getMonth()];
    case "quarter":
      const quarter = Math.floor(date.getMonth() / 3) + 1;
      return `Q${quarter}`;
    default:
      return date.getDate().toString();
  }
};

// Calculate total revenue and growth rate for period
const calculatePeriodStats = (period) => {
  const chartData = generateChartDataForPeriod(period);
  const totalRevenue = chartData.reduce((sum, item) => sum + item.value, 0);

  // Calculate growth rate (simplified - compare with previous period)
  const previousPeriodData = getPreviousPeriodData(period);
  const previousRevenue = previousPeriodData.reduce(
    (sum, item) => sum + item.value,
    0
  );
  const growthRate =
    previousRevenue > 0
      ? ((totalRevenue - previousRevenue) / previousRevenue) * 100
      : 0;

  return { totalRevenue, growthRate };
};

const getPreviousPeriodData = (period) => {
  const periodData = getPeriodData(period);
  if (!periodData) return [];

  const { startDate, endDate } = periodData;
  const periodLength = endDate - startDate;
  const previousStartDate = new Date(startDate.getTime() - periodLength);
  const previousEndDate = new Date(startDate);

  const days = [];
  const currentDate = new Date(previousStartDate);

  while (currentDate < previousEndDate) {
    const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, "0")}-${currentDate.getDate().toString().padStart(2, "0")}`;
    const revenue = dailyRevenueData.value[dateKey] || 0;

    days.push({
      label: currentDate.getDate().toString(),
      value: revenue,
      date: new Date(currentDate),
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
};

// Period selection methods
const selectPeriod = (period) => {
  selectedPeriod.value = period;
  isDropdownOpen.value = false;
  updateChartForPeriod(period);
};

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const getSelectedPeriodLabel = () => {
  if (selectedPeriod.value === "custom") {
    if (customStartDate.value && customEndDate.value) {
      return `${formatDate(customStartDate.value)} - ${formatDate(customEndDate.value)}`;
    }
    return "Özel Tarih";
  }

  const period = commonPeriods.find((p) => p.key === selectedPeriod.value);
  return period ? period.label : "Bu hafta";
};

const openCustomDateModal = () => {
  selectedPeriod.value = "custom";
  isDropdownOpen.value = false;
  isCustomDateModalOpen.value = true;
};

const closeCustomDateModal = () => {
  isCustomDateModalOpen.value = false;
};

const handleCustomDateConfirm = (dateRange) => {
  customStartDate.value = dateRange.startDate;
  customEndDate.value = dateRange.endDate;
  updateChartForPeriod("custom");
};

const handleClickOutside = (event) => {
  if (isDropdownOpen.value && !event.target.closest(".relative")) {
    isDropdownOpen.value = false;
  }
};

const updateChartForPeriod = (period) => {
  const periodData = getPeriodData(period);
  if (!periodData) return;

  const chartData = generateChartDataForPeriod(period);
  const stats = calculatePeriodStats(period);

  const updatedSalesData = {
    totalRevenue: stats.totalRevenue,
    period: periodData.periodLabel,
    growthRate: Math.round(stats.growthRate * 10) / 10,
    chartData: chartData,
  };

  // Update the chart
  if (chartInstance) {
    chartInstance.updateSeries([
      {
        name: "Kazanç",
        data: chartData.map((item) => item.value),
      },
    ]);

    chartInstance.updateOptions({
      xaxis: {
        categories: chartData.map((item) => item.label),
      },
    });
  }

  // Emit period change to parent
  emit("period-change", {
    period: period,
    data: updatedSalesData,
  });
};

const createChart = () => {
  if (!chartCanvas.value) return;

  // Varsa eski chart'ı sil
  if (chartInstance) {
    chartInstance.destroy();
  }

  // Determine chart configuration based on data density
  const dataLength = props.salesData.chartData.length;
  const isDenseData = dataLength > 20;

  chartInstance = new ApexCharts(chartCanvas.value, {
    chart: {
      height: 420,
      type: "area",
      fontFamily: "Inter, sans-serif",
      foreColor: "#6B7280",
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
      },
    },
    fill: {
      type: "solid",
      opacity: 0.3,
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    tooltip: {
      style: {
        fontSize: "14px",
        fontFamily: "Inter, sans-serif",
      },
      y: {
        formatter: (value) => `₺${formatNumber(value)}`,
      },
      x: {
        formatter: (value, { dataPointIndex }) => {
          const dataPoint = props.salesData.chartData[dataPointIndex];
          if (dataPoint && dataPoint.date) {
            return formatDate(dataPoint.date);
          }
          return value;
        },
      },
    },
    grid: {
      show: false,
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      },
    },
    series: [
      {
        name: "Kazanç",
        data: props.salesData.chartData.map((item) => item.value),
        color: "#0694a2",
      },
    ],
    xaxis: {
      categories: props.salesData.chartData.map((item) => item.label),
      labels: {
        style: {
          colors: ["#6B7280"],
          fontSize: isDenseData ? "12px" : "14px",
          fontWeight: 500,
        },
        rotate: isDenseData ? -45 : 0,
        rotateAlways: isDenseData,
        maxHeight: isDenseData ? 60 : 40,
        trim: true,
        hideOverlappingLabels: true,
        show: true,
      },
      axisBorder: { color: "#F3F4F6" },
      axisTicks: { color: "#F3F4F6" },
      tickAmount: isDenseData ? Math.min(dataLength, 12) : undefined,
    },
    yaxis: {
      labels: {
        style: {
          colors: ["#6B7280"],
          fontSize: "14px",
          fontWeight: 500,
        },
        formatter: (value) => `₺${formatNumber(value)}`,
      },
    },
    responsive: [
      {
        breakpoint: 1024,
        options: {
          xaxis: {
            labels: {
              show: !isDenseData,
              rotate: isDenseData ? -45 : 0,
              fontSize: "11px",
            },
          },
          chart: {
            height: 350,
          },
        },
      },
      {
        breakpoint: 768,
        options: {
          xaxis: {
            labels: {
              show: false,
            },
          },
          chart: {
            height: 300,
          },
        },
      },
    ],
  });

  chartInstance.render();
};

onMounted(async () => {
  await nextTick();

  // Use enhanced demo data
  dailyRevenueData.value = sampleDailyRevenueData;

  // Initialize with current period
  updateChartForPeriod(selectedPeriod.value);

  createChart();

  // Add click outside listener for dropdown
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  // Remove click outside listener
  document.removeEventListener("click", handleClickOutside);
});

// Watch for data changes and update chart
watch(
  () => props.salesData,
  () => {
    if (chartInstance) {
      createChart();
    }
  },
  { deep: true }
);
</script>
