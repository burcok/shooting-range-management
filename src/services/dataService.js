// Centralized data service that can work with both demo data and real API
import api from './api'
import { 
  mockApiResponses,
  getDashboardSalesData,
  generateTransactions,
  calculateKPIStats,
  getLatestCustomers,
  generateAcquisitionChannels
} from './demoData'

// Configuration for demo mode vs API mode
// Set VITE_USE_DEMO_DATA=false in your .env file to use real API
const USE_DEMO_DATA = import.meta.env.VITE_USE_DEMO_DATA !== 'false'

// Generic API call wrapper with demo data fallback
const apiCall = async (endpoint, options = {}) => {
  if (USE_DEMO_DATA) {
    // Simulate API delay for realistic demo
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Return demo data based on endpoint
    const demoDataMap = {
      '/dashboard/sales': () => getDashboardSalesData(),
      '/dashboard/transactions': () => generateTransactions(),
      '/dashboard/kpi': () => calculateKPIStats(),
      '/dashboard/customers': () => getLatestCustomers(),
      '/dashboard/acquisition': () => generateAcquisitionChannels(),
      '/reservations': () => mockApiResponses.reservations,
      '/customers': () => mockApiResponses.customers,
      '/stock': () => mockApiResponses.stock,
      '/reports': () => mockApiResponses.reports,
      '/activities': () => mockApiResponses.activities,
      '/auth/me': () => mockApiResponses.me,
    }
    
    const dataProvider = demoDataMap[endpoint]
    if (dataProvider) {
      return { data: dataProvider() }
    }
    
    // Fallback to mock responses
    return { data: mockApiResponses }
  }
  
  // Real API call
  try {
    const response = await api(endpoint, options)
    return response
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error)
    throw error
  }
}

// Dashboard specific API calls
export const dashboardService = {
  // Get sales chart data
  async getSalesData() {
    const response = await apiCall('/dashboard/sales')
    return response.data
  },

  // Get latest transactions
  async getTransactions() {
    const response = await apiCall('/dashboard/transactions')
    return response.data
  },

  // Get KPI statistics
  async getKPIStats() {
    const response = await apiCall('/dashboard/kpi')
    return response.data
  },

  // Get latest customers
  async getLatestCustomers() {
    const response = await apiCall('/dashboard/customers')
    return response.data
  },

  // Get acquisition channels
  async getAcquisitionChannels() {
    const response = await apiCall('/dashboard/acquisition')
    return response.data
  }
}

// General data API calls
export const dataService = {
  // Reservations
  async getReservations() {
    const response = await apiCall('/reservations')
    return response.data
  },

  async createReservation(reservationData) {
    if (USE_DEMO_DATA) {
      // Simulate creation
      await new Promise(resolve => setTimeout(resolve, 500))
      return { data: { id: Date.now(), ...reservationData } }
    }
    return await apiCall('/reservations', { method: 'POST', data: reservationData })
  },

  async updateReservation(id, reservationData) {
    if (USE_DEMO_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { data: { id, ...reservationData } }
    }
    return await apiCall(`/reservations/${id}`, { method: 'PUT', data: reservationData })
  },

  async deleteReservation(id) {
    if (USE_DEMO_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { data: { success: true } }
    }
    return await apiCall(`/reservations/${id}`, { method: 'DELETE' })
  },

  // Customers
  async getCustomers() {
    const response = await apiCall('/customers')
    return response.data
  },

  async createCustomer(customerData) {
    if (USE_DEMO_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { data: { id: Date.now(), ...customerData } }
    }
    return await apiCall('/customers', { method: 'POST', data: customerData })
  },

  async updateCustomer(id, customerData) {
    if (USE_DEMO_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { data: { id, ...customerData } }
    }
    return await apiCall(`/customers/${id}`, { method: 'PUT', data: customerData })
  },

  // Stock
  async getStock() {
    const response = await apiCall('/stock')
    return response.data
  },

  async updateStockItem(id, stockData) {
    if (USE_DEMO_DATA) {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { data: { id, ...stockData } }
    }
    return await apiCall(`/stock/${id}`, { method: 'PUT', data: stockData })
  },

  // Reports
  async getReports() {
    const response = await apiCall('/reports')
    return response.data
  },

  // Activities
  async getActivities() {
    const response = await apiCall('/activities')
    return response.data
  }
}

// Auth service
export const authService = {
  async getCurrentUser() {
    const response = await apiCall('/auth/me')
    return response.data
  }
}

// Export the main service
export default {
  dashboard: dashboardService,
  data: dataService,
  auth: authService
}
