# Dashboard Components

Bu klasör, ana dashboard sayfasında kullanılan yeniden kullanılabilir bileşenleri içerir. Her bileşen, Windster tasarım sistemine uygun olarak geliştirilmiştir.

## Bileşenler

### SalesChart.vue

Ana satış grafiği bileşeni. Chart.js kullanarak dinamik çizgi grafiği gösterir.

**Props:**

- `salesData` (Object): Satış verileri
  - `totalRevenue` (Number): Toplam gelir
  - `period` (String): Dönem bilgisi
  - `growthRate` (Number): Büyüme oranı
  - `chartData` (Array): Grafik verileri

### LatestTransactions.vue

Son işlemler tablosunu gösteren bileşen.

**Props:**

- `transactions` (Array): İşlem listesi
  - `id` (Number): İşlem ID'si
  - `description` (String): İşlem açıklaması
  - `customer` (String): Müşteri adı (opsiyonel)
  - `reference` (String): Referans numarası (opsiyonel)
  - `date` (String): İşlem tarihi
  - `amount` (Number): İşlem tutarı

### StatCard.vue

KPI metriklerini gösteren kart bileşeni.

**Props:**

- `stat` (Object): İstatistik verisi
  - `value` (Number): Değer
  - `label` (String): Etiket
  - `growth` (Number): Büyüme oranı

### LatestCustomers.vue

Son müşterileri listeleyen bileşen.

**Props:**

- `customers` (Array): Müşteri listesi
  - `id` (Number): Müşteri ID'si
  - `name` (String): Müşteri adı
  - `email` (String): E-posta adresi
  - `totalSpent` (Number): Toplam harcama

### AcquisitionOverview.vue

Rezervasyon kanallarının analizini gösteren bileşen.

**Props:**

- `channels` (Array): Kanal listesi
  - `name` (String): Kanal adı
  - `reservations` (Number): Rezervasyon sayısı
  - `percentage` (Number): Yüzde oranı

## Kullanım

```vue
<template>
  <div class="dashboard">
    <!-- Ana grafik ve işlemler -->
    <div class="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
      <div class="2xl:col-span-2">
        <SalesChart :sales-data="salesData" />
      </div>
      <div>
        <LatestTransactions :transactions="transactions" />
      </div>
    </div>

    <!-- KPI kartları -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <StatCard :stat="kpiStats.newReservations" />
      <StatCard :stat="kpiStats.weeklyVisitors" />
      <StatCard :stat="kpiStats.newCustomers" />
    </div>

    <!-- Müşteriler ve kanal analizi -->
    <div class="grid grid-cols-1 2xl:grid-cols-2 gap-4">
      <LatestCustomers :customers="latestCustomers" />
      <AcquisitionOverview :channels="acquisitionChannels" />
    </div>
  </div>
</template>
```

## Özellikler

- **Responsive Tasarım**: Tüm ekran boyutlarında uyumlu
- **Dinamik Veri**: Gerçek zamanlı veri güncellemeleri
- **Türkçe Lokalizasyon**: Tüm metinler Türkçe
- **Modern UI**: Tailwind CSS ile modern tasarım
- **Chart.js Entegrasyonu**: İnteraktif grafikler
- **Router Entegrasyonu**: Sayfa yönlendirmeleri

## Bağımlılıklar

- Vue 3
- Chart.js
- Tailwind CSS
- Vue Router
