import api from './api'
import { mockApiResponses } from './demoData'

// Demo mode - set to true to use demo data instead of real API
const DEMO_MODE = true

export const loginUser = (credentials) => {
  if (DEMO_MODE) {
    // Simulate API delay
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple demo validation
        if (credentials.email && credentials.password) {
          resolve({ data: mockApiResponses.login })
        } else {
          throw new Error('Invalid credentials')
        }
      }, 1000)
    })
  }
  return api.post('/auth/login', credentials)
}

export const me = () => {
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockApiResponses.me })
      }, 500)
    })
  }
  return api.get('/auth/me')
}

export const logout = () => {
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { message: 'Logged out successfully' } })
      }, 500)
    })
  }
  return api.post('/auth/logout')
}

export const refresh = () => {
  if (DEMO_MODE) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { token: 'new-demo-token' } })
      }, 500)
    })
  }
  return api.post('/auth/refresh')
}
