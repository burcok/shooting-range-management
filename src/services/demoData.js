// Demo data for testing the application without backend
export const demoUser = {
  id: 1,
  name: 'Admin User',
  email: 'admin@poligon.com',
  role: 'SUPER_ADMIN'
}

export const demoReservations = [
  {
    id: 1,
    customer: {
      id: 1,
      name: 'Ahmet Yılmaz',
      email: 'ahmet@email.com',
      phone: '0555 123 4567'
    },
    date: '2024-01-15',
    time: '14:00',
    status: 'CONFIRMED',
    shots: 50,
    package: 'Standard Paket',
    totalPrice: 250,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 2,
    customer: {
      id: 2,
      name: 'Mehmet Demir',
      email: 'mehmet@email.com',
      phone: '0555 987 6543'
    },
    date: '2024-01-15',
    time: '16:00',
    status: 'PENDING',
    shots: 30,
    package: 'Premium Paket',
    totalPrice: 180,
    createdAt: '2024-01-12T14:30:00Z'
  },
  {
    id: 3,
    customer: {
      id: 3,
      name: 'Ayşe Kaya',
      email: 'ayse@email.com',
      phone: '0555 456 7890'
    },
    date: '2024-01-16',
    time: '10:00',
    status: 'CONFIRMED',
    shots: 100,
    package: 'VIP Paket',
    totalPrice: 500,
    createdAt: '2024-01-13T09:15:00Z'
  },
  {
    id: 4,
    customer: {
      id: 4,
      name: 'Can Özkan',
      email: 'can@email.com',
      phone: '0555 321 0987'
    },
    date: '2024-01-16',
    time: '15:00',
    status: 'CANCELLED',
    shots: 25,
    package: 'Başlangıç Paket',
    totalPrice: 125,
    createdAt: '2024-01-14T16:45:00Z'
  },
  {
    id: 5,
    customer: {
      id: 5,
      name: 'Zeynep Arslan',
      email: 'zeynep@email.com',
      phone: '0555 654 3210'
    },
    date: '2024-01-17',
    time: '11:00',
    status: 'COMPLETED',
    shots: 75,
    package: 'Standard Paket',
    totalPrice: 375,
    createdAt: '2024-01-15T11:20:00Z'
  }
]

export const demoStock = [
  {
    id: 1,
    name: '9mm Mermi',
    type: 'BULLET',
    quantity: 1000,
    minQuantity: 100,
    price: 2.5,
    sku: 'BUL-9MM-001',
    supplier: 'MKEK',
    lastUpdated: '2024-01-15T08:00:00Z',
    status: 'IN_STOCK'
  },
  {
    id: 2,
    name: 'Glock 17',
    type: 'GUN',
    quantity: 5,
    minQuantity: 2,
    price: 15000,
    sku: 'GUN-GL17-001',
    supplier: 'Glock',
    lastUpdated: '2024-01-14T10:30:00Z',
    status: 'IN_STOCK'
  },
  {
    id: 3,
    name: 'Sig Sauer P226',
    type: 'GUN',
    quantity: 3,
    minQuantity: 2,
    price: 18000,
    sku: 'GUN-SG226-001',
    supplier: 'Sig Sauer',
    lastUpdated: '2024-01-13T14:15:00Z',
    status: 'LOW_STOCK'
  },
  {
    id: 4,
    name: 'Kulaklık',
    type: 'ACCESSORY',
    quantity: 15,
    minQuantity: 5,
    price: 150,
    sku: 'ACC-HEA-001',
    supplier: '3M',
    lastUpdated: '2024-01-12T09:45:00Z',
    status: 'IN_STOCK'
  },
  {
    id: 5,
    name: 'Göz Koruyucu',
    type: 'ACCESSORY',
    quantity: 2,
    minQuantity: 10,
    price: 25,
    sku: 'ACC-GOG-001',
    supplier: 'Honeywell',
    lastUpdated: '2024-01-11T16:20:00Z',
    status: 'CRITICAL'
  },
  {
    id: 6,
    name: '.45 ACP Mermi',
    type: 'BULLET',
    quantity: 500,
    minQuantity: 50,
    price: 3.2,
    sku: 'BUL-45ACP-001',
    supplier: 'MKEK',
    lastUpdated: '2024-01-10T12:00:00Z',
    status: 'IN_STOCK'
  }
]

