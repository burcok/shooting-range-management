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
import { ref, onMounted, computed } from "vue";
import DemoBanner from "../../components/ui/DemoBanner.vue";
import SalesChart from "../../components/dashboard/SalesChart.vue";
import LatestTransactions from "../../components/dashboard/LatestTransactions.vue";
import StatCard from "../../components/dashboard/StatCard.vue";
import LatestCustomers from "../../components/dashboard/LatestCustomers.vue";
import AcquisitionOverview from "../../components/dashboard/AcquisitionOverview.vue";
import {
  demoReservations,
  demoCustomers,
  demoStock,
  demoActivities,
  demoReports,
} from "../../services/demoData";

// Sales Chart Data
const salesData = ref({
  totalRevenue: 0,
  period: "Bu hafta",
  growthRate: 0,
  chartData: [],
});

// Transactions Data
const transactions = ref([]);

// KPI Stats
const kpiStats = ref({
  newReservations: {
    value: 0,
    label: "Bu hafta yeni rezervasyonlar",
    growth: 0,
  },
  weeklyVisitors: { value: 0, label: "Bu hafta ziyaretçiler", growth: 0 },
  newCustomers: { value: 0, label: "Bu hafta yeni üyeler", growth: 0 },
});

// Latest Customers
const latestCustomers = ref([]);

// Acquisition Channels
const acquisitionChannels = ref([]);

// Generate sample chart data
const generateChartData = () => {
  const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const data = days.map((day) => ({
    label: day,
    value: Math.floor(Math.random() * 5000) + 2000,
  }));
  return data;
};

// Generate sample transactions
const generateTransactions = () => {
  const sampleTransactions = [
    {
      id: 1,
      description: "Ödeme alındı",
      customer: "Ahmet Yılmaz",
      date: "2024-01-15T14:00:00Z",
      amount: 250,
    },
    {
      id: 2,
      description: "İade ödemesi",
      reference: "00910",
      date: "2024-01-15T13:30:00Z",
      amount: -180,
    },
    {
      id: 3,
      description: "Başarısız ödeme",
      reference: "087651",
      date: "2024-01-14T16:00:00Z",
      amount: 125,
    },
    {
      id: 4,
      description: "Ödeme alındı",
      customer: "Ayşe Kaya",
      date: "2024-01-14T11:00:00Z",
      amount: 500,
    },
    {
      id: 5,
      description: "Ödeme alındı",
      customer: "Mehmet Demir",
      date: "2024-01-13T15:30:00Z",
      amount: 375,
    },
    {
      id: 6,
      description: "Ödeme alındı",
      customer: "Zeynep Arslan",
      date: "2024-01-13T10:15:00Z",
      amount: 200,
    },
    {
      id: 7,
      description: "Ödeme alındı",
      customer: "Can Özkan",
      date: "2024-01-12T14:45:00Z",
      amount: 150,
    },
  ];
  return sampleTransactions;
};

// Generate acquisition channels data
const generateAcquisitionChannels = () => {
  return [
    { name: "Web Sitesi", reservations: 45, percentage: 35 },
    { name: "Telefon", reservations: 32, percentage: 25 },
    { name: "Sosyal Medya", reservations: 28, percentage: 22 },
    { name: "Referans", reservations: 15, percentage: 12 },
    { name: "Diğer", reservations: 8, percentage: 6 },
  ];
};

onMounted(() => {
  // Calculate sales data
  const weeklyRevenue = demoReports.weekly.totalRevenue;
  const chartData = generateChartData();
  const totalChartRevenue = chartData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  salesData.value = {
    totalRevenue: weeklyRevenue,
    period: "Bu hafta",
    growthRate: demoReports.weekly.growthRate,
    chartData: chartData,
  };
  console.log(salesData.value);

  // Set transactions
  transactions.value = generateTransactions();

  // Calculate KPI stats
  const weeklyReservations = demoReservations.filter((r) => {
    const resDate = new Date(r.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return resDate >= weekAgo;
  }).length;

  const newCustomersThisWeek = demoCustomers.filter((c) => {
    const memberDate = new Date(c.memberSince);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return memberDate >= weekAgo;
  }).length;

  kpiStats.value = {
    newReservations: {
      value: weeklyReservations,
      label: "Bu hafta yeni rezervasyonlar",
      growth: 14.6,
    },
    weeklyVisitors: {
      value: Math.floor(weeklyReservations * 1.5),
      label: "Bu hafta ziyaretçiler",
      growth: 32.9,
    },
    newCustomers: {
      value: newCustomersThisWeek,
      label: "Bu hafta yeni üyeler",
      growth: -2.7,
    },
  };

  // Set latest customers (top 5 by total spent)
  latestCustomers.value = demoCustomers
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  // Set acquisition channels
  acquisitionChannels.value = generateAcquisitionChannels();
});
</script>
