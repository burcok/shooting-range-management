<template>
  <div class="pt-6 px-4">
    <DemoBanner />

    <!-- Main Chart and Transactions Row -->
    <div class="w-full grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
      <!-- Sales Chart - Takes 2 columns on 2xl screens -->
      <div class="2xl:col-span-2">
        <SalesChart :sales-data="salesData" />
      </div>

      <!-- Latest Transactions -->
      <div>
        <LatestTransactions :transactions="transactions" />
      </div>
    </div>

    <!-- KPI Stats Row -->
    <div
      class="mt-4 w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
    >
      <StatCard :stat="kpiStats.newReservations" />
      <StatCard :stat="kpiStats.weeklyVisitors" />
      <StatCard :stat="kpiStats.newCustomers" />
    </div>

    <!-- Customers and Acquisition Overview Row -->
    <div class="grid grid-cols-1 2xl:grid-cols-2 xl:gap-4 my-4">
      <!-- Latest Customers -->
      <LatestCustomers :customers="latestCustomers" />

      <!-- Acquisition Overview -->
      <AcquisitionOverview :channels="acquisitionChannels" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import DemoBanner from "../../components/ui/DemoBanner.vue";
import SalesChart from "../../components/dashboard/SalesChart.vue";
import LatestTransactions from "../../components/dashboard/LatestTransactions.vue";
import StatCard from "../../components/dashboard/StatCard.vue";
import LatestCustomers from "../../components/dashboard/LatestCustomers.vue";
import AcquisitionOverview from "../../components/dashboard/AcquisitionOverview.vue";
import dataService from "../../services/dataService";

// Reactive data
const salesData = ref({
  totalRevenue: 0,
  period: "Bu hafta",
  growthRate: 0,
  chartData: [],
});

const transactions = ref([]);

const kpiStats = ref({
  newReservations: {
    value: 0,
    label: "Bu hafta yeni rezervasyonlar",
    growth: 0,
  },
  weeklyVisitors: { value: 0, label: "Bu hafta ziyaretçiler", growth: 0 },
  newCustomers: { value: 0, label: "Bu hafta yeni üyeler", growth: 0 },
});

const latestCustomers = ref([]);
const acquisitionChannels = ref([]);

// Loading states
const loading = ref({
  sales: false,
  transactions: false,
  kpi: false,
  customers: false,
  acquisition: false,
});

// Load dashboard data
const loadDashboardData = async () => {
  try {
    // Load all dashboard data in parallel
    const [
      salesResponse,
      transactionsResponse,
      kpiResponse,
      customersResponse,
      acquisitionResponse,
    ] = await Promise.all([
      dataService.dashboard.getSalesData(),
      dataService.dashboard.getTransactions(),
      dataService.dashboard.getKPIStats(),
      dataService.dashboard.getLatestCustomers(),
      dataService.dashboard.getAcquisitionChannels(),
    ]);

    // Update reactive data
    salesData.value = salesResponse;
    transactions.value = transactionsResponse;
    kpiStats.value = kpiResponse;
    latestCustomers.value = customersResponse;
    acquisitionChannels.value = acquisitionResponse;

    console.log("Dashboard data loaded successfully");
  } catch (error) {
    console.error("Error loading dashboard data:", error);
  }
};

onMounted(() => {
  loadDashboardData();
});
</script>