export const demoCustomers = [
  {
    id: 1,
    name: 'Ahmet Yılmaz',
    email: 'ahmet@email.com',
    phone: '0555 123 4567',
    totalReservations: 5,
    lastReservation: '2024-01-15',
    totalSpent: 1250,
    memberSince: '2023-06-15',
    status: 'ACTIVE',
    address: 'Kadıköy, İstanbul'
  },
  {
    id: 2,
    name: 'Mehmet Demir',
    email: 'mehmet@email.com',
    phone: '0555 987 6543',
    totalReservations: 3,
    lastReservation: '2024-01-15',
    totalSpent: 540,
    memberSince: '2023-08-20',
    status: 'ACTIVE',
    address: 'Beşiktaş, İstanbul'
  },
  {
    id: 3,
    name: 'Ayşe Kaya',
    email: 'ayse@email.com',
    phone: '0555 456 7890',
    totalReservations: 8,
    lastReservation: '2024-01-16',
    totalSpent: 2400,
    memberSince: '2023-03-10',
    status: 'VIP',
    address: 'Şişli, İstanbul'
  },
  {
    id: 4,
    name: 'Can Özkan',
    email: 'can@email.com',
    phone: '0555 321 0987',
    totalReservations: 2,
    lastReservation: '2024-01-16',
    totalSpent: 250,
    memberSince: '2024-01-01',
    status: 'NEW',
    address: 'Üsküdar, İstanbul'
  },
  {
    id: 5,
    name: 'Zeynep Arslan',
    email: 'zeynep@email.com',
    phone: '0555 654 3210',
    totalReservations: 12,
    lastReservation: '2024-01-17',
    totalSpent: 3600,
    memberSince: '2022-11-05',
    status: 'VIP',
    address: 'Beyoğlu, İstanbul'
  },
  {
    id: 6,
    name: 'Emre Yıldız',
    email: 'emre@email.com',
    phone: '0555 789 0123',
    totalReservations: 1,
    lastReservation: '2024-01-10',
    totalSpent: 150,
    memberSince: '2024-01-08',
    status: 'NEW',
    address: 'Fatih, İstanbul'
  }
]

export const demoReports = {
  daily: {
    date: '2024-01-15',
    totalRevenue: 2000,
    totalReservations: 8,
    totalShots: 400,
    averageCustomer: 2.5,
    topPackage: 'Standard Paket',
    peakHour: '14:00-16:00'
  },
  weekly: {
    week: '2024-01-15 to 2024-01-21',
    totalRevenue: 12500,
    totalReservations: 45,
    totalShots: 2250,
    averageRevenue: 1785.71,
    growthRate: 12.5
  },
  monthly: {
    month: 'Ocak 2024',
    totalRevenue: 45000,
    totalReservations: 180,
    totalShots: 9000,
    averageRevenue: 1451.61,
    growthRate: 8.3
  }
}

