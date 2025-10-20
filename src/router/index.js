import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/auth/Login.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import { useAuthStore } from '../store/authStore'

const routes = [
  { path: '/login', name: 'Login', component: Login, meta: { guest: true } },
  {
    path: '/',
    component: AdminLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'Dashboard', component: () => import('../pages/dashboard/Dashboard.vue') },
      { path: 'reservations', name: 'Reservations', component: () => import('../pages/reservations/Reservations.vue') },
      { path: 'stock', name: 'Stock', component: () => import('../pages/stock/Stock.vue') },
      { path: 'customers', name: 'Customers', component: () => import('../pages/customers/Customers.vue') },
      { path: 'reports', name: 'Reports', component: () => import('../pages/reports/Reports.vue') },
      { path: 'invoice-test', name: 'InvoiceTest', component: () => import('../pages/InvoiceTest.vue') },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()
  const token = auth.token || localStorage.getItem('token')

  // restore token (e.g. on reload)
  if (!auth.token && token) {
    auth.setToken(token)
    await auth.fetchUser().catch(() => auth.logout())
  }

  if (to.meta.requiresAuth && !auth.token) {
    return next({ name: 'Login' })
  }

  if (to.meta.guest && auth.token) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router
