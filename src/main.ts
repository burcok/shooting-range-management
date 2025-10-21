import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './tailwind.css'

// Import Flowbite
import 'flowbite'
// Import Preline UI
import 'preline/dist/index.js'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// Mount the app
app.mount('#app')