// Enhanced daily revenue data for the last 365 days
export const generateDailyRevenueData = () => {
  const data = {}
  const today = new Date()
  
  // Generate data for the last 365 days
  for (let i = 0; i < 365; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    
    // Generate realistic revenue data with patterns
    let baseRevenue = Math.random() * 4000 + 1000
    
    // Weekend multiplier (higher revenue on weekends)
    if (date.getDay() === 0 || date.getDay() === 6) {
      baseRevenue *= 1.4
    }
    
    // Seasonal patterns (higher in summer months)
    const month = date.getMonth()
    if (month >= 5 && month <= 8) { // June to September
      baseRevenue *= 1.2
    } else if (month === 11 || month === 0) { // December and January
      baseRevenue *= 1.1
    }
    
    // Add some randomness for special events
    const randomFactor = Math.random()
    if (randomFactor > 0.95) { // 5% chance of very high revenue (special events)
      baseRevenue *= 2.5
    } else if (randomFactor < 0.05) { // 5% chance of very low revenue (bad weather, etc.)
      baseRevenue *= 0.3
    }
    
    data[dateKey] = Math.round(baseRevenue)
  }
  
  return data
}

// Sample daily revenue data (can be replaced with real data)
export const sampleDailyRevenueData = generateDailyRevenueData()

export const demoActivities = [
  {
    id: 1,
    type: 'RESERVATION',
    message: 'Yeni rezervasyon oluşturuldu',
    details: 'Ahmet Yılmaz - 15 Ocak 14:00',
    timestamp: '2024-01-15T10:30:00Z',
    status: 'success'
  },
  {
    id: 2,
    type: 'STOCK',
    message: 'Stok güncellendi',
    details: '9mm Mermi - 1000 adet eklendi',
    timestamp: '2024-01-15T09:15:00Z',
    status: 'info'
  },
  {
    id: 3,
    type: 'CUSTOMER',
    message: 'Yeni müşteri kaydı',
    details: 'Emre Yıldız kayıt oldu',
    timestamp: '2024-01-15T08:45:00Z',
    status: 'success'
  },
  {
    id: 4,
    type: 'RESERVATION',
    message: 'Rezervasyon iptal edildi',
    details: 'Can Özkan - 16 Ocak 15:00',
    timestamp: '2024-01-15T07:20:00Z',
    status: 'warning'
  },
  {
    id: 5,
    type: 'STOCK',
    message: 'Kritik stok uyarısı',
    details: 'Göz Koruyucu - 2 adet kaldı',
    timestamp: '2024-01-15T06:30:00Z',
    status: 'error'
  }
]

// Dashboard specific data generators
export const generateChartData = () => {
  const days = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const data = days.map((day) => ({
    label: day,
    value: Math.floor(Math.random() * 5000) + 2000,
  }));
  return data;
};

export const generateTransactions = () => {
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

export const generateAcquisitionChannels = () => {
  return [
    { name: "Web Sitesi", reservations: 45, percentage: 35 },
    { name: "Telefon", reservations: 32, percentage: 25 },
    { name: "Sosyal Medya", reservations: 28, percentage: 22 },
    { name: "Referans", reservations: 15, percentage: 12 },
    { name: "Diğer", reservations: 8, percentage: 6 },
  ];
};

// Dashboard KPI calculations
export const calculateKPIStats = () => {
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

  return {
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
};

// Dashboard sales data
export const getDashboardSalesData = () => {
  const weeklyRevenue = demoReports.weekly.totalRevenue;
  const chartData = generateChartData();
  
  return {
    totalRevenue: weeklyRevenue,
    period: "Bu hafta",
    growthRate: demoReports.weekly.growthRate,
    chartData: chartData,
  };
};

// Latest customers (top 5 by total spent)
export const getLatestCustomers = () => {
  return demoCustomers
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);
};

// Mock API responses
export const mockApiResponses = {
  login: {
    token: 'demo-jwt-token-12345',
    user: demoUser
  },
  me: demoUser,
  reservations: demoReservations,
  stock: demoStock,
  customers: demoCustomers,
  reports: demoReports,
  activities: demoActivities,
  // Dashboard specific endpoints
  dashboard: {
    salesData: getDashboardSalesData(),
    transactions: generateTransactions(),
    kpiStats: calculateKPIStats(),
    latestCustomers: getLatestCustomers(),
    acquisitionChannels: generateAcquisitionChannels()
  }
}
