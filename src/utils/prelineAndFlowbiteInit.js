// Preline and Flowbite initialization utilities
import { initFlowbite as initFlowbiteLib } from 'flowbite'

// Reinitialize Preline components
export function reinitPreline() {
  try {
    // Check if Preline is available
    if (typeof window !== 'undefined' && window.HSStaticMethods) {
      window.HSStaticMethods.autoInit()
    }
  } catch (error) {
    console.warn('Preline initialization failed:', error)
  }
}

// Initialize Flowbite components
export function initFlowbite() {
  try {
    if (typeof window !== 'undefined') {
      initFlowbiteLib()
    }
  } catch (error) {
    console.warn('Flowbite initialization failed:', error)
  }
}

// Combined initialization function
export function initUIComponents() {
  reinitPreline()
  initFlowbite()
}