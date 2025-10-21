import { onMounted, onUpdated, nextTick } from 'vue'
import { reinitPreline, initFlowbite, initUIComponents } from '../utils/prelineAndFlowbiteInit.js'

export function usePrelineAndFlowbite() {
  onMounted(() => {
    nextTick(() => {
      // Initialize both Preline and Flowbite
      initUIComponents()
      
      // Additional attempts with delays for dynamic content
      setTimeout(() => {
        initUIComponents()
      }, 100)
      
      setTimeout(() => {
        initUIComponents()
      }, 500)
    })
  })

  onUpdated(() => {
    nextTick(() => {
      // Reinitialize on component updates
      initUIComponents()
    })
  })
}